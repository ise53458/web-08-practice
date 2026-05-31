async function loadPosts() {
  const list = document.getElementById('post-list');
  try {
    const res   = await apiFetch('/api/posts');
    const posts = await res.json();
    list.innerHTML = posts.map(p => `<li><strong>${p.title}</strong> — ${p.body}</li>`).join('');
  } catch (err) {
    list.innerHTML = `<li class="error">${err.message}</li>`;
  }
}

loadPosts();
