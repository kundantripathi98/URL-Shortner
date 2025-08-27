
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

const supabase = createClient("https://oeolfihocgvyemjzdxqv.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lb2xmaWhvY2d2eWVtanpkeHF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwMzA0ODYsImV4cCI6MjA3MTYwNjQ4Nn0.07oQ0Mx2uO3rKUB68mTsioS_-gyYW2mhWpAeNGcb9Sc");

export default supabase;