console.log("Website loaded!");
	})();

// Expose a global helper to start Supabase Discord OAuth reliably
window.startDiscordOAuth = async function(redirectUrl) {
	try {
		// show user feedback while starting OAuth
		try { const msg = document.getElementById('login-msg'); if (msg) msg.textContent = 'Starting Discord login...'; } catch(_) {}
		if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
			console.error('Supabase client not configured');
			try { const msg = document.getElementById('login-msg'); if (msg) msg.textContent = 'Supabase client not configured.'; } catch(_) {}
			return { error: 'no_client' };
		}
		const options = redirectUrl ? { redirectTo: redirectUrl } : {};
		const result = await supabaseClient.auth.signInWithOAuth({ provider: 'discord', options });
		// If SDK returns an URL, navigate to it (some SDKs do redirect automatically)
		if (result && result.data && result.data.url) {
			window.location.href = result.data.url;
			return result;
		}
		// Fallback: construct authorize URL directly using SUPABASE_URL if available
		try {
			const base = (window.SUPABASE_URL || '').replace(/\/$/, '');
			if (base && redirectUrl) {
				const redirect_to = encodeURIComponent(redirectUrl);
				const redirect_uri = encodeURIComponent(base + '/auth/v1/callback');
				const url = base + `/auth/v1/authorize?provider=discord&redirect_to=${redirect_to}&redirect_uri=${redirect_uri}`;
				window.location.href = url;
				return { data: { url } };
			}
		} catch (e) { console.warn('fallback build error', e); }
		return result;
	} catch (e) { console.error('startDiscordOAuth error', e); return { error: String(e) }; }
};

async function testConnection(){
	if (typeof supabaseClient === 'undefined') return;
	try {
		const { data, error } = await supabaseClient.from('agents').select('username,password,access_level').limit(1);
		console.log('supabase agents test:', data, error);
	} catch (e) { console.error('testConnection error', e); }
}

if (typeof supabaseClient !== 'undefined') testConnection();
	'"We will bury you." — Nikita Khrushchev',
	'"Perestroika and glasnost aimed to renew our country." — Mikhail Gorbachev'
];

