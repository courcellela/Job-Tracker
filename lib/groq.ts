import Groq from 'groq-sdk';

// Initialize Groq client
const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
    console.error('❌ Missing GROQ_API_KEY environment variable!');
    throw new Error(
        'Groq API key is missing. Please add GROQ_API_KEY to your .env.local file.'
    );
}

export const groq = new Groq({
    apiKey: apiKey,
});

// User profile interface
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    skills: string[];
    experience: string;
}

// Get user profile from environment variables (mock data for now)
export function getUserProfile(): UserProfile {
    return {
        name: process.env.USER_NAME || 'John Doe',
        email: process.env.USER_EMAIL || 'john.doe@example.com',
        phone: process.env.USER_PHONE || '+1-234-567-8900',
        skills: process.env.USER_SKILLS?.split(',') || ['JavaScript', 'TypeScript', 'React'],
        experience: process.env.USER_EXPERIENCE || '3 years of software development experience',
    };
}
