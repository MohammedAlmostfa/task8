const API_BASE_URL = 'https://dummyjson.com';

async function deletePost(event) {
    event.preventDefault();

    const confirmDelete = confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (!postId) {
        alert("Invalid post ID");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert("Post deleted successfully");
               window.location.href = "/";
        } else {
            alert("Failed to delete the post");
        }

    } catch (error) {
        console.error(error);
        alert("Failed to connect to the server");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const deletePostBtn = document.getElementById("deleteBtn");


    if (deletePostBtn) {
        deletePostBtn.addEventListener("click", deletePost);
    }
});
