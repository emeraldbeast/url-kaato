"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then(mod => mod.Player),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">
      {/* Animation */}
      <Player
        autoplay
        loop
        src="https://assets9.lottiefiles.com/packages/lf20_jcikwtux.json"
        style={{ height: "200px", width: "200px" }}
      />

      <div className="text-center max-w-2xl mt-6">
        <h1 className="text-5xl font-bold mb-4">
          Shorten Links with <span className="text-yellow-500">URL Kaato</span>
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          Paste your long URL, get a short one instantly, and share it anywhere.
        </p>
        <a
          href="/login"
          className="bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-400 transition"
        >
          Get Started Now!
        </a>
      </div>
    </main>
  );
}
