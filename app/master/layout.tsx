'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { subscribeToPush, requestNotificationPermission } from '@/lib/pushClient'

export default function MasterLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        router.push('/login')
      } else {
        setLoading(false)
        // Подписка на пуши (один раз)
        const pushSubscribed = localStorage.getItem('push_subscribed')
        if (!pushSubscribed) {
          const permission = await requestNotificationPermission()
          if (permission === 'granted') {
            await subscribeToPush()
            localStorage.setItem('push_subscribed', 'true')
          }
        }
      }
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">MasterBase</div>
          <div className="text-gray-500">Проверка авторизации...</div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}