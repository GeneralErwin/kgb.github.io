const SUPABASE_URL = "https://rketqxlbphsexefusvsn.supabase.co";
const SUPABASE_KEY = "sb_publishable_JSc113kyX_jEog6QnyrImA_c_G5WeUX";

// Safely initialize Supabase client. If the CDN global `supabase` isn't present,
// dynamically load the CDN and then create the client. Exposes `supabaseClient` on window.
(function initSupabase(){
    window.supabaseClient = window.supabaseClient || null;
    async function loadCdn() {
        return new Promise((resolve, reject) => {
            if (typeof window.supabase !== 'undefined') return resolve();
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
            s.onload = () => resolve();
            s.onerror = () => reject(new Error('Failed to load Supabase CDN'));
            document.head.appendChild(s);
        });
    }

    // expose config on window so other scripts can access if needed
    window.SUPABASE_URL = SUPABASE_URL;
    window.SUPABASE_KEY = SUPABASE_KEY;

    // create a readiness promise so other scripts can await initialization
    window.supabaseReady = new Promise((resolve) => {
        async function init() {
            if (typeof window.supabase !== 'undefined') {
                try {
                    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
                    console.log('supabaseClient initialized (sync)');
                    return resolve(window.supabaseClient);
                } catch (e) {
                    console.error('Error initializing Supabase synchronously:', e);
                }
            }
            try {
                await loadCdn();
                if (typeof window.supabase !== 'undefined') {
                    window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
                    console.log('supabaseClient initialized (async)');
                    return resolve(window.supabaseClient);
                }
            } catch (e) {
                console.error('Error initializing Supabase asynchronously:', e);
            }
            console.warn('Supabase SDK not available; supabaseClient not initialized');
            return resolve(null);
        }
        init();
    });
})();