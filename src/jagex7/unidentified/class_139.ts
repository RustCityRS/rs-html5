import type { Packet } from '../bytepacking/Packet';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';

// 789 mapped synthetic binding
const records = {
    // 789 obf: bootstrap.ia._ffh
    field_2537: {
        field_2251: 147,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._ffi
    field_2538: {
        field_2251: 42,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._ffk
    field_2539: {
        field_2251: 72,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._ffl
    field_2540: {
        field_2251: 157,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._ffm
    field_2541: {
        field_2251: 99,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._ffo
    field_2542: {
        field_2251: 153,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._ffq
    field_2543: {
        field_2251: 41,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._ffs
    field_2544: {
        field_2251: 6,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fft
    field_2545: {
        field_2251: 160,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._ffu
    field_2546: {
        field_2251: 67,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._ffv
    field_2547: {
        field_2251: 144,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._ffw
    field_2548: {
        field_2251: 8,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._ffy
    field_2549: {
        field_2251: 26,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._ffz
    field_2550: {
        field_2251: 79,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fga
    field_2551: {
        field_2251: 70,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fgc
    field_2552: {
        field_2251: 55,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fgd
    field_2553: {
        field_2251: 1,
        field_2252: 11
    },
    // 789 obf: bootstrap.ia._fgf
    field_2554: {
        field_2251: 170,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fgh
    field_2555: {
        field_2251: 132,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fgj
    field_2335: {
        field_2251: 156,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fgl
    field_2556: {
        field_2251: 142,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fgm
    field_2557: {
        field_2251: 93,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fgo
    field_2558: {
        field_2251: 115,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fgp
    field_2559: {
        field_2251: 114,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fgq
    field_2560: {
        field_2251: 127,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fgr
    field_2561: {
        field_2251: 15,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fgt
    field_2562: {
        field_2251: 133,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fgu
    field_2563: {
        field_2251: 168,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fgw
    field_2564: {
        field_2251: 172,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fgx
    field_2565: {
        field_2251: 58,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fgz
    field_725: {
        field_2251: 87,
        field_2252: 14
    },
    // 789 obf: bootstrap.ia._fhb
    field_2566: {
        field_2251: 57,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fhd
    field_2567: {
        field_2251: 159,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fhe
    field_2568: {
        field_2251: 11,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fhf
    field_2569: {
        field_2251: 47,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fhh
    field_2570: {
        field_2251: 21,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fhj
    field_2571: {
        field_2251: 9,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fhl
    field_2572: {
        field_2251: 63,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fhm
    field_2573: {
        field_2251: 7,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fho
    field_2574: {
        field_2251: 68,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fhp
    field_2575: {
        field_2251: 83,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fhr
    field_2576: {
        field_2251: 23,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fht
    field_2577: {
        field_2251: 150,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fhu
    field_2578: {
        field_2251: 84,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fhw
    field_2579: {
        field_2251: 146,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fhx
    field_2580: {
        field_2251: 32,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fhz
    field_2581: {
        field_2251: 74,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fib
    field_2582: {
        field_2251: 10,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fic
    field_2583: {
        field_2251: 145,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fid
    field_2584: {
        field_2251: 90,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fif
    field_2585: {
        field_2251: 149,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fih
    field_2586: {
        field_2251: 158,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fij
    field_2587: {
        field_2251: 171,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fil
    field_2588: {
        field_2251: 106,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fin
    field_2589: {
        field_2251: 143,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fip
    field_2319: {
        field_2251: 126,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fiq
    field_2590: {
        field_2251: 135,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fir
    field_2591: {
        field_2251: 46,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fis
    field_2592: {
        field_2251: 85,
        field_2252: 20
    },
    // 789 obf: bootstrap.ia._fiu
    field_2593: {
        field_2251: 161,
        field_2252: 28
    },
    // 789 obf: bootstrap.ia._fiw
    field_2594: {
        field_2251: 59,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fix
    field_2595: {
        field_2251: 165,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fiz
    field_2596: {
        field_2251: 94,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fjb
    field_2597: {
        field_2251: 91,
        field_2252: 3 + MoveSpeed.field_1427 * 4
    },
    // 789 obf: bootstrap.ia._fjc
    field_2598: {
        field_2251: 137,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fjd
    field_2599: {
        field_2251: 97,
        field_2252: 12
    },
    // 789 obf: bootstrap.ia._fje
    field_2600: {
        field_2251: 98,
        field_2252: 22
    },
    // 789 obf: bootstrap.ia._fjg
    field_2601: {
        field_2251: 64,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fjh
    field_2602: {
        field_2251: 154,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fjj
    field_2603: {
        field_2251: 73,
        field_2252: 5
    },
    // 789 obf: bootstrap.ia._fjk
    field_2604: {
        field_2251: 20,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fjl
    field_2605: {
        field_2251: 22,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fjm
    field_2606: {
        field_2251: 103,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fjn
    field_2607: {
        field_2251: 104,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fjo
    field_2608: {
        field_2251: 118,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fjq
    field_2609: {
        field_2251: 75,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fjr
    field_2610: {
        field_2251: 3,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fjs
    field_2611: {
        field_2251: 108,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fju
    field_2612: {
        field_2251: 39,
        field_2252: 5
    },
    // 789 obf: bootstrap.ia._fjv
    field_2613: {
        field_2251: 113,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fjw
    field_2614: {
        field_2251: 111,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fjy
    field_2615: {
        field_2251: 117,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fka
    field_2616: {
        field_2251: 100,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fkb
    field_2617: {
        field_2251: 5,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fkd
    field_2618: {
        field_2251: 86,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._fke
    field_2619: {
        field_2251: 141,
        field_2252: 12
    },
    // 789 obf: bootstrap.ia._fkf
    field_2620: {
        field_2251: 62,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fkh
    field_2621: {
        field_2251: 37,
        field_2252: 19
    },
    // 789 obf: bootstrap.ia._fki
    field_2622: {
        field_2251: 44,
        field_2252: 23
    },
    // 789 obf: bootstrap.ia._fkk
    field_2623: {
        field_2251: 29,
        field_2252: 25
    },
    // 789 obf: bootstrap.ia._fkl
    field_2624: {
        field_2251: 49,
        field_2252: 25
    },
    // 789 obf: bootstrap.ia._fkn
    field_2625: {
        field_2251: 105,
        field_2252: 32
    },
    // 789 obf: bootstrap.ia._fkp
    field_2626: {
        field_2251: 16,
        field_2252: 29
    },
    // 789 obf: bootstrap.ia._fkr
    field_2627: {
        field_2251: 136,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fks
    field_2628: {
        field_2251: 36,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fku
    field_2629: {
        field_2251: 151,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fkw
    field_2630: {
        field_2251: 82,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fkx
    field_2631: {
        field_2251: 162,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fkz
    field_2632: {
        field_2251: 112,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fla
    field_2633: {
        field_2251: 119,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._flc
    field_2634: {
        field_2251: 107,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fle
    field_2635: {
        field_2251: 43,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._flf
    field_2521: {
        field_2251: 56,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._flh
    field_2523: {
        field_2251: 30,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._flj
    field_2524: {
        field_2251: 123,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._flk
    field_2525: {
        field_2251: 0,
        field_2252: 7
    },
    // 789 obf: bootstrap.ia._flm
    field_2526: {
        field_2251: 50,
        field_2252: 5
    },
    // 789 obf: bootstrap.ia._flo
    field_2527: {
        field_2251: 53,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._flq
    field_2528: {
        field_2251: 89,
        field_2252: 18
    },
    // 789 obf: bootstrap.ia._flr
    field_2529: {
        field_2251: 129,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._flt
    field_2530: {
        field_2251: 2,
        field_2252: 7
    },
    // 789 obf: bootstrap.ia._flu
    field_2531: {
        field_2251: 14,
        field_2252: 7
    },
    // 789 obf: bootstrap.ia._flv
    field_2532: {
        field_2251: 139,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._flw
    field_2534: {
        field_2251: 109,
        field_2252: 21
    },
    // 789 obf: bootstrap.ia._flx
    field_2535: {
        field_2251: 69,
        field_2252: 5
    },
    // 789 obf: bootstrap.ia._fly
    field_2536: {
        field_2251: 66,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fma
    field_2636: {
        field_2251: 140,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fmb
    field_2637: {
        field_2251: 152,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fmc
    field_2638: {
        field_2251: 52,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fme
    field_2639: {
        field_2251: 125,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fmf
    field_2640: {
        field_2251: 78,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fmh
    field_2641: {
        field_2251: 134,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fmj
    field_2642: {
        field_2251: 148,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fml
    field_2643: {
        field_2251: 131,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fmn
    field_2644: {
        field_2251: 88,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fmo
    field_2645: {
        field_2251: 27,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fmp
    field_2646: {
        field_2251: 33,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fmq
    field_2647: {
        field_2251: 48,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fms
    field_2648: {
        field_2251: 34,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fmu
    field_2649: {
        field_2251: 19,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fmv
    field_2650: {
        field_2251: 28,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fmw
    field_2651: {
        field_2251: 95,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fmx
    field_2652: {
        field_2251: 40,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fmz
    field_2339: {
        field_2251: 65,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fnb
    field_2653: {
        field_2251: 71,
        field_2252: 3
    },
    // 789 obf: bootstrap.ia._fnd
    field_2654: {
        field_2251: 92,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fnf
    field_2655: {
        field_2251: 110,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fnh
    field_2656: {
        field_2251: 45,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fni
    field_2657: {
        field_2251: 138,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fnk
    field_2658: {
        field_2251: 121,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fnm
    field_2659: {
        field_2251: 166,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fno
    field_2660: {
        field_2251: 130,
        field_2252: 9
    },
    // 789 obf: bootstrap.ia._fnp
    field_2661: {
        field_2251: 101,
        field_2252: 9
    },
    // 789 obf: bootstrap.ia._fnq
    field_2662: {
        field_2251: 31,
        field_2252: 5
    },
    // 789 obf: bootstrap.ia._fns
    field_2663: {
        field_2251: 51,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fnu
    method_2297: {
        field_2251: 163,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fnv
    field_2664: {
        field_2251: 124,
        field_2252: 8
    },
    // 789 obf: bootstrap.ia._fny
    field_2665: {
        field_2251: 60,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._foa
    field_2666: {
        field_2251: 76,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fob
    field_2667: {
        field_2251: 18,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fod
    field_2470: {
        field_2251: 24,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fof
    field_2668: {
        field_2251: 120,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._foh
    field_2669: {
        field_2251: 17,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._foj
    field_2670: {
        field_2251: 4,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fok
    field_2250: {
        field_2251: 38,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fom
    field_2671: {
        field_2251: 155,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fon
    field_2672: {
        field_2251: 122,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._foq
    field_2673: {
        field_2251: 116,
        field_2252: -2
    },
    // 789 obf: bootstrap.ia._fot
    field_2674: {
        field_2251: 164,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fou
    field_2675: {
        field_2251: 25,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fow
    field_2676: {
        field_2251: 35,
        field_2252: 0
    },
    // 789 obf: bootstrap.ia._fox
    field_2677: {
        field_2251: 12,
        field_2252: 10
    },
    // 789 obf: bootstrap.ia._foz
    field_2678: {
        field_2251: 80,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fpa
    field_2679: {
        field_2251: 81,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fpb
    field_2680: {
        field_2251: 61,
        field_2252: 6
    },
    // 789 obf: bootstrap.ia._fpc
    field_2681: {
        field_2251: 13,
        field_2252: 4
    },
    // 789 obf: bootstrap.ia._fpd
    field_2682: {
        field_2251: 96,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fpf
    field_2683: {
        field_2251: 167,
        field_2252: 1
    },
    // 789 obf: bootstrap.ia._fpg
    field_2684: {
        field_2251: 77,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fph
    field_2685: {
        field_2251: 169,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fpi
    field_2686: {
        field_2251: 102,
        field_2252: 2
    },
    // 789 obf: bootstrap.ia._fpj
    field_2687: {
        field_2251: 128,
        field_2252: 9
    },
    // 789 obf: bootstrap.ia._fpl
    field_2688: {
        field_2251: 54,
        field_2252: -1
    },
    // 789 obf: bootstrap.ia._fpn
    field_2689: {
        field_2251: 173,
        field_2252: -2
    }
};
// 789 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { method_2309?: (arg0: Packet, arg1: number) => unknown };
// 789 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 789 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 789 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2251] = entry;
    namesById[entry.field_2251] = key;
}

// 789 obf: bootstrap.ia.d
// 789 obf: bootstrap.ia
export const class_139 = records as Record<keyof typeof records, Entry> & {
    field_2151: (Entry | undefined)[];
    field_2152: (string | undefined)[];
};
// 789 obf: bootstrap.ia._dyf
class_139.field_2151 = byId;
// 789 obf: bootstrap.ia._dyh
class_139.field_2152 = namesById;
