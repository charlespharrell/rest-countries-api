'use client'

import { useRouter } from 'next/navigation'
import { useTheme } from '@/context/ThemeContext'

export default function BackButton() {
  const router = useRouter()
  const { isDark } = useTheme()

  return (
    <button
      onClick={() => router.back()}
      className={`
        px-6 py-2 rounded shadow
        flex items-center gap-2
       ${isDark ? 'bg-[hsl(0,0%,97%)] text-[hsl(200,15%,8%)]':'bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]'}
      `}
    >
      ← Back
    </button>
  )
}
