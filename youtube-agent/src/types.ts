export type Scene = { narration: string; visualPrompt: string; durationSeconds: number };
export type Source = { title: string; url: string; publisher: string; accessedAt: string };
export type EditorialPackage = {
  topic: string; angle: string; title: string; description: string; tags: string[];
  sources: Source[]; factCheck: string[]; script: string; scenes: Scene[];
  short: { title: string; hook: string; narration: string; visualPrompt: string };
  thumbnailPrompt: string; syntheticDisclosure: boolean;
};
