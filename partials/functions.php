<?php
// Define the function first
function clean_input($data)
{
    return htmlspecialchars(stripslashes(trim($data)));
}


//to capitalize
function capitalize($str)
{
    return ucfirst($str);
}
function timeAgo($datetime, $full = false)
{
    $now = new DateTime;
    $ago = new DateTime($datetime);
    $diff = $now->diff($ago);

    // Manually compute weeks and adjust days, but store separately
    $weeks = floor($diff->d / 7);
    $days = $diff->d % 7;

    $string = [
        'y' => $diff->y ? $diff->y . ' year' . ($diff->y > 1 ? 's' : '') : null,
        'm' => $diff->m ? $diff->m . ' month' . ($diff->m > 1 ? 's' : '') : null,
        'w' => $weeks ? $weeks . ' week' . ($weeks > 1 ? 's' : '') : null,
        'd' => $days ? $days . ' day' . ($days > 1 ? 's' : '') : null,
        'h' => $diff->h ? $diff->h . ' hour' . ($diff->h > 1 ? 's' : '') : null,
        'i' => $diff->i ? $diff->i . ' minute' . ($diff->i > 1 ? 's' : '') : null,
        's' => $diff->s ? $diff->s . ' second' . ($diff->s > 1 ? 's' : '') : null,
    ];

    // Remove nulls
    $string = array_filter($string);

    if (!$full) {
        $string = array_slice($string, 0, 1);
    }

    return $string ? implode(', ', $string) . ' ago' : 'just now';
}

function truncateContent($content, $limit = 100)
{
    return strlen($content) > $limit ? substr($content, 0, $limit) . '...' : $content;
}

function time_to_read($content, $wpm = 200)
{
    $wordCount = str_word_count(strip_tags($content));
    $minutes = ceil($wordCount / $wpm);
    return $minutes . ' min read';
}


function formatDate($date)
{
    return date("F j, Y", strtotime($date));
}
function createSlug($string)
{
    // Convert to lowercase
    $slug = strtolower($string);

    // Remove special characters
    $slug = preg_replace('/[^a-z0-9\s-]/', '', $slug);

    // Replace whitespace and dashes with a single dash
    $slug = preg_replace('/[\s-]+/', '-', $slug);

    // Trim leading/trailing dashes
    $slug = trim($slug, '-');

    return $slug;
}
