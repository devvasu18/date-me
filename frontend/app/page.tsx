'use client'

import { useRouter } from 'next/navigation'
import { Heart, Users, MessageCircle, Shield, Sparkles, Star, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push('/discover')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200/40 rounded-full blur-xl animate-bounce" style={{animationDuration: '3s'}}></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-rose-200/40 rounded-full blur-xl animate-bounce" style={{animationDelay: '1s', animationDuration: '4s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-pink-300/30 rounded-full blur-xl animate-bounce" style={{animationDelay: '2s', animationDuration: '5s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-rose-300/40 rounded-full blur-xl animate-pulse"></div>
        
        {/* Floating hearts */}
        <div className="absolute top-20 left-10 animate-float">
          <Heart className="w-8 h-8 text-pink-300 opacity-60" />
        </div>
        <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
          <Heart className="w-6 h-6 text-rose-300 opacity-60" />
        </div>
        <div className="absolute bottom-40 left-20 animate-float" style={{ animationDelay: '4s' }}>
          <Heart className="w-10 h-10 text-pink-200 opacity-40" />
        </div>
        <div className="absolute top-60 right-40 animate-float" style={{ animationDelay: '1s' }}>
          <Heart className="w-4 h-4 text-rose-400 opacity-50" />
        </div>
      </div>

      {/* Date Me Logo - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-pink-200">
          <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
            Date Me
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-16">


        {/* Hero section */}
        <div className="text-center mb-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 max-w-5xl mx-auto shadow-2xl border border-pink-100 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="animate-color-cycle">Date Me ~</span> <span className="text-pink-300 font-normal" style={{fontSize: '2rem'}}>Where Love Stories Begin</span>
        </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connect with amazing people, share your interests, and build meaningful 
              relationships through our intuitive and secure platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-lg px-8 py-4 rounded-2xl flex items-center gap-3 mx-auto group shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Heart className="w-5 h-5" />
                Start Dating Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <Link href="/reviews" className="bg-white/80 backdrop-blur-sm text-gray-700 text-lg px-8 py-4 rounded-2xl flex items-center gap-3 mx-auto group shadow-lg hover:shadow-xl transition-all duration-300 border border-pink-200">
                <Users className="w-5 h-5 text-pink-500" />
                See Success Stories
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Profile Images Section */}
        <div className="mb-20">
          
          {/* Animated Profile Circles */}
          <div className="relative max-w-6xl mx-auto">
            {/* Background circles for depth */}
            <div className="absolute inset-0">
              <div className="absolute top-10 left-20 w-32 h-32 bg-pink-200/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute top-20 right-32 w-24 h-24 bg-rose-200/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>
              <div className="absolute bottom-10 left-1/3 w-28 h-28 bg-pink-300/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>
            </div>
            
            {/* Rotating Profile Carousel */}
            <div className="relative max-w-2xl mx-auto h-64 md:h-80 flex items-center justify-center">
              {/* Center Image */}
              <div className="relative z-20 group cursor-pointer">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 border-4 border-gradient-to-r from-pink-400 to-rose-500">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
                    alt="Center Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=Center&background=ff69b4&color=fff&size=200`
                    }}
                  />
                </div>
                {/* Center sparkle effect */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></div>
              </div>

              {/* Rotating Images Container */}
              <div className="absolute inset-0">
                {/* 8 Surrounding Images */}
                {[
                  { url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', border: 'border-pink-200' },
                  { url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', border: 'border-blue-200' },
                  { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face', border: 'border-pink-200' },
                  { url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', border: 'border-blue-200' },
                  { url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face', border: 'border-pink-200' },
                  { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', border: 'border-blue-200' },
                  { url: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop&crop=face', border: 'border-pink-200' },
                  { url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face', border: 'border-blue-200' }
                ].map((profile, i) => {
                  return (
                    <div
                      key={`profile-${i}`}
                      className="absolute group cursor-pointer"
                      style={{
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        animation: `orbit-${i} 20s linear infinite`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    >
                      <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group-hover:rotate-12 border-4 ${profile.border}`}>
                        <img
                          src={profile.url}
                          alt={`Profile ${i + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = `https://ui-avatars.com/api/?name=User+${i + 1}&background=${profile.border.includes('pink') ? 'ff69b4' : '3b82f6'}&color=fff&size=150`
                          }}
                        />
                      </div>
                      {/* Sparkle effect */}
                      <div className={`absolute -top-2 -right-2 w-3 h-3 ${profile.border.includes('pink') ? 'bg-yellow-300' : 'bg-blue-300'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping`}></div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Floating hearts around profiles */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <div className="absolute top-4 left-8 animate-float">
                <Heart className="w-4 h-4 text-pink-300 opacity-60" />
              </div>
              <div className="absolute top-8 right-12 animate-float" style={{animationDelay: '1s'}}>
                <Heart className="w-3 h-3 text-rose-300 opacity-60" />
              </div>
              <div className="absolute bottom-6 left-16 animate-float" style={{animationDelay: '2s'}}>
                <Heart className="w-5 h-5 text-pink-200 opacity-40" />
              </div>
              <div className="absolute bottom-4 right-8 animate-float" style={{animationDelay: '3s'}}>
                <Heart className="w-4 h-4 text-rose-400 opacity-50" />
              </div>
              <div className="absolute top-1/2 left-4 animate-float" style={{animationDelay: '4s'}}>
                <Heart className="w-3 h-3 text-pink-400 opacity-60" />
              </div>
              <div className="absolute top-1/3 right-4 animate-float" style={{animationDelay: '5s'}}>
                <Heart className="w-4 h-4 text-rose-300 opacity-50" />
              </div>
            </div>
          </div>
          

        </div>

        {/* Success Stories Section */}
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Success Stories</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Couple 1 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                    M
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Sarah & Mike</h4>
                  <p className="text-sm text-gray-600">Married 2 years</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"We met on Date Me and it was love at first chat! Now we're happily married with a beautiful baby girl."</p>
              <div className="flex text-yellow-400 mt-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>

            {/* Couple 2 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    E
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                    J
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Emma & James</h4>
                  <p className="text-sm text-gray-600">Together 1 year</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"The best dating app I've ever used! Found my soulmate within a week. Highly recommend!"</p>
              <div className="flex text-yellow-400 mt-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>

            {/* Couple 3 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    L
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    D
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Lisa & David</h4>
                  <p className="text-sm text-gray-600">Engaged 6 months</p>
                </div>
              </div>
              <p className="text-gray-600 italic">"Amazing platform! We're getting married next month. Thank you Date Me for bringing us together!"</p>
              <div className="flex text-yellow-400 mt-3">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Date Me - Image Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">Why Choose Date Me?</h2>
          <div className="max-w-4xl mx-auto">
            <img 
              src="/images/why-choose-datehub.png" 
              alt="Why Choose Date Me - Features"
              className="w-full h-auto rounded-2xl shadow-2xl"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling.style.display = 'block';
              }}
            />
            {/* Fallback content if image doesn't load */}
            <div className="hidden bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-12 border-2 border-pink-200">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-pink-300">
                    <Users className="w-10 h-10 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">100% Real Users</h3>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-pink-300">
                    <MessageCircle className="w-10 h-10 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">24/7 Support</h3>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-pink-300">
                    <Shield className="w-10 h-10 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Privacy Protection</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How Date Me Works - Image Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">How Date Me Works?</h2>
          <div className="max-w-4xl mx-auto">
            <img 
              src="/images/how-datehub-works.png" 
              alt="How Date Me Works - Process"
              className="w-full h-auto rounded-2xl shadow-2xl"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling.style.display = 'block';
              }}
            />
            {/* Fallback content if image doesn't load */}
            <div className="hidden bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-12 border-2 border-rose-200">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-rose-300">
                    <MessageCircle className="w-10 h-10 text-rose-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Chat Free</h3>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-rose-300">
                    <Users className="w-10 h-10 text-rose-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Nearby Users</h3>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-rose-300">
                    <Shield className="w-10 h-10 text-rose-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Best Match Guarantee</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Features - Third Image Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">Premium Features</h2>
          <div className="max-w-4xl mx-auto">
            <img 
              src="/images/premium-features.png" 
              alt="Premium Features - Date Me"
              className="w-full h-auto rounded-2xl shadow-2xl"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling.style.display = 'block';
              }}
            />
            {/* Fallback content if image doesn't load */}
            <div className="hidden bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-12 border-2 border-purple-200">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-purple-300">
                    <Shield className="w-10 h-10 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Verified Profiles</h3>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-purple-300">
                    <MessageCircle className="w-10 h-10 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">First Date Ideas</h3>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border-4 border-purple-300">
                    <Users className="w-10 h-10 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Photo Verification</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features section */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="card p-8 text-center bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border-4 border-pink-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">100% Real Users</h3>
            <p className="text-gray-600 leading-relaxed">
              Browse through verified profiles of genuine people in your area. 
              No fake accounts, just real connections waiting to happen.
            </p>
          </div>

          <div className="card p-8 text-center bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border-4 border-pink-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">24/7 Support</h3>
            <p className="text-gray-600 leading-relaxed">
              Our dedicated support team is always here to help. 
              Get assistance anytime, anywhere with our round-the-clock service.
            </p>
          </div>

          <div className="card p-8 text-center bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border-4 border-pink-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Privacy Protection</h3>
            <p className="text-gray-600 leading-relaxed">
              Your privacy and safety are our top priorities. 
              Advanced security measures protect your personal information.
            </p>
          </div>
        </div>

        {/* CTA section */}
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 max-w-3xl mx-auto shadow-2xl border border-pink-100">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Ready to Find Your Perfect Match?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of singles who have found love on Date Me. 
              Your perfect match is just one click away!
            </p>
            <button 
              onClick={handleGetStarted}
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-lg px-8 py-4 rounded-2xl flex items-center gap-3 mx-auto group shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <Heart className="w-5 h-5" />
              Start Your Love Story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}