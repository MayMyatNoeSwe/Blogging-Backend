<?php
session_start();
require 'partials/config.php';
require 'partials/functions.php';

$now = new DateTime('now');
$now = $now->format('Y-m-d H:i:s');

$errors = [];

if (isset($_POST['login'])) {
    $email = trim($_POST['email']);
    $password = trim($_POST['password']);

    empty($email) ? $errors[] = "Email is required." : null;
    empty($password) ? $errors[] = "Password is required." : null;

    if (count($errors) === 0) {
        if ($email === 'admin@admin.com' && $password === 'admin') {
            $_SESSION['admin'] = true;
            $_SESSION['name'] = 'Admin';
            $_SESSION['role'] = 'admin';
            header("Location: index.php");
            exit;
        } else {
            $errors[] = "Invalid email or password.";
        }
    }
}
?>

<?php require './partials/header.php'; ?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Login - Book Blog</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />

    <style>
    body {
        margin: 0;
        padding: 0;
        height: 100vh;
        background-image: url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1350&q=80');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        background-attachment: fixed;
        font-family: 'Segoe UI', sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .card.glass-card {
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
        padding: 2.5rem;
        color: #fff;
    }

    .login-title {
        font-size: 2.5rem;
        font-weight: bold;
        text-align: center;
        margin-bottom: 2rem;
    }

    .form-label {
        color: #fff;
    }

    .form-control {
        background: transparent;
        border: none;
        border-bottom: 1px solid rgba(255, 255, 255, 0.7);
        border-radius: 5px;
        color: #fff;
        padding: 0.75rem;
    }

    .form-control:focus {
        background: transparent;
        border-color: #fff;
        box-shadow: none;
        color: #fff;
    }

    .form-control::placeholder {
        color: rgba(255, 255, 255, 0.7);
    }

    .login-button {
        background-color: #fff;
        color: #4a008a;
        border: none;
        border-radius: 25px;
        padding: 0.75rem 1.5rem;
        font-size: 1.2rem;
        font-weight: bold;
        margin-top: 1rem;
        transition: background-color 0.3s ease, color 0.3s ease;
    }

    .login-button:hover {
        background-color: #f0f0f0;
        color: #330066;
    }

    .register-link {
        color: #fff;
        font-size: 0.9rem;
        margin-top: 1.5rem;
    }

    .register-link a {
        color: #fff;
        font-weight: bold;
        text-decoration: none;
    }

    .register-link a:hover {
        text-decoration: underline;
        color: #f0f0f0;
    }

    .footer-text {
        text-align: center;
        color: rgba(255, 255, 255, 0.8);
        font-size: 0.85rem;
        margin-top: 2rem;
    }

    @media (max-width: 768px) {
        .card.glass-card {
            padding: 2rem 1.5rem;
        }

        .login-title {
            font-size: 2rem;
        }
    }
    </style>
</head>

<body>
    <div class="container d-flex justify-content-center align-items-center min-vh-100">
        <div class="col-md-6 col-lg-4">
            <div class="card glass-card p-4">
                <div class="card-body">
                    <h3 class="card-title login-title">Login</h3>

                    <?php if (!empty($errors)): ?>
                    <div class="alert alert-danger">
                        <ul class="mb-0">
                            <?php foreach ($errors as $error): ?>
                            <li>
                                <?= htmlspecialchars($error) ?>
                            </li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                    <?php endif; ?>

                    <form method="POST" action="">
                        <div class="mb-3">
                            <label for="email" class="form-label">Email</label>
                            <input type="email" class="form-control" id="email" name="email" placeholder="Enter email"
                                required>
                        </div>

                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" class="form-control" id="password" name="password"
                                placeholder="Enter password" required>
                        </div>

                        <button type="submit" name="login" class="btn btn-primary w-100 login-button">Log in</button>

                        <p class="text-center mt-3 register-link">
                            Don't have an account? <a href="register.php">Register</a>
                        </p>
                    </form>
                </div>
            </div>
            <p class="footer-text">©
                <?= date("Y") ?> Book Blog Panel
            </p>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>

</html>