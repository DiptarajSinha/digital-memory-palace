"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Palace from '@/components/Palace';

export default function Home() {
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      {/* Hero Section - Responsive Padding */}
      <section className="relative h-[70vh] md:h-[85vh] flex items-center px-6 md:px-12 lg:px-20 pt-20">
        <div className="z-10 max-w-3xl">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="text-[#E50914] font-black tracking-[0.3em] text-sm md:text-base">MIND PALACE ORIGINAL</span>
            <h1 className="text-5xl md:text-8xl font-black uppercase italic leading-none mb-6">Digital<br/>Visions</h1>
            <p className="text-base md:text-xl text-gray-300 mb-8 max-w-md">
              Navigate your memories in a cinematic 3D space. Built for the modern mind.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-white text-black px-6 md:px-10 py-3 rounded-md font-bold hover:bg-white/90 transition-all active:scale-95">
                <span>▶</span> Play Experience
              </button>
              <button className="bg-gray-500/30 backdrop-blur-md text-white px-6 md:px-10 py-3 rounded-md font-bold hover:bg-gray-500/50 transition-all">
                ⓘ More Info
              </button>
            </div>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/40 to-transparent z-0" />
      </section>

      {/* 3D Visualizer Section */}
      <section className="px-6 md:px-12 lg:px-20 py-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-1 h-8 bg-[#E50914] inline-block" />
          Browse Your Mind
        </h2>
        <Palace setSelectedMemory={setSelectedMemory} />
      </section>

      {/* Netflix-style Overlay Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-[#181818] w-full max-w-2xl rounded-xl overflow-hidden relative shadow-2xl shadow-red-500/10"
            >
              <button 
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/20"
              >✕</button>
              <div className="h-64 bg-gradient-to-t from-[#181818] to-[#E50914]/40 flex items-end p-8">
                <h3 className="text-4xl font-bold">{selectedMemory}</h3>
              </div>
              <div className="p-8">
                <p className="text-gray-400 leading-relaxed mb-6">
                  Detailed notes and spatial data for <strong>{selectedMemory}</strong>. 
                  This memory was created on December 2025 and is pinned to your central palace hub.
                </p>
                <button className="w-full bg-white text-black py-3 rounded font-bold uppercase tracking-wider">Expand Details</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}