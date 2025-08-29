import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JACBS - Journal of Advanced Computation and Business Studies',
  description: 'A premier academic journal bridging computation and business studies. Coming soon.',
  keywords: 'computation, business studies, academic journal, research, technology, business',
  openGraph: {
    title: 'JACBS - Journal of Advanced Computation and Business Studies',
    description: 'A premier academic journal bridging computation and business studies. Coming soon.',
    type: 'website',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234A90E2' fill-opacity='0.1'%3E%3Ccircle cx='6' cy='6' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      ></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo/Icon */}
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L3 7v10c0 5.55 3.84 9.739 9 9.739s9-4.189 9-9.739V7l-9-5zM12 4.84L18.6 8.52v8.48c0 3.64-2.51 6.35-6.6 6.35s-6.6-2.71-6.6-6.35V8.52L12 4.84z"/>
                <path d="M12 7L8.5 9v6L12 17l3.5-2V9L12 7z"/>
              </svg>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
            Journal of Advanced
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Computation & Business Studies
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 mb-6 max-w-3xl mx-auto leading-relaxed">
            Bridging the gap between cutting-edge computational research and innovative business solutions
          </p>

          {/* Coming Soon Badge */}
          <div className="inline-flex items-center px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mb-8">
            <span className="text-white font-semibold text-base">Coming Soon</span>
            <div className="ml-3 flex space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-white text-base font-semibold mb-2">Peer-Reviewed Excellence</h3>
              <p className="text-slate-300 text-sm">Rigorous peer review process ensuring the highest quality research</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 className="text-white text-base font-semibold mb-2">Cutting-Edge Research</h3>
              <p className="text-slate-300 text-sm">Latest developments in computational methods and business applications</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <h3 className="text-white text-base font-semibold mb-2">Global Community</h3>
              <p className="text-slate-300 text-sm">Connecting researchers and practitioners worldwide</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="absolute bottom-4 left-0 right-0 py-2 text-center">
          <p className="text-slate-400 text-sm">
            © 2025 Journal of Advanced Computation and Business Studies. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
