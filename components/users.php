<?php
//session_start();
require "partials/config.php";
// Assuming you have a database connection established

// Retrieve all users from the database
$query = "SELECT * FROM users";
$users = $pdo->prepare($query);
$users->execute();
$user_data = $users->fetchAll(PDO::FETCH_ASSOC);
//print_r($user_data);
//total posts count from users 
$total_posts_query = "SELECT COUNT(*) FROM posts";
$total_posts_stmt = $pdo->prepare($total_posts_query);
$total_posts_stmt->execute();
$total_posts = $total_posts_stmt->fetchColumn();
//total users count from users
$total_users_query = "SELECT COUNT(*) FROM users";
$total_users_stmt = $pdo->prepare($total_users_query);
$total_users_stmt->execute();
$total_users = $total_users_stmt->fetchColumn();
//total authors count from users
$total_authors_query = "SELECT COUNT(*) FROM users WHERE role_id = 2";
$total_authors_stmt = $pdo->prepare($total_authors_query);
$total_authors_stmt->execute();
$total_authors = $total_authors_stmt->fetchColumn();


//single-author post count


//print_r($post_count);
//change role
if (isset($_POST['change_role'])) {
    $role_id = $_POST['role_id'];
    $user_id = $_POST['user_id'];
    $change_role_query = "UPDATE users SET role_id = :role_id WHERE id= :user_id";
    $change_role_stmt = $pdo->prepare($change_role_query);
    $change_role_stmt->bindParam(':role_id', $role_id);
    $change_role_stmt->bindParam(':user_id', $user_id);
    $change_role_stmt->execute();
    //redirect to users.php
    echo "<script>window.location.href='index.php'</script>";
    //exit();
}



?>

<div class="page-content" id="users-page" style="display: none;">
    <div class="page-header">
        <h2>Users Management</h2>
        <button class="btn btn-primary" id="addUserBtn">
            <i class="fas fa-plus"></i> Add New User
        </button>
    </div>

    <div class="table-container">
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Posts</th>
                    <th>Joined</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($user_data as $user) {
                    if ($user['email'] == 'admin@admin.com') {
                        continue;
                    }
                    //from foreach => output $user , 
                    $user_id = $user['id'];
                    $qry = "SELECT COUNT(*) FROM posts WHERE user_id = :user_id";
                    $stmt = $pdo->prepare($qry);
                    $stmt->bindParam(':user_id', $user_id);
                    $stmt->execute();
                    $post_count = $stmt->fetchColumn();
                ?>
                    <tr>
                        <td style="text-transform: capitalize;"><?php echo $user['username']; ?></td>
                        <td><?php echo $user['email']; ?></td>

                        <td><?php if ($user['role_id'] == 1) {
                                echo 'Admin';
                            } else if ($user['role_id'] == 3) {
                                echo 'User';
                            } else {
                                echo 'Author';
                            } ?></td>

                        <td><?php echo $post_count ?></td>
                        <td><?php echo $user['created_date'] ?></td>
                        <td>

                            <button type="button" class="btn btn-success btn-sm" data-bs-toggle="modal"
                                data-bs-target="#roleModal<?php echo $user['id']; ?>">
                                Change Role
                            </button>

                            <!-- Role Change Modal -->
                            <div class="modal fade" id="roleModal<?php echo $user['id']; ?>" tabindex="-1"
                                aria-labelledby="roleModalLabel<?php echo $user['id']; ?>" aria-hidden="true">
                                <div class="modal-dialog">
                                    <div class="modal-content">
                                        <div class="modal-header">
                                            <h5 class="modal-title" id="roleModalLabel<?php echo $user['id']; ?>">Change
                                                Role for <?php echo $user['username']; ?></h5>
                                            <button type="button" class="btn-close" data-bs-dismiss="modal"
                                                aria-label="Close"></button>
                                        </div>
                                        <div class="modal-body">
                                            <form method="post">
                                                <input type="hidden" name="user_id" value="<?php echo $user['id']; ?>">
                                                <div class="mb-3">
                                                    <label for="roleSelect<?php echo $user['id']; ?>"
                                                        class="form-label">Select Role</label>

                                                    <select class="form-select" id="roleSelect<?php echo $user['id']; ?>"
                                                        name="role_id">
                                                        <?php
                                                        $qry = 'SELECT * FROM roles';
                                                        $roles = $pdo->prepare($qry);
                                                        $roles->execute();
                                                        $roles = $roles->fetchAll(PDO::FETCH_ASSOC);
                                                        //print_r($roles);
                                                        foreach ($roles as $role) {
                                                            echo '<option value="' . $role['id'] . '"';
                                                            echo ($user['role_id'] == $role['id']) ? 'selected' : '';
                                                            echo '>' . $role['name'] . '</option>';
                                                        }
                                                        ?>

                                                    </select>
                                                </div>
                                                <div class="modal-footer">
                                                    <button type="button" class="btn btn-secondary"
                                                        data-bs-dismiss="modal">Close</button>
                                                    <button type="submit" name="change_role" class="btn btn-primary">Save
                                                        changes</button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button class="btn btn-danger btn-sm">Show</button>
                        </td>

                    </tr>
                <?php } ?>
            </tbody>
        </table>
    </div>
</div>