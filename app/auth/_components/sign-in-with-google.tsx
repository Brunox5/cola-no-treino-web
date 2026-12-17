"use client";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const SignInWithGoogle = () => {
  const handleGoogleLogin = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3001"}/`,
    });

    if (error) {
      console.error(error.message);
    }
  };

  return (
    <Button
      onClick={handleGoogleLogin}
      className="h-12 w-full gap-3 text-base font-semibold"
    >
      <span className="flex size-6 items-center justify-center rounded-sm bg-foreground">
        <Image
          src="/google-icon.svg"
          alt=""
          width={16}
          height={16}
          className="shrink-0"
        />
      </span>
      Entrar com Google
    </Button>
  );
};
