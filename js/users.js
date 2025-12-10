//User Management
class UsersManager {
    constructor() {
        this.users = [];
        this.init();
    }

    init() {
        this.setupUserForm();
        this.loadUsers();
    }

    setupUserForm() {
        const addUserBtn = document.getElementById('addUserBtn');
        
        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => {
                this.openUserModal();
            });
        }
    }

    openUserModal() {
        // Create user modal HTML if it doesn't exist
        const modalHTML = `
            <div class="modal" id="addUserModal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Add New User</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="addUserForm">
                            <div class="form-group">
                                <label>Name</label>
                                <input type="text" name="name" required>
                            </div>
                            <div class="form-group">
                                <label>Email</label>
                                <input type="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label>Role</label>
                                <select name="role" required>
                                    <option value="">Select Role</option>
                                    <option value="admin">Admin</option>
                                    <option value="editor">Editor</option>
                                    <option value="author">Author</option>
                                    <option value="subscriber">Subscriber</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Password</label>
                                <input type="password" name="password" required>
                            </div>
                            <div class="form-actions">
                                <button type="button" class="btn btn-secondary close-modal">Cancel</button>
                                <button type="submit" class="btn btn-primary">Save User</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        // Add modal to DOM if it doesn't exist
        if (!document.getElementById('addUserModal')) {
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            
            // Setup form submission
            document.getElementById('addUserForm').addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleUserSubmit(e);
            });
        }

        dashboard.openModal('addUserModal');
    }

    handleUserSubmit(e) {
        const formData = new FormData(e.target);
        const user = {
            id: Date.now(),
            name: formData.get('name'),
            email: formData.get('email'),
            role: formData.get('role'),
            posts: 0,
            joined: new Date().toISOString().split('T')[0]
        };

        this.users.push(user);
        this.renderUsers();
        dashboard.closeModal();
        e.target.reset();
        
        this.showMessage('User created successfully!', 'success');
    }

    // loadUsers() {
    //     // Simulate API call
    //     this.users = [
    //         {
    //             id: 1,
    //             name: 'John Doe',
    //             email: 'john@example.com',
    //             role: 'admin',
    //             posts: 15,
    //             joined: '2023-01-15'
    //         },
    //         {
    //             id: 2,
    //             name: 'Jane Smith',
    //             email: 'jane@example.com',
    //             role: 'editor',
    //             posts: 8,
    //             joined: '2023-02-20'
    //         },
    //         {
    //             id: 3,
    //             name: 'Mike Johnson',
    //             email: 'mike@example.com',
    //             role: 'author',
    //             posts: 12,
    //             joined: '2023-03-10'
    //         }
    //     ];

    //     this.renderUsers();
    // }

    // renderUsers() {
    //     const usersTable = document.getElementById('usersTable');
    //     if (!usersTable) return;

    //     usersTable.innerHTML = this.users.map(user => `
    //         <tr>
    //             <td>${user.name}</td>
    //             <td>${user.email}</td>
    //             <td><span class="role-badge role-${user.role}">${user.role}</span></td>
    //             <td>${user.posts}</td>
    //             <td>${user.joined}</td>
    //             <td>
    //                 <button class="btn btn-primary btn-sm" onclick="usersManager.editUser(${user.id})">Edit</button>
    //                 <button class="btn btn-danger btn-sm" onclick="usersManager.deleteUser(${user.id})">Delete</button>
    //             </td>
    //         </tr>
    //     `).join('');
    // }

    // editUser(id) {
    //     const user = this.users.find(u => u.id === id);
    //     if (user) {
    //         this.openUserModal();
            
    //         // Wait for modal to be created then populate
    //         setTimeout(() => {
    //             document.querySelector('[name="name"]').value = user.name;
    //             document.querySelector('[name="email"]').value = user.email;
    //             document.querySelector('[name="role"]').value = user.role;
    //         }, 100);
    //     }
    // }

    // deleteUser(id) {
    //     if (confirm('Are you sure you want to delete this user?')) {
    //         this.users = this.users.filter(user => user.id !== id);
    //         this.renderUsers();
    //         this.showMessage('User deleted successfully!', 'success');
    //     }
    // }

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

// Initialize users manager
document.addEventListener('DOMContentLoaded', () => {
    window.usersManager = new UsersManager();
});