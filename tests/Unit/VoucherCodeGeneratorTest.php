<?php

use App\Services\Vouchers\VoucherCodeGenerator;

test('normalize trims, uppercases, and strips whitespace', function (): void {
    expect(VoucherCodeGenerator::normalize('  hemat 10k  '))->toBe('HEMAT10K')
        ->and(VoucherCodeGenerator::normalize(null))->toBe('');
});

test('isValidFormat validates alphanumeric hyphenated codes between 4 and 32 chars', function (): void {
    expect(VoucherCodeGenerator::isValidFormat('PROMO-2026'))->toBeTrue()
        ->and(VoucherCodeGenerator::isValidFormat('AB'))->toBeFalse()
        ->and(VoucherCodeGenerator::isValidFormat('-BAD'))->toBeFalse()
        ->and(VoucherCodeGenerator::isValidFormat(''))->toBeFalse();
});

test('generateBulk produces checksum-verifiable codes and detects tampering', function (): void {
    $generator = new VoucherCodeGenerator;
    $code = $generator->generateBulk('lebaran');

    expect($code)->toStartWith('LEBARAN-')
        ->and(VoucherCodeGenerator::verifyBulkChecksum($code))->toBeTrue();

    // Tamper last checksum character
    $lastChar = substr($code, -1);
    $tamperedChar = $lastChar === 'A' ? 'B' : 'A';
    $tampered = substr($code, 0, -1).$tamperedChar;

    expect(VoucherCodeGenerator::verifyBulkChecksum($tampered))->toBeFalse();
});
