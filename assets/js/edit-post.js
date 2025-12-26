const API_BASE_URL = 'https://dummyjson.com';

async function fetchPostDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (!postId) {
        alert("Invalid post ID");
        return;
    }

    try {
        const postResponse = await fetch(`${API_BASE_URL}/posts/${postId}`);
        const post = await postResponse.json();

        const userResponse = await fetch(`${API_BASE_URL}/users`);
        const data = await userResponse.json();

        const autherSelect = document.getElementById("auther-name");
        autherSelect.innerHTML = `<option value="">Select Author</option>`;

        data.users.forEach(user => {
            const option = document.createElement("option");
            option.value = user.id;
            option.textContent = `${user.firstName} ${user.lastName}`;

            // ⭐ Set current author
            if (user.id === post.userId) {
                option.selected = true;
            }

            autherSelect.appendChild(option);
        });

        displayPostDetails(post);

    } catch (error) {
        console.error('Error fetching post:', error);
        alert("An error occurred while loading the post");
    }
}

function displayPostDetails(post) {
    document.getElementById("post-title").value = post.title;
    document.getElementById("post-content").value = post.body;
    document.getElementById("post-tags").value = post.tags.join(", ");
}

async function updatePost(event) {
    event.preventDefault();

    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    const updatedPost = {
        title: document.getElementById("post-title").value,
        body: document.getElementById("post-content").value,

        // Convert text to array
        tags: document
            .getElementById("post-tags")
            .value
            .split(",")
            .map(tag => tag.trim())
            .filter(tag => tag !== "")
    };

    try {
        const response = await fetch(`https://dummyjson.com/posts/${postId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedPost)
        });

        if (response.ok) {
            alert("Post updated successfully");
            console.log('Updated Post:', updatedPost);
            window.location.href = `post.html?id=${postId}`;
        } else {
            alert("An error occurred while updating the post");
        }

    } catch (error) {
        console.error(error);
        alert("Failed to connect to the server");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    fetchPostDetails();
    document
        .getElementById("edit-post-form")
        .addEventListener("submit", updatePost);
});
