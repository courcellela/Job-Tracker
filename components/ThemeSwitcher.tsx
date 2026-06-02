'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type Theme = 'day' | 'night';

export default function ThemeSwitcher() {
    const [theme, setTheme] = useState<Theme>('night');

    useEffect(() => {
        const savedTheme = localStorage.getItem('careercanvas_theme') as Theme;
        if (savedTheme) {
            setTheme(savedTheme);
            document.documentElement.setAttribute('data-theme', savedTheme);
        }
    }, []);

    const toggleTheme = (newTheme: Theme) => {
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('careercanvas_theme', newTheme);
    };

    const themes: { id: Theme; icon: JSX.Element; label: string }[] = [
        {
            id: 'day',
            label: 'Day Mode',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        },
        {
            id: 'night',
            label: 'Night Mode',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
            )
        }
    ];

    return (
        <div className="absolute top-6 left-6 flex gap-2 glass-card p-2 z-50">
            {themes.map((t) => (
                <button
                    key={t.id}
                    onClick={() => toggleTheme(t.id)}
                    className={`p-2 rounded-full transition-all duration-300 ${theme === t.id
                        ? 'bg-glow-blue text-white shadow-lg shadow-glow-blue/30 scale-110'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                        }`}
                    title={t.label}
                >
                    {t.icon}
                </button>
            ))}
        </div>
    );
}
