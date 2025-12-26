function initNavbar() {
    // تحديد الصفحة الحالية
    const path = window.location.pathname.toLowerCase();

   
    const isPosts = path.includes("posts") && !path.includes("add") && !path.includes("edit");
    const isAddPost = path.includes("add-post.html");
    const isEditPost = path.includes("edit-post");
const postData =path.includes("post.html");
    // عناصر الـ DOM
    const navButtons = document.getElementById("nav-buttons");
    const navPage = document.getElementById("nav-page");

    if (!navButtons || !navPage) return;

 

    // ✅ Posts Page
     if (isPosts) {
           navButtons.innerHTML = `<a href="/">Back to Dashboard</a>`;
        navPage.innerHTML = `<h2>Post</h2>`;
    }

    // ✅ Add Post Page
    else if (isAddPost) {
        navButtons.innerHTML = `<a href="/">Back to Dashboard</a>`;
        navPage.innerHTML = `<h2>Add New Post</h2>`;
    }

    // ✅ Edit Post Page
    else if (isEditPost) {
           navButtons.innerHTML = `<a href="/">Back to Dashboard</a>`;
        navPage.innerHTML = `<h2>Edit Post</h2>`;
    }
    else if (postData) {
           navButtons.innerHTML = `<a href="/">Back to Dashboard</a>`;
        navPage.innerHTML = `<h2>Post Details</h2>`;
    }

    // ✅ Home Page (default)
    else {
          navButtons.innerHTML = `<a href="add-post.html">add new posts</a>`;
        navPage.innerHTML = `<h2>Home Page</h2>`;
    }
}
