<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Simple data file path
$dbFile = __DIR__ . '/../data/guests.json';

// Ensure data directory exists
if (!file_exists(dirname($dbFile))) {
    mkdir(dirname($dbFile), 0755, true);
}

// Initialize file if not exists
if (!file_exists($dbFile)) {
    file_put_contents($dbFile, json_encode([]));
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'OPTIONS') {
    exit(0);
}

if ($method === 'GET') {
    // Read guests
    echo file_get_contents($dbFile);
    exit;
}

if ($method === 'POST') {
    // Save/Update guests
    $input = file_get_contents('php://input');
    $newData = json_decode($input, true);

    if ($newData === null) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid JSON"]);
        exit;
    }

    // Since we're using a single file for simplicity, 
    // we overwrite with the full list from frontend (simpler sync)
    // In a bigger app, we'd use MySQL or merge logic here.
    if (file_put_contents($dbFile, json_encode($newData, JSON_PRETTY_PRINT))) {
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to write file. Check directory permissions."]);
    }
    exit;
}
