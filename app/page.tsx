import TodayDate from "./today-date";

const FALLBACK_GREETING = "Hello from Vercel";

export default function Home() {
  // NEXT_PUBLIC_* variables are inlined at build time, so this works in both
  // server and client rendering. `||` also covers the variable being set to "".
  const greeting = process.env.NEXT_PUBLIC_GREETING || FALLBACK_GREETING;

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-zinc-50 px-6 font-sans dark:bg-black">
      <h1 className="text-center text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
        {greeting}
      </h1>
      <p className="text-center text-xl text-zinc-600 dark:text-zinc-400">
        Built during the Building with AI agents course.
      </p>
      <TodayDate />
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Set{" "}
        <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
          NEXT_PUBLIC_GREETING
        </code>{" "}
        to change this message.
      </p>
    </div>
  );
}
