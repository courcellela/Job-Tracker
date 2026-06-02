'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import InputNexus from '@/components/InputNexus';
import ProfileNexus, { UserProfile } from '@/components/ProfileNexus';
import Link from 'next/link';
import ThemeSwitcher from '@/components/ThemeSwitcher';

export default function Home() {
    const [userProfiles, setUserProfiles] = useState<UserProfile[]>([]);

    const hasActiveProfile = userProfiles.some(p => p.name.trim().length > 0);

    return (
        <main className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden transition-colors duration-500">
            <ThemeSwitcher />

            {/* Dashboard Button - Upper Right */}
            <div className="absolute top-6 right-6 z-50">
                <Link href="/dashboard">
                    <button className="px-6 py-2 bg-white/5 dark:bg-white/5 border border-glow-blue/50 dark:border-glow-blue/50 rounded-full text-sm font-medium text-primary hover:text-glow-blue hover:bg-black/5 dark:hover:bg-white/10 transition-all backdrop-blur-md shadow-sm">
                        Dashboard
                    </button>
                </Link>
            </div>

            <div className="max-w-5xl w-full space-y-16 relative z-10">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-6"
                >
                    <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-glow-blue/30 bg-glow-blue/10 text-glow-blue text-sm font-medium tracking-wide">
                        V 2.0 // MULTI-PROFILE ENABLED
                    </div>
                    <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight">
                        JOB <span className="text-transparent bg-clip-text bg-gradient-to-r from-glow-blue via-glow-amber to-glow-cyan">TRACKER</span>
                    </h1>
                    <p className="text-xl text-secondary max-w-2xl mx-auto font-light">
                        The ultimate command center for your job search.
                        <span className="text-primary font-medium"> Intelligent tailoring, automated tracking, and multi-profile management</span> in one powerful interface.
                    </p>
                </motion.div>

                {/* Profile Nexus */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <ProfileNexus onProfileUpdate={setUserProfiles} />
                </motion.div>

                {/* Input Nexus (Only shown if at least one profile is set) */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    {hasActiveProfile ? (
                        <InputNexus userProfiles={userProfiles} />
                    ) : (
                        <div className="text-center p-8 glass-card border-glow-amber/30">
                            <p className="text-secondary">Please setup at least one profile above to start.</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </main>
    );
}
