<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'], // Include Sanctum and API routes
    'allowed_methods' => ['*'],                 // Allow all HTTP methods
    'allowed_origins' => ['http://localhost:4200'], // Angular frontend URL
    'allowed_headers' => ['*'],                 // Allow all headers
    'exposed_headers' => [],                    // No special headers exposed
    'max_age' => 0,
    'supports_credentials' => true,             // Enable cookies
];