import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2, MoreHorizontal, Calendar, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Post {
    id: string;
    author: {
        name: string;
        vibeName: string;
        avatar: string;
    };
    content: string;
    image?: string;
    type: 'text' | 'image' | 'event' | 'poll';
    likes: number;
    comments: number;
    timestamp: string;
    vibeMatch: number; // Percentage
}

export function PostCard({ post }: { post: Post }) {
    return (
        <Card className="border-white/5 bg-white/5 backdrop-blur-sm mb-4">
            <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-[2px]">
                        <img src={post.author.avatar} alt={post.author.name} className="h-full w-full rounded-full object-cover bg-background" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-sm">{post.author.name}</p>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                                {post.author.vibeName}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="text-xs font-bold text-green-400">
                        {post.vibeMatch}% Match
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>

            <CardContent className="pb-2">
                <p className="text-sm leading-relaxed whitespace-pre-wrap mb-3">{post.content}</p>

                {post.image && (
                    <div className="rounded-lg overflow-hidden mb-3 border border-white/10">
                        <img src={post.image} alt="Post content" className="w-full h-auto object-cover max-h-[400px]" />
                    </div>
                )}

                {post.type === 'event' && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 mb-3">
                        <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                            <Calendar className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold">Vibe Meetup: Crypto & Coffee</p>
                            <p className="text-xs text-muted-foreground">Tomorrow, 10:00 AM • Downtown</p>
                        </div>
                        <Button size="sm" className="ml-auto">Join</Button>
                    </div>
                )}

                {post.type === 'poll' && (
                    <div className="space-y-2 mb-3">
                        <div className="flex items-center justify-between p-2 rounded-md bg-white/5 hover:bg-white/10 cursor-pointer border border-white/5 transition-colors">
                            <span className="text-sm">Option A</span>
                            <span className="text-xs text-muted-foreground">45%</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-md bg-white/5 hover:bg-white/10 cursor-pointer border border-white/5 transition-colors">
                            <span className="text-sm">Option B</span>
                            <span className="text-xs text-muted-foreground">55%</span>
                        </div>
                    </div>
                )}
            </CardContent>

            <CardFooter className="pt-2 border-t border-white/5">
                <div className="flex w-full justify-between">
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-pink-500 hover:bg-pink-500/10 gap-2">
                        <Heart className="h-4 w-4" />
                        {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 gap-2">
                        <MessageCircle className="h-4 w-4" />
                        {post.comments}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-green-500 hover:bg-green-500/10 gap-2">
                        <Share2 className="h-4 w-4" />
                        Share
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}
