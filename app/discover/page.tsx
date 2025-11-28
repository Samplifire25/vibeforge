'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin, Users, Sparkles, TrendingUp, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getAllInterests, getTrendingInterests } from '@/lib/interestService';
import type { Interest } from '@/lib/interests';

const MOCK_USERS = [
    {
        id: '1',
        name: 'Alex Chen',
        vibeName: 'Crypto Fitness Guru',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        interests: ['Crypto', 'Weightlifting', 'Biohacking'],
        vibeMatch: 95,
        location: 'San Francisco, CA'
    },
    {
        id: '2',
        name: 'Sarah Kim',
        vibeName: 'AI Marketing Maven',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        interests: ['AI & Tech', 'Marketing', 'Coding'],
        vibeMatch: 88,
        location: 'Austin, TX'
    },
    {
        id: '3',
        name: 'Jordan Lee',
        vibeName: 'Pickleball Biohacker',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
        interests: ['Tennis', 'Nutrition', 'Biohacking'],
        vibeMatch: 82,
        location: 'Seattle, WA'
    },
    {
        id: '4',
        name: 'Maya Patel',
        vibeName: 'Yoga Entrepreneur',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
        interests: ['Yoga', 'Entrepreneurship', 'Meditation'],
        vibeMatch: 91,
        location: 'Los Angeles, CA'
    },
    {
        id: '5',
        name: 'Chris Taylor',
        vibeName: 'Music Tech Innovator',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Chris',
        interests: ['Music Production', 'AI & Tech', 'DJing'],
        vibeMatch: 87,
        location: 'New York, NY'
    },
    {
        id: '6',
        name: 'Emma Rodriguez',
        vibeName: 'Travel Photography Artist',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
        interests: ['Travel', 'Photography', 'Art'],
        vibeMatch: 79,
        location: 'Miami, FL'
    }
];

export default function DiscoverPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [minMatch, setMinMatch] = useState(70);
    const [allInterests, setAllInterests] = useState<Interest[]>([]);
    const [trendingInterests, setTrendingInterests] = useState<Interest[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [interests, trending] = await Promise.all([
                    getAllInterests(),
                    getTrendingInterests()
                ]);
                setAllInterests(interests);
                setTrendingInterests(trending);
            } catch (error) {
                console.error('Error loading data:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);

    const toggleInterest = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(selectedInterests.filter(i => i !== interest));
        } else {
            setSelectedInterests([...selectedInterests, interest]);
        }
    };

    const filteredUsers = MOCK_USERS.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.vibeName.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesInterests = selectedInterests.length === 0 ||
            selectedInterests.some(interest => user.interests.includes(interest));
        const matchesVibeMatch = user.vibeMatch >= minMatch;

        return matchesSearch && matchesInterests && matchesVibeMatch;
    });

    // Group interests by category
    const interestsByCategory = allInterests.reduce((acc, interest) => {
        if (!acc[interest.category]) {
            acc[interest.category] = [];
        }
        acc[interest.category].push(interest);
        return acc;
    }, {} as Record<string, Interest[]>);

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto max-w-6xl px-4 py-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                        Discover Your Tribe
                    </h1>
                    <p className="text-muted-foreground">Find people who share your unique vibe</p>
                </div>

                {/* Trending This Week */}
                {trendingInterests.length > 0 && (
                    <Card className="border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-pink-500" />
                                Trending This Week
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2 overflow-x-auto pb-2">
                                {trendingInterests.map(interest => (
                                    <button
                                        key={interest.id}
                                        onClick={() => toggleInterest(interest.name)}
                                        className={cn(
                                            "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2",
                                            selectedInterests.includes(interest.name)
                                                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                        )}
                                    >
                                        <Sparkles className="h-3 w-3" />
                                        {interest.name}
                                        <span className="text-xs opacity-70">({interest.usesCount})</span>
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Search Bar */}
                <div className="mb-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Search by name or vibe..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 bg-white/5 border-white/10"
                        />
                    </div>
                </div>

                {/* Filters */}
                <Card className="border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Filter by Interests</CardTitle>
                            {selectedInterests.length > 0 && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedInterests([])}
                                    className="text-xs"
                                >
                                    Clear all
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Selected Interests */}
                        {selectedInterests.length > 0 && (
                            <div className="flex flex-wrap gap-2 pb-4 border-b border-white/10">
                                {selectedInterests.map(interest => (
                                    <div
                                        key={interest}
                                        className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center gap-2"
                                    >
                                        {interest}
                                        <button
                                            onClick={() => toggleInterest(interest)}
                                            className="hover:bg-white/20 rounded-full p-0.5"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Interest Categories */}
                        {isLoading ? (
                            <div className="text-center py-4 text-muted-foreground">Loading interests...</div>
                        ) : (
                            <div className="space-y-4 max-h-[400px] overflow-y-auto">
                                {Object.entries(interestsByCategory).map(([category, interests]) => (
                                    <div key={category}>
                                        <h3 className="text-sm font-semibold text-muted-foreground mb-2">{category}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {interests.map(interest => (
                                                <button
                                                    key={interest.id}
                                                    onClick={() => toggleInterest(interest.name)}
                                                    className={cn(
                                                        "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                                                        selectedInterests.includes(interest.name)
                                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                                    )}
                                                >
                                                    {interest.name}
                                                    {interest.isCustom && <span className="ml-1 text-xs">✨</span>}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                            <label className="text-sm font-medium">Min Vibe Match:</label>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={minMatch}
                                onChange={(e) => setMinMatch(parseInt(e.target.value))}
                                className="flex-1"
                            />
                            <span className="text-sm font-bold text-primary w-12">{minMatch}%</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Results */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredUsers.map(user => (
                        <Card key={user.id} className="border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer">
                            <CardContent className="pt-6">
                                <div className="flex flex-col items-center text-center space-y-3">
                                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-[2px]">
                                        <img src={user.avatar} alt={user.name} className="h-full w-full rounded-full object-cover bg-background" />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-lg">{user.name}</h3>
                                        <p className="text-sm text-purple-400">{user.vibeName}</p>
                                    </div>

                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <MapPin className="h-3 w-3" />
                                        {user.location}
                                    </div>

                                    <div className="flex flex-wrap gap-1 justify-center">
                                        {user.interests.slice(0, 3).map(interest => (
                                            <span key={interest} className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                                                {interest}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="w-full pt-3 border-t border-white/10">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-muted-foreground">Vibe Match</span>
                                            <span className="text-sm font-bold text-green-400">{user.vibeMatch}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                                style={{ width: `${user.vibeMatch}%` }}
                                            />
                                        </div>
                                    </div>

                                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                                        Connect
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {filteredUsers.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No matches found. Try adjusting your filters!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
