import Image from "next/image";
import { redirect } from "next/navigation";
import { authClient } from "@/app/_lib/auth-client";
import { APP_NAME } from "@/app/_lib/brand";
import { headers } from "next/headers";
import { SignInWithGoogle } from "./_components/sign-in-with-google";

export default async function AuthPage() {
  const session = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (session.data?.user) redirect("/");

  return (
    <div className="min-h-svh bg-background">
      <div className="relative mx-auto flex min-h-svh w-full max-w-[480px] flex-col overflow-hidden">
        <Image
          src="/login-bg.jpg"
          alt={APP_NAME}
          width={756}
          height={1344}
          sizes="(min-width: 480px) 480px, 100vw"
          className="absolute inset-x-0 top-0 h-auto w-full"
          priority
        />

        <div className="flex-1" />

        <div className="relative z-10 flex flex-col gap-8 bg-background px-5 pb-10 pt-9">
          <div
            className="neon-line absolute inset-x-0 top-0 h-0.5"
            aria-hidden="true"
          />

          <h1 className="font-display text-[26px] leading-[1.15] text-foreground">
            O app que vai transformar a forma como você treina.
          </h1>

          <div className="flex flex-col gap-4">
            <SignInWithGoogle />
            <p className="text-xs leading-[1.4] text-muted-foreground">
              ©2026 Copyright {APP_NAME}. Todos os direitos reservados
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
