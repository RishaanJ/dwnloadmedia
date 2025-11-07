"use client";
import { useState, useEffect } from 'react'
import styles from './page.module.css'


export default function OtherPage() {
    const [position, setPosition] = useState(0)

    useEffect(() => {
        const animate = () => {
            setPosition((prev) => (prev - 1) % window.innerWidth)
            requestAnimationFrame(animate)
        }
        requestAnimationFrame(animate)
    }, [])

    return (
        <div className="min-h-screen bg-black text-white p-4">
            {/* Grungy container */}
            <div className="max-w-4xl mx-auto my-8 p-6 border border-gray-700 bg-zinc-900 rounded-lg shadow-lg" 
                     style={{ 
                         backgroundImage: 'url("/noise.png")',
                         backgroundBlendMode: 'multiply'
                     }}>
                
                {/* First Marquee */}
                <div className="overflow-hidden my-8 border-y border-gray-700 py-4">
                    <div className="whitespace-nowrap text-4xl font-bold"
                             style={{ transform: `translateX(${position}px)` }}>
                        ZINES COMING SOON • ZINES COMING SOON • ZINES COMING SOON •&nbsp;
                    </div>
                </div>

                {/* Second Marquee */}
                <div className="overflow-hidden my-8 border-y border-gray-700 py-4">
                    <div className="whitespace-nowrap text-4xl font-bold"
                             style={{ transform: `translateX(${position}px)` }}>
                        PRINTS COMING SOON • PRINTS COMING SOON • PRINTS COMING SOON •&nbsp;
                    </div>
                </div>

                {/* YouTube Channel Badge */}
                <div className="mt-16 flex justify-center">
                    <a href="https://www.youtube.com/@dwnloadmedia" 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="inline-flex items-center px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors">
                        <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        Subscribe to DWNLOAD
                    </a>
                </div>

                {/* Go Back to Home Button */}
                <div className="mt-8 flex justify-center">
                    <a href="/" className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors">
                        Go Back to Home
                    </a>
                </div>
            </div>
        </div>
    )
}