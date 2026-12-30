import { useState } from "react";
import type { FormEvent } from "react";

import { accountRequest, configured } from "./firebase";

export default function Account({
  email,
  primary,
  hasProfile,
  onEditProfile,
}: {
  email: string | null;
  primary: string;
  hasProfile: boolean;
  onEditProfile: () => void;
}) {
  const [register, setRegister] = useState(false);
  const [pending, setPending] = useState<"form" | "google" | null>(null);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  async function authenticate(form?: HTMLFormElement) {
    if (pending) return;
    setPending(form ? "form" : "google");
    setError("");
    try {
      if (form) {
        await accountRequest(
          email ? "logout" : register ? "register" : "login",
          new FormData(form),
        );
        form.reset();
      } else {
        await accountRequest("google");
      }
      setRegister(false);
      setVisible(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPending(null);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void authenticate(event.currentTarget);
  }
  if (!configured)
    return (
      <>
        <h2 id="dialog-title" className="mt-4 font-display text-4xl">
          Log in
        </h2>
        <p className="mt-5 text-mist">
          Firebase setup is pending. Sign-in and the weekly tracker are unavailable.
        </p>
      </>
    );
  const title = email ? "Your account" : register ? "Create account" : "Log in";
  const input =
    "mt-2 block min-h-12 w-full rounded-xl border border-aqua/25 bg-night/65 px-4 text-base font-normal text-ice focus:border-aqua focus:outline-none";
  return (
    <>
      <h2 id="dialog-title" className="mt-4 pr-8 font-display text-5xl leading-tight">
        {title}
      </h2>
      <form onSubmit={submit} className="mt-5 grid gap-5">
        {email ? (
          <div>
            <p className="text-sm text-mist">Signed in as</p>
            <p className="mt-1 break-all font-semibold text-aqua">{email}</p>
            <p className="mt-4 text-sm text-mist">
              Your weekly goal and check-ins sync with your account.
            </p>
            <button
              type="button"
              onClick={onEditProfile}
              disabled={pending !== null}
              className="mt-4 min-h-11 rounded-full border border-aqua/30 px-4 text-sm font-semibold text-aqua"
            >
              {hasProfile ? "Edit profile" : "Set up profile"}
            </button>
          </div>
        ) : (
          <>
            <label className="text-sm font-semibold">
              Email address
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
                maxLength={254}
                className={input}
              />
            </label>
            <div>
              <div className="flex justify-between text-sm font-semibold">
                <label htmlFor="account-password">Password</label>
                <button type="button" onClick={() => setVisible(!visible)} className="text-aqua">
                  {visible ? "Hide" : "Show"} password
                </button>
              </div>
              <input
                key={String(register)}
                id="account-password"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete={register ? "new-password" : "current-password"}
                minLength={register ? 12 : undefined}
                maxLength={128}
                required
                className={input}
              />
              {register && <p className="mt-2 text-sm text-mist">Use 12 to 128 characters.</p>}
            </div>
          </>
        )}
        {error && (
          <p role="alert" className="text-sm text-rose-300">
            {error}
          </p>
        )}
        <button disabled={pending !== null} className={primary + " disabled:opacity-60"}>
          {pending === "form" ? "Please wait…" : email ? "Log out" : title}
        </button>
        {!email && (
          <button
            type="button"
            disabled={pending !== null}
            onClick={() => void authenticate()}
            className="min-h-12 rounded-full border border-aqua/30 bg-night/65 px-4 text-sm font-semibold text-ice hover:border-aqua disabled:opacity-60"
          >
            {pending === "google" ? "Connecting to Google…" : "Continue with Google"}
          </button>
        )}
        {!email && (
          <p className="text-center text-sm text-mist">
            {register ? "Already have an account?" : "New to Steady?"}{" "}
            <button
              type="button"
              disabled={pending !== null}
              className="font-bold text-aqua hover:underline"
              onClick={() => {
                setRegister(!register);
                setVisible(false);
                setError("");
              }}
            >
              {register ? "Log in" : "Create account"}
            </button>
          </p>
        )}
      </form>
    </>
  );
}
