<?php

namespace App\Http\Controllers\System;

use App\Http\Controllers\Controller;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class StorageFileController extends Controller
{
    /**
     * Menyajikan file dari storage/app/public dengan proteksi directory traversal (realpath confinement).
     */
    public function show(string $path): BinaryFileResponse
    {
        $baseDir = realpath(storage_path('app/public'));
        if ($baseDir === false) {
            abort(404);
        }

        $resolvedPath = realpath($baseDir.DIRECTORY_SEPARATOR.ltrim($path, '/\\'));
        if (
            $resolvedPath === false
            || ! str_starts_with($resolvedPath, $baseDir.DIRECTORY_SEPARATOR)
            || ! is_file($resolvedPath)
        ) {
            abort(404);
        }

        return response()->file($resolvedPath);
    }
}
