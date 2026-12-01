<?php

namespace App\Services\Reports;

use Symfony\Component\HttpFoundation\StreamedResponse;

class CsvStreamExporter
{
    /**
     * Melindungi sel CSV dari formula injection (=, +, -, @, tab, CR) saat dibuka di Excel/Calc.
     */
    public static function sanitizeCell(mixed $value): string
    {
        if ($value === null) {
            return '';
        }

        if (is_bool($value)) {
            return $value ? 'Ya' : 'Tidak';
        }

        if (is_int($value) || is_float($value)) {
            return (string) $value;
        }

        $str = (string) $value;
        if ($str !== '' && preg_match('/^[=+\-@\t\r]/', $str) === 1) {
            return "'".$str;
        }

        return $str;
    }

    /**
     * Mengirimkan CSV UTF-8 BOM secara streaming untuk efisiensi memori pada dataset besar.
     *
     * @param  array<int, string>  $headers
     * @param  iterable<int, array<int, mixed>>  $rows
     */
    public function stream(string $filename, array $headers, iterable $rows): StreamedResponse
    {
        return response()->streamDownload(function () use ($headers, $rows): void {
            $output = fopen('php://output', 'w');
            if ($output === false) {
                return;
            }

            // UTF-8 BOM agar Excel membaca karakter Indonesia & simbol mata uang dengan benar
            fwrite($output, "\xEF\xBB\xBF");
            fputcsv($output, array_map(static fn (string $h): string => self::sanitizeCell($h), $headers));

            foreach ($rows as $row) {
                fputcsv($output, array_map(static fn (mixed $cell): string => self::sanitizeCell($cell), $row));
            }

            fclose($output);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }
}
