import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export const metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <div className="py-8">
      <h1 className="text-center font-heading text-4xl text-white">Start creating</h1>
      <p className="mx-auto mt-2 max-w-md text-center text-zinc-400">
        Publish palettes to the gallery. Applying a theme still happens only inside Telegram.
      </p>
      <div className="mt-8">
        <AuthForm mode="signup" />
      </div>
      <p className="mt-4 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="text-white hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
