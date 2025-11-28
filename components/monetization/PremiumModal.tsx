'use client';

import { useState, useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Crown, CreditCard, Smartphone, Wallet, Check, Loader2 } from 'lucide-react';
import { ethers } from 'ethers';

export function PremiumModal() {
    const [platform, setPlatform] = useState('web');
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setPlatform(Capacitor.getPlatform());
    }, []);

    const handleStripeSubscribe = async () => {
        setLoading(true);
        // Mock Stripe Checkout
        setTimeout(() => {
            alert("Redirecting to Stripe Checkout...");
            setLoading(false);
            setIsOpen(false);
        }, 1000);
    };

    const handleIAPSubscribe = async () => {
        setLoading(true);
        // Mock StoreKit IAP
        setTimeout(() => {
            alert("Requesting Apple In-App Purchase...");
            setLoading(false);
            setIsOpen(false);
        }, 1000);
    };

    const handleCryptoTip = async () => {
        if (typeof window.ethereum === 'undefined') {
            alert("Please install MetaMask or a Web3 wallet!");
            return;
        }

        setLoading(true);
        try {
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const tx = await signer.sendTransaction({
                to: "0xYourWalletAddressHere",
                value: ethers.parseEther("0.01")
            });
            alert(`Tip sent! Tx Hash: ${tx.hash}`);
        } catch (error: any) {
            console.error("Crypto error", error);
            alert("Transaction failed: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/30">
                    <Crown className="mr-2 h-4 w-4" />
                    Go Premium
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-black/90 border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl">
                        <Crown className="h-6 w-6 text-yellow-500" />
                        VibeForge Premium
                    </DialogTitle>
                    <DialogDescription>
                        Unlock unlimited AI Sparks, exclusive circles, and remove ads.
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4 space-y-4">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            <span>Unlimited AI Vibe Sparks</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            <span>Access to Private Circles</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-500" />
                            <span>Ad-free Experience</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                        <p className="text-sm font-bold mb-3 text-center text-muted-foreground">
                            Only $4.99/month
                        </p>

                        {platform === 'ios' ? (
                            <Button onClick={handleIAPSubscribe} disabled={loading} className="w-full bg-white text-black hover:bg-gray-200">
                                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                                    <>
                                        <Smartphone className="mr-2 h-4 w-4" />
                                        Subscribe with Apple
                                    </>
                                )}
                            </Button>
                        ) : (
                            <Button onClick={handleStripeSubscribe} disabled={loading} className="w-full bg-[#635BFF] hover:bg-[#5851DF] text-white">
                                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                                    <>
                                        <CreditCard className="mr-2 h-4 w-4" />
                                        Subscribe with Stripe
                                    </>
                                )}
                            </Button>
                        )}
                    </div>

                    {platform !== 'ios' && (
                        <div className="pt-4 border-t border-white/10">
                            <Button variant="outline" onClick={handleCryptoTip} disabled={loading} className="w-full border-purple-500/50 text-purple-400 hover:bg-purple-500/10">
                                <Wallet className="mr-2 h-4 w-4" />
                                Tip with Crypto (ETH)
                            </Button>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
