import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { config } from "./config.js";
import type { Scene } from "./types.js";

const base = "https://api.meta.ai/v1";
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(path: string, init: RequestInit = {}) {
  const response = await fetch(base + path, {
    ...init,
    headers: { Authorization: "Bearer " + config().MODEL_API_KEY, ...(init.headers || {}) }
  });
  if (!response.ok) throw new Error("Muse Video API " + response.status + ": " + (await response.text()).slice(0, 400));
  return response;
}

export async function renderScenes(scenes: Scene[], ratio: "16:9" | "9:16", outputDir: string, budgetUsd: number, maxSeconds: number) {
  const totalSeconds = scenes.reduce((sum, scene) => sum + scene.durationSeconds, 0);
  const estimatedCost = totalSeconds * 0.08;
  if (budgetUsd <= 0 || maxSeconds <= 0) throw new Error("Paid rendering disabled: set an explicit non-zero budget and seconds cap.");
  if (totalSeconds > maxSeconds || estimatedCost > budgetUsd) throw new Error("Budget guard blocked render: " + totalSeconds + "s / $" + estimatedCost.toFixed(2));
  await mkdir(outputDir, { recursive: true });
  const clips: string[] = [];
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i]!;
    if (scene.durationSeconds < 4 || scene.durationSeconds > 30) throw new Error("Muse Video scene duration must be 4–30 seconds.");
    const created = await request("/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: config().MUSE_VIDEO_MODEL,
        prompt: scene.visualPrompt + "\nSpoken narration, verbatim: " + JSON.stringify(scene.narration) + ". Original documentary footage; no logos or copyrighted characters.",
        duration: scene.durationSeconds, ratio
      })
    });
    let job = await created.json() as { id: string; status: string; error?: { message?: string } };
    const deadline = Date.now() + 20 * 60_000;
    while (["queued", "in_progress"].includes(job.status) && Date.now() < deadline) {
      await sleep(15_000);
      const poll = await request("/videos/" + job.id);
      job = await poll.json() as typeof job;
    }
    if (job.status !== "completed") throw new Error(job.error?.message || "Muse render timed out or failed.");
    const content = await request("/videos/" + job.id + "/content");
    const file = outputDir + "/scene-" + String(i + 1).padStart(2, "0") + ".mp4";
    await writeFile(file, Buffer.from(await content.arrayBuffer()));
    clips.push(file);
  }
  const list = clips.map((file) => "file '" + file.replaceAll("'", "'\\''") + "'").join("\n");
  await writeFile(outputDir + "/concat.txt", list);
  const master = outputDir + "/master.mp4";
  await new Promise<void>((resolve, reject) => {
    const child = spawn("ffmpeg", ["-y", "-f", "concat", "-safe", "0", "-i", outputDir + "/concat.txt", "-c", "copy", master], { stdio: "inherit" });
    child.on("error", reject); child.on("exit", (code) => code === 0 ? resolve() : reject(new Error("ffmpeg exited " + code)));
  });
  return { master, totalSeconds, estimatedCost };
}

export async function makeShort(master: string, output: string) {
  await new Promise<void>((resolve, reject) => {
    const child = spawn("ffmpeg", ["-y", "-i", master, "-t", "58", "-vf", "crop='min(iw,ih*9/16)':'min(ih,iw*16/9)',scale=720:1280,fps=30", "-c:v", "libx264", "-preset", "veryfast", "-c:a", "aac", "-movflags", "+faststart", output], { stdio: "inherit" });
    child.on("error", reject); child.on("exit", (code) => code === 0 ? resolve() : reject(new Error("ffmpeg Shorts export exited " + code)));
  });
}
