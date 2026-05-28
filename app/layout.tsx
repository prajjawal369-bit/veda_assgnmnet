'use client';

import './globals.css';
import React from 'react';
import { useAssignmentStore } from '../app-store/useAssignmentStore';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { setView, currentView, resetStore } = useAssignmentStore();

  return (
    <html lang="en">
      <body className="bg-gray-50 font-sans text-gray-900 antialiased">
        <div className="flex h-screen w-screen overflow-hidden">
          
          {/* LEFT SIDEBAR */}
          <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between shrink-0">
            <div className="p-6 space-y-8">
              {/* Logo */}
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => { resetStore(); setView('LIST'); }}>
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">V</div>
                <span className="text-xl font-bold tracking-tight text-gray-900">Veda<span className="text-orange-600">AI</span></span>
              </div>

              {/* Create Assignment Button */}
              <button 
                onClick={() => { resetStore(); setView('CREATE'); }}
                className="w-full bg-[#2D3139] text-white py-3 px-4 rounded-xl font-medium text-sm shadow-sm flex items-center justify-center space-x-2 border border-gray-700 hover:bg-black transition-colors"
              >
                <span>✦</span> <span>Create Assignment</span>
              </button>

              {/* Navigation Tabs */}
              <nav className="space-y-1">
                <div onClick={() => setView('LIST')} className="flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-gray-500 rounded-xl hover:bg-gray-50 cursor-pointer">
                  <span>🏠</span> <span>Home</span>
                </div>
                <div className="flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-gray-500 rounded-xl hover:bg-gray-50 cursor-pointer">
                  <span>👥</span> <span>My Groups</span>
                </div>
                
                {/* Active Link Highlighting */}
                <div 
                  onClick={() => setView('LIST')} 
                  className={`flex items-center justify-between px-4 py-2.5 text-sm rounded-xl cursor-pointer ${currentView === 'LIST' ? 'font-semibold text-indigo-600 bg-indigo-50/50' : 'font-medium text-gray-500 hover:bg-gray-50'}`}
                >
                  <div className="flex items-center space-x-3"><span>📄</span> <span>Assignments</span></div>
                  <span className="bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">10</span>
                </div>
                
                <div className="flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-gray-500 rounded-xl hover:bg-gray-50 cursor-pointer">
                  <span>🧰</span> <span>AI Teacher's Toolkit</span>
                </div>
                <div className="flex items-center space-x-3 px-4 py-2.5 text-sm font-medium text-gray-500 rounded-xl hover:bg-gray-50 cursor-pointer">
                  <span>📚</span> <span>My Library</span>
                </div>
              </nav>
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50/50 m-4 rounded-2xl flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center font-bold text-amber-800">🏫</div>
              <div className="truncate">
                <p className="text-xs font-bold text-gray-900 truncate">Delhi Public School</p>
                <p className="text-[10px] text-gray-500 truncate">Bokaro Steel City</p>
              </div>
            </div>
          </aside>

          {/* RIGHT SIDE MAIN VIEW AREA */}
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
              <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
                <span className="cursor-pointer" onClick={() => setView('LIST')}>←</span> 
                <span className="hover:underline cursor-pointer" onClick={() => setView('LIST')}>Assignment</span>
                {currentView === 'CREATE' && <span className="text-gray-400"> / Create</span>}
              </div>
              <div className="flex items-center space-x-4">
                <button className="relative p-1.5 text-gray-400 hover:text-gray-600">
                  🔔<span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
                </button>
                {/* Changes made here: John Doe changed to Sarvesh Gupta (SG) */}
                <div className="flex items-center space-x-2 border-l border-gray-200 pl-4">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center font-bold text-xs text-orange-700">SG</div>
                  <span className="text-xs font-bold text-gray-700">Sarvesh Gupta</span>
                  <span className="text-xs text-gray-400">▼</span>
                </div>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto bg-[#F9FAFB]">
              {children}
            </main>
          </div>

        </div>
      </body>
    </html>
  );
}