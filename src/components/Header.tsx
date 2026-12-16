'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { playSound } from '@/lib/sounds'

export default function Header() {
    const pathname = usePathname()
    const [role, setRole] = useState<string | null>(null)

    useEffect(() => {
        const raw = localStorage.getItem('rocketprint-session')
        setRole(raw ? JSON.parse(raw).role : null)
    }, [pathname])
    return (
        <header className="bg-background/80 backdrop-blur-md text-foreground sticky top-0 z-50 border-b border-card-border shadow-lg shadow-card-shadow">
            <div className="container mx-auto px-4 flex justify-between items-center h-20">
                <Link
                    href="/"
                    className="flex items-center gap-2 group"
                    onMouseEnter={() => playSound('hover')}
                    onClick={() => playSound('click')}
                >
                    <Image
                        src="/logo.png"
                        alt="RocketPrint Logo"
                        width={180}
                        height={55}
                        className="h-14 w-auto object-contain transition-transform group-hover:scale-105"
                        priority
                    />
                </Link>
                <nav className="hidden md:flex space-x-2 items-center font-bold text-[11px] uppercase tracking-wider">
                    <Link 
                        href="/" 
                        onMouseEnter={() => playSound('hover')} 
                        onClick={() => playSound('click')} 
                        className={`flex items-center px-4 h-8 rounded-full border border-card-border bg-surface-accent text-foreground/80 dark:text-foreground/70 hover:text-brand hover:bg-accent-blue/10 transition-all relative ${pathname === '/' ? 'border-orange-500/50' : ''}`}
                    >
                        Accueil
                        {pathname === '/' && (
                            <div className="absolute -bottom-1.5 inset-x-0 flex justify-center">
                                <div className="w-4 h-0.5 bg-orange-500 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
                            </div>
                        )}
                    </Link>
                    <Link 
                        href="/catalogue" 
                        onMouseEnter={() => playSound('hover')} 
                        onClick={() => playSound('click')} 
                        className={`nav-link ${pathname === '/catalogue' || pathname.startsWith('/products') ? 'nav-link-active' : ''}`}
                    >
                        Catalogue
                    </Link>
                    <Link href="/academie" className={`nav-link ${pathname === '/academie' ? 'nav-link-active' : ''}`}>Académie</Link>
                    <Link href="/sav" className={`nav-link ${pathname === '/sav' ? 'nav-link-active' : ''}`}>SAV</Link>
                    <Link href="/profil" className={`nav-link ${pathname === '/profil' ? 'nav-link-active' : ''}`}>Profil</Link>
                    <Link href="/login" className={`nav-link ${pathname === '/login' || pathname === '/register' ? 'nav-link-active' : ''}`}>Connexion</Link>
                    {role === 'ADMIN' && <Link href="/admin" className={`nav-link ${pathname === '/admin' ? 'nav-link-active' : ''}`}>Admin</Link>}

                    <ThemeToggle />
                </nav>
            </div>
        </header>
    )
}
