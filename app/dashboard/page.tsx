'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Application } from '@/lib/supabase';
import JobCard from '@/components/JobCard';

export default function DashboardPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await fetch('/api/applications');
            if (!response.ok) throw new Error('Failed to fetch applications');

            const data = await response.json();
            setApplications(data);
        } catch (err) {
            setError('Failed to load applications. Please check your Supabase configuration.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen px-4 py-12">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Home
                        </Link>
                        <h1 className="font-display text-5xl font-bold text-gradient mt-4">
                            Application Tracker
                        </h1>
                        <p className="text-gray-400 mt-2">
                            {applications.length} {applications.length === 1 ? 'application' : 'applications'} tracked
                        </p>
                    </motion.div>

                    <motion.button
                        onClick={fetchApplications}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass-card px-6 py-3 hover:bg-white/10 transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </motion.button>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center space-y-4">
                            <svg className="animate-spin h-12 w-12 mx-auto text-glow-blue" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <p className="text-gray-400">Loading applications...</p>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-card p-6 border-red-500/50 bg-red-500/10"
                    >
                        <p className="text-red-400">{error}</p>
                    </motion.div>
                )}

                {/* Empty State */}
                {!loading && !error && applications.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-20 space-y-6"
                    >
                        <div className="text-6xl">📋</div>
                        <h2 className="font-display text-2xl text-gray-400">No applications yet</h2>
                        <p className="text-gray-500">Start by adding a job URL on the home page</p>
                        <Link
                            href="/"
                            className="inline-block glass-card px-8 py-4 hover:bg-white/10 transition-all font-semibold"
                        >
                            Add Your First Job
                        </Link>
                    </motion.div>
                )}

                {/* Applications Grid */}
                {!loading && !error && applications.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {applications.map((app, index) => (
                            <motion.div
                                key={app.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <JobCard application={app} />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </main>
    );
}
