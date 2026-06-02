'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { scrapeAndGenerate } from '@/app/actions/scrapeAndGenerate';

import { UserProfile } from './ProfileNexus';

export default function InputNexus({ userProfiles }: { userProfiles: UserProfile[] }) {
    const [text, setText] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        if (!text.trim()) {
            setError('Please paste the job description');
            return;
        }

        setLoading(true);

        try {
            // Always pass 'text' mode and all profiles
            const result = await scrapeAndGenerate(text, 'text', userProfiles);

            if (result.success) {
                setSuccess(true);
                setText('');
                setTimeout(() => setSuccess(false), 3000);
            } else {
                setError(result.error || 'Failed to process job. Please try again.');
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto space-y-4">
            <form onSubmit={handleSubmit} className="relative">
                <div className="glow-effect">
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste the full job description here..."
                        rows={6}
                        className="w-full px-6 py-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-primary placeholder-gray-500 focus:outline-none focus:border-glow-amber/50 transition-all duration-300 text-lg resize-none"
                        disabled={loading}
                    />
                </div>

                <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                    className={`
            mt-4 w-full px-8 py-4 rounded-2xl font-display font-semibold text-lg
            transition-all duration-300
            ${loading
                            ? 'bg-gray-700 cursor-not-allowed'
                            : `bg-gradient-to-r from-glow-amber to-orange-600 hover:shadow-lg hover:shadow-glow-amber/50 text-black`
                        }
          `}
                >
                    {loading ? (
                        <span className="flex items-center justify-center gap-3">
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                            </svg>
                            Processing...
                        </span>
                    ) : (
                        'Generate Tailored Resume'
                    )}
                </motion.button>
            </form>

            {/* Error Message */}
            {error && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-4 border-red-500/50 bg-red-500/10"
                >
                    <p className="text-red-400 text-sm">{error}</p>
                </motion.div>
            )}

            {/* Success Message */}
            {success && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-4 border-green-500/50 bg-green-500/10"
                >
                    <p className="text-green-400 text-sm">
                        ✓ Resume generated and saved! Check your dashboard.
                    </p>
                </motion.div>
            )}

            {/* Info Text */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center text-secondary text-sm"
            >
                Powered by <span className="text-glow-cyan">Jina Reader</span> +{' '}
                <span className="text-glow-amber">Llama 3</span> via Groq
            </motion.p>
        </div>
    );
}
