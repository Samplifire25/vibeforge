'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Sparkles, Image as ImageIcon, Calendar, BarChart2, Send, Loader2 } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

export function CreatePost() {
    const { user } = useAuth();
    const [content, setContent] = useState('');
    const [isPosting, setIsPosting] = useState(false);
    const [sparkPrompt, setSparkPrompt] = useState('');
    const [isSparking, setIsSparking] = useState(false);
    const [isSparkOpen, setIsSparkOpen] = useState(false);

    const handlePost = async () => {
        if (!content.trim() || !user) return;
        setIsPosting(true);
        try {
            await addDoc(collection(db, 'posts'), {
                authorId: user.uid,
                author: {
                    name: user.displayName || 'Anonymous',
                    vibeName: 'Vibe Explorer', // In real app, fetch from user profile
                    avatar: user.photoURL || 'https://github.com/shadcn.png'
                },
                content,
                type: 'text',
                likes: 0,
                comments: 0,
                timestamp: new Date().toLocaleDateString(), // Use serverTimestamp in real app but for UI immediate feedback
                createdAt: serverTimestamp(),
                vibeMatch: Math.floor(Math.random() * 20) + 80 // Mock match
            });
            setContent('');
        } catch (error) {
            console.error("Error posting", error);
        } finally {
            setIsPosting(false);
        }
    };

    const handleSpark = async () => {
        if (!sparkPrompt.trim()) return;
        setIsSparking(true);
        try {
            const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

            const result = await model.generateContent(`
        You are a helpful assistant for a social media app called VibeForge.
        Generate a post based on this prompt: "${sparkPrompt}".
        Keep it engaging, use emojis, and format it for a social feed.
        Max 200 words.
      `);
            const response = await result.response;
            const text = response.text();

            setContent(text);
            setIsSparkOpen(false);
            setSparkPrompt('');
        } catch (error) {
            console.error("Spark error", error);
        } finally {
            setIsSparking(false);
        }
    };

    return (
        <Card className="border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <CardContent className="pt-6">
                <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-[2px] flex-shrink-0">
                        <img
                            src={user?.photoURL || 'https://github.com/shadcn.png'}
                            alt="User"
                            className="h-full w-full rounded-full object-cover bg-background"
                        />
                    </div>
                    <div className="flex-1 space-y-4">
                        <Textarea
                            placeholder="What's your vibe today?"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="bg-white/5 border-white/10 min-h-[100px]"
                        />

                        <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-purple-400">
                                    <ImageIcon className="h-5 w-5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-purple-400">
                                    <Calendar className="h-5 w-5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-purple-400">
                                    <BarChart2 className="h-5 w-5" />
                                </Button>

                                <Dialog open={isSparkOpen} onOpenChange={setIsSparkOpen}>
                                    <DialogTrigger asChild>
                                        <Button variant="ghost" size="sm" className="text-yellow-400 hover:text-yellow-300 hover:bg-yellow-400/10 gap-2">
                                            <Sparkles className="h-4 w-4" />
                                            Vibe Spark
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px] bg-black/90 border-white/10 text-white">
                                        <DialogHeader>
                                            <DialogTitle className="flex items-center gap-2">
                                                <Sparkles className="h-5 w-5 text-yellow-400" />
                                                AI Vibe Spark
                                            </DialogTitle>
                                            <DialogDescription>
                                                Describe what you want to post, and let Gemini craft the perfect message.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <Input
                                                placeholder="e.g., Create a workout playlist for weightlifting..."
                                                value={sparkPrompt}
                                                onChange={(e) => setSparkPrompt(e.target.value)}
                                                className="bg-white/5 border-white/10"
                                            />
                                        </div>
                                        <DialogFooter>
                                            <Button onClick={handleSpark} disabled={isSparking} className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold">
                                                {isSparking ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Generate'}
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>

                            <Button
                                onClick={handlePost}
                                disabled={!content.trim() || isPosting}
                                className="bg-gradient-to-r from-purple-600 to-pink-600"
                            >
                                {isPosting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
