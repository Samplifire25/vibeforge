'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Users, Zap, Globe, Smartphone, Lock } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] -z-10" />

        <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm font-medium text-purple-300 mb-6 backdrop-blur-sm">
          <Sparkles className="mr-2 h-4 w-4" />
          AI-Powered Community
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6">
          Find Your Vibe. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Forge Your Tribe.
          </span>
        </h1>

        <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8 mb-8">
          The intersectional community for people with multiple passions.
          Connect with others who share your unique mix of interests, from Crypto to Pickleball.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/login">
            <Button size="lg" className="h-12 px-8 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 shadow-lg shadow-purple-500/25">
              Get Started
            </Button>
          </Link>
          <Link href="/features">
            <Button variant="outline" size="lg" className="h-12 px-8 text-lg border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm">
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardHeader>
              <Zap className="h-10 w-10 text-yellow-400 mb-4" />
              <CardTitle>AI Vibe Spark</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Generate playlists, workout plans, and content ideas tailored to your exact vibe using Gemini AI.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardHeader>
              <Users className="h-10 w-10 text-pink-400 mb-4" />
              <CardTitle>Intersectional Circles</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Join communities that match your specific overlap of interests. No more choosing just one box.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardHeader>
              <Smartphone className="h-10 w-10 text-purple-400 mb-4" />
              <CardTitle>Native & Web</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Seamless experience across iOS, Android, and Web. One account, everywhere you go.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
