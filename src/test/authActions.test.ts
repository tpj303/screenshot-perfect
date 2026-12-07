import { beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient } from "@tanstack/react-query";
const auth = vi.hoisted(() => ({ getUser: vi.fn(), signOut: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth } }));
import { clearAndSignOut, verifiedUser } from "@/lib/authActions";
describe("Account access", () => {
  beforeEach(() => vi.resetAllMocks());
  it("only returns the account verified by Auth for the protected app", async () => {
    auth.getUser.mockResolvedValue({
      data: { user: { id: "test-user", email: "user@example.com" } },
      error: null,
    });
    expect(await verifiedUser()).toEqual({ id: "test-user", email: "user@example.com" });
    expect(auth.getUser).toHaveBeenCalledOnce();
  });
  it("denies app access when there is no verified signed-in user", async () => {
    auth.getUser.mockResolvedValue({ data: { user: null }, error: new Error("No session") });
    expect(await verifiedUser()).toBeNull();
  });
  it("cancels and removes private cached data before signing out", async () => {
    const client = new QueryClient();
    client.setQueryData(["private"], { transcript: "private content" });
    const cancel = vi.spyOn(client, "cancelQueries");
    auth.signOut.mockImplementation(async () => {
      expect(cancel).toHaveBeenCalledOnce();
      expect(client.getQueryData(["private"])).toBeUndefined();
      return { error: null };
    });
    await clearAndSignOut(client);
    expect(auth.signOut).toHaveBeenCalledOnce();
  });
});
