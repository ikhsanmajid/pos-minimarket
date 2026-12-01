<?php

use App\Support\ScheduleWindowEvaluator;
use Carbon\CarbonImmutable;

test('matches returns true for any day when daysMask is null or 127 without time window', function (): void {
    $monday = CarbonImmutable::parse('2026-06-01 10:00:00', 'Asia/Jakarta');

    expect(ScheduleWindowEvaluator::matches($monday, null))->toBeTrue()
        ->and(ScheduleWindowEvaluator::matches($monday, 127))->toBeTrue();
});

test('matches respects 7-bit ISO weekday mask in target timezone', function (): void {
    // 2026-06-01 is Monday (bit 0 = 1); 2026-06-06 is Saturday (bit 5 = 32); 2026-06-07 is Sunday (bit 6 = 64)
    $monday = CarbonImmutable::parse('2026-06-01 10:00:00', 'Asia/Jakarta');
    $saturday = CarbonImmutable::parse('2026-06-06 10:00:00', 'Asia/Jakarta');
    $weekendMask = (1 << 5) | (1 << 6); // 96

    expect(ScheduleWindowEvaluator::matches($monday, $weekendMask))->toBeFalse()
        ->and(ScheduleWindowEvaluator::matches($saturday, $weekendMask))->toBeTrue();
});

test('matches converts UTC timestamp to local timezone before evaluating day and time', function (): void {
    // 2026-06-01 18:00:00 UTC == 2026-06-02 01:00:00 Asia/Jakarta (Tuesday, bit 1 = 2)
    $utcTime = CarbonImmutable::parse('2026-06-01 18:00:00', 'UTC');
    $tuesdayOnly = 1 << 1;

    expect(ScheduleWindowEvaluator::matches($utcTime, $tuesdayOnly, '00:00', '02:00', 'Asia/Jakarta'))->toBeTrue()
        ->and(ScheduleWindowEvaluator::matches($utcTime, 1 << 0, '00:00', '02:00', 'Asia/Jakarta'))->toBeFalse();
});

test('matches evaluates standard daytime window inclusively with HH:MM padding', function (): void {
    $before = CarbonImmutable::parse('2026-06-01 07:59:59', 'Asia/Jakarta');
    $start = CarbonImmutable::parse('2026-06-01 08:00:00', 'Asia/Jakarta');
    $end = CarbonImmutable::parse('2026-06-01 17:00:59', 'Asia/Jakarta');
    $after = CarbonImmutable::parse('2026-06-01 17:01:00', 'Asia/Jakarta');

    expect(ScheduleWindowEvaluator::matches($before, 127, '08:00', '17:00'))->toBeFalse()
        ->and(ScheduleWindowEvaluator::matches($start, 127, '08:00', '17:00'))->toBeTrue()
        ->and(ScheduleWindowEvaluator::matches($end, 127, '08:00', '17:00'))->toBeTrue()
        ->and(ScheduleWindowEvaluator::matches($after, 127, '08:00', '17:00'))->toBeFalse();
});

test('matches evaluates overnight window spanning midnight', function (): void {
    $lateNight = CarbonImmutable::parse('2026-06-01 23:30:00', 'Asia/Jakarta');
    $earlyMorning = CarbonImmutable::parse('2026-06-02 01:45:00', 'Asia/Jakarta');
    $afternoon = CarbonImmutable::parse('2026-06-01 14:00:00', 'Asia/Jakarta');

    expect(ScheduleWindowEvaluator::matches($lateNight, 127, '22:00', '02:00'))->toBeTrue()
        ->and(ScheduleWindowEvaluator::matches($earlyMorning, 127, '22:00', '02:00'))->toBeTrue()
        ->and(ScheduleWindowEvaluator::matches($afternoon, 127, '22:00', '02:00'))->toBeFalse();
});
