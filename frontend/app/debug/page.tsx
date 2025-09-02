'use client'

import { useState } from 'react'
import { authApi } from '@/lib/api'

export default function DebugPage() {
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const testSignup = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      console.log('Testing signup API...')
      
      const userData = {
        name: "Debug Test User",
        email: `debug${Date.now()}@example.com`,
        password: "password123",
        age: 25,
        bio: "Debug test bio",
        location: "Debug City",
        interests: []
      }
      
      console.log('Sending data:', userData)
      
      const response = await authApi.registerSimple(userData)
      
      console.log('Success! Response:', response)
      setResult(response.data)
      
    } catch (err: any) {
      console.error('Error details:', {
        error: err,
        message: err.message,
        response: err.response,
        status: err.response?.status,
        data: err.response?.data
      })
      setError({
        message: err.message,
        status: err.response?.status,
        data: err.response?.data
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">API Debug Page</h1>
        
        <button
          onClick={testSignup}
          disabled={loading}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? 'Testing...' : 'Test Signup API'}
        </button>

        {result && (
          <div className="mt-8 p-4 bg-green-100 border border-green-400 rounded-lg">
            <h2 className="text-lg font-semibold text-green-800 mb-2">Success!</h2>
            <pre className="text-sm text-green-700 overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-100 border border-red-400 rounded-lg">
            <h2 className="text-lg font-semibold text-red-800 mb-2">Error!</h2>
            <div className="text-sm text-red-700">
              <p><strong>Message:</strong> {error.message}</p>
              <p><strong>Status:</strong> {error.status}</p>
              <p><strong>Data:</strong></p>
              <pre className="overflow-auto">
                {JSON.stringify(error.data, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
