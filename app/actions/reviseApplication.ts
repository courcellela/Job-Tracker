'use server';

import { groq } from '@/lib/groq';
import { supabase } from '@/lib/supabase';

export async function reviseApplication(applicationId: string, currentResume: string, instructions: string) {
    try {
        if (!instructions.trim()) {
            throw new Error('Please provide revision instructions.');
        }

        console.log(`🤖 Revising application ${applicationId} with instructions: "${instructions}"`);

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: `You are an expert resume editor. Your task is to MODIFY the provided resume based STRICTLY on the user's instructions.
                    
RULES:
1. Maintain the existing Markdown structure/format perfectly.
2. Only change what is requested. If the user says "shorter summary", only touch the summary.
3. Keep the tone professional and impactful.
4. Do not add conversational text. Return ONLY the markdown of the new resume.`
                },
                {
                    role: 'user',
                    content: `CURRENT RESUME:\n${currentResume}\n\nUSER INSTRUCTIONS:\n${instructions}`
                }
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.3,
        });

        const newResume = completion.choices[0].message.content || currentResume;

        // Save to Supabase
        const { error } = await supabase
            .from('applications')
            .update({ resume_content: newResume })
            .eq('id', applicationId);

        if (error) {
            console.error('Database update error:', error);
            throw new Error('Failed to save revisions to database.');
        }

        console.log('✅ Resume revised and saved successfully.');

        return { success: true, data: newResume };

    } catch (error) {
        console.error('Error in reviseApplication:', error);
        return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
}
