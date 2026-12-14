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

        <div className="relative z-10 flex flex-col items-center gap-15 rounded-t-[20px] bg-background px-5 pb-10 pt-12">
          <div className="flex w-full flex-col items-center gap-6">
            <h1 className="w-full text-center font-heading text-[32px] font-semibold leading-[1.05] text-foreground">
              O app que vai transformar a forma como você treina.
            </h1>

            <SignInWithGoogle />
          </div>

          <p className="text-center font-heading text-xs leading-[1.4] text-foreground/70">
            ©2026 Copyright {APP_NAME}. Todos os direitos reservados
          </p>
        </div>
      </div>
    </div>
  );
}
