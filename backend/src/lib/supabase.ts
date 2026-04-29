import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_PROJECT_URL!;
const supabaseKey = process.env!.SUPABASE_SECRET_KEY!;
export const bucketName = process.env.BUCKET_NAME!;

const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
