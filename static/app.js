const postContainer = document.querySelector("#posts");
const statusBadge = document.querySelector("#status");
const statusText = document.querySelector("#status-text");
const postCount = document.querySelector("#post-count");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

async function loadPosts() {
  statusBadge.className = "status loading";
  statusText.textContent = "Connecting…";
  postContainer.innerHTML = '<div class="state">Fetching posts from the backend…</div>';

  try {
    // FastAPI serves both this page and the API, so a relative URL works locally and when deployed.
    const response = await fetch("/api/posts");
    if (!response.ok) throw new Error(`Backend returned ${response.status}`);

    const posts = await response.json();
    if (!Array.isArray(posts)) throw new Error("Unexpected response from the backend");

    postCount.textContent = `${posts.length} ${posts.length === 1 ? "note" : "notes"}`;
    statusBadge.className = "status";
    statusText.textContent = "Backend connected";
    postContainer.innerHTML = posts.length
      ? posts.map((post) => `
          <article class="card">
            <div class="card-top"><span>${escapeHtml(post.date_posted)}</span><span class="tag">Note ${escapeHtml(post.id)}</span></div>
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.content)}</p>
            <div class="author">By ${escapeHtml(post.author)}</div>
          </article>`).join("")
      : '<div class="state">No posts yet.</div>';
  } catch (error) {
    statusBadge.className = "status offline";
    statusText.textContent = "Backend unavailable";
    postContainer.innerHTML = `<div class="state error">Could not load posts. ${escapeHtml(error.message)}<br>Check that the FastAPI server is running, then refresh.</div>`;
  }
}

loadPosts();
