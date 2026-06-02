'use client';

import { useState, useEffect, useRef } from 'react';
import { parsePdfAction } from '@/app/actions/parsePdfAction';
import { motion, AnimatePresence } from 'framer-motion';
import { smartFillProfile } from '@/app/actions/smartFillProfile';

export interface UserProfile {
    id: string; // Add ID relative to the index or unique
    name: string;
    email: string;
    phone: string;
    skills: string;
    experience: string;
    education: string;
}

interface ProfileNexusProps {
    onProfileUpdate: (profiles: UserProfile[]) => void;
}

export default function ProfileNexus({ onProfileUpdate }: ProfileNexusProps) {
    const [isOpen, setIsOpen] = useState(false); // Restore collapsible state
    const [activeTab, setActiveTab] = useState(0);
    const [isClient, setIsClient] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [profiles, setProfiles] = useState<UserProfile[]>(Array(5).fill(null).map((_, i) => ({
        id: `profile-${i}`,
        name: '',
        email: '',
        phone: '',
        skills: '',
        experience: '',
        education: ''
    })));

    useEffect(() => {
        // Load from local storage on mount
        const savedProfiles = localStorage.getItem('careercanvas_profiles');
        if (savedProfiles) {
            const parsed = JSON.parse(savedProfiles);
            // Ensure we have 5 profiles even if storage has fewer or different structure
            const merged = Array(5).fill(null).map((_, i) => ({
                id: `profile-${i}`,
                name: '',
                email: '',
                phone: '',
                skills: '',
                experience: '',
                education: '',
                ...(parsed[i] || {})
            }));
            setProfiles(merged);
            onProfileUpdate(merged);
        } else {
            // Initial save of empty profiles
            onProfileUpdate(profiles);
        }
        setIsClient(true);
    }, []);

    const handleChange = (index: number, field: keyof UserProfile, value: string) => {
        const newProfiles = [...profiles];
        newProfiles[index] = { ...newProfiles[index], [field]: value };
        setProfiles(newProfiles);
    };

    const handleSave = () => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('careercanvas_profiles', JSON.stringify(profiles));
            alert('Profiles saved successfully!');
        }
        onProfileUpdate(profiles); // Keep this to update parent component
    };

    const handleClearProfile = () => {
        if (confirm('Are you sure you want to clear this profile? This cannot be undone.')) {
            const newProfiles = [...profiles];
            newProfiles[activeTab] = {
                ...newProfiles[activeTab],
                name: '',
                email: '',
                phone: '',
                skills: '',
                experience: '',
                education: ''
            };
            setProfiles(newProfiles);
            onProfileUpdate(newProfiles);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsImporting(true);
        try {
            const formData = new FormData();
            formData.append('file', file);

            // 1. Parse PDF using Server Action (No API Route)
            const result = await parsePdfAction(formData);

            if (result.error) {
                throw new Error(result.error);
            }

            const text = result.text || '';

            // 2. Smart Fill with AI
            const aiRes = await smartFillProfile(text);

            if (aiRes.success && aiRes.data) {
                const data = aiRes.data;
                const newProfiles = [...profiles];
                // Update current profile with extracted data
                newProfiles[activeTab] = {
                    ...newProfiles[activeTab],
                    name: data.name || newProfiles[activeTab].name,
                    email: data.email || newProfiles[activeTab].email,
                    phone: data.phone || newProfiles[activeTab].phone,
                    skills: data.skills || newProfiles[activeTab].skills,
                    experience: data.exp || newProfiles[activeTab].experience,
                    education: data.edu || newProfiles[activeTab].education,
                };
                setProfiles(newProfiles);
                onProfileUpdate(newProfiles); // Update parent component
                alert('Profile updated from Resume!');
            } else {
                throw new Error(aiRes.error || 'AI Extraction Failed');
            }

        } catch (error: any) {
            console.error('Import Error:', error);
            const msg = error.message || 'Unknown error occurred';
            alert(`Failed to import resume. Error: ${msg}`);
        }
        setIsImporting(false);
        // Reset input
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    if (!isClient) return null;

    const activeProfile = profiles[activeTab];

    return (
        <div className="w-full max-w-3xl mx-auto mb-8">
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full glass-card p-4 flex items-center justify-between text-secondary hover:text-primary transition-colors group"
            >
                <div className="flex items-center gap-3">
                    <span className="bg-glow-amber/20 p-2 rounded-lg text-glow-amber group-hover:bg-glow-amber/30 transition-all">
                        👥
                    </span>
                    <div className="text-left">
                        <span className="font-display font-medium block">
                            Profile Command Center
                        </span>
                        <span className="text-xs text-gray-500">
                            {profiles.filter(p => p.name).length} Active Profiles
                        </span>
                    </div>
                </div>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    ▼
                </span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="glass-card mt-2 p-6 space-y-6 border-t-0 rounded-t-none">
                            {/* Profile Tabs */}
                            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                {profiles.map((profile, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveTab(idx)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === idx
                                            ? 'bg-glow-amber/20 text-glow-amber border border-glow-amber/50'
                                            : 'bg-white/5 text-secondary hover:bg-white/10 hover:text-primary'
                                            }`}
                                    >
                                        {profile.name ? profile.name.split(' ')[0] : `Profile ${idx + 1}`}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Full Name</label>
                                    <input
                                        type="text"
                                        value={activeProfile.name}
                                        onChange={(e) => handleChange(activeTab, 'name', e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-glow-amber/50 focus:outline-none"
                                        placeholder="Name (Optional)"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Email</label>
                                    <input
                                        type="email"
                                        value={activeProfile.email}
                                        onChange={(e) => handleChange(activeTab, 'email', e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-glow-amber/50 focus:outline-none"
                                        placeholder="Email (Optional)"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400">Phone</label>
                                    <input
                                        type="text"
                                        value={activeProfile.phone}
                                        onChange={(e) => handleChange(activeTab, 'phone', e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-glow-amber/50 focus:outline-none"
                                        placeholder="Phone (Optional)"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Education</label>
                                <textarea
                                    value={activeProfile.education}
                                    onChange={(e) => handleChange(activeTab, 'education', e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-glow-amber/50 focus:outline-none h-20 resize-none"
                                    placeholder="e.g. BS Computer Science, University of X..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Skills (comma separated)</label>
                                <textarea
                                    value={activeProfile.skills}
                                    onChange={(e) => handleChange(activeTab, 'skills', e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-glow-amber/50 focus:outline-none h-20 resize-none"
                                    placeholder="e.g. Project Management, React, Customer Service..."
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Experience / Bio</label>
                                <textarea
                                    value={activeProfile.experience}
                                    onChange={(e) => handleChange(activeTab, 'experience', e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-glow-amber/50 focus:outline-none h-32 resize-none"
                                    placeholder="Briefly describe background for this profile..."
                                />
                            </div>

                            <div className="flex gap-4">
                                <input
                                    type="file"
                                    accept=".pdf"
                                    ref={fileInputRef}
                                    className="hidden"
                                    onChange={handleFileUpload}
                                />

                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={isImporting}
                                    className="flex-1 bg-white/5 border border-white/30 text-secondary font-bold py-3 rounded-lg hover:bg-white/10 hover:text-primary transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm"
                                >
                                    {isImporting ? (
                                        <>
                                            <span className="animate-spin">⟳</span> Analyzing PDF...
                                        </>
                                    ) : (
                                        <>
                                            <span>📄</span> Import Resume
                                        </>
                                    )}
                                </button>
                            </div>
                            <div className="flex gap-4 pt-4 border-t border-white/10">
                                <button
                                    onClick={handleClearProfile}
                                    className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium"
                                >
                                    Clear Data
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="btn-save-profile px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105 ml-auto border border-white/20 shadow-sm"
                                >
                                    Save All Profiles
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
