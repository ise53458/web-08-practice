async function loadProfile() {
  const div = document.getElementById('profile');

  try {
    const res  = await apiFetch('/api/profile');
    const data = await res.json();

    if (res.status === 401) {
      div.innerHTML = `<p class="error">${data.error} — <a href="login.html">Log in</a></p>`;
      return;
    }

    div.innerHTML = `
      <p><strong>Name:</strong>  ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Role:</strong>  ${data.role}</p>
      <button onclick="logout()">Log out</button>
    `;
  } catch (err) {
    div.innerHTML = `<p class="error">Network error: ${err.message}</p>`;
  }
}

function logout() {
  clearToken();
  window.location.href = 'login.html';
}

loadProfile();
