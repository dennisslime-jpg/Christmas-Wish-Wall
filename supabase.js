
// Supabase 專案網址
const SUPABASE_URL = "https://mctnagcimwiptodkczjk.supabase.co";

// Supabase Publishable Key
const SUPABASE_KEY = "sb_publishable_sSOni4R5te2T8PBbA5Z-eg_UhXTF5te";

// 建立 Supabase 連線
window.db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase 連線設定完成！");