// Simple client-side demo logic for login and tips (localStorage + optional cloud)
// (run handlers once DOM is ready)
document.addEventListener('DOMContentLoaded', async () => {
	// wait a short time for supabase to initialize if present
	if (window.supabaseReady) await window.supabaseReady;
	// diagnostic banner
	try {
		const diag = document.createElement('div');
		diag.id = 'kgb-diag';
		diag.style.position = 'fixed';
		diag.style.right = '12px';
		diag.style.bottom = '12px';
		diag.style.padding = '8px 12px';
		diag.style.background = 'rgba(0,0,0,0.8)';
		diag.style.color = '#fff';
		diag.style.fontSize = '12px';
		diag.style.zIndex = 9999;
		diag.style.borderRadius = '6px';
		diag.textContent = 'diag: initializing...';
		document.body.appendChild(diag);
		const ready = typeof window.supabaseReady !== 'undefined';
		const client = typeof window.supabaseClient !== 'undefined' && window.supabaseClient !== null;
		diag.textContent = `SupabaseReady: ${ready} | supabaseClient: ${client}`;
		if (!client && ready) {
			// try to create client if SDK present
			try { if (typeof window.supabase !== 'undefined') window.supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_KEY); } catch(e){}
			diag.textContent = `SupabaseReady: ${ready} | supabaseClient: ${!!window.supabaseClient}`;
		}
	} catch (e) { console.error('diag init error', e); }
	// rotate banner if present
	const bannerImg = document.getElementById('banner-img');
	const bannerPrev = document.getElementById('banner-prev');
	const bannerNext = document.getElementById('banner-next');
	const bannerDots = document.getElementById('banner-dots');
	if (bannerImg) {
		let bi = 0;
		let bannerInterval = null;

		function showBanner(index) {
			bi = (index + BANNER_IMAGES.length) % BANNER_IMAGES.length;
			if (bannerImg.src && bannerImg.src.indexOf(BANNER_IMAGES[bi]) !== -1) return;
			bannerImg.style.opacity = 0;
			setTimeout(() => { bannerImg.src = BANNER_IMAGES[bi]; bannerImg.style.opacity = 1; updateDots(); }, 250);
		}

		function startBanner() { bannerInterval = setInterval(() => showBanner(bi + 1), 3500); }
		function stopBanner() { if (bannerInterval) clearInterval(bannerInterval); bannerInterval = null; }

		// create dots
		if (bannerDots) {
			BANNER_IMAGES.forEach((_, i) => {
				const btn = document.createElement('button');
				btn.addEventListener('click', () => { stopBanner(); showBanner(i); startBanner(); });
				bannerDots.appendChild(btn);
			});
		}

		function updateDots() {
			if (!bannerDots) return;
			Array.from(bannerDots.children).forEach((b, idx) => { b.classList.toggle('active', idx === bi); });
		}

		if (bannerPrev) bannerPrev.addEventListener('click', () => { stopBanner(); showBanner(bi - 1); startBanner(); });
		if (bannerNext) bannerNext.addEventListener('click', () => { stopBanner(); showBanner(bi + 1); startBanner(); });

		showBanner(0);
		startBanner();
	}

	// rotate quotes
	const quoteText = document.getElementById('quote-text');
	if (quoteText) {
		let qi = 0;
		setInterval(() => {
			qi = (qi + 1) % QUOTES.length;
			quoteText.style.opacity = 0;
			setTimeout(() => { quoteText.textContent = QUOTES[qi]; quoteText.style.opacity = 1; }, 400);
		}, 5000);
	}
	// Login page: Supabase Discord OAuth login
	const discordLoginBtn = document.getElementById('discord-login-btn');
	if (discordLoginBtn) {
		discordLoginBtn.addEventListener('click', async () => {
			const msg = document.getElementById('login-msg');
			if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
				if (msg) msg.textContent = 'Supabase client not configured.';
				return;
			}
			try {
				// Redirect user to Discord via Supabase Auth
				await supabaseClient.auth.signInWithOAuth({
					provider: 'discord',
					options: {
						redirectTo: 'https://generalerwin.github.io/kgb.github.io/dashboard.html'
					}
				});
			} catch (e) {
				console.error('OAuth error', e);
				if (msg) msg.textContent = 'Login error: ' + (e.message || e);
			}
		});
	}

	// Tips page: submit to configured backend only
	const submitTip = document.getElementById('submit-tip');
	if (submitTip) {
		submitTip.addEventListener('click', async () => {
			const subject = document.getElementById('subject').value.trim();
			const details = document.getElementById('details').value.trim();
			const msg = document.getElementById('tip-msg');
			if (!subject && !details) { msg.textContent = 'Please add subject or details.'; return; }

			// If Supabase is configured, insert into 'tips' table
			if (typeof supabaseClient !== 'undefined') {
				try {
					// Ensure `message` is present (some DB schemas require it)
					const messageField = details || subject || '';
					const payload = { subject, details, message: messageField, at: new Date().toISOString() };
					// Note: don't send a non-existent `anonymous` column — some DBs don't have it.
					const { data, error } = await supabaseClient.from('tips').insert([payload]).select();
					if (error) {
						const em = String(error.message || error);
						console.error('tip insert error', error);
						if (/row-level security|RLS|violates row-level security|42501/i.test(em)) {
							msg.textContent = 'Submission blocked by database Row-Level Security. Configure an INSERT policy on the `tips` table in Supabase.';
						} else if (/anonymous/i.test(em) || /Could not find the 'anonymous'/i.test(em)) {
							msg.textContent = 'Submission failed due to schema mismatch (anonymous column). Consider adding an `anonymous boolean` column or remove that field from payloads.';
						} else {
							msg.textContent = 'Submission failed: ' + em;
						}
						return;
					}
					msg.textContent = 'Tip submitted. Thank you.';
					setTimeout(()=> location.href='index.html',600);
				} catch (err) {
					console.error(err);
					const em = String(err.message || err);
					if (/row-level security|42501/i.test(em)) msg.textContent = 'Submission blocked by database Row-Level Security.'; else msg.textContent = 'Network error submitting tip.';
				}
				return;
			}

			// Fallback to configured endpoint
			if (!CLOUD_TIPS_ENDPOINT) { msg.innerHTML = 'Tip submission backend not configured. Set <code>CLOUD_TIPS_ENDPOINT</code> in <code>script.js</code>.'; return; }
			const payload = { subject, details, at: new Date().toISOString() };
			try {
				const headers = { 'Content-Type': 'application/json' };
				const token = sessionStorage.getItem('kgb_token');
				if (token) headers['Authorization'] = `Bearer ${token}`;
				const res = await fetch(CLOUD_TIPS_ENDPOINT, { method: 'POST', headers, body: JSON.stringify(payload) });
				if (res.ok) {
					msg.textContent = 'Tip submitted. Thank you.';
					setTimeout(()=> location.href='index.html',600);
				} else {
					const text = await res.text();
					msg.textContent = `Submission failed: ${res.status} ${text}`;
				}
			} catch (err) {
				console.error(err);
				msg.textContent = 'Network error submitting tip.';
			}
		});
	}

	// Home: search
	const searchBtn = document.getElementById('search-btn');
	const searchInput = document.getElementById('site-search');
	const searchResults = document.getElementById('search-results');
	const searchResultsContent = document.getElementById('search-results-content');
	if (searchBtn && searchInput && searchResults && searchResultsContent) {
		const pageItems = [
			{title:'About KGB', href:'https://en.wikipedia.org/wiki/KGB', description:'Committee for State Security overview and history.'},
			{title:'Careers', href:'#', description:'Current KGB recruitment and positions.'},
			{title:'Offices of KGB', href:'#', description:'Regional command centers and intelligence districts.'},
			{title:'News & Information', href:'https://tass.com/', description:'State media reports and updates.'},
			{title:'Library', href:'#', description:'Information resources and archives.'},
			{title:"Today's KGB", href:'#', description:'Agency news and internal notices.'},
			{title:'World Affairs', href:'https://tass.com/', description:'Global politics and allied state news.'},
			{title:'Leaders', href:'https://en.wikipedia.org/wiki/List_of_chairmen_of_the_KGB', description:'KGB chairmen and leadership history.'},
		];

		searchBtn.addEventListener('click', () => {
			const query = searchInput.value.trim().toLowerCase();
			if (!query) {
				searchResults.classList.remove('hidden');
				searchResultsContent.innerHTML = '<p>Enter a search term to query this portal.</p>';
				return;
			}
			const matches = pageItems.filter(item => item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query));
			searchResults.classList.remove('hidden');
			if (!matches.length) {
				searchResultsContent.innerHTML = `<p>No results found for <strong>${query}</strong>.</p>`;
				return;
			}
			searchResultsContent.innerHTML = '<ul>' + matches.map(item => `<li><a href="${item.href}" target="_blank" rel="noopener">${item.title}</a><p>${item.description}</p></li>`).join('') + '</ul>';
		});
	}

	// Removed local-storage tip viewing: tips must be fetched from secure backend.

	// Populate any header/footer with current user
	const user = sessionStorage.getItem('kgb_user');
	if (user) {
		const title = document.querySelector('.xp-title');
		if (title) title.textContent = `KGB — ${user}`;
	}

	// Backend access: frontend will reveal backend link only after secure auth token or local login is present.
	const backendLink = document.getElementById('backend-link');
	if (backendLink) {
		// Use local/session storage login (agents table) only
		const localUser = localStorage.getItem('username') || sessionStorage.getItem('kgb_user');
		const localRole = localStorage.getItem('access_level') || sessionStorage.getItem('kgb_role');
		if (localUser && localRole && (localRole === 'agent' || localRole === 'admin')) {
			backendLink.classList.remove('hidden');
		} else {
			backendLink.classList.add('hidden');
		}
	}

	// Legacy agents username/password login removed — Supabase Auth (OAuth) is used instead.

	// Ensure Discord OAuth login handler is attached even if DOMContentLoaded already fired
	function bindDiscordLoginNow() {
		const btn = document.getElementById('discord-login-btn');
		if (!btn || btn.dataset.discordBound) return;
		btn.dataset.discordBound = '1';
		const handler = async () => {
			const msg = document.getElementById('login-msg');
			if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
				if (msg) msg.textContent = 'Supabase client not configured.';
				return;
			}
			try {
				await supabaseClient.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: 'https://generalerwin.github.io/kgb.github.io/dashboard.html' } });
			} catch (e) {
				console.error('OAuth error', e);
				if (msg) msg.textContent = 'Login error: ' + (e.message || e);
			}
		};
		btn.addEventListener('click', handler);
		// also set onclick to be robust against frameworks that replace listeners
		btn.onclick = handler;
	}

	bindDiscordLoginNow();

	// Backend page: use Supabase Auth session to authorize agents/admins
	if (window.location.pathname.endsWith('backend.html')) {
		const backendContent = document.getElementById('backend-content');
		if (!backendContent) return;
		if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
			backendContent.innerHTML = '<p>This page requires Supabase Auth to be configured. Sign in via the login page.</p>';
			return;
		}
		try {
			const { data: { user }, error: userErr } = await supabaseClient.auth.getUser();
			if (userErr || !user) { backendContent.innerHTML = '<p>Please sign in as an authorized agent to view this page.</p>'; return; }
			// Look up role in profiles table (adjust if you store roles elsewhere)
			const { data: prof, error: profErr } = await supabaseClient.from('profiles').select('role').eq('id', user.id).maybeSingle();
			const role = profErr ? null : (prof && prof.role ? prof.role : null);
			if (!role || (role !== 'agent' && role !== 'admin')) { backendContent.innerHTML = '<p>ACCESS DENIED: you must be an approved agent.</p>'; return; }

			// fetch tips
			const { data: tips, error } = await supabaseClient.from('tips').select('*').order('at', {ascending:false});
			if (error) { backendContent.innerHTML = `<p>Error loading tips: ${error.message}</p>`; return; }
			backendContent.innerHTML = `<p>Authorized agent: ${user.email || user.id} (${role})</p><p>Stored tips: ${tips.length}</p>`;
			if (role === 'admin') backendContent.innerHTML += '<p><button id="export-tips" class="xp-btn">Export JSON</button> <button id="clear-tips" class="xp-btn">Clear All Tips</button></p>';
			const ul = document.createElement('ul'); ul.style.padding = '0';
			tips.forEach(t => {
				const li = document.createElement('li'); li.style.marginBottom='10px';
				li.innerHTML = `<strong>${t.subject || '(no subject)'}</strong> — ${t.details || '(no details)'}<br><small>${new Date(t.at).toLocaleString()}</small>`;
				if (role === 'admin') {
					const del = document.createElement('button'); del.textContent='Delete'; del.className='xp-btn'; del.style.marginLeft='8px';
					del.addEventListener('click', async () => {
						await supabaseClient.from('tips').delete().eq('id', t.id);
						location.reload();
					});
					li.appendChild(del);
				}
				ul.appendChild(li);
			});
			backendContent.appendChild(ul);
			if (role === 'admin') {
				const exportBtn = document.getElementById('export-tips');
				const clearBtn = document.getElementById('clear-tips');
				if (exportBtn) exportBtn.addEventListener('click', () => {
					const blob = new Blob([JSON.stringify(tips, null, 2)], {type:'application/json'});
					const url = URL.createObjectURL(blob);
					const a = document.createElement('a'); a.href = url; a.download = 'kgb_tips.json'; document.body.appendChild(a); a.click(); a.remove();
				});
				if (clearBtn) clearBtn.addEventListener('click', async () => {
					if (!confirm('Clear ALL stored tips?')) return;
					await supabaseClient.from('tips').delete().neq('id', '');
					location.reload();
				});
			}
		} catch (e) {
			console.error('backend error', e);
			backendContent.innerHTML = '<p>Error loading backend. See console for details.</p>';
		}
	}

	// Try to load optional cursor and click sound from Assets
	(async function loadOptionalAssets(){
		// cursor
		const tryCursor = async (path) => {
			try {
				const r = await fetch(path, {method:'HEAD'});
				return r.ok;
			} catch(e){ return false; }
		};

		if (await tryCursor('Assets/WinXp/Cursor/default_arrow.png')) {
			document.body.style.cursor = "url('Assets/WinXp/Cursor/default_arrow.png'), auto";
		} else if (await tryCursor('Assets/WinXp/Cursor/arrow_r.png')) {
			document.body.style.cursor = "url('Assets/WinXp/Cursor/arrow_r.png'), auto";
		}

		// click sound
		if (await tryCursor('Assets/WinXp/Sounds/Windows XP Menu Command.wav')) {
			const clickAudio = new Audio('Assets/WinXp/Sounds/Windows XP Menu Command.wav');
			// play on interactive clicks
			document.addEventListener('click', (e) => {
				const tag = e.target.tagName.toLowerCase();
				if (tag === 'a' || tag === 'button' || e.target.closest('.xp-btn')) {
					try { clickAudio.currentTime = 0; clickAudio.play(); } catch (e) {}
				}
			});
		}
	})();

async function testConnection(){

	if (typeof supabaseClient === 'undefined') return;
	try {
		const { data, error } = await supabaseClient.from('agents').select('username,password,access_level').limit(1);
		console.log('supabase agents test:', data, error);
	} catch (e) { console.error('testConnection error', e); }


if (typeof supabaseClient !== 'undefined') testConnection();

}


testConnection();