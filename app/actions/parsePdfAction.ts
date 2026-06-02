'use server'

import { revalidatePath } from 'next/cache';

export async function parsePdfAction(formData: FormData) {
    console.log('--- Server Action: Parse PDF (pdf-parse) ---');
    try {
        const file = formData.get('file') as File;

        if (!file) {
            console.error('No file provided in form data');
            return { error: 'No file uploaded' };
        }

        console.log(`Processing File: ${file.name} (${file.size} bytes, ${file.type})`);

        if (file.size === 0) {
            return { error: 'File is empty (0 bytes).' };
        }

        // Convert File to Buffer explicitly
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
            console.error('Buffer conversion failed');
            return { error: 'Internal Error: Could not process file buffer.' };
        }

        // Validate PDF Header
        const header = buffer.subarray(0, 5).toString();
        // console.log(`Header check: ${header}`);
        if (header !== '%PDF-') {
            return { error: 'Invalid file format. Does not appear to be a PDF.' };
        }

        // Bypass main entry point (index.js) which has a bug in Next.js/Webpack environments
        // directly require the logic file to skip "isDirectory" checks
        const pdf = require('pdf-parse/lib/pdf-parse.js');

        console.log('--- Library Inspection ---');
        console.log(`Type of 'pdf': ${typeof pdf}`);
        // console.log(`Keys of 'pdf': ${Object.keys(pdf)}`);

        if (typeof pdf !== 'function') {
            console.error('CRITICAL: pdf-parse internal file did not export a function!');
            return { error: 'Internal Library Error: Failed to load parser function.' };
        }

        try {
            const data = await pdf(buffer);

            // console.log('Parsed Info:', data.info);
            // console.log('Text Length:', data.text?.length);

            const cleanedText = data.text ? data.text.trim() : '';

            return {
                success: true,
                text: cleanedText,
                info: data.info,
                numpages: data.numpages
            };
        } catch (innerError: any) {
            console.error('pdf-parse/Lib crash:', innerError);
            // Check for the specific "ENOENT" known issue
            if (innerError.code === 'ENOENT' && innerError.path?.includes('test/data')) {
                return { error: `PDF Library Error: The file content could not be read by the parser (Empty Buffer Signal). Debug: BufferIsBuffer=${Buffer.isBuffer(buffer)}, Length=${buffer.length}, Type=${typeof buffer}` };
            }
            return { error: `PDF Parsing Failed: ${innerError.message}. Debug: BufferIsBuffer=${Buffer.isBuffer(buffer)}` };
        }

    } catch (error: any) {
        console.error('Global Action Error:', error);
        return { error: `Server Error: ${error.message}` };
    }
}
