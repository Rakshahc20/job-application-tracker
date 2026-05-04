import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <h1 className="text-3xl font-bold text-pink-500">Job Tracker</h1>
        <div className="flex items-center gap-6">
          <Link href="/login">Log In</Link>
          <Link href="/dashboard" className="rounded-xl bg-pink-500 px-6 py-3 text-white">Start for free</Link>
        </div>
      </div>
    </header>
  );
}