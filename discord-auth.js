// Minimal Discord OAuth client helpers for static site
(function(){
  function buildAuthUrl(){
    const clientId = window.DISCORD_CLIENT_ID || '';
    const redirectUri = window.DISCORD_REDIRECT_URI || (window.location.origin + '/login.html');
    const scope = 'identify email';
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: scope,
      prompt: 'consent'
    });
    return 'https://discord.com/api/oauth2/authorize?' + params.toString();
  }

  window.startDiscordLogin = function(){
    if (!window.DISCORD_CLIENT_ID) {
      alert('Discord client not configured. Set window.DISCORD_CLIENT_ID.');
      return;
    }
    window.location.href = buildAuthUrl();
  };

  async function handleCallback(){
    const params = new URLSearchParams(location.search);
    const code = params.get('code');
    const error = params.get('error');
    const msgEl = document.getElementById('login-msg');
    if (!code && !error) return;
    if (error) {
      msgEl && (msgEl.textContent = 'Discord login error: ' + error);
      return;
    }
    try {
      msgEl && (msgEl.textContent = 'Completing Discord login...');
      const tokenEndpoint = window.DISCORD_TOKEN_ENDPOINT || '/auth/discord/exchange';
      const redirect_uri = window.DISCORD_REDIRECT_URI || (window.location.origin + '/login.html');
      const resp = await fetch(tokenEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, redirect_uri })
      });
      if (!resp.ok) throw new Error('Token exchange failed: ' + resp.status);
      const body = await resp.json();
      if (body.error) throw new Error(body.error);
      // Expect server to return at least: { username, access_level }
      if (!body.username) throw new Error('Invalid exchange response');
      localStorage.setItem('username', body.username);
      localStorage.setItem('access_level', body.access_level || body.accessLevel || 'agent');
      // clean URL and redirect
      history.replaceState({}, document.title, location.pathname);
      window.location.href = 'dashboard.html';
    } catch (e) {
      console.error('Discord callback error', e);
      msgEl && (msgEl.textContent = 'Discord login failed: ' + e.message);
    }
  }

  window.addEventListener('DOMContentLoaded', handleCallback);
})();
