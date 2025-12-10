// Dashboard JavaScript (continued)
class Dashboard {
    constructor() {
        this.currentPage = 'dashboard';
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupModals();
        this.setupUserMenu();
        this.setupMobileMenu();
        this.loadDashboardData();
        this.setupCharts();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.showPage(page);
                this.updateActiveNav(link);
            });
        });
    }

    showPage(page) {
        // Hide all pages
        document.querySelectorAll('.page-content').forEach(pageEl => {
            pageEl.style.display = 'none';
        });

        // Show selected page
        const pageElement = document.getElementById(`${page}-page`);
        if (pageElement) {
            pageElement.style.display = 'block';
        }

        // Update page title
        const pageTitle = document.querySelector('.page-title');
        pageTitle.textContent = this.getPageTitle(page);

        this.currentPage = page;
        this.loadPageData(page);
    }

    updateActiveNav(activeLink) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeLink.parentElement.classList.add('active');
    }

    getPageTitle(page) {
        const titles = {
            'dashboard': 'Dashboard',
            'posts': 'Posts',
            'users': 'Users',
            'comments': 'Comments',
            'analytics': 'Analytics',
            'settings': 'Settings'
        };
        return titles[page] || 'Dashboard';
    }

    setupModals() {
        const modals = document.querySelectorAll('.modal');
        const closeButtons = document.querySelectorAll('.close-modal');

        closeButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.closeModal();
            });
        });

        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        });
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }

    setupUserMenu() {
        const userMenu = document.querySelector('.user-menu');
        const userDropdown = document.querySelector('.user-dropdown');

        userMenu.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.style.display = userDropdown.style.display === 'block' ? 'none' : 'block';
        });

        document.addEventListener('click', () => {
            userDropdown.style.display = 'none';
        });
    }

    setupMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.querySelector('.sidebar');

        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });
    }

    loadDashboardData() {
        // Simulate loading dashboard data
        this.updateStatsCards();
        this.loadRecentActivity();
    }

    updateStatsCards() {
        // In a real app, this would fetch data from API
        const stats = {
            posts: 248,
            users: 1842,
            comments: 392,
            views: 15800
        };

        // Update stat cards with animation
        this.animateCounter('.stat-card:nth-child(1) h3', stats.posts);
        this.animateCounter('.stat-card:nth-child(2) h3', stats.users);
        this.animateCounter('.stat-card:nth-child(3) h3', stats.comments);
        this.animateCounter('.stat-card:nth-child(4) h3', stats.views);
    }

    animateCounter(selector, target) {
        const element = document.querySelector(selector);
        if (!element) return;

        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (target > 1000) {
                element.textContent = (current / 1000).toFixed(1) + 'K';
            } else {
                element.textContent = Math.floor(current);
            }
        }, 30);
    }

    loadRecentActivity() {
        const activities = [
            {
                icon: 'fas fa-plus-circle',
                text: 'New post published: "10 Tips for Better Writing"',
                time: '2 hours ago'
            },
            {
                icon: 'fas fa-comment',
                text: 'New comment on "JavaScript Fundamentals"',
                time: '4 hours ago'
            },
            {
                icon: 'fas fa-user-plus',
                text: 'New user registered: john.doe@email.com',
                time: '6 hours ago'
            }
        ];

        const activityList = document.querySelector('.activity-list');
        if (activityList) {
            activityList.innerHTML = activities.map(activity => `
                <div class="activity-item">
                    <i class="${activity.icon}"></i>
                    <span>${activity.text}</span>
                    <small>${activity.time}</small>
                </div>
            `).join('');
        }
    }

    setupCharts() {
        // Traffic Chart
        const trafficCtx = document.getElementById('trafficChart');
        if (trafficCtx) {
            new Chart(trafficCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Page Views',
                        data: [1200, 1900, 3000, 5000, 2000, 3000],
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }

        // Page Views Chart for Analytics
        const pageViewsCtx = document.getElementById('pageViewsChart');
        if (pageViewsCtx) {
            new Chart(pageViewsCtx, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Views',
                        data: [120, 190, 300, 500, 200, 300, 450],
                        backgroundColor: '#3498db'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
        }
    }

    loadPageData(page) {
        switch(page) {
            case 'posts':
                this.loadPosts();
                break;
            case 'users':
                this.loadUsers();
                break;
            case 'comments':
                this.loadComments();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
        }
    }

    loadPosts() {
        const posts = [
            {
                id: 1,
                title: 'Getting Started with React',
                author: 'John Doe',
                category: 'Technology',
                status: 'published',
                date: '2024-01-15'
            },
            {
                id: 2,
                title: 'CSS Grid Layout Guide',
                author: 'Jane Smith',
                category: 'Technology',
                status: 'draft',
                date: '2024-01-14'
            },
            {
                id: 3,
                title: 'Healthy Lifestyle Tips',
                author: 'Mike Johnson',
                category: 'Lifestyle',
                status: 'published',
                date: '2024-01-13'
            }
        ];

        const postsTable = document.getElementById('postsTable');
        if (postsTable) {
            postsTable.innerHTML = posts.map(post => `
                <tr>
                    <td>${post.title}</td>
                    <td>${post.author}</td>
                    <td>${post.category}</td>
                    <td><span class="status-badge status-${post.status}">${post.status}</span></td>
                    <td>${post.date}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="dashboard.editPost(${post.id})">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="dashboard.deletePost(${post.id})">Delete</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadUsers() {
        const users = [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                role: 'Admin',
                posts: 15,
                joined: '2023-01-15'
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane@example.com',
                role: 'Editor',
                posts: 8,
                joined: '2023-02-20'
            },
            {
                id: 3,
                name: 'Mike Johnson',
                email: 'mike@example.com',
                role: 'Author',
                posts: 12,
                joined: '2023-03-10'
            }
        ];

        const usersTable = document.getElementById('usersTable');
        if (usersTable) {
            usersTable.innerHTML = users.map(user => `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.role}</td>
                    <td>${user.posts}</td>
                    <td>${user.joined}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="dashboard.editUser(${user.id})">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="dashboard.deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadComments() {
        const comments = [
            {
                id: 1,
                comment: 'Great article! Very helpful.',
                author: 'Alice Brown',
                post: 'Getting Started with React',
                status: 'approved',
                date: '2024-01-16'
            },
            {
                id: 2,
                comment: 'I disagree with some points...',
                author: 'Bob Wilson',
                post: 'CSS Grid Layout Guide',
                status: 'pending',
                date: '2024-01-15'
            }
        ];

        const commentsTable = document.getElementById('commentsTable');
        if (commentsTable) {
            commentsTable.innerHTML = comments.map(comment => `
                <tr>
                    <td>${comment.comment.substring(0, 50)}...</td>
                    <td>${comment.author}</td>
                    <td>${comment.post}</td>
                    <td><span class="status-badge status-${comment.status}">${comment.status}</span></td>
                    <td>${comment.date}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="dashboard.approveComment(${comment.id})">Approve</button>
                        <button class="btn btn-danger btn-sm" onclick="dashboard.deleteComment(${comment.id})">Delete</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    loadAnalytics() {
        // Analytics data would be loaded here
        setTimeout(() => {
            this.setupCharts();
        }, 100);
    }

    // Action methods
    editPost(id) {
        console.log('Edit post:', id);
        // Implement edit functionality
    }

    deletePost(id) {
        if (confirm('Are you sure you want to delete this post?')) {
            console.log('Delete post:', id);
            // Implement delete functionality
        }
    }

    editUser(id) {
        console.log('Edit user:', id);
        // Implement edit functionality
    }

    deleteUser(id) {
        if (confirm('Are you sure you want to delete this user?')) {
            console.log('Delete user:', id);
            // Implement delete functionality
        }
    }

    approveComment(id) {
        console.log('Approve comment:', id);
        // Implement approve functionality
    }

    deleteComment(id) {
        if (confirm('Are you sure you want to delete this comment?')) {
            console.log('Delete comment:', id);
            // Implement delete functionality
        }
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new Dashboard();
});