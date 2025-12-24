<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dataDir = __DIR__ . '/../data';
$dataFile = $dataDir . '/pages.json';

// Ensure data directory exists
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

// Initialize data file if it doesn't exist
if (!file_exists($dataFile)) {
    $initialData = [
        ['id' => 1, 'content' => 'To my dearest love...', 'pageOrder' => 1],
        ['id' => 2, 'content' => 'Every moment with you has been magical.', 'pageOrder' => 2],
        ['id' => 3, 'content' => 'These 2 years have flown by like a beautiful dream.', 'pageOrder' => 3],
        ['id' => 4, 'content' => 'I cherish your smile, your laugh, and everything about you.', 'pageOrder' => 4],
        ['id' => 5, 'content' => 'Happy 2nd Anniversary!', 'pageOrder' => 5],
        ['id' => 6, 'content' => 'Here\'s to many more years together.', 'pageOrder' => 6],
        ['id' => 7, 'content' => 'I love you forever.', 'pageOrder' => 7],
    ];
    file_put_contents($dataFile, json_encode($initialData, JSON_PRETTY_PRINT));
}

function readPages() {
    global $dataFile;
    $data = file_get_contents($dataFile);
    return json_decode($data, true) ?: [];
}

function writePages($data) {
    global $dataFile;
    file_put_contents($dataFile, json_encode($data, JSON_PRETTY_PRINT));
}

function getNextId() {
    $pages = readPages();
    if (empty($pages)) return 1;
    return max(array_column($pages, 'id')) + 1;
}

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api.php', '', $path);

// Parse request body
$input = null;
if (in_array($method, ['POST', 'PUT'])) {
    $input = json_decode(file_get_contents('php://input'), true);
}

// Routes
if ($path === '/api/pages' && $method === 'GET') {
    // Get all pages
    $pages = readPages();
    usort($pages, function($a, $b) {
        return $a['pageOrder'] - $b['pageOrder'];
    });
    echo json_encode($pages);
    
} elseif ($path === '/api/pages' && $method === 'POST') {
    // Create page
    if (!isset($input['content']) || !isset($input['pageOrder'])) {
        http_response_code(400);
        echo json_encode(['message' => 'Missing required fields']);
        exit;
    }
    
    $pages = readPages();
    $newPage = [
        'id' => getNextId(),
        'content' => $input['content'],
        'pageOrder' => $input['pageOrder']
    ];
    $pages[] = $newPage;
    writePages($pages);
    
    http_response_code(201);
    echo json_encode($newPage);
    
} elseif (preg_match('/^\/api\/pages\/(\d+)$/', $path, $matches) && $method === 'GET') {
    // Get single page
    $id = (int)$matches[1];
    $pages = readPages();
    $page = null;
    foreach ($pages as $p) {
        if ($p['id'] === $id) {
            $page = $p;
            break;
        }
    }
    
    if (!$page) {
        http_response_code(404);
        echo json_encode(['message' => 'Page not found']);
        exit;
    }
    echo json_encode($page);
    
} elseif (preg_match('/^\/api\/pages\/(\d+)$/', $path, $matches) && $method === 'PUT') {
    // Update page
    $id = (int)$matches[1];
    $pages = readPages();
    $found = false;
    
    foreach ($pages as &$p) {
        if ($p['id'] === $id) {
            if (isset($input['content'])) {
                $p['content'] = $input['content'];
            }
            if (isset($input['pageOrder'])) {
                $p['pageOrder'] = $input['pageOrder'];
            }
            $found = true;
            break;
        }
    }
    
    if (!$found) {
        http_response_code(404);
        echo json_encode(['message' => 'Page not found']);
        exit;
    }
    
    writePages($pages);
    echo json_encode($p);
    
} elseif (preg_match('/^\/api\/pages\/(\d+)$/', $path, $matches) && $method === 'DELETE') {
    // Delete page
    $id = (int)$matches[1];
    $pages = readPages();
    $pages = array_filter($pages, function($p) use ($id) {
        return $p['id'] !== $id;
    });
    
    writePages(array_values($pages));
    http_response_code(204);
    
} else {
    http_response_code(404);
    echo json_encode(['message' => 'Not found']);
}
