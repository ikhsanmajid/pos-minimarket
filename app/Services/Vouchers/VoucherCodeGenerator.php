<?php

namespace App\Services\Vouchers;

use App\Models\Promotions\Voucher;
use Illuminate\Support\Str;

class VoucherCodeGenerator
{
    /**
     * Karakter tanpa ambiguitas (tanpa 0/O, 1/I/L).
     */
    private const string CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

    /**
     * Normalisasi kode voucher: trim, uppercase, hapus seluruh spasi.
     */
    public static function normalize(?string $code): string
    {
        if ($code === null) {
            return '';
        }

        return strtoupper(preg_replace('/\s+/', '', trim($code)) ?? '');
    }

    /**
     * Validasi format kode voucher (4-32 karakter alfanumerik / tanda hubung).
     */
    public static function isValidFormat(string $normalizedCode): bool
    {
        if ($normalizedCode === '') {
            return false;
        }

        return preg_match('/^[A-Z0-9][A-Z0-9-]{2,30}[A-Z0-9]$/', $normalizedCode) === 1;
    }

    /**
     * Generator kode acak 6-12 karakter tanpa karakter ambigu (0/O, 1/I/L).
     */
    public function generateSingle(int $length = 8): string
    {
        $safeLength = max(6, min(12, $length));
        $alphabetLength = strlen(self::CODE_ALPHABET);

        for ($attempt = 0; $attempt < 25; $attempt++) {
            $code = '';
            for ($i = 0; $i < $safeLength; $i++) {
                $code .= self::CODE_ALPHABET[random_int(0, $alphabetLength - 1)];
            }

            if (! Voucher::query()->where('code', $code)->exists()) {
                return $code;
            }
        }

        return strtoupper(Str::random($safeLength));
    }

    /**
     * Generator kode massal berformat PREFIX-XXXX-XXXX dengan digit checksum pada karakter terakhir.
     */
    public function generateBulk(string $prefix): string
    {
        $cleanPrefix = preg_replace('/[^A-Z0-9]/', '', strtoupper(trim($prefix))) ?? '';
        if ($cleanPrefix === '') {
            $cleanPrefix = 'VCH';
        }
        $cleanPrefix = substr($cleanPrefix, 0, 12);

        $alphabetLength = strlen(self::CODE_ALPHABET);
        $part1 = '';
        for ($i = 0; $i < 4; $i++) {
            $part1 .= self::CODE_ALPHABET[random_int(0, $alphabetLength - 1)];
        }

        $part2Body = '';
        for ($i = 0; $i < 3; $i++) {
            $part2Body .= self::CODE_ALPHABET[random_int(0, $alphabetLength - 1)];
        }

        $checksum = self::computeChecksumChar($cleanPrefix.$part1.$part2Body);

        return "{$cleanPrefix}-{$part1}-{$part2Body}{$checksum}";
    }

    /**
     * Verifikasi karakter checksum untuk kode massal PREFIX-XXXX-XXXX.
     */
    public static function verifyBulkChecksum(string $code): bool
    {
        $normalized = self::normalize($code);
        $parts = explode('-', $normalized);
        if (count($parts) !== 3 || strlen($parts[1]) !== 4 || strlen($parts[2]) !== 4) {
            return false;
        }

        $payload = $parts[0].$parts[1].substr($parts[2], 0, 3);
        $expected = self::computeChecksumChar($payload);

        return $parts[2][3] === $expected;
    }

    private static function computeChecksumChar(string $payload): string
    {
        $alphabetLength = strlen(self::CODE_ALPHABET);
        $sum = 0;
        $len = strlen($payload);

        for ($i = 0; $i < $len; $i++) {
            $pos = strpos(self::CODE_ALPHABET, $payload[$i]);
            $val = $pos !== false ? $pos : (ord($payload[$i]) % $alphabetLength);
            $weight = ($i % 2 === 0) ? 3 : 7;
            $sum += $val * $weight;
        }

        return self::CODE_ALPHABET[$sum % $alphabetLength];
    }
}
