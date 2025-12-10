<?php
session_start();
if (!isset($_SESSION['name']) || !isset($_SESSION['role']) || $_SESSION['role'] !== 'admin') {
    header("Location: admin_login.php");
    exit(); // Stops script execution immediately
}
?>


require 'partials/header.php' ?>
<div class="admin-container">
    <!-- Sidebar -->
    <?php require 'components/sidebar.php' ?>
    <!-- Main Content -->
    <main class="main-content">
        <!-- Header -->
        <header class="header">
            <div class="header-left">
                <button class="menu-toggle" id="menuToggle">
                    <i class="fas fa-bars"></i>
                </button>
                <h1 class="page-title">Dashboard</h1>
            </div>
            <div class="header-right">
                <div class="search-box">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Search...">
                </div>
                <div class="notifications">
                    <i class="fas fa-bell"></i>
                    <span class="notification-count">3</span>
                </div>
                <div class="user-menu">
                    <img src="https://via.placeholder.com/40" alt="User" class="user-avatar">
                    <div class="user-dropdown">
                        <div class="dropdown-item">Profile</div>
                        <div class="dropdown-item">Settings</div>
                        <div class="dropdown-item">Logout</div>
                    </div>
                </div>
            </div>
        </header>

        <!-- Dashboard Content -->
        <div class="content" id="content">
            <div class="page-content" id="dashboard-page">
                <!-- Stats Cards -->
                <?php require 'components/stats.php' ?>

                <!-- Charts and Recent Activity -->
                <?php require 'components/chart.php' ?>
            </div>

            <!-- Posts Page -->
            <?php require 'components/posts.php' ?>
            <!-- Users Page -->
            <?php require 'components/users.php' ?>

            <!-- Comments Page -->
            <?php require 'components/comments.php' ?>
            <!-- Analytics Page -->
            <?php require 'components/analytics.php' ?>

            <!-- Settings Page -->
            <?php require 'components/settings.php' ?>
        </div>
    </main>
</div>

<!-- Modals -->
<?php require 'components/modals.php' ?>

<?php require 'partials/footer.php' ?>