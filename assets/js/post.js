const API_BASE_URL = "https://dummyjson.com";

async function fetchPostDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get("id");
  document.getElementById("editBtn").href = `edit-post.html?id=${postId}`;

  if (!postId) {
    document.getElementById("postDetailsContainer").innerHTML =
      '<div class="error">معرف المنشور غير صالح</div>';
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`);
    const post = await response.json();

    const authorName = urlParams.get("author") || "Unknown Author";

    const commentResponse = await fetch(
      `${API_BASE_URL}/posts/${postId}/comments`
    );
    const commentsResponseData = await commentResponse.json();
    const comments = commentsResponseData.comments || [];
    localStorage.setItem("postData", JSON.stringify(post));

    displayPostDetails(post, authorName, comments);
  } catch (error) {
    console.error("Error fetching post details:", error);
    document.getElementById("postDetailsContainer").innerHTML =
      '<div class="error">حدث خطأ أثناء تحميل تفاصيل المنشور</div>';
  }
}

function displayPostDetails(post, authorName, comments) {
  const container = document.getElementById("postDetailsContainer");

  const postHTML = `
        <div class="post-detail-card">
            <h2 class="post-title">${post.title}</h2>
            <p class="post-body">${post.body}</p>

            <div class="post-tags">
                ${post.tags
                  .map((tag) => `<span class="tag">${tag}</span>`)
                  .join("")}
            </div>

            <div class="post-meta">
                <span class="post-likes"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
</svg> ${post.reactions.likes}</span>
                <span class="post-author"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg> ${authorName}</span>
            </div>
        </div>
    `;

  container.innerHTML = postHTML;

  const commentsContainer = document.getElementById("commentsContainer");

  if (comments.length === 0) {
    commentsContainer.innerHTML = "<p>No comments available.</p>";
  } else {
    commentsContainer.innerHTML = comments
      .map(
        (comment) => `
            <div class="comment-card">
                <h4 class="comment-author">${comment.user.fullName}</h4>
                <p class="comment-body">${comment.body}</p>
                <span class="post-likes"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
</svg> ${comment.likes}</span>
            </div>
        `
      )
      .join("");
  }
}

window.addEventListener("DOMContentLoaded", fetchPostDetails);

async function deletePost(event) {
  event.preventDefault();

  const confirmDelete = confirm("هل أنت متأكد من حذف المنشور؟");
  if (!confirmDelete) return;

  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get("id");

  if (!postId) {
    alert("معرف المنشور غير صالح");
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("تم حذف المنشور بنجاح");
          window.location.href = "/";
    } else {
      alert("فشل في حذف المنشور");
    }
  } catch (error) {
    console.error(error);
    alert("تعذر الاتصال بالسيرفر");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const deletePostBtn = document.getElementById("deleteBtn");
  console.log("delete btn loaded");

  if (deletePostBtn) {
    deletePostBtn.addEventListener("click", deletePost);
  }
});
