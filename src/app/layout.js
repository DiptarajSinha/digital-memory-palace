// src/app/layout.js
import './globals.css'

export const metadata = {
  title: 'Digital Memory Palace',
  description: 'Organize your mind in 3D',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#141414] text-white antialiased">
        <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-gradient-to-b from-black/80 to-transparent p-6 px-12">
          <div className="text-2xl font-bold tracking-tighter text-[#E50914]">
            MEMORY PALACE
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <button className="hover:text-gray-300">Rooms</button>
            <button className="hover:text-gray-300">Vault</button>
            <button className="hover:text-gray-300">Explore</button>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}