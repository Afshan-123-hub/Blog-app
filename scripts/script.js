// Sample blog data
let blogs = [
    {
        id: 1,
        title: "Getting Started with Web Development",
        category: "technology",
        content: "Web development is an exciting field...",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
        author: "John Doe",
        date: "2026-08-15",
        status: "published"
    },
    {
        id: 2,
        title: "10 Tips for Better Lifestyle",
        category: "lifestyle",
        content: "Living a better life starts with small changes...",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
        author: "Jane Smith",
        date: "2026-08-14",
        status: "published"
    }
];

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Load featured posts on home page
    if (document.getElementById('blogGrid')) {
        displayFeaturedPosts();
    }

    // Load user posts on dashboard
    if (document.getElementById('userPosts')) {
        displayUserPosts();
        updateStats();
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Blog form
    const blogForm = document.getElementById('blogForm');
    if (blogForm) {
        blogForm.addEventListener('submit', handleBlogSubmit);
    }

    // Save draft button
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    if (saveDraftBtn) {
        saveDraftBtn.addEventListener('click', saveAsDraft);
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    // Check authentication
    checkAuth();
});

// Display featured posts
function displayFeaturedPosts() {
    const grid = document.getElementById('blogGrid');
    const publishedBlogs = blogs.filter(blog => blog.status === 'published');
    
    if (publishedBlogs.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No posts yet. Be the first to create one!</p>';
        return;
    }

    grid.innerHTML = publishedBlogs.map(blog => `
        <div class="blog-card">
            <img src="${blog.image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'}" alt="${blog.title}">
            <div class="blog-content">
                <h3>${blog.title}</h3>
                <p>${blog.content.substring(0, 100)}...</p>
                <div class="blog-meta">
                    <span>${blog.author}</span>
                    <span>${blog.date}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Display user posts on dashboard
function displayUserPosts() {
    const container = document.getElementById('userPosts');
    const userBlogs = blogs.filter(blog => blog.author === 'John Doe');
    
    if (userBlogs.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px;">You haven\'t created any posts yet.</p>';
        return;
    }

    container.innerHTML = userBlogs.map(blog => `
        <div class="blog-card">
            <div class="blog-content">
                <h3>${blog.title}</h3>
                <p>${blog.content.substring(0, 100)}...</p>
                <div class="blog-meta">
                    <span>Status: ${blog.status}</span>
                    <span>${blog.date}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Update statistics
function updateStats() {
    const userBlogs = blogs.filter(blog => blog.author === 'John Doe');
    document.getElementById('totalPosts').textContent = userBlogs.length;
    document.getElementById('draftPosts').textContent = userBlogs.filter(b => b.status === 'draft').length;
    document.getElementById('publishedPosts').textContent = userBlogs.filter(b => b.status === 'published').length;
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (email && password.length >= 8) {
        // Store user session
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        alert('Login successful!');
        window.location.href = 'dashboard.html';
    } else {
        alert('Please enter valid credentials (password must be at least 8 characters)');
    }
}

// Handle register
function handleRegister(e) {
    e.preventDefault();
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirm-password').value;
    
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    if (password.length < 8) {
        alert('Password must be at least 8 characters');
        return;
    }
    
    if (fullname && email) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', fullname);
        
        alert('Registration successful!');
        window.location.href = 'dashboard.html';
    }
}

// Handle blog submission
function handleBlogSubmit(e) {
    e.preventDefault();
    const title = document.getElementById('blogTitle').value;
    const category = document.getElementById('blogCategory').value;
    const content = document.getElementById('blogContent').value;
    const image = document.getElementById('blogImage').value;
    
    if (title && category && content) {
        const newBlog = {
            id: blogs.length + 1,
            title,
            category,
            content,
            image: image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
            author: localStorage.getItem('userName') || 'Anonymous',
            date: new Date().toISOString().split('T')[0],
            status: 'published'
        };
        
        blogs.push(newBlog);
        alert('Blog published successfully!');
        window.location.href = 'dashboard.html';
    } else {
        alert('Please fill in all required fields');
    }
}

// Save as draft
function saveAsDraft() {
    const title = document.getElementById('blogTitle').value;
    const category = document.getElementById('blogCategory').value;
    const content = document.getElementById('blogContent').value;
    const image = document.getElementById('blogImage').value;
    
    if (title && category && content) {
        const draftBlog = {
            id: blogs.length + 1,
            title,
            category,
            content,
            image: image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
            author: localStorage.getItem('userName') || 'Anonymous',
            date: new Date().toISOString().split('T')[0],
            status: 'draft'
        };
        
        blogs.push(draftBlog);
        alert('Blog saved as draft!');
        window.location.href = 'dashboard.html';
    } else {
        alert('Please fill in all required fields');
    }
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Check authentication
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Protected pages
    const protectedPages = ['dashboard.html', 'create-blog.html'];
    
    if (protectedPages.includes(currentPage) && !isLoggedIn) {
        window.location.href = 'login.html';
    }
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
});

console.log('🚀 BlogApp is running!');