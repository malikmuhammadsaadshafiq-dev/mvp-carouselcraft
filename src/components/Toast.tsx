'use client'

import { CheckCircle, X } from 'lucide-react'
import { useEffect } from 'react'

interface ToastProps {
  message: string
  onClose: () => void
}

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-in">
      <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-4 flex items-center gap-3 min-w-[300px]">
        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
        <p className="font-semibold text-black flex-1">{message}</p>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-gray-100 transition-colors"
          aria-label="Close toast"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}