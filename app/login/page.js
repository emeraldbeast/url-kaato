"use client";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">
      {/* <h1 className="text-4xl font-bold mb-10">
        Welcome to <span className="text-yellow-500">URL Kaato</span>
      </h1> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Sign Up Card */}
        <div className="bg-gray-900 rounded-xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-500">New here?</h2>
          <p className="text-gray-300 mb-6 text-center">
            Create an account to start shortening your links and manage them easily.
          </p>

          <form className="flex flex-col gap-4 w-full">
            <input
              type="text"
              placeholder="Username"
              className="px-4 py-2 rounded-lg bg-black border border-yellow-600 text-white focus:outline-none focus:border-yellow-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 rounded-lg bg-black border border-yellow-600 text-white focus:outline-none focus:border-yellow-400"
            />
            <input
              type="password"
              placeholder="Password"
              className="px-4 py-2 rounded-lg bg-black border border-yellow-600 text-white focus:outline-none focus:border-yellow-400"
            />
            <div className="flex items-center justify-center">
                <Link href="/sign-up">
                    <button
                    type="submit"
                    className="bg-yellow-600 hover:bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition mt-2"
                    >
                    Sign Up
                    </button>
                </Link>
            </div>
          </form>
        </div>

        {/* Log In Card */}
        <div className="bg-gray-900 rounded-xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition">
          <h2 className="text-2xl font-semibold mb-4 text-blue-500">Already a user?</h2>
          <p className="text-gray-300 mb-6 text-center">
            Log in to your dashboard and access all your shortened links.
          </p>
          <form className="flex flex-col gap-4 w-full">
            <input
              type="text"
              placeholder="Username"
              className="px-4 py-2 rounded-lg bg-black border border-blue-600 text-white focus:outline-none focus:border-yellow-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="px-4 py-2 rounded-lg bg-black border border-blue-600 text-white focus:outline-none focus:border-yellow-400"
            />
            <input
              type="password"
              placeholder="Password"
              className="px-4 py-2 rounded-lg bg-black border border-blue-600 text-white focus:outline-none focus:border-yellow-400"
            />
            <div className="flex justify-center items-center">
                <Link href="/login">
                    <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition mt-2"
                    >
                    Log In 
                    </button>
                </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
