import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fsybhwgkmkyaighwjhhs.supabase.co'
const supabaseAnonKey = 'sb_secret_zFFJL
E6FwTQJRUEweSeqNA_aerIPgy-'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)