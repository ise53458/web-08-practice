document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('msg');

  const email    = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const res  = await apiFetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      msg.className   = 'error';
      msg.textContent = data.error;
      return;
    }

    setToken(data.token);
    window.location.href = 'profile.html';

  } catch (err) {
    msg.className   = 'error';
    msg.textContent = `Network error: ${err.message}`;
  }
});
