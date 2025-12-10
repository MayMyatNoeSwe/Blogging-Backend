// Posts Management
class PostsManager {
    constructor() {
        this.posts = [];
        this.init();
    }

    init() {
        this.setupPostForm();
        this.setupFilters();
        this.loadPosts();
    }

    setupPostForm() {
        const addPostBtn = document.getElementById('addPostBtn');
        const addPostForm = document.getElementById('addPostForm');

        if (addPostBtn) {
            addPostBtn.addEventListener('click', () => {
                dashboard.openModal('addPostModal');
            });
        }

        if (addPostForm) {
            addPostForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handlePostSubmit(e);
            });
        }
    }

    setupFilters() {
        const statusFilter = document.getElementById('statusFilter');
        const categoryFilter = document.getElementById('categoryFilter');

        if (statusFilter) {
            statusFilter.addEventListener('change', () => {
                this.filterPosts();
            });
        }

        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => {
                this.filterPosts();
            });
        }
    }

    handlePostSubmit(e) {
        const formData = new FormData(e.target);
        const post = {
            id: Date.now(),
            title: formData.get('title'),
            category: formData.get('category'),
            content: formData.get('content'),
            status: formData.get('status'),
            author: 'Current User', // Would get from auth
            date: new Date().toISOString().split('T')[0]
        };

        this.posts.push(post);
        this.renderPosts();
        dashboard.closeModal();
        e.target.reset();
        
        // Show success message
        this.showMessage('Post created successfully!', 'success');
    }

    filterPosts() {
        const statusFilter = document.getElementById('statusFilter').value;
        const categoryFilter = document.getElementById('categoryFilter').value;

        let filteredPosts = this.posts;

        if (statusFilter) {
            filteredPosts = filteredPosts.filter(post => post.status === statusFilter);
        }

        if (categoryFilter) {
            filteredPosts = filteredPosts.filter(post => post.category === categoryFilter);
        }

        this.renderPosts(filteredPosts);
    }

    loadPosts() {
        // Simulate API call
        this.posts = [
            {
                id: 1,
                title: 'Getting Started with React',
                author: 'John Doe',
                category: 'technology',
                status: 'published',
                date: '2024-01-15'
            },
            {
                id: 2,
                title: 'CSS Grid Layout Guide',
                author: 'Jane Smith',
                category: 'technology',
                status: 'draft',
                date: '2024-01-14'
            },
            {
                id: 3,
                title: 'Healthy Lifestyle Tips',
                author: 'Mike Johnson',
                category: 'lifestyle',
                status: 'published',
                date: '2024-01-13'
            }
        ];

        this.renderPosts();
    }

    renderPosts(posts = this.posts) {
        const postsTable = document.getElementById('postsTable');
        if (!postsTable) return;

        postsTable.innerHTML = posts.map(post => `
            <tr>
                <td>${post.title}</td>
                <td>${post.author}</td>
                <td>${post.category}</td>
                <td><span class="status-badge status-${post.status}">${post.status}</span></td>
                <td>${post.date}</td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="postsManager.editPost(${post.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="postsManager.deletePost(${post.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    editPost(id) {
        const post = this.posts.find(p => p.id === id);
        if (post) {
            // Populate form with post data
            document.querySelector('[name="title"]').value = post.title;
            document.querySelector('[name="category"]').value = post.category;
            document.querySelector('[name="content"]').value = post.content || '';
            document.querySelector('[name="status"]').value = post.status;
            
            dashboard.openModal('addPostModal');
        }
    }

    deletePost(id) {
        if (confirm('Are you sure you want to delete this post?')) {
            this.posts = this.posts.filter(post => post.id !== id);
            this.renderPosts();
            this.showMessage('Post deleted successfully!', 'success');
        }
    }

    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Initialize posts manager
document.addEventListener('DOMContentLoaded', () => {
    window.postsManager = new PostsManager();
});