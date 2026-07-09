import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui'
import { 
  SparklesIcon, 
  HeartIcon, 
  CameraIcon, 
  UsersIcon, 
  ZapIcon, 
  LockIcon,
  SunIcon,
  MoonIcon,
  PlayIcon,
  ChevronRightIcon
} from '../components/ui/Icons'

export default function Landing() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    if (localStorage.theme === 'dark') return true
    if (!('theme' in localStorage) && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return true
    return false
  })

  useEffect(() => {
    const html = document.documentElement
    if (dark) html.classList.add('dark')
    else html.classList.remove('dark')
    localStorage.theme = dark ? 'dark' : 'light'
  }, [dark])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Gradient mesh background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-glow-primary">
              <span className="text-white text-xl font-bold">V</span>
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              Vibely
            </span>
          </Link>

          {/* Nav Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(d => !d)}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {dark ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
            <Link
              to="/login"
              className="hidden sm:block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium px-4 py-2 transition-colors"
            >
              Sign in
            </Link>
            <Link to="/signup">
              <Button variant="gradient" size="md">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 animate-fade-in-down">
          <SparklesIcon className="w-4 h-4" />
          <span>Now with AI-powered content discovery</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight leading-tight animate-fade-in">
          Create. Connect.
          <br />
          <span className="gradient-text">Inspire.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in">
          Join the next generation social platform where creators thrive.
          Share your story, build your community, and make an impact.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
          <Link to="/signup">
            <Button variant="gradient" size="xl" className="min-w-[200px] shadow-xl">
              Start Creating Free
            </Button>
          </Link>
          <button className="flex items-center gap-2 px-6 py-3 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors group">
            <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <PlayIcon className="w-4 h-4 text-primary-600" />
            </div>
            <span>Watch Demo</span>
          </button>
        </div>

        {/* Social Proof */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`https://i.pravatar.cc/40?img=${i + 10}`}
                alt=""
                className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-900"
              />
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span>
              <strong className="text-gray-900 dark:text-white">50K+</strong> creators
            </span>
            <span className="hidden sm:block">•</span>
            <span>
              <strong className="text-gray-900 dark:text-white">1M+</strong> posts shared
            </span>
          </div>
        </div>
      </header>

      {/* Phone Mockup Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative mx-auto max-w-xs sm:max-w-sm">
          {/* Phone Frame */}
          <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl" />
            <div className="relative bg-gray-950 rounded-[2.5rem] overflow-hidden aspect-[9/19.5]">
              {/* Mock App Screen */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-950">
                {/* Status Bar */}
                <div className="flex items-center justify-between px-6 pt-3 text-white text-xs">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2.5 border border-white rounded-sm">
                      <div className="w-2.5 h-full bg-white rounded-sm" />
                    </div>
                  </div>
                </div>
                {/* Header */}
                <div className="px-4 pt-2 pb-3">
                  <span className="text-white text-lg font-bold">Vibely</span>
                </div>
                {/* Stories */}
                <div className="flex gap-3 px-4 pb-4 overflow-hidden">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div className="w-14 h-14 rounded-full bg-gradient-story p-0.5">
                        <div className="w-full h-full rounded-full bg-gray-900 p-0.5">
                          <img
                            src={`https://i.pravatar.cc/56?img=${i + 20}`}
                            alt=""
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                      </div>
                      <span className="text-white text-[10px]">
                        {i === 1 ? 'Your story' : `User ${i}`}
                      </span>
                    </div>
                  ))}
                </div>
                {/* Post */}
                <div className="bg-gray-900/50 border-t border-gray-800">
                  <div className="flex items-center gap-3 p-3">
                    <img
                      src="https://i.pravatar.cc/32?img=33"
                      alt=""
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <span className="text-white text-sm font-medium">sarah_creates</span>
                      <span className="text-gray-400 text-xs block">2h ago</span>
                    </div>
                  </div>
                  <div className="aspect-square bg-gradient-to-br from-primary-500 to-secondary-500" />
                  <div className="p-3 flex gap-4">
                    <HeartIcon className="w-6 h-6 text-white" />
                    <span className="text-gray-400 text-sm">2,847 likes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Floating Elements */}
          <div className="absolute -right-8 top-1/4 bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-xl animate-bounce-soft">
            <div className="flex items-center gap-2">
              <HeartIcon className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">+128</span>
            </div>
          </div>
          <div className="absolute -left-8 top-1/2 bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-xl animate-bounce-soft" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center gap-2">
              <UsersIcon className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">+52</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Built for creators, by creators
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to grow your audience and monetize your content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <CameraIcon className="w-6 h-6" />,
              title: 'Powerful Creator Tools',
              description: 'Edit, enhance, and publish stunning content with our built-in suite of professional tools.',
              gradient: 'from-primary-500 to-primary-600',
            },
            {
              icon: <UsersIcon className="w-6 h-6" />,
              title: 'Authentic Connections',
              description: 'Build real relationships with an engaged community that shares your passions.',
              gradient: 'from-secondary-500 to-secondary-600',
            },
            {
              icon: <ZapIcon className="w-6 h-6" />,
              title: 'Smart Discovery',
              description: 'AI-powered recommendations help your content reach the right audience at the right time.',
              gradient: 'from-accent-500 to-accent-600',
            },
            {
              icon: <SparklesIcon className="w-6 h-6" />,
              title: 'Premium Experience',
              description: 'Enjoy an ad-light, distraction-free environment focused on what matters: your content.',
              gradient: 'from-purple-500 to-purple-600',
            },
            {
              icon: <HeartIcon className="w-6 h-6" />,
              title: 'Engagement Analytics',
              description: 'Deep insights into your audience behavior help you optimize and grow faster.',
              gradient: 'from-pink-500 to-pink-600',
            },
            {
              icon: <LockIcon className="w-6 h-6" />,
              title: 'Privacy First',
              description: 'Your data belongs to you. We never sell your information to third parties.',
              gradient: 'from-green-500 to-green-600',
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="group relative bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-300 hover:shadow-soft-lg"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative bg-gradient-to-br from-primary-600 to-secondary-600 rounded-3xl p-8 sm:p-12 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to start your journey?
            </h2>
            <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">
              Join thousands of creators who are already building their audience on Vibely.
            </p>
            <Link to="/signup">
              <Button variant="secondary" size="xl" className="bg-white text-primary-600 hover:bg-gray-100">
                Create Your Account
                <ChevronRightIcon className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">V</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">Vibely</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Help</a>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © 2026 Vibely. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
