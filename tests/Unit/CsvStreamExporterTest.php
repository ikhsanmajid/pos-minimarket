<?php

use App\Services\Reports\CsvStreamExporter;

test('sanitizeCell neutralizes spreadsheet formula injection prefixes', function (mixed $input, string $expected): void {
    expect(CsvStreamExporter::sanitizeCell($input))->toBe($expected);
})->with([
    'equals formula' => ['=SUM(A1:A5)', "'=SUM(A1:A5)"],
    'plus formula' => ['+cmd|calc', "'+cmd|calc"],
    'minus formula' => ['-2+3', "'-2+3"],
    'at formula' => ['@SUM(1,2)', "'@SUM(1,2)"],
    'normal text' => ['Air Mineral 600ml', 'Air Mineral 600ml'],
    'numeric integer' => [15000, '15000'],
    'boolean true' => [true, 'Ya'],
    'boolean false' => [false, 'Tidak'],
    'null' => [null, ''],
]);
