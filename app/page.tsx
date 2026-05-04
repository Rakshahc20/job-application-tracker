import Navbar from "@/components/navbar";
import ImageTabs from "@/components/image-tabs";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8f8] text-black">
      <Navbar />

      <section className="border-b px-8 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-6xl font-bold leading-tight">
            A better way to track your job application.
          </h1>

          <p className="mt-6 text-xl text-gray-500">
            Capture, organize, and manage your job search in one place.
          </p>

          {/* ✅ THIS IS THE IMPORTANT FIX */}
          <Link
            href="/sign-up"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-pink-500 px-8 py-4 text-white"
          >
            Start for free <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <ImageTabs />
    </main>
  );
}