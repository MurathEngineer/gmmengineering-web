<?php
/**
 * Hotdog H.A.W.X. — Runtime Google Maps 3D Configuration Bridge
 *
 * Security model:
 * - Contains ZERO hardcoded secrets (safe for public Git).
 * - Reads GOOGLE_MAPS_API_KEY from process env or non-public /domains/gmmengineering.com/.env
 *   located outside public_html (unreachable via direct HTTP).
 * - Enforces same-origin / allowed-referrer checks and no-store headers.
 * - Production security relies on restricting the Google Maps API key in Google Cloud Console
 *   to HTTP referrer `https://gmmengineering.com/*` and `Maps JavaScript API` only.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, private');
header('X-Content-Type-Options: nosniff');

$fetchSite = isset($_SERVER['HTTP_SEC_FETCH_SITE']) ? strtolower(trim($_SERVER['HTTP_SEC_FETCH_SITE'])) : '';
if ($fetchSite !== '' && $fetchSite !== 'same-origin' && $fetchSite !== 'same-site' && $fetchSite !== 'none') {
    http_response_code(403);
    echo json_encode(array('enabled' => false, 'apiKey' => null, 'reason' => 'cross_site_blocked'));
    exit;
}

$referer = isset($_SERVER['HTTP_REFERER']) ? trim($_SERVER['HTTP_REFERER']) : '';
if ($referer !== '') {
    $refHost = strtolower((string) parse_url($referer, PHP_URL_HOST));
    $allowed = (
        $refHost === 'gmmengineering.com' ||
        substr($refHost, -19) === '.gmmengineering.com' ||
        $refHost === 'localhost' ||
        $refHost === '127.0.0.1'
    );
    if (!$allowed) {
        http_response_code(403);
        echo json_encode(array('enabled' => false, 'apiKey' => null, 'reason' => 'referer_not_allowed'));
        exit;
    }
}

$apiKey = getenv('GOOGLE_MAPS_API_KEY');
if (!is_string($apiKey) || trim($apiKey) === '') {
    $apiKey = '';
    // Look outside public_html: /domains/gmmengineering.com/.env
    $candidates = array(
        dirname(__DIR__, 3) . '/.env',
        dirname(__DIR__, 4) . '/.env'
    );
    foreach ($candidates as $envFile) {
        if (@is_readable($envFile)) {
            $lines = @file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            if (is_array($lines)) {
                foreach ($lines as $line) {
                    $trimmed = trim($line);
                    if ($trimmed === '' || $trimmed[0] === '#') {
                        continue;
                    }
                    if (strpos($trimmed, 'GOOGLE_MAPS_API_KEY=') === 0) {
                        $val = trim(substr($trimmed, strlen('GOOGLE_MAPS_API_KEY=')));
                        $val = trim($val, "\"'");
                        if ($val !== '') {
                            $apiKey = $val;
                            break 2;
                        }
                    }
                }
            }
        }
    }
}

$apiKey = trim((string) $apiKey);
echo json_encode(array(
    'enabled' => ($apiKey !== ''),
    'apiKey' => ($apiKey !== '') ? $apiKey : null
));
