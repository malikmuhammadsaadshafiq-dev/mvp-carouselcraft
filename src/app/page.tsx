'use client'

import { useState, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  LayoutDashboard, 
  Settings, 
  Home, 
  LogOut,
  ChevronDown,
  Download,
  Moon,
  Sun,
  TrendingUp,
  FileText,
  Users,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { CarouselCard } from '@/components/CarouselCard'
import { StatsCard } from '@/components/StatsCard'
import { Toast } from '@/components/Toast'
import { SkeletonGrid } from '@/components/SkeletonGrid'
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

export default function CarouselCraft() {
  const [activeTab, setActiveTab] = useState('home')
  const [items, setItems] = useState<Carousel[]>([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Morgan')
  const [showCreateModal, setShowCreateModal] = useState(false)
  
  // Form states
  const [formData, setFormData] = useState({ url: '', title: '' })
  const [formErrors, setFormErrors] = useState<{ url?: string; title?: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem('carouselItems')
    const savedUser = localStorage.getItem('carouselUser')
    const savedDark = localStorage.getItem('carouselDark')
    
    if (saved) {
      setItems(JSON.parse(saved))
    } else {
      // Pre-populate with 12 realistic items
      setItems([
        {
          id: '1',
          title: 'The Future of Remote Work: 2024 Trends and Predictions',
          newsletterUrl: 'https://remote-work-newsletter.com/issue-42',
          status: 'published',
          slides: 8,
          brandColor: '#FF6B6B',
          createdAt: '2024-03-15',
          engagement: { views: 1240, likes: 89, shares: 34 },
          author: 'Sarah Chen'
        },
        {
          id: '2',
          title: '10 SaaS Growth Strategies That Actually Work in 2024',
          newsletterUrl: 'https://saas-growth.com/weekly-89',
          status: 'published',
          slides: 10,
          brandColor: '#4ECDC4',
          createdAt: '2024-03-14',
          engagement: { views: 2156, likes: 156, shares: 67 },
          author: 'Marcus Johnson'
        },
        {
          id: '3',
          title: 'AI Tools for Content Creators: Complete Workflow Guide',
          newsletterUrl: 'https://ai-creators-newsletter.com/ai-tools',
          status: 'scheduled',
          slides: 12,
          brandColor: '#FFE66D',
          createdAt: '2024-03-13',
          engagement: { views: 0, likes: 0, shares: 0 },
          author: 'Emily Rodriguez'
        },
        {
          id: '4',
          title: 'Building a Personal Brand on LinkedIn: Step by Step',
          newsletterUrl: 'https://personalbrand-weekly.com/linkedin-guide',
          status: 'draft',
          slides: 6,
          brandColor: '#FF6B6B',
          createdAt: '2024-03-12',
          engagement: { views: 0, likes: 0, shares: 0 },
          author: 'David Kim'
        },
        {
          id: '5',
          title: 'The Psychology of High-Converting Landing Pages',
          newsletterUrl: 'https://conversion-insights.com/psychology',
          status: 'published',
          slides: 9,
          brandColor: '#95E1D3',
          createdAt: '2024-03-10',
          engagement: { views: 3421, likes: 234, shares: 89 },
          author: 'Lisa Thompson'
        },
        {
          id: '6',
          title: 'Crypto Market Analysis: Q1 2024 Review',
          newsletterUrl: 'https://crypto-daily.com/q1-review',
          status: 'published',
          slides: 7,
          brandColor: '#F38181',
          createdAt: '2024-03-08',
          engagement: { views: 892, likes: 45, shares: 23 },
          author: 'James Wilson'
        },
        {
          id: '7',
          title: 'Sustainable Business Practices for Startups',
          newsletterUrl: 'https://green-business.com/sustainability',
          status: 'scheduled',
          slides: 8,
          brandColor: '#AA96DA',
          createdAt: '2024-03-07',
          engagement: { views: 0, likes: 0, shares: 0 },
          author: 'Nina Patel'
        },
        {
          id: '8',
          title: 'Mastering Twitter/X Threads for B2B Marketing',
          newsletterUrl: 'https://social-media-pro.com/twitter-threads',
          status: 'draft',
          slides: 11,
          brandColor: '#FCBAD3',
          createdAt: '2024-03-05',
          engagement: { views: 0, likes: 0, shares: 0 },
          author: 'Tom Anderson'
        },
        {
          id: '9',
          title: 'The Complete Guide to Newsletter Monetization',
          newsletterUrl: 'https://newsletter-growth.com/monetization',
          status: 'published',
          slides: 14,
          brandColor: '#A8E6CF',
          createdAt: '2024-03-03',
          engagement: { views: 5672, likes: 445, shares: 198 },
          author: 'Rachel Green'
        },
        {
          id: '10',
          title: 'Productivity Hacks for Remote Teams',
          newsletterUrl: 'https://remote-teams.com/productivity',
          status: 'published',
          slides: 6,
          brandColor: '#FFD93D',
          createdAt: '2024-03-01',
          engagement: { views: 1834, likes: 123, shares: 56 },
          author: 'Michael Brown'
        },
        {
          id: '11',
          title: 'Understanding Gen Z Consumer Behavior',
          newsletterUrl: 'https://consumer-insights.com/gen-z',
          status: 'scheduled',
          slides: 9,
          brandColor: '#6BCB77',
          createdAt: '2024-02-28',
          engagement: { views: 0, likes: 0, shares: 0 },
          author: 'Sophie Martinez'
        },
        {
          id: '12',
          title: 'Email Marketing Automation Best Practices',
          newsletterUrl: 'https://email-pros.com/automation',
          status: 'draft',
          slides: 8,
          brandColor: '#4D96FF',
          createdAt: '2024-02-25',
          engagement: { views: 0, likes: 0, shares: 0 },
          author: 'Chris Lee'
        }
      ])
    }
    
    if (savedUser) setUserName(savedUser)
    if (savedDark) setDarkMode(JSON.parse(savedDark))
    
    setTimeout(() => setLoading(false), 800)
  }, [])

  // Persist data
  useEffect(() => {
    localStorage.setItem('carouselItems', JSON.stringify(items))
  }, [items])
  
  useEffect(() => {
    localStorage.setItem('carouselDark', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])
  
  useEffect(() => {
    localStorage.setItem('carouselUser', userName)
  }, [userName])

  const showToastMessage = (message: string) => {
    setToast({ message, id: Date.now() })
  }

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id))
    showToastMessage('Carousel deleted successfully')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errors: { url?: string; title?: string } = {}
    
    if (!formData.url.trim()) {
      errors.url = 'Newsletter URL is required'
    } else if (!formData.url.includes('.')) {
      errors.url = 'Please enter a valid URL'
    }
    
    if (!formData.title.trim()) {
      errors.title = 'Title is required'
    } else if (formData.title.length < 5) {
      errors.title = 'Title must be at least 5 characters'
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    
    setIsSubmitting(true)
    setTimeout(() => {
      const newItem: Carousel = {
        id: Date.now().toString(),
        title: formData.title,
        newsletterUrl: formData.url,
        status: 'draft',
        slides: Math.floor(Math.random() * 6) + 5,
        brandColor: '#FF6B6B',
        createdAt: new Date().toISOString().split('T')[0],
        engagement: { views: 0, likes: 0, shares: 0 },
        author: userName
      }
      setItems([newItem, ...items])
      setFormData({ url: '', title: '' })
      setFormErrors({})
      setIsSubmitting(false)
      setShowCreateModal(false)
      showToastMessage('Carousel created successfully')
    }, 1500)
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    showToastMessage('Data copied to clipboard')
  }

  const filteredItems = items.filter(i => 
    i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.author.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    if (sortBy === 'title') return a.title.localeCompare(b.title)
    if (sortBy === 'status') return a.status.localeCompare(b.status)
    return 0
  })

  // Stats
  const totalItems = items.length
  const publishedCount = items.filter(i => i.status === 'published').length
  const scheduledCount = items.filter(i => i.status === 'scheduled').length
  const draftCount = items.filter(i => i.status === 'draft').length
  const completionRate = totalItems > 0 ? Math.round((publishedCount / totalItems) * 100) : 0
  const totalEngagement = items.reduce((acc, item) => acc + item.engagement.views, 0)

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-[#FFFEF0] dark:bg-gray-900 transition-colors duration-300">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white border-b-4 border-black shadow-[0_4px_0_0_rgba(0,0,0,0.1)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#FF6B6B] border-2 border-black flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="font-black text-xl tracking-tight">CarouselCraft</span>
            </div>
            
            <div className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 font-bold uppercase text-sm transition-all border-2 border-transparent',
                      activeTab === tab.id 
                        ? 'bg-[#FF6B6B] text-white border-black shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]' 
                        : 'hover:bg-gray-100 hover:border-black'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-sm font-medium">
                <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-bold">
                  {userName.charAt(0)}
                </div>
                <span className="hidden lg:inline">{userName}</span>
              </div>
              <button 
                onClick={() => {}}
                className="p-2 hover:bg-gray-100 border-2 border-transparent hover:border-black transition-all"
                aria-label="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile tabs */}
        <div className="md:hidden flex border-t-2 border-black">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1 py-3 text-xs font-bold uppercase border-r-2 border-black last:border-r-0',
                  activeTab === tab.id 
                    ? 'bg-[#FF6B6B] text-white' 
                    : 'bg-white'
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Home Tab */}
        {activeTab === 'home' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 fade-in-up">
              <div>
                <h1 className="font-black mb-2">Your Carousels</h1>
                <p className="text-gray-600 dark:text-gray-400">Transform newsletters into engaging LinkedIn content</p>
              </div>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-3 flex items-center justify-center gap-2 text-white"
              >
                <Plus className="w-5 h-5" />
                Create New
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 fade-in-up delay-100">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search carousels..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border-4 border-black focus:outline-none focus:shadow-[4px_4px_0_0_#FF6B6B] transition-shadow"
                />
              </div>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none w-full sm:w-48 px-4 py-3 bg-white border-4 border-black font-bold uppercase text-sm focus:outline-none focus:shadow-[4px_4px_0_0_#FF6B6B] transition-shadow cursor-pointer"
                >
                  <option value="date">Sort by Date</option>
                  <option value="title">Sort by Title</option>
                  <option value="status">Sort by Status</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            {/* Content */}
            {loading ? (
              <SkeletonGrid />
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-16 fade-in-up">
                <div className="w-24 h-24 bg-white border-4 border-black shadow-[8px_8px_0_0_#000] mx-auto mb-6 flex items-center justify-center">
                  <FileText className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">No carousels found</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {searchQuery ? 'Try adjusting your search terms' : 'Get started by creating your first carousel from a newsletter'}
                </p>
                <button 
                  onClick={() => setShowCreateModal(true)}
                  className="bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-3"
                >
                  Create Your First Carousel
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, index) => (
                  <CarouselCard 
                    key={item.id} 
                    carousel={item} 
                    onDelete={handleDelete}
                    delay={index * 100}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="fade-in-up">
              <h1 className="font-black mb-2">Analytics Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400">Track your content performance and engagement metrics</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard 
                title="Total Carousels" 
                value={totalItems} 
                subtitle={`${publishedCount} published`}
                icon={FileText}
                trend="up"
                trendValue="+12%"
                delay={0}
              />
              <StatsCard 
                title="Completion Rate" 
                value={`${completionRate}%`} 
                subtitle={`${draftCount} drafts pending`}
                icon={CheckCircle}
                trend="up"
                trendValue="+5%"
                delay={100}
              />
              <StatsCard 
                title="Total Views" 
                value={totalEngagement.toLocaleString()} 
                subtitle="Across all published content"
                icon={TrendingUp}
                trend="up"
                trendValue="+28%"
                delay={200}
              />
              <StatsCard 
                title="Scheduled" 
                value={scheduledCount} 
                subtitle="Publishing this week"
                icon={Clock}
                trend="neutral"
                trendValue="0%"
                delay={300}
              />
            </div>

            {/* Status Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 fade-in-up delay-400">
              <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6">
                <h3 className="text-xl font-bold mb-6">Status Breakdown</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold">Published</span>
                      <span className="font-bold">{publishedCount}</span>
                    </div>
                    <div className="h-4 bg-gray-200 border-2 border-black">
                      <div 
                        className="h-full bg-green-400 border-r-2 border-black"
                        style={{ width: `${totalItems > 0 ? (publishedCount / totalItems) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold">Scheduled</span>
                      <span className="font-bold">{scheduledCount}</span>
                    </div>
                    <div className="h-4 bg-gray-200 border-2 border-black">
                      <div 
                        className="h-full bg-amber-400 border-r-2 border-black"
                        style={{ width: `${totalItems > 0 ? (scheduledCount / totalItems) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold">Drafts</span>
                      <span className="font-bold">{draftCount}</span>
                    </div>
                    <div className="h-4 bg-gray-200 border-2 border-black">
                      <div 
                        className="h-full bg-gray-400 border-r-2 border-black"
                        style={{ width: `${totalItems > 0 ? (draftCount / totalItems) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6">
                <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {items.slice(0, 5).map((item, idx) => (
                    <div key={item.id} className="flex items-center gap-3 pb-3 border-b-2 border-gray-100 last:border-0">
                      <div className={cn(
                        'w-2 h-2 border-2 border-black',
                        item.status === 'published' ? 'bg-green-400' : 
                        item.status === 'scheduled' ? 'bg-amber-400' : 'bg-gray-400'
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold truncate text-sm">{item.title}</p>
                        <p className="text-xs text-gray-600">{item.status} • {item.createdAt}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-8 max-w-2xl">
            <div className="fade-in-up">
              <h1 className="font-black mb-2">Settings</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage your account preferences and application settings</p>
            </div>

            <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 fade-in-up delay-100">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Profile Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block font-bold mb-2 text-sm uppercase tracking-wide">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-4 py-3 border-4 border-black focus:outline-none focus:shadow-[4px_4px_0_0_#FF6B6B] transition-shadow"
                    placeholder="e.g., John Doe"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-2 text-sm uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    value="alex.morgan@example.com"
                    disabled
                    className="w-full px-4 py-3 border-4 border-black bg-gray-100 text-gray-500"
                  />
                  <p className="text-xs text-gray-600 mt-2 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    Email verified
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 fade-in-up delay-200">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Preferences
              </h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Dark Mode</h3>
                    <p className="text-sm text-gray-600">Toggle between light and dark themes</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      'w-14 h-8 border-4 border-black relative transition-colors',
                      darkMode ? 'bg-[#FF6B6B]' : 'bg-gray-200'
                    )}
                  >
                    <div className={cn(
                      'absolute top-0.5 w-6 h-6 bg-white border-2 border-black transition-all',
                      darkMode ? 'left-6' : 'left-0.5'
                    )}>
                      {darkMode ? <Moon className="w-3 h-3 m-1" /> : <Sun className="w-3 h-3 m-1" />}
                    </div>
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Email Notifications</h3>
                    <p className="text-sm text-gray-600">Receive updates when carousels are published</p>
                  </div>
                  <button
                    onClick={() => showToastMessage('Notification settings updated')}
                    className="bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-4 py-2 text-sm"
                  >
                    Enabled
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] p-6 fade-in-up delay-300">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Download className="w-5 h-5" />
                Data Management
              </h2>
              <div className="space-y-4">
                <button
                  onClick={handleExportData}
                  className="w-full bg-white border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-3 flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Export All Data
                </button>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to clear all data?')) {
                      setItems([])
                      showToastMessage('All data cleared')
                    }
                  }}
                  className="w-full bg-red-50 border-4 border-red-500 text-red-600 font-bold uppercase shadow-[4px_4px_0_0_#ef4444] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-3 flex items-center justify-center gap-2"
                >
                  <AlertCircle className="w-5 h-5" />
                  Clear All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b-4 border-black">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black">Create New Carousel</h2>
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 border-2 border-transparent hover:border-black transition-all"
                >
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block font-bold mb-2 text-sm uppercase tracking-wide">
                  Newsletter URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => {
                    setFormData({ ...formData, url: e.target.value })
                    if (formErrors.url) setFormErrors({ ...formErrors, url: undefined })
                  }}
                  placeholder="e.g., https://newsletter.com/article"
                  className={cn(
                    'w-full px-4 py-3 border-4 border-black focus:outline-none focus:shadow-[4px_4px_0_0_#FF6B6B] transition-shadow',
                    formErrors.url && 'border-red-500 focus:shadow-[4px_4px_0_0_#ef4444]'
                  )}
                />
                {formErrors.url && (
                  <p className="mt-2 text-red-600 font-bold text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formErrors.url}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-bold mb-2 text-sm uppercase tracking-wide">
                  Carousel Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => {
                    setFormData({ ...formData, title: e.target.value })
                    if (formErrors.title) setFormErrors({ ...formErrors, title: undefined })
                  }}
                  placeholder="e.g., 10 Tips for Better Productivity"
                  className={cn(
                    'w-full px-4 py-3 border-4 border-black focus:outline-none focus:shadow-[4px_4px_0_0_#FF6B6B] transition-shadow',
                    formErrors.title && 'border-red-500 focus:shadow-[4px_4px_0_0_#ef4444]'
                  )}
                />
                {formErrors.title && (
                  <p className="mt-2 text-red-600 font-bold text-sm flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formErrors.title}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t-4 border-gray-100">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#FF6B6B] border-4 border-black font-bold uppercase shadow-[4px_4px_0_0_#000] hover:translate-x-1 hover:-translate-y-1 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all px-6 py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Create Carousel
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <Toast 
          message={toast.message} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}