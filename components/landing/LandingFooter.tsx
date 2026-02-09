"use client";

import Link from "next/link";
import { Cloud, GitBranch, Package } from "lucide-react";
import Image from "next/image";

export default function LandingFooter() {
    return (
        <footer className="py-20 border-t border-white/5 relative z-10 bg-[#020617]">
            <div className="container px-6 mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
                    <div className="col-span-2">
                        <Image
                            src="/images/CloudDB_Logo_BGR.png"
                            alt="CloudBD Logo"
                            width={120}
                            height={120} />
                        <p className="text-slate-500 text-sm max-w-xs leading-relaxed mb-6">
                            The modern database management platform for teams of all sizes.
                            Monitor, analyze, and scale with confidence.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center transition-all">
                                <span className="text-sm font-bold">𝕏</span>
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center transition-all">
                                <GitBranch className="h-4 w-4" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center transition-all">
                                <Package className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Product</h4>
                        <ul className="space-y-4 text-sm text-slate-500 font-medium">
                            <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                            <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                            <li><Link href="/plans" className="hover:text-white transition-colors">Plans</Link></li>
                            <li><Link href="#enterprise" className="hover:text-white transition-colors">Enterprise</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Platform</h4>
                        <ul className="space-y-4 text-sm text-slate-500 font-medium">
                            <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                            <li><Link href="/databases" className="hover:text-white transition-colors">Databases</Link></li>
                            <li><Link href="/health" className="hover:text-white transition-colors">Health Monitor</Link></li>
                            <li><Link href="/security" className="hover:text-white transition-colors">Security</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Resources</h4>
                        <ul className="space-y-4 text-sm text-slate-500 font-medium">
                            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-500 font-medium">
                            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                        © 2026 CloudBD. All rights reserved.
                    </div>
                    <div className="flex gap-8 text-xs font-bold text-slate-600 uppercase tracking-widest">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
