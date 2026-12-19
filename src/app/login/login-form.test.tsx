import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LoginForm } from "./login-form";

const signInWithOAuth = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/lib/supabase/client", () => ({
  createClient: () => ({ auth: { signInWithOAuth } }),
}));

beforeEach(() => {
  signInWithOAuth.mockReset();
  signInWithOAuth.mockResolvedValue({ error: null });
});

describe("LoginForm single sign-on", () => {
  it("offers Microsoft and no other provider", () => {
    render(<LoginForm redirectedFrom="/dashboard" initialError={null} />);
    expect(screen.getByRole("button", { name: "Continue with Microsoft" })).toBeTruthy();
    expect(screen.queryByText(/Google/i)).toBeNull();
  });

  it("starts the Microsoft sign-in with the email scope and returns to the page asked for", async () => {
    render(<LoginForm redirectedFrom="/timesheet?week=2026-11-30" initialError={null} />);
    fireEvent.click(screen.getByRole("button", { name: "Continue with Microsoft" }));

    await waitFor(() => expect(signInWithOAuth).toHaveBeenCalledTimes(1));
    const arg = signInWithOAuth.mock.calls[0][0];
    // Supabase names the Microsoft Entra provider "azure", and it must be
    // asked for the email scope or sign-in fails.
    expect(arg.provider).toBe("azure");
    expect(arg.options.scopes).toBe("email");
    expect(arg.options.redirectTo).toBe(
      `${window.location.origin}/auth/callback?redirectedFrom=${encodeURIComponent(
        "/timesheet?week=2026-11-30",
      )}`,
    );
  });

  it("shows the reason when Microsoft sign-in cannot start", async () => {
    signInWithOAuth.mockResolvedValue({ error: { message: "Provider is not enabled" } });
    render(<LoginForm redirectedFrom="/dashboard" initialError={null} />);
    fireEvent.click(screen.getByRole("button", { name: "Continue with Microsoft" }));
    expect(await screen.findByText("Provider is not enabled")).toBeTruthy();
  });

  it("keeps email sign-in as the fallback", () => {
    render(<LoginForm redirectedFrom="/dashboard" initialError={null} />);
    expect(screen.getByLabelText("Email")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeTruthy();
  });
});
