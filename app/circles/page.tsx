'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Lock, Globe, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const MOCK_CIRCLES = [
    {
        id: '1',
        name: 'Crypto Fitness Club',
        description: 'Where blockchain meets biceps. Discuss DeFi while you get swole.',
        members: 1247,
        isPrivate: false,
        interests: ['Cryptocurrency', 'Weightlifting'],
        image: 'https://api.dicebear.com/7.x/shapes/svg?seed=crypto'
    },
    {
        id: '2',
        name: 'AI Marketers Unite',
        description: 'Leveraging AI for next-gen marketing strategies.',
        members: 892,
        isPrivate: true,
        interests: ['AI Prompt Engineering', 'Marketing'],
        image: 'https://api.dicebear.com/7.x/shapes/svg?seed=ai'
    },
    {
        id: '3',
        name: 'Pickleball Biohackers',
        description: 'Optimize your game and your biology.',
        members: 543,
        isPrivate: false,
        interests: ['Pickleball', 'Biohacking'],
        image: 'https://api.dicebear.com/7.x/shapes/svg?seed=pickleball'
    },
    {
        id: '4',
        name: 'Live Music Tech',
        description: 'The intersection of concerts and cutting-edge technology.',
        members: 2103,
        isPrivate: false,
        interests: ['Live Music', 'Tech'],
        image: 'https://api.dicebear.com/7.x/shapes/svg?seed=music'
    }
];

export default function CirclesPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto max-w-6xl px-4 py-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                        Vibe Circles
                    </h1>
                    <p className="text-muted-foreground">Join communities that match your intersectional interests</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {MOCK_CIRCLES.map(circle => (
                        <Card key={circle.id} className="border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all">
                            <CardHeader>
                                <div className="flex items-start gap-4">
                                    <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 p-[2px] flex-shrink-0">
                                        <img src={circle.image} alt={circle.name} className="h-full w-full rounded-lg object-cover bg-background" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <CardTitle className="text-xl">{circle.name}</CardTitle>
                                            {circle.isPrivate ? (
                                                <Lock className="h-4 w-4 text-yellow-500" />
                                            ) : (
                                                <Globe className="h-4 w-4 text-green-500" />
                                            )}
                                        </div>
                                        <CardDescription>{circle.description}</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-wrap gap-2">
                                    {circle.interests.map(interest => (
                                        <span key={interest} className="text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                                            {interest}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Users className="h-4 w-4" />
                                        <span>{circle.members.toLocaleString()} members</span>
                                    </div>
                                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                                        {circle.isPrivate ? 'Request to Join' : 'Join Circle'}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Trending Section */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-pink-500" />
                        Trending Circles
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        {['Design x AI', 'Wellness Warriors', 'Startup Grind', 'Creative Coders'].map((name, i) => (
                            <Card key={i} className="border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer">
                                <CardContent className="pt-6 text-center">
                                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mx-auto mb-3" />
                                    <p className="font-semibold">{name}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {Math.floor(Math.random() * 500) + 100} members
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
