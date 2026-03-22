import Link from "next/link";
import { SignupForm } from "./ui";

export default function SignupPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950">
      <div className="mx-auto w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Create account
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Start tracking WhatsApp leads in one place.
        </p>
        <div className="mt-6">
          <SignupForm />
        </div>
        <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
          >
            Log in
          </Link>
        </p>
        <p className="mt-4 text-center text-sm">
          <Link
            href="/"
            className="text-zinc-500 underline-offset-4 hover:underline dark:text-zinc-500"
          >
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
