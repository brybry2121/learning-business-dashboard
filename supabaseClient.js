import { createClient } from '@supabase/supabase-js';

// Replace these with your actual project credentials from the Supabase dashboard
const supabaseUrl = 'https://YOUR_PROJECT_ID.supabase.co';
const supabaseKey = 'YOUR_ANON_PUBLIC_KEY';

export const supabase = createClient(supabaseUrl, supabaseKey);