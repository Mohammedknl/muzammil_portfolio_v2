// ═══════════════════════════════════════════
// src/components/LoadingSpinner.jsx
// Shows while API data is loading
// ═══════════════════════════════════════════

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center
                    justify-center min-h-screen
                    bg-slate-900">

      {/* Spinning circle */}
      <div className="relative w-16 h-16 mb-6">

        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full
                        border-4 border-slate-700">
        </div>

        {/* Spinning gradient ring */}
        <div className="absolute inset-0 rounded-full
                        border-4 border-transparent
                        border-t-blue-500
                        border-r-purple-500
                        animate-spin">
        </div>

        {/* Center dot */}
        <div className="absolute inset-0 flex
                        items-center justify-center">
          <div className="w-3 h-3 rounded-full
                          bg-gradient-to-r
                          from-blue-500 to-purple-500">
          </div>
        </div>

      </div>

      {/* Message */}
      <p className="text-slate-400 text-sm
                    font-medium animate-pulse">
        {message}
      </p>
    </div>
  )
}

export default LoadingSpinner