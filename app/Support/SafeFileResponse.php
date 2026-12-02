<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Helper penyajian berkas yang aman terhadap server hosting yang menonaktifkan ekstensi PHP `fileinfo`.
 * Jika `finfo` tersedia, tetap menggunakan Storage::disk() (termasuk dukungan Storage::fake() pada test).
 */
class SafeFileResponse
{
    /** @var array<string, string> */
    private const MIME_BY_EXTENSION = [
        'pdf' => 'application/pdf',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png',
        'webp' => 'image/webp',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'doc' => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xls' => 'application/vnd.ms-excel',
        'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'csv' => 'text/csv',
        'txt' => 'text/plain',
    ];

    /**
     * Sajikan berkas inline atau attachment dari disk lokal/public.
     */
    public static function stream(
        string $disk,
        string $relativePath,
        ?string $downloadName = null,
        bool $asAttachment = false,
        string $notFoundMessage = 'Berkas tidak ditemukan.'
    ): StreamedResponse {
        $filename = $downloadName ?: basename($relativePath);
        $disposition = $asAttachment ? 'attachment' : 'inline';

        if (class_exists('finfo')) {
            abort_unless(Storage::disk($disk)->exists($relativePath), 404, $notFoundMessage);

            if ($asAttachment) {
                return Storage::disk($disk)->download($relativePath, $filename);
            }

            return Storage::disk($disk)->response($relativePath, $filename, [
                'Content-Disposition' => $disposition.'; filename="'.addslashes($filename).'"',
            ]);
        }

        // Fallback aman bila ekstensi PHP `fileinfo` tidak aktif di shared hosting.
        $root = rtrim((string) config("filesystems.disks.{$disk}.root", storage_path('app/public')), '/\\');
        $cleanPath = ltrim(str_replace(['..', '\\'], ['', '/'], $relativePath), '/');
        $fullPath = $root.DIRECTORY_SEPARATOR.str_replace('/', DIRECTORY_SEPARATOR, $cleanPath);

        abort_unless(is_file($fullPath) && is_readable($fullPath), 404, $notFoundMessage);

        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION) ?: pathinfo($fullPath, PATHINFO_EXTENSION));
        $contentType = self::MIME_BY_EXTENSION[$ext] ?? 'application/octet-stream';

        return response()->stream(function () use ($fullPath): void {
            $stream = fopen($fullPath, 'rb');
            if ($stream !== false) {
                fpassthru($stream);
                fclose($stream);
            }
        }, 200, [
            'Content-Type' => $contentType,
            'Content-Length' => (string) filesize($fullPath),
            'Content-Disposition' => $disposition.'; filename="'.addslashes($filename).'"',
        ]);
    }
}
