'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Camera, CameraResultType } from '@capacitor/camera';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Camera as CameraIcon, Sparkles, Check, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MultiSelectCombobox } from '@/components/ui/multi-select-combobox';
import { getAllInterests, createCustomInterest, incrementInterestUsage, seedInterests } from '@/lib/interestService';
import type { Interest } from '@/lib/interests';

export default function OnboardingPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [availableInterests, setAvailableInterests] = useState<Interest[]>([]);
    const [bio, setBio] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');
    const [vibeName, setVibeName] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingInterests, setIsLoadingInterests] = useState(true);

    // Load interests on mount
    useEffect(() => {
        const loadInterests = async () => {
            try {
                // Seed interests if needed
                await seedInterests();

                // Get all interests
                const interests = await getAllInterests();
                setAvailableInterests(interests);
            } catch (error) {
                console.error('Error loading interests:', error);
            } finally {
                setIsLoadingInterests(false);
            }
        };

        loadInterests();
    }, []);

    // Handle interest selection
    const handleInterestChange = async (newInterests: string[]) => {
        // Check if a new custom interest was added
        const addedInterest = newInterests.find(i => !selectedInterests.includes(i));

        if (addedInterest && !availableInterests.find(ai => ai.name === addedInterest)) {
            // Create custom interest
            const customInterest = await createCustomInterest(addedInterest);
            if (customInterest) {
                setAvailableInterests([...availableInterests, customInterest]);
            }
        }

        setSelectedInterests(newInterests);
    };

    // Step 2: Photo & Bio
    const takePhoto = async () => {
        try {
            const image = await Camera.getPhoto({
                quality: 90,
                allowEditing: true,
                resultType: CameraResultType.Base64
            });
            if (image.base64String) {
                setPhotoUrl(`data:image/jpeg;base64,${image.base64String}`);
            }
        } catch (e) {
            console.error("Camera error", e);
        }
    };

    // Step 3: Generate Vibe Name
    const generateVibeName = async () => {
        setIsGenerating(true);
        try {
            const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

            const prompt = `Generate a creative, cool, and short "Vibe Name" (2-4 words) for a user with these interests: ${selectedInterests.join(', ')}. 
      The bio is: "${bio}". 
      The name should be catchy and combine their diverse interests (intersectional). 
      Example: "Crypto Pickleball Biohacker", "AI Marketing Maven", "Yoga Tech Entrepreneur". 
      Output ONLY the name.`;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            setVibeName(text.trim());
        } catch (error) {
            console.error("Gemini error", error);
            setVibeName("Vibe Explorer");
        } finally {
            setIsGenerating(false);
        }
    };

    const completeOnboarding = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            // Increment usage count for selected interests
            const interestIds = selectedInterests
                .map(name => availableInterests.find(i => i.name === name)?.id)
                .filter(Boolean) as string[];

            await Promise.all(interestIds.map(id => incrementInterestUsage(id)));

            // Save user profile
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName || vibeName,
                vibeName,
                interests: selectedInterests,
                bio,
                photoUrl,
                onboardingCompleted: true,
                createdAt: new Date().toISOString()
            }, { merge: true });

            router.push('/feed');
        } catch (error) {
            console.error("Error saving profile", error);
        } finally {
            setIsSaving(false);
        }
    };

    useEffect(() => {
        if (step === 3 && !vibeName && !isGenerating && selectedInterests.length > 0) {
            generateVibeName();
        }
    }, [step]);

    const interestOptions = availableInterests.map(interest => ({
        value: interest.name,
        label: interest.name,
        category: interest.category
    }));

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-background">
            <Card className="w-full max-w-lg border-white/10 bg-card/50 backdrop-blur-xl">
                <CardHeader>
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Step {step} of 3</span>
                        <div className="flex gap-1">
                            {[1, 2, 3].map(i => (
                                <div key={i} className={cn("h-1 w-8 rounded-full", i <= step ? "bg-primary" : "bg-white/10")} />
                            ))}
                        </div>
                    </div>
                    <CardTitle>
                        {step === 1 && "What's your vibe?"}
                        {step === 2 && "Show us who you are"}
                        {step === 3 && "Your Vibe Identity"}
                    </CardTitle>
                    <CardDescription>
                        {step === 1 && "Select 3-12 interests or create your own."}
                        {step === 2 && "Add a photo and a short bio."}
                        {step === 3 && "AI is crafting your unique persona."}
                    </CardDescription>
                </CardHeader>

                <CardContent className="min-h-[300px]">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-4"
                            >
                                {isLoadingInterests ? (
                                    <div className="flex justify-center py-8">
                                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                    </div>
                                ) : (
                                    <>
                                        <MultiSelectCombobox
                                            options={interestOptions}
                                            value={selectedInterests}
                                            onChange={handleInterestChange}
                                            placeholder="Search or create interests..."
                                            emptyText="No interests found. Type to create a custom one!"
                                            maxSelections={12}
                                            allowCustom={true}
                                        />

                                        {selectedInterests.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {selectedInterests.map(interest => (
                                                    <div
                                                        key={interest}
                                                        className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center gap-2"
                                                    >
                                                        {interest}
                                                        <button
                                                            onClick={() => setSelectedInterests(selectedInterests.filter(i => i !== interest))}
                                                            className="hover:bg-white/20 rounded-full p-0.5"
                                                        >
                                                            <X className="h-3 w-3" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <p className="text-xs text-muted-foreground text-center mt-4">
                                            {selectedInterests.length}/12 selected (min 3 required)
                                        </p>
                                    </>
                                )}
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-center">
                                    <div
                                        onClick={takePhoto}
                                        className="relative h-32 w-32 rounded-full bg-secondary flex items-center justify-center cursor-pointer overflow-hidden border-2 border-dashed border-muted-foreground/50 hover:border-primary transition-colors"
                                    >
                                        {photoUrl ? (
                                            <img src={photoUrl} alt="Profile" className="h-full w-full object-cover" />
                                        ) : (
                                            <CameraIcon className="h-8 w-8 text-muted-foreground" />
                                        )}
                                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                            <span className="text-xs text-white font-medium">Change</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Bio</Label>
                                    <Textarea
                                        placeholder="Tell us about your passions..."
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        className="bg-white/5"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex flex-col items-center justify-center text-center space-y-6 py-8"
                            >
                                {isGenerating ? (
                                    <div className="flex flex-col items-center space-y-4">
                                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                                        <p className="text-muted-foreground animate-pulse">Consulting the Vibe Oracle...</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-xl opacity-50" />
                                            <h2 className="relative text-4xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                                {vibeName}
                                            </h2>
                                        </div>
                                        <p className="text-muted-foreground max-w-xs">
                                            This is your unique Vibe Name based on your interests in {selectedInterests.slice(0, 3).join(', ')}...
                                        </p>
                                        <Button variant="outline" size="sm" onClick={generateVibeName} className="mt-4">
                                            <Sparkles className="mr-2 h-3 w-3" />
                                            Regenerate
                                        </Button>
                                    </>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </CardContent>

                <CardFooter className="flex justify-between">
                    {step > 1 && (
                        <Button variant="ghost" onClick={() => setStep(step - 1)}>
                            Back
                        </Button>
                    )}
                    <div className="ml-auto">
                        {step < 3 ? (
                            <Button
                                onClick={() => setStep(step + 1)}
                                disabled={step === 1 && (selectedInterests.length < 3 || selectedInterests.length > 12)}
                            >
                                Next
                            </Button>
                        ) : (
                            <Button
                                onClick={completeOnboarding}
                                disabled={isGenerating || isSaving}
                                className="bg-gradient-to-r from-purple-600 to-pink-600"
                            >
                                {isSaving ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Check className="mr-2 h-4 w-4" />
                                )}
                                Enter VibeForge
                            </Button>
                        )}
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
