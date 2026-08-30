import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="py-8">
      <h1 className="text-center font-heading text-4xl text-white">Sign in</h1>
      <p className="mx-auto mt-2 max-w-md text-center text-zinc-400">
        Browse is always free. An account unlocks likes, boards, and Studio publish.
      </p>
      <div className="mt-8">
        <AuthForm mode="login" />
      </div>
      <p className="mt-4 text-center text-sm text-zinc-500">
        New here?{" "}
        <Link href="/signup" className="text-white hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
