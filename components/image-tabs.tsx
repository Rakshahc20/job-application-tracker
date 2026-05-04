"use client";

import { useState } from "react";
import Image from "next/image";

export default function ImageTabs() {
  const [activeTab, setActiveTab] = useState("organize");

  const buttonClass = (tab: string) =>
    `rounded-xl px-6 py-3 font-medium transition-all duration-200 ${
      activeTab === tab
        ? "bg-pink-500 text-white shadow-md hover:bg-pink-600"
        : "border border-gray-300 bg-white text-black hover:bg-pink-50 hover:text-pink-500"
    }`;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-8">
        {/* Buttons */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setActiveTab("organize")}
            className={buttonClass("organize")}
          >
            Organize Applications
          </button>

          <button
            onClick={() => setActiveTab("hired")}
            className={buttonClass("hired")}
          >
            Get Hired
          </button>

          <button
            onClick={() => setActiveTab("boards")}
            className={buttonClass("boards")}
          >
            Manage Boards
          </button>
        </div>

        {/* Images */}
        <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
          {activeTab === "organize" && (
            <Image
              src="/hero-images/hero1.png"
              alt="Organize"
              width={1400}
              height={900}
              className="h-auto w-full"
            />
          )}

          {activeTab === "hired" && (
            <Image
              src="/hero-images/hero2.png"
              alt="Get Hired"
              width={1400}
              height={900}
              className="h-auto w-full"
            />
          )}

          {activeTab === "boards" && (
            <Image
              src="/hero-images/hero3.png"
              alt="Manage Boards"
              width={1400}
              height={900}
              className="h-auto w-full"
            />
          )}
        </div>
      </div>
    </section>
  );
}