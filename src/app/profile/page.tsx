"use client";

import { useNillion } from "@/hooks/useNillion";
import { useProfile } from "@/hooks/useProfile";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { state, logout } = useNillion();
  const { profile, collections, queries, isLoading, isError, error } = useProfile();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black">
        {/* Header */}
        <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Profile
                </h1>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Builder Dashboard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/")}
                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white text-sm font-medium rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - User Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Welcome Card */}
              <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                      Welcome back! 👋
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      Here's your Nillion builder profile
                    </p>
                  </div>
                  <div className="px-3 py-1 bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-full">
                    <span className="text-xs font-semibold text-green-700 dark:text-green-400">
                      Active
                    </span>
                  </div>
                </div>

                {/* User Details */}
                <div className="space-y-4">
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                    <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-2">
                      Wallet Address
                    </label>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-mono text-zinc-900 dark:text-white break-all flex-1">
                        {state.wallets.metaMaskAddress}
                      </p>
                      <button
                        onClick={() => navigator.clipboard.writeText(state.wallets.metaMaskAddress || "")}
                        className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                        title="Copy address"
                      >
                        <svg
                          className="w-4 h-4 text-zinc-600 dark:text-zinc-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                    <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-2">
                      Decentralized Identity (DID)
                    </label>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-mono text-zinc-900 dark:text-white break-all flex-1">
                        {state.did}
                      </p>
                      <button
                        onClick={() => navigator.clipboard.writeText(state.did || "")}
                        className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                        title="Copy DID"
                      >
                        <svg
                          className="w-4 h-4 text-zinc-600 dark:text-zinc-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Builder Profile */}
              <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-8">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
                  Builder Profile
                </h3>

                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  </div>
                ) : isError ? (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400">
                      Failed to load profile: {error instanceof Error ? error.message : "Unknown error"}
                    </p>
                  </div>
                ) : profile ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {collections.length}
                        </div>
                        <div className="text-sm text-blue-700 dark:text-blue-300">
                          Collections
                        </div>
                      </div>

                      <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          {queries.length}
                        </div>
                        <div className="text-sm text-purple-700 dark:text-purple-300">
                          Queries
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                      <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-2">
                        Builder Name
                      </label>
                      <p className="text-sm text-zinc-900 dark:text-white">
                        {profile.name || "Demo Builder"}
                      </p>
                    </div>

                    <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                      <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-2">
                        Profile ID
                      </label>
                      <p className="text-sm font-mono text-zinc-900 dark:text-white break-all">
                        {profile._id}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                        <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-2">
                          Created
                        </label>
                        <p className="text-sm text-zinc-900 dark:text-white">
                          {new Date(profile._created).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                        <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase mb-2">
                          Last Updated
                        </label>
                        <p className="text-sm text-zinc-900 dark:text-white">
                          {new Date(profile._updated).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    No profile data available
                  </p>
                )}
              </div>
            </div>

            {/* Right Column - Quick Actions */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-6">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      Status
                    </span>
                    <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                      Connected
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      Network
                    </span>
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                      Testnet
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      Subscription
                    </span>
                    <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-6">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <button className="w-full p-3 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg text-left transition-colors">
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-blue-600 dark:text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                        Create Collection
                      </span>
                    </div>
                  </button>

                  <button className="w-full p-3 bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/20 dark:hover:bg-purple-900/30 border border-purple-200 dark:border-purple-800 rounded-lg text-left transition-colors">
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-purple-600 dark:text-purple-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                      <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                        View Collections
                      </span>
                    </div>
                  </button>

                  <button className="w-full p-3 bg-green-50 hover:bg-green-100 dark:bg-green-900/20 dark:hover:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg text-left transition-colors">
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-green-600 dark:text-green-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243-4.242 3 3 0 00-4.243 4.242z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-green-700 dark:text-green-300">
                        Query Data
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Help Card */}
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Need Help?</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Check out our documentation to learn more about building on Nillion.
                </p>
                <button className="w-full py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-sm font-medium transition-colors">
                  View Documentation
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

