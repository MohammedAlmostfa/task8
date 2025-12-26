const API_BASE_URL = "https://dummyjson.com";

async function fetchPosts() {
    try {
        const response = await fetch(`${API_BASE_URL}/posts`);
        const data = await response.json();
        const PostsWithUsers = await Promise.all(
            data.posts.map(async (post) => {
                const userResponse = await fetch(
                    `${API_BASE_URL}/users/${post.userId}`
                );
                const userData = await userResponse.json();
                return {
                    ...post,
                    authorName: `${userData.firstName} ${userData.lastName}`,
                };
            })
        );

        displayPosts(PostsWithUsers);
    } catch (error) {
        console.error("Error fetching posts:", error);
        document.getElementById("postsContainer").innerHTML =
            '<div class="error"> حدث خطأ أثناء تحميل المنشورات</div>';
    }
}

function displayPosts(posts) {
    const container = document.getElementById("postsContainer");

    if (!posts || posts.length === 0) {
        container.innerHTML = '<div class="error">لا توجد منشورات لعرضها</div>';
        return;
    }

    const postsHTML = posts
        .map(
            (post) => `
        <div class="post-card">
            <h2 class="post-title">${post.title}</h2>
            <p class="post-body">${post.body.substring(0, 120)}...</p>

            <div class="post-meta">
                <span class="post-likes">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
</svg>
                
                ${post.reactions.likes}</span>
             <span class="post-author">
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg>
  ${post.authorName}
</span>
            </div>

            
        <a href="post.html?id=${post.id}&author=${encodeURIComponent(
        post.authorName
      )}" 
   class="view-details-btn">عرض التفاصيل</a>

        </div>
    `
        )
        .join("");

    container.innerHTML = `<div class="posts-grid">${postsHTML}</div>`;
}

window.addEventListener("DOMContentLoaded", fetchPosts);