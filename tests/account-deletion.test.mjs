import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("RLS allows deleting only your own budget and toolkit rows", async () => {
  const schema = await read("../supabase/schema.sql");
  assert.match(
    schema,
    /create policy "Users can delete their own budgets"\s+on public\.budgets for delete to authenticated\s+using \(auth\.uid\(\) = user_id\)/
  );
  assert.match(
    schema,
    /create policy "Users can delete their own toolkit"\s+on public\.financial_toolkits for delete to authenticated\s+using \(auth\.uid\(\) = user_id\)/
  );
  assert.match(
    schema,
    /grant select, insert, update, delete on table public\.budgets to authenticated/
  );
  assert.match(
    schema,
    /grant select, insert, update, delete on table public\.financial_toolkits to authenticated/
  );
  // No anon/public table access is granted back.
  assert.doesNotMatch(schema, /grant[^;]*to (anon|public)/i);
});

test("delete_own_account can only delete the signed-in caller", async () => {
  const schema = await read("../supabase/schema.sql");
  assert.match(schema, /create or replace function public\.delete_own_account\(\)/);
  assert.match(schema, /security definer/);
  assert.match(schema, /caller_id uuid := auth\.uid\(\)/);
  assert.match(schema, /delete from auth\.users where id = caller_id/);
  assert.match(
    schema,
    /revoke all privileges on function public\.delete_own_account\(\) from public, anon/
  );
  assert.match(
    schema,
    /grant execute on function public\.delete_own_account\(\) to authenticated/
  );
});

test("the app requires typed confirmation and is honest on fallback", async () => {
  const app = await read("../components/budget-app.tsx");
  assert.match(app, /Type DELETE to confirm/);
  assert.match(app, /deleteConfirm\.trim\(\) !== "DELETE"/);
  assert.match(app, /supabase\.rpc\(\s*"delete_own_account"\s*\)/);
  // Fallback erases owned cloud rows and signs out, and says the
  // sign-in itself may still need manual removal.
  assert.match(app, /\.from\("budgets"\)\s*\.delete\(\)\s*\.eq\("user_id", userId\)/);
  assert.match(
    app,
    /\.from\("financial_toolkits"\)\s*\.delete\(\)\s*\.eq\("user_id", userId\)/
  );
  assert.match(app, /Automatic removal of the sign-in itself is not available yet/);
  // Account-scoped device data is cleared, guest data is not touched.
  assert.match(app, /localStorage\.removeItem\(`br-budget:\$\{userId\}`\)/);
  assert.match(app, /localStorage\.removeItem\(`br-toolkit-v1:\$\{userId\}`\)/);
});
