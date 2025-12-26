const API_BASE_URL = 'https://dummyjson.com';
const addpostbtn = document.getElementById("add-post-btn");
async function fetchAuthors() {
    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        const data = await response.json();
        const autherSelect = document.getElementById("auther-name");

        data.users.forEach(user => {
            const option = document.createElement("option");
            option.value = user.id;
            option.textContent = `${user.firstName} ${user.lastName}`;
            autherSelect.appendChild(option);
        });

    } catch (error) {
        console.error("Error fetching authors:", error);
    }
}

window.addEventListener("DOMContentLoaded", fetchAuthors);

async function addNewPost(event) {
    event.preventDefault();

    const title = document.getElementById("post-title").value;
    const body = document.getElementById("post-content").value;
    const autherId = document.getElementById("auther-name").value;

    const response = await fetch(`${API_BASE_URL}/posts/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: title,
            body: body,
            userId: parseInt(autherId)
        })
    });

    if (response.ok) {
        alert('post add successfully'); 
        console.log(` ===== New Post Data ===== Title: ${title} Body: ${body} Author ID: ${autherId} ========================= `);
        window.location.href = "/";
    } else {
        console.error("Failed to add post.");
        alert('Failed to add post. Please try again.');
    }
}
addpostbtn.addEventListener("click", addNewPost);
