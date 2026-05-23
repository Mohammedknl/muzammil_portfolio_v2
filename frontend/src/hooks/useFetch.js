// ═══════════════════════════════════════════
// src/hooks/useFetch.js
// Reusable hook for API data fetching
// ═══════════════════════════════════════════

import { useState, useEffect } from 'react'

// Custom Hook = Reusable logic with state
// Starts with "use" by convention

// Usage example:
// const { data, loading, error } = useFetch(getProfile)

function useFetch(fetchFunction, params = null) {

  // State variables
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    // Flag to prevent state update if
    // component unmounts before fetch completes
    let cancelled = false

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Call the API function passed in
        const response = params
          ? await fetchFunction(params)
          : await fetchFunction()

        // Only update state if not cancelled
        if (!cancelled) {
          setData(response.data)
        }

      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.error ||
            err.message ||
            'Something went wrong'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    // Cleanup function
    return () => {
      cancelled = true
    }
  }, [params])
  // Re-run when params change

  return { data, loading, error }
}

export default useFetch