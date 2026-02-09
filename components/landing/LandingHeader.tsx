"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Cloud } from "lucide-react";
import Image from "next/image";

export default function LandingHeader() {
    return (
        <header className="fixed top-0 w-full z-[100] border-b border-white/5 bg-[#020617]/50 backdrop-blur-2xl">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link className="flex items-center gap-3 group" href="/">
                    <Image
                        src="/images/CloudDB_Logo_BGR.png"
                        alt="CloudBD Logo"
                        width={60}
                        height={60} />
                    {/* <div className="relative p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-blue-600/20">
            <Cloud className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">CloudBD</span> */}
                </Link>
                <nav className="hidden lg:flex items-center gap-10">
                    <Link className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group" href="#features">
                        Features
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-blue-500 transition-all group-hover:w-full" />
                    </Link>
                    <Link className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group" href="#pricing">
                        Pricing
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-blue-500 transition-all group-hover:w-full" />
                    </Link>
                    <Link className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group" href="#enterprise">
                        Enterprise
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-blue-500 transition-all group-hover:w-full" />
                    </Link>
                    <Link className="text-sm font-semibold text-slate-400 hover:text-white transition-colors relative group" href="#docs">
                        Docs
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-blue-500 transition-all group-hover:w-full" />
                    </Link>
                </nav>
                <div className="flex items-center gap-6">
                    <SignedOut>
                        <SignInButton mode="modal">
                            <button className="text-sm font-bold text-slate-300 hover:text-white cursor-pointer px-4 transition-colors">Log in</button>
                        </SignInButton>
                        <SignUpButton mode="modal">
                            <button className="relative overflow-hidden group bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                                <span className="relative z-10 font-bold">Start Deploying</span>
                            </button>
                        </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                        <Link href="/dashboard" className="text-sm font-bold border border-white/10 px-6 py-2.5 rounded-full hover:bg-white/5 transition-all">
                            Console
                        </Link>
                        <UserButton afterSignOutUrl="/" />
                    </SignedIn>
                </div>
            </div>
        </header>
    );
}
