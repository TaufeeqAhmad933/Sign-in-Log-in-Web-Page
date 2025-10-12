'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      if (!data.user) {
        router.push('/auth')
      } else {
        setUser(data.user)
      }
      setLoading(false)
    }

    getUser()

    // Optional: Watch for auth state changes
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.push('/auth')
    })

    return () => {
      subscription?.subscription.unsubscribe()
    }
  }, [router])

  if (loading) return <p className="text-center mt-20">Loading...</p>

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center w-96">
        <h1 className="text-2xl font-bold text-blue-600 mb-4">Welcome, {user?.email} 🎉</h1>

        <button
          onClick={async () => {
            await supabase.auth.signOut()
            router.push('/auth')
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
