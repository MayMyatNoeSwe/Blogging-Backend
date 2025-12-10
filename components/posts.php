<div class="page-content" id="posts-page" style="display: none;">
    <div class="page-header">
        <h2>Posts Management</h2>
        <button class="btn btn-primary" id="addPostBtn">
            <i class="fas fa-plus"></i> Add New Post
        </button>
    </div>

    <div class="filters">
        <select id="statusFilter">
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
        </select>
        <select id="categoryFilter">
            <option value="">All Categories</option>
            <option value="technology">Technology</option>
            <option value="lifestyle">Lifestyle</option>
            <option value="business">Business</option>
        </select>
    </div>

    <div class="table-container">
        <table class="data-table">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="postsTable">
                <!-- Dynamic content will be loaded here -->
            </tbody>
        </table>
    </div>
</div>