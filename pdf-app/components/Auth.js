'use client';

import { useState } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import { motion } from 'framer-motion';

export default function Home() {
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);
    await signIn('google');
    setIsLoading(false);
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="backdrop-blur-lg bg-white/10 dark:bg-white/5 border border-white/20 shadow-xl rounded-2xl px-8 py-10 w-full max-w-md text-white text-center"
        >
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-sm px-3 py-1 rounded bg-white/20 hover:bg-white/30 transition"
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>

          {session ? (
            <>
              <div className="mb-6">
                <h1 className="text-3xl font-semibold mb-2">Welcome 👋</h1>
                <p className="text-lg">{session.user.name}</p>
                <p className="text-sm text-white/70">{session.user.email}</p>
              </div>
              <button
                onClick={() => signOut()}
                className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-300 shadow-md"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-6">Welcome Back</h1>
              <p className="text-white/80 mb-6">Sign in to continue</p>
              <button
                onClick={handleSignIn}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 bg-white text-blue-900 font-semibold py-2 px-4 rounded-lg shadow hover:shadow-lg hover:bg-gray-100 transition duration-300"
              >
                {isLoading ? (
                  <svg
                    className="animate-spin h-5 w-5 text-blue-600"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 488 512"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path fill="#EA4335" d="M488 261.8c0-17.8-1.6-35.1-4.6-51.8H249v98h135c-5.9 31.9-23.6 59-50.2 77.1l81 63.1c47.4-43.8 74.6-108.5 74.6-186.4z" />
                      <path fill="#34A853" d="M249 492c67 0 123.3-22.1 164.4-60.2l-81-63.1c-22.5 15-51.3 23.8-83.4 23.8-64.2 0-118.6-43.3-138-101.6H28.6v63.9C69.9 439.2 153.9 492 249 492z" />
                      <path fill="#4A90E2" d="M111 303.9c-7.5-22.5-7.5-46.9 0-69.4v-63.9H28.6c-23.7 47.4-23.7 103.8 0 151.2L111 303.9z" />
                      <path fill="#FBBC05" d="M249 97.5c35.8 0 67.8 12.3 93 36.3l69.5-69.5C372.3 24.3 317 0 249 0 153.9 0 69.9 52.8 28.6 132.6l82.4 63.9C130.4 140.8 184.8 97.5 249 97.5z" />
                    </svg>
                    Sign in with Google
                  </>
                )}
              </button>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
