"use client";
import { createAuthClient } from "better-auth/react";

const client = createAuthClient();

export function LoginButtons({ google, discord }: { google: string; discord: string }) {
  const signIn = (provider: "google" | "discord") => client.signIn.social({ provider, callbackURL: "/dashboard" });
  return (
    <div className="grid w-full max-w-sm gap-3">
      <button onClick={() => signIn("google")} className="h-12 rounded-xl border border-neutral-700 font-semibold">{google}</button>
      <button onClick={() => signIn("discord")} className="h-12 rounded-xl bg-white font-semibold text-black">{discord}</button>
    </div>
  );
}
