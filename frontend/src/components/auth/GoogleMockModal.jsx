import React from 'react'

const ACCOUNTS = [
  { name: 'Google Tester', email: 'tester@gmail.com', avatar: 'GT' },
  { name: 'S. Sheeren', email: 'sheeren.s@hexaware.com', avatar: 'SS' },
  { name: 'Dev Guest', email: 'guest.dev@gmail.com', avatar: 'DG' },
]

export default function GoogleMockModal({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-[360px] rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8 pb-6 flex flex-col items-center">
          {/* Google Logo */}
          <div className="flex items-center gap-1 mb-4 select-none">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="font-semibold text-xl text-gray-700 tracking-tight">Google</span>
          </div>
          
          <h2 className="text-2xl font-normal text-[#202124] mb-2">Choose an account</h2>
          <p className="text-[#3c4043] text-sm text-center mb-6">
            to continue to <span className="font-medium">Hexaware Lumino</span>
          </p>

          <div className="w-full flex flex-col border-t border-gray-200">
            {ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                onClick={() => onSelect(acc)}
                className="flex items-center gap-3 w-full p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 group"
              >
                <div className="size-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold group-hover:opacity-90">
                  {acc.avatar}
                </div>
                <div className="flex-1 text-left overflow-hidden">
                  <p className="text-sm font-medium text-[#3c4043] truncate">{acc.name}</p>
                  <p className="text-xs text-[#70757a] truncate">{acc.email}</p>
                </div>
              </button>
            ))}
            
            <button className="flex items-center gap-3 w-full p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">
              <div className="size-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>
                </svg>
              </div>
              <p className="text-sm font-medium text-[#3c4043]">Use another account</p>
            </button>
          </div>
        </div>

        <div className="px-8 py-4 bg-gray-50 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500 justify-start">
          <span>English (United States)</span>
          <div className="flex gap-4 ml-auto">
            <span className="hover:underline cursor-pointer">Help</span>
            <span className="hover:underline cursor-pointer">Privacy</span>
            <span className="hover:underline cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
      
      {/* Close button for fallback */}
      <button 
        onClick={onClose}
        className="fixed top-6 right-6 text-white/50 hover:text-white"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </div>
  )
}
