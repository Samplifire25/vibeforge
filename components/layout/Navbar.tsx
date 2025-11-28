'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, Sparkles, Home, Compass, Users as UsersIcon, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { PremiumModal } from '@/components/monetization/PremiumModal';

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">VibeForge</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/feed" className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                        <Home className="h-4 w-4" />
                        Feed
                    </Link>
                    <Link href="/discover" className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                        <Compass className="h-4 w-4" />
                        Discover
                    </Link>
                    <Link href="/circles" className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                        <UsersIcon className="h-4 w-4" />
                        Circles
                    </Link>
                    <Link href="/profile" className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Profile
                    </Link>
                    <PremiumModal />
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-gray-300 hover:text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl">
                    <div className="flex flex-col p-4 space-y-4">
                        <Link href="/feed" className="text-sm font-medium text-gray-300 hover:text-white flex items-center gap-2">
                            <Home className="h-4 w-4" />
                            Feed
                        </Link>
                        <Link href="/discover" className="text-sm font-medium text-gray-300 hover:text-white flex items-center gap-2">
                            <Compass className="h-4 w-4" />
                            Discover
                        </Link>
                        <Link href="/circles" className="text-sm font-medium text-gray-300 hover:text-white flex items-center gap-2">
                            <UsersIcon className="h-4 w-4" />
                            Circles
                        </Link>
                        <Link href="/profile" className="text-sm font-medium text-gray-300 hover:text-white flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Profile
                        </Link>
                        <PremiumModal />
                    </div>
                </div>
            )}
        </nav>
    );
}
