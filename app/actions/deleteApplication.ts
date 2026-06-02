'use server';

import { supabase } from '@/lib/supabase';

export async function deleteApplication(id: string) {
    try {
        const { error } = await supabase
            .from('applications')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('❌ Failed to delete application:', error);
            return { success: false, error: error.message };
        }

        return { success: true };
    } catch (error) {
        console.error('❌ Server error during deletion:', error);
        return { success: false, error: 'Internal server error' };
    }
}
