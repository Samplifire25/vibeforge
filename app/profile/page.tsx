'use client';

import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PostCard } from '@/components/feed/PostCard';
import { Settings, MapPin, Calendar, Sparkles } from 'lucide-react';
import Link from 'next/link';

const MOCK_USER_POSTS = [
    {
        id: '1',
        author: {
            name: 'You',
            vibeName: 'Crypto Pickleball Biohacker',
            avatar: 'https://github.com/shadcn.png'
        },
        content: 'Just finished an amazing pickleball session! The biohacking supplements are really working. 🎾💪',
        type: 'text' as const,
        likes: 42,
        comments: 8,
        timestamp: '2 hours ago',
        vibeMatch: 100
    }
];

export default function ProfilePage() {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto max-w-4xl px-4 py-6">
                {/* Profile Header */}
                <Card className="border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                    <CardContent className="pt-6">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-[3px] flex-shrink-0">
                                <img
                                    src={user?.photoURL || 'https://github.com/shadcn.png'}
                                    alt="Profile"
                                    className="h-full w-full rounded-full object-cover bg-background"
                                />
                            </div>

                            <div className="flex-1 text-center md:text-left">
                                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                                    <h1 className="text-3xl font-bold">{user?.displayName || 'Anonymous User'}</h1>
                                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-400 text-sm font-medium">
                                        <Sparkles className="h-3 w-3" />
                                        Crypto Pickleball Biohacker
                                    </span>
                                </div>

                                <p className="text-muted-foreground mb-4">
                                    Passionate about crypto, fitness, and optimizing human performance. Always looking for the next vibe! 🚀
                                </p>

                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        San Francisco, CA
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        Joined November 2024
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {['Cryptocurrency', 'Pickleball', 'Biohacking', 'Tech'].map(interest => (
                                        <span key={interest} className="text-xs px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                                            {interest}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <Link href="/settings">
                                        <Button variant="outline" className="border-white/10 bg-white/5">
                                            <Settings className="mr-2 h-4 w-4" />
                                            Edit Profile
                                        </Button>
                                    </Link>
                                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                                        Share Profile
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
                        <CardContent className="pt-6 text-center">
                            <p className="text-3xl font-bold text-purple-400">127</p>
                            <p className="text-sm text-muted-foreground">Posts</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
                        <CardContent className="pt-6 text-center">
                            <p className="text-3xl font-bold text-pink-400">1.2K</p>
                            <p className="text-sm text-muted-foreground">Connections</p>
                        </CardContent>
                    </Card>
                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
                        <CardContent className="pt-6 text-center">
                            <p className="text-3xl font-bold text-green-400">8</p>
                            <p className="text-sm text-muted-foreground">Circles</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Posts */}
                <div>
                    <h2 className="text-2xl font-bold mb-4">Your Posts</h2>
                    {MOCK_USER_POSTS.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
}
