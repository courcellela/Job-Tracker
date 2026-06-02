'use server';

import { Groq } from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

export async function smartFillProfile(resumeText: string) {
    if (!resumeText) return { success: false, error: 'No text provided' };

    try {
        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: `You are an expert Resume Parser. Your job is to extract structured data from resume text.
                    Return ONLY a JSON object with the following fields: 
                    - name (string)
                    - email (string)
                    - phone (string)
                    - edu (string) - Summarize education history
                    - skills (string) - Comma separated list of top skills
                    - exp (string) - Summarize professional experience
                    
                    Do not add any markdown, comments, or extra text. Just the JSON string.`
                },
                {
                    role: 'user',
                    content: resumeText.substring(0, 15000) // Truncate to avoid context limits if overly huge
                }
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.1,
            response_format: { type: 'json_object' }
        });

        const content = completion.choices[0]?.message?.content;
        if (!content) throw new Error('No AI response');

        const parsedData = JSON.parse(content);

        return { success: true, data: parsedData };

    } catch (error) {
        console.error('Smart Fill Error:', error);
        return { success: false, error: `Failed to extract profile data: ${(error as Error).message}` };
    }
}
