import { useState } from "react";
import type { FormEvent } from "react";

import { accountRequest, configured } from "./firebase";

export default function Account({
  email,

  primary,
}: {
  email: string | null;

  primary: string;
}) {
  const [register, setRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setError("");
    try {
      await accountRequest(email ? "logout" : register ? "register" : "login", fields);
      form.reset();
      setRegister(false);
      setVisible(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (!configured)
    return (
      <>
        <h2 id="dialog-title" className="mt-4 font-display text-4xl">
          Log in
        </h2>
        <p className="mt-5 text-mist">
          Firebase setup is pending. You can still try the weekly tracker as a guest.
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
        <button disabled={busy} className={primary + " disabled:opacity-60"}>
          {busy ? "Please wait…" : email ? "Log out" : title}
        </button>
        {!email && (
          <p className="text-center text-sm text-mist">
            {register ? "Already have an account?" : "New to Steady?"}{" "}
            <button
              type="button"
              disabled={busy}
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
