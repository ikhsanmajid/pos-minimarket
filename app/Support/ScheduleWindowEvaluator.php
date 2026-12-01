<?php

namespace App\Support;

use Carbon\CarbonInterface;

class ScheduleWindowEvaluator
{
    /**
     * Memeriksa apakah timestamp acuan berada di dalam bitmask hari (Senin=bit0..Minggu=bit6)
     * dan rentang jam operasional (termasuk rentang lintas tengah malam, mis. 22:00-02:00).
     */
    public static function matches(
        CarbonInterface $at,
        ?int $daysMask = 127,
        ?string $timeStart = null,
        ?string $timeEnd = null,
        string $timezone = 'Asia/Jakarta',
    ): bool {
        $localTime = $at->copy()->timezone($timezone);

        // isoWeekday: 1 = Senin ... 7 = Minggu -> bit 0..6
        $dayBit = 1 << ($localTime->dayOfWeekIso - 1);
        $mask = $daysMask ?? 127;

        if (($mask & $dayBit) === 0) {
            return false;
        }

        if ($timeStart !== null && $timeEnd !== null) {
            $currentHms = $localTime->format('H:i:s');
            $startHms = strlen($timeStart) === 5 ? "{$timeStart}:00" : $timeStart;
            $endHms = strlen($timeEnd) === 5 ? "{$timeEnd}:59" : $timeEnd;

            if ($startHms <= $endHms) {
                if ($currentHms < $startHms || $currentHms > $endHms) {
                    return false;
                }
            } else {
                // Rentang lintas tengah malam (mis. 22:00 - 02:00)
                if ($currentHms < $startHms && $currentHms > $endHms) {
                    return false;
                }
            }
        }

        return true;
    }
}
