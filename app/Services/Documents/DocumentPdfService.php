<?php

namespace App\Services\Documents;

use App\Services\Settings\StoreSettingService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Response as HttpResponse;

class DocumentPdfService
{
    public function __construct(public StoreSettingService $storeSettingService) {}

    /**
     * Merender dokumen Blade menjadi PDF download response dengan metadata toko terstandar.
     *
     * @param  array<string, mixed>  $data
     */
    public function download(
        string $view,
        string $filename,
        array $data,
        string $orientation = 'portrait',
        string $paper = 'a4',
    ): HttpResponse {
        $pdf = $this->buildPdf($view, $data, $orientation, $paper);

        return $pdf->download($this->sanitizeFilename($filename));
    }

    /**
     * Merender dokumen Blade menjadi PDF stream (inline preview) response.
     *
     * @param  array<string, mixed>  $data
     */
    public function stream(
        string $view,
        string $filename,
        array $data,
        string $orientation = 'portrait',
        string $paper = 'a4',
    ): HttpResponse {
        $pdf = $this->buildPdf($view, $data, $orientation, $paper);

        return $pdf->stream($this->sanitizeFilename($filename));
    }

    /**
     * Mengonversi logo toko pada storage public menjadi base64 data URI agar aman dirender DomPDF.
     */
    public function resolveStoreLogoDataUri(?string $logoPath): ?string
    {
        if (! $logoPath) {
            return null;
        }

        $fullPath = storage_path('app/public/'.ltrim($logoPath, '/'));
        if (! is_file($fullPath) || ! is_readable($fullPath)) {
            return null;
        }

        $content = file_get_contents($fullPath);
        if ($content === false) {
            return null;
        }

        $mime = mime_content_type($fullPath) ?: 'image/png';

        return 'data:'.$mime.';base64,'.base64_encode($content);
    }

    /**
     * Membersihkan karakter tidak aman dari nama file PDF.
     */
    public function sanitizeFilename(string $filename): string
    {
        $clean = preg_replace('/[^A-Za-z0-9._-]/', '-', $filename) ?? 'document.pdf';

        return str_ends_with(strtolower($clean), '.pdf') ? $clean : "{$clean}.pdf";
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function buildPdf(
        string $view,
        array $data,
        string $orientation,
        string $paper,
    ): \Barryvdh\DomPDF\PDF {
        $store = $this->storeSettingService->get();

        return Pdf::loadView($view, [
            'store' => $store,
            'storeLogoDataUri' => $this->resolveStoreLogoDataUri($store->store_logo),
            'generatedAt' => now()->format('d M Y H:i'),
            ...$data,
        ])->setPaper($paper, $orientation);
    }
}
