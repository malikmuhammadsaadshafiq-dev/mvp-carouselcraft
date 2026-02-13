'use client'

import { FileText, Calendar, Eye, Heart, Share2, Trash2, Edit3 } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Carousel {
  id: string
  title: string
  newsletterUrl: string
  status: 'draft' | 'published' | 'scheduled'
  slides: number
  brandColor: string
  createdAt: string
  engagement: {
    views: number
    likes: number
    shares: number
  }
  author: string
}

interface CarouselCardProps {
  carousel: Carousel
  onDelete: (id: string) => void
  delay?: number
}

export function CarouselCard({ carousel, onDelete, delay = 0 }: CarouselCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => {
      onDelete(carousel.id)
    }, 300)
  }

  const statusColors = {
    draft: 'bg-gray-200 text-gray-800',
    published: 'bg-green-200 text-green-800',
    scheduled: 'bg-amber-200 text-amber-800',
  }

  return (
    <div 
      className={cn(
        'bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 transition-all duration-200',
        isHovered && 'shadow-[12px_12px_0_0_#000] -translate-y-1',
        isDeleting && 'animate-fade-out opacity-0'
      )}
      style={{ 
        animationDelay: `${delay}ms`,
        borderLeft: `4px solid ${carousel.brandColor}` 
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full border-2 border-black"
            style={{ backgroundColor: carousel.brandColor }}
          />
          <span className={cn('text-xs font-bold uppercase px-2 py-1 border-2 border-black', statusColors[carousel.status])}>
            {carousel.status}
          </span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {}}
            className="p-2 hover:bg-gray-100 border-2 border-transparent hover:border-black transition-all"
            aria-label="Edit carousel"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button 
            onClick={handleDelete}
            className="p-2 hover:bg-red-50 border-2 border-transparent hover:border-red-500 hover:text-red-500 transition-all"
            aria-label="Delete carousel"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-2 line-clamp-2 leading-tight">{carousel.title}</h3>
      
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
        <FileText className="w-4 h-4" />
        <span>{carousel.slides} slides</span>
        <span className="mx-1">•</span>
        <Calendar className="w-4 h-4" />
        <span>{new Date(carousel.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>

      {carousel.status === 'published' && (
        <div className="grid grid-cols-3 gap-2 pt-4 border-t-2 border-gray-100">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-600 mb-1">
              <Eye className="w-3 h-3" />
              Views
            </div>
            <p className="font-bold text-lg">{carousel.engagement.views.toLocaleString()}</p>
          </div>
          <div className="text-center border-x-2 border-gray-100">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-600 mb-1">
              <Heart className="w-3 h-3" />
              Likes
            </div>
            <p className="font-bold text-lg">{carousel.engagement.likes.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-600 mb-1">
              <Share2 className="w-3 h-3" />
              Shares
            </div>
            <p className="font-bold text-lg">{carousel.engagement.shares.toLocaleString()}</p>
          </div>
        </div>
      )}

      {carousel.status === 'scheduled' && (
        <div className="pt-4 border-t-2 border-gray-100">
          <p className="text-sm font-medium text-amber-600 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Scheduled for tomorrow at 9:00 AM
          </p>
        </div>
      )}

      {carousel.status === 'draft' && (
        <div className="pt-4 border-t-2 border-gray-100">
          <button className="w-full bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all py-2 text-sm">
            Continue Editing
          </button>
        </div>
      )}
    </div>
  )
}