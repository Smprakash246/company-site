<?php
// Mirror the two public routes when running the development server.
if (PHP_SAPI !== 'cli-server') {
    http_response_code(404);
    exit;
}
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($path === '/work/' || $path === '/drocore-ai/') {
    header('Location: ' . rtrim($path, '/'), true, 301);
    exit;
}
if ($path === '/work' || $path === '/drocore-ai') {
    readfile(__DIR__ . $path . '.html');
    return true;
}
return false;
