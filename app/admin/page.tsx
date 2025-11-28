'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getUnapprovedInterests, approveInterest } from '@/lib/interestService';
import type { Interest } from '@/lib/interests';
import { Check, X, Crown, TrendingUp } from 'lucide-react';

export default function AdminPage() {
    const [unapprovedInterests, setUnapprovedInterests] = useState<Interest[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadUnapprovedInterests();
    }, []);

    const loadUnapprovedInterests = async () => {
        setIsLoading(true);
        const interests = await getUnapprovedInterests();
        setUnapprovedInterests(interests);
        setIsLoading(false);
    };

    const handleApprove = async (interestId: string, isFeatured: boolean = false) => {
        await approveInterest(interestId, isFeatured);
        await loadUnapprovedInterests();
    };

    return (
        <div className="min-h-screen bg-background pb-20">
            <div className="container mx-auto max-w-4xl px-4 py-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                        Admin Dashboard
                    </h1>
                    <p className="text-muted-foreground">Moderate custom interests</p>
                </div>

                <Card className="border-white/10 bg-white/5 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle>Pending Custom Interests ({unapprovedInterests.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="text-center py-8 text-muted-foreground">Loading...</div>
                        ) : unapprovedInterests.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                No pending interests to review
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {unapprovedInterests.map(interest => (
                                    <div key={interest.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                                        <div>
                                            <h3 className="font-semibold">{interest.name}</h3>
                                            <p className="text-sm text-muted-foreground">{interest.category}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleApprove(interest.id!, true)}
                                                className="border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10"
                                            >
                                                <Crown className="h-4 w-4 mr-1" />
                                                Feature
                                            </Button>
                                            <Button
                                                size="sm"
                                                onClick={() => handleApprove(interest.id!, false)}
                                                className="bg-green-600 hover:bg-green-700"
                                            >
                                                <Check className="h-4 w-4 mr-1" />
                                                Approve
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
