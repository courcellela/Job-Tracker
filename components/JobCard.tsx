'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Application } from '@/lib/supabase';
import { deleteApplication } from '@/app/actions/deleteApplication';
import { reviseApplication } from '@/app/actions/reviseApplication';
import { useRouter } from 'next/navigation';

interface JobCardProps {
    application: Application & { category?: string };
}

export default function JobCard({ application }: JobCardProps) {
    const [showResume, setShowResume] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isRevising, setIsRevising] = useState(false);
    const [revisionInstructions, setRevisionInstructions] = useState('');
    const [isRevisingLoading, setIsRevisingLoading] = useState(false);
    // Use local state for resume content to allow immediate updates
    const [resumeContent, setResumeContent] = useState(application.resume_content);

    const router = useRouter();

    const statusColors = {
        Applied: 'status-applied',
        Interview: 'status-interview',
        Offer: 'status-offer',
        Rejected: 'status-rejected',
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const handleDelete = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this application?')) return;

        setIsDeleting(true);
        const result = await deleteApplication(application.id);

        if (result.success) {
            router.refresh();
        } else {
            alert('Failed to delete application');
            setIsDeleting(false);
        }
    };

    const handleRevision = async () => {
        if (!revisionInstructions.trim()) return;
        setIsRevisingLoading(true);

        // Pass current local state content
        const result = await reviseApplication(application.id, resumeContent, revisionInstructions);

        if (result.success) {
            alert('Resume revised successfully!');
            // Update local state immediately
            setResumeContent(result.data || '');
            setIsRevising(false);
            setRevisionInstructions('');
            router.refresh();
            // Close and Re-open to refresh the revision? 
            // Router refresh handles the data update, but passing props might need parent refresh.
            // Since this component receives props, we hope parent re-renders or we force re-render.
            // Actually router.refresh() should update the server component payload.
        } else {
            alert('Failed to revise: ' + result.error);
        }
        setIsRevisingLoading(false);
    };

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        // Clean content: remove NOTE sections and classes
        // Remove "> [!NOTE]" style content if present, or "NOTE:"
        // Regex to remove lines starting with > [!NOTE] and similar
        const content = resumeContent
            .replace(/>\s*\[!NOTE\].*(\n>.*)*/gi, '') // Remove GitHub alerts
            .replace(/NOTE:.*(\n)*/gi, '');

        // Create a print-optimized version of the HTML
        // We strip the custom tailwind classes and use standard styling
        const rawHtml = formatMarkdown(content)
            .replace(/class="[^"]*"/g, '') // Remove all classes
            .replace(/text-gradient/g, '')
            .replace(/text-glow-blue/g, '')
            .replace(/text-\[#FFBF00\]/g, '');

        printWindow.document.write(`
            <html>
                <head>
                    <title>Resume - ${application.company}</title>
                    <style>
                        @page { 
                            margin: 0.5cm; 
                            size: auto; 
                        }
                        body { 
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                            padding: 20px; 
                            color: #1a1a1a; 
                            line-height: 1.4; /* Tighter line height to fit */
                            font-size: 11pt; /* Smaller font to fit */
                            max-width: 100%;
                            margin: 0 auto;
                        }
                        h1 { 
                            font-size: 24pt; 
                            border-bottom: 2px solid #000; 
                            padding-bottom: 5px; 
                            margin-bottom: 15px; 
                            font-weight: 800;
                            text-transform: uppercase;
                        }
                        h2 { 
                            font-size: 14pt; 
                            margin-top: 15px; 
                            margin-bottom: 8px;
                            border-bottom: 1px solid #ccc; 
                            padding-bottom: 2px;
                            color: #2c3e50;
                            font-weight: 700;
                            text-transform: uppercase;
                        }
                        h3 { 
                            font-size: 12pt; 
                            margin-top: 10px; 
                            margin-bottom: 5px;
                            color: #444; 
                            font-weight: 600;
                        }
                        p { margin-bottom: 8px; text-align: justify; }
                        ul { padding-left: 18px; margin-bottom: 10px; }
                        li { margin-bottom: 3px; }
                        
                        /* Hide Note content if it slipped through */
                        .note-content { display: none; }
                    </style>
                </head>
                <body>
                    ${rawHtml}
                    <script>
                        // Wait for resources to load then print
                        setTimeout(() => {
                            window.print();
                        }, 500);
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    };

    if (isDeleting) return null;

    return (
        <>
            <motion.div
                whileHover={{ y: -5 }}
                className="glass-card p-6 space-y-4 cursor-pointer h-full flex flex-col relative group"
                onClick={() => setShowResume(true)}
            >
                {/* Delete Button (Visible on Hover) */}
                <button
                    onClick={handleDelete}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all"
                    title="Delete Application"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>

                {/* Company & Role */}
                <div className="space-y-2 flex-grow pr-8">
                    <div className="flex items-start justify-between">
                        <h3 className="font-display text-xl font-semibold text-glow-blue">
                            {application.company}
                        </h3>
                    </div>
                    <p className="text-gray-300 text-lg">{application.role}</p>

                    {/* Category Badge */}
                    {application.category && (
                        <span className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-white/5 text-gray-400 border border-white/10">
                            {application.category}
                        </span>
                    )}
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between pt-2">
                    <span className={`status-badge ${statusColors[application.status]}`}>
                        {application.status}
                    </span>
                    <span className="text-gray-500 text-sm">
                        {formatDate(application.created_at)}
                    </span>
                </div>

                {/* View Resume Hint */}
                <div className="flex items-center gap-2 text-gray-400 text-sm pt-2 border-t border-white/5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    Click to view resume
                </div>
            </motion.div>

            {/* Resume Modal */}
            <AnimatePresence>
                {showResume && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 no-print"
                        onClick={() => setShowResume(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 space-y-6"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-start justify-between border-b border-white/10 pb-4 no-print">
                                <div>
                                    <h2 className="font-display text-2xl font-bold text-glow-blue">
                                        {application.company}
                                    </h2>
                                    <div className="flex items-center gap-3 mt-1">
                                        <p className="text-gray-400">{application.role}</p>
                                        {application.category && (
                                            <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-400">
                                                {application.category}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowResume(false)}
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Resume Content (Printable Area) */}
                            <div className="prose prose-invert prose-sm max-w-none print-content bg-transparent text-gray-300">
                                <div
                                    className="leading-relaxed whitespace-pre-wrap text-secondary"
                                    dangerouslySetInnerHTML={{ __html: formatMarkdown(resumeContent) }}
                                />
                            </div>

                            {/* Revision UI */}
                            {isRevising && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    className="border-t border-white/10 pt-4 space-y-3 no-print"
                                >
                                    <h4 className="text-glow-amber font-semibold">AI Revision Instructions</h4>
                                    <textarea
                                        value={revisionInstructions}
                                        onChange={(e) => setRevisionInstructions(e.target.value)}
                                        placeholder="E.g., 'Make the professional summary more punchy', 'Emphasize my leadership skills'..."
                                        className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-glow-amber/50 focus:outline-none resize-none h-24"
                                    />
                                    <div className="flex gap-3 justify-end">
                                        <button
                                            onClick={() => setIsRevising(false)}
                                            className="px-4 py-2 text-gray-400 hover:text-white"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleRevision}
                                            disabled={isRevisingLoading}
                                            className="px-6 py-2 bg-glow-amber/20 text-glow-amber border border-glow-amber/50 rounded-lg hover:bg-glow-amber/30 transition-all font-semibold disabled:opacity-50"
                                        >
                                            {isRevisingLoading ? 'Refining...' : 'Apply Changes'}
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Actions */}
                            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10 no-print">
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(resumeContent);
                                        alert('Resume copied to clipboard!');
                                    }}
                                    className="flex-1 glass-card px-4 py-3 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2"
                                >
                                    <span>📋 Copy</span>
                                </button>

                                <button
                                    onClick={handlePrint}
                                    className="flex-1 glass-card px-4 py-3 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2"
                                >
                                    <span>📄 Export PDF</span>
                                </button>

                                <button
                                    onClick={() => setIsRevising(!isRevising)}
                                    className="flex-1 glass-card px-4 py-3 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2 text-glow-amber"
                                >
                                    <span>✨ AI Revise</span>
                                </button>

                                {application.url && (
                                    <a
                                        href={application.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 glass-card px-4 py-3 hover:bg-white/10 transition-all font-semibold flex items-center justify-center gap-2 text-center"
                                    >
                                        <span>🔗 View Job</span>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// Simple markdown to HTML converter
function formatMarkdown(text: string): string {
    return text
        .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-glow-blue mt-6 mb-3">$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-[#FFBF00] mt-8 mb-4 border-b border-gray-700 pb-2">$1</h2>') // Revised header for print contrast
        .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-gradient mt-0 mb-5">$1</h1>')
        .replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
        .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n\n/g, '<br/><br/>'); // Better spacing
}
