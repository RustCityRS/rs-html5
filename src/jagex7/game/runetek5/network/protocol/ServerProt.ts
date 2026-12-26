import type { Packet } from '../../../../bytepacking/Packet';
import { MoveSpeed } from '../../movement/MoveSpeed';

// 855 mapped synthetic binding
const records = {
    // 855 obf: bootstrap.zs._ffl
    field_2501: {
        field_1435: 17,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._ffn
    field_2502: {
        field_1435: 87,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._ffo
    field_2503: {
        field_1435: 172,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._ffq
    field_2504: {
        field_1435: 67,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._ffr
    field_2505: {
        field_1435: 72,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._ffs
    field_2506: {
        field_1435: 80,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fft
    field_2507: {
        field_1435: 56,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._ffv
    field_2508: {
        field_1435: 58,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._ffx
    field_2509: {
        field_1435: 7,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._ffy
    field_2510: {
        field_1435: 48,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fga
    field_2511: {
        field_1435: 150,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fgb
    field_2512: {
        field_1435: 46,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fgd
    field_2513: {
        field_1435: 45,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fgf
    field_2514: {
        field_1435: 191,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fgg
    field_2515: {
        field_1435: 70,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fgi
    field_2516: {
        field_1435: 89,
        field_1436: 11
    },
    // 855 obf: bootstrap.zs._fgj
    field_2517: {
        field_1435: 160,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fgk
    field_2518: {
        field_1435: 55,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fgl
    field_1517: {
        field_1435: 106,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fgm
    field_2519: {
        field_1435: 73,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fgo
    field_2520: {
        field_1435: 30,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fgp
    field_2521: {
        field_1435: 109,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fgr
    field_2522: {
        field_1435: 69,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fgt
    field_2523: {
        field_1435: 162,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fgv
    field_2524: {
        field_1435: 133,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fgx
    field_2525: {
        field_1435: 144,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fgz
    field_2526: {
        field_1435: 97,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fhb
    field_2527: {
        field_1435: 111,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fhc
    field_2528: {
        field_1435: 149,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fhd
    field_817: {
        field_1435: 105,
        field_1436: 14
    },
    // 855 obf: bootstrap.zs._fhf
    field_2529: {
        field_1435: 79,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fhg
    field_2530: {
        field_1435: 96,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fhh
    field_2531: {
        field_1435: 140,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fhj
    field_2532: {
        field_1435: 166,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fhk
    field_2533: {
        field_1435: 81,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fhm
    field_2534: {
        field_1435: 110,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fhn
    field_2535: {
        field_1435: 21,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fhp
    field_2536: {
        field_1435: 20,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fhr
    field_2537: {
        field_1435: 187,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fhs
    field_2538: {
        field_1435: 116,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fht
    field_2539: {
        field_1435: 23,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fhv
    field_2540: {
        field_1435: 165,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fhx
    field_2541: {
        field_1435: 176,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fhz
    field_2542: {
        field_1435: 62,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fib
    field_2543: {
        field_1435: 130,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fic
    field_2544: {
        field_1435: 6,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fie
    field_2545: {
        field_1435: 128,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fif
    field_2546: {
        field_1435: 26,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fig
    field_2547: {
        field_1435: 25,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fii
    field_2548: {
        field_1435: 27,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fik
    field_2549: {
        field_1435: 117,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fil
    field_2550: {
        field_1435: 91,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fim
    field_2551: {
        field_1435: 88,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fin
    field_2552: {
        field_1435: 157,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fio
    field_1501: {
        field_1435: 181,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fiq
    field_2553: {
        field_1435: 33,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fir
    field_2554: {
        field_1435: 151,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fit
    field_2555: {
        field_1435: 40,
        field_1436: 21
    },
    // 855 obf: bootstrap.zs._fiv
    field_2556: {
        field_1435: 74,
        field_1436: 28
    },
    // 855 obf: bootstrap.zs._fiw
    field_2557: {
        field_1435: 145,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fiy
    field_2558: {
        field_1435: 180,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fiz
    field_2559: {
        field_1435: 132,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fjb
    field_2560: {
        field_1435: 94,
        field_1436: 3 + MoveSpeed.field_2500 * 4
    },
    // 855 obf: bootstrap.zs._fjd
    field_2561: {
        field_1435: 22,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fjf
    field_2562: {
        field_1435: 139,
        field_1436: 12
    },
    // 855 obf: bootstrap.zs._fjg
    field_2563: {
        field_1435: 47,
        field_1436: 22
    },
    // 855 obf: bootstrap.zs._fji
    field_2564: {
        field_1435: 28,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fjj
    field_2565: {
        field_1435: 13,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fjk
    field_2566: {
        field_1435: 99,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._fjm
    field_2567: {
        field_1435: 5,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fjn
    field_2568: {
        field_1435: 188,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fjo
    field_2569: {
        field_1435: 82,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fjq
    field_2570: {
        field_1435: 126,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fjs
    field_2571: {
        field_1435: 50,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fjt
    field_2572: {
        field_1435: 78,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fju
    field_2573: {
        field_1435: 4,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fjv
    field_2574: {
        field_1435: 107,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fjw
    field_2575: {
        field_1435: 158,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._fjy
    field_2576: {
        field_1435: 35,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fka
    field_2577: {
        field_1435: 43,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fkc
    field_2578: {
        field_1435: 115,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fke
    field_2579: {
        field_1435: 185,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fkg
    field_2580: {
        field_1435: 86,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fkh
    field_2581: {
        field_1435: 125,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fki
    field_2582: {
        field_1435: 32,
        field_1436: 12
    },
    // 855 obf: bootstrap.zs._fkk
    field_2583: {
        field_1435: 11,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fkm
    field_2584: {
        field_1435: 134,
        field_1436: 19
    },
    // 855 obf: bootstrap.zs._fkn
    field_2585: {
        field_1435: 164,
        field_1436: 23
    },
    // 855 obf: bootstrap.zs._fkp
    field_2586: {
        field_1435: 38,
        field_1436: 25
    },
    // 855 obf: bootstrap.zs._fkr
    field_2587: {
        field_1435: 102,
        field_1436: 25
    },
    // 855 obf: bootstrap.zs._fkt
    field_2588: {
        field_1435: 100,
        field_1436: 32
    },
    // 855 obf: bootstrap.zs._fku
    field_2589: {
        field_1435: 53,
        field_1436: 29
    },
    // 855 obf: bootstrap.zs._fkw
    field_2590: {
        field_1435: 59,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fky
    field_2591: {
        field_1435: 112,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fkz
    field_2592: {
        field_1435: 173,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._flb
    field_2593: {
        field_1435: 182,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fld
    field_2594: {
        field_1435: 114,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fle
    field_2595: {
        field_1435: 42,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fli
    field_2596: {
        field_1435: 103,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._flj
    field_2597: {
        field_1435: 57,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fll
    field_2598: {
        field_1435: 51,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._flm
    field_2599: {
        field_1435: 18,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._flo
    field_2600: {
        field_1435: 12,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._flp
    field_2601: {
        field_1435: 143,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._flr
    field_2602: {
        field_1435: 178,
        field_1436: 7
    },
    // 855 obf: bootstrap.zs._flt
    field_2603: {
        field_1435: 54,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._flu
    field_2604: {
        field_1435: 135,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._flw
    field_2605: {
        field_1435: 121,
        field_1436: 18
    },
    // 855 obf: bootstrap.zs._flx
    field_2606: {
        field_1435: 108,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._flz
    field_2607: {
        field_1435: 98,
        field_1436: 7
    },
    // 855 obf: bootstrap.zs._fma
    field_2608: {
        field_1435: 156,
        field_1436: 7
    },
    // 855 obf: bootstrap.zs._fmc
    field_2609: {
        field_1435: 118,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fmd
    field_2610: {
        field_1435: 76,
        field_1436: 21
    },
    // 855 obf: bootstrap.zs._fmf
    field_2611: {
        field_1435: 64,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._fmg
    field_2612: {
        field_1435: 85,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fmh
    field_2613: {
        field_1435: 186,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fmj
    field_2614: {
        field_1435: 169,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fml
    field_2615: {
        field_1435: 52,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fmn
    field_2616: {
        field_1435: 123,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fmo
    field_2617: {
        field_1435: 49,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fmp
    field_2618: {
        field_1435: 189,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fmq
    field_2619: {
        field_1435: 9,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fmr
    field_2620: {
        field_1435: 37,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fms
    field_2621: {
        field_1435: 29,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fmt
    field_2622: {
        field_1435: 101,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fmv
    field_2623: {
        field_1435: 39,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fmx
    field_2624: {
        field_1435: 60,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fmz
    field_2625: {
        field_1435: 137,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fna
    field_2626: {
        field_1435: 14,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fnc
    field_2627: {
        field_1435: 179,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fnd
    field_2628: {
        field_1435: 71,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fnf
    field_2629: {
        field_1435: 119,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fnh
    field_1521: {
        field_1435: 84,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fnj
    field_2630: {
        field_1435: 61,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fnk
    field_2631: {
        field_1435: 163,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fnm
    field_2204: {
        field_1435: 15,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fno
    field_2632: {
        field_1435: 124,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fnp
    field_2633: {
        field_1435: 153,
        field_1436: 9
    },
    // 855 obf: bootstrap.zs._fnq
    field_2634: {
        field_1435: 138,
        field_1436: 9
    },
    // 855 obf: bootstrap.zs._fnr
    field_2635: {
        field_1435: 92,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._fnt
    field_2636: {
        field_1435: 152,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fnu
    method_2417: {
        field_1435: 141,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fnw
    field_2637: {
        field_1435: 68,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fny
    field_2638: {
        field_1435: 122,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._foa
    field_2639: {
        field_1435: 75,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._foc
    field_2640: {
        field_1435: 146,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fod
    field_2641: {
        field_1435: 147,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fof
    field_2642: {
        field_1435: 154,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fog
    field_2643: {
        field_1435: 104,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._foh
    field_2644: {
        field_1435: 83,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._foi
    field_1434: {
        field_1435: 8,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._foj
    field_2645: {
        field_1435: 63,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fok
    field_2646: {
        field_1435: 142,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fol
    field_2647: {
        field_1435: 93,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fom
    field_2648: {
        field_1435: 161,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fon
    field_2649: {
        field_1435: 148,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fop
    field_2650: {
        field_1435: 136,
        field_1436: 0
    },
    // 855 obf: bootstrap.zs._fos
    field_2651: {
        field_1435: 131,
        field_1436: 10
    },
    // 855 obf: bootstrap.zs._fou
    field_2652: {
        field_1435: 190,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fow
    field_2653: {
        field_1435: 155,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._foy
    field_2654: {
        field_1435: 90,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fpa
    field_2655: {
        field_1435: 113,
        field_1436: 4
    },
    // 855 obf: bootstrap.zs._fpc
    field_2656: {
        field_1435: 34,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fpd
    field_2657: {
        field_1435: 167,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fpe
    field_2658: {
        field_1435: 129,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fpf
    field_2659: {
        field_1435: 24,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fpg
    field_2660: {
        field_1435: 66,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fpi
    field_2661: {
        field_1435: 159,
        field_1436: 9
    },
    // 855 obf: bootstrap.zs._fpj
    field_2662: {
        field_1435: 168,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fpl
    field_2663: {
        field_1435: 19,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fpn
    field_2664: {
        field_1435: 170,
        field_1436: 8
    },
    // 855 obf: bootstrap.zs._fpo
    field_2665: {
        field_1435: 171,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fpq
    field_2666: {
        field_1435: 0,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fpu
    field_2667: {
        field_1435: 44,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fpv
    field_2668: {
        field_1435: 174,
        field_1436: -1
    },
    // 855 obf: bootstrap.zs._fpw
    field_2669: {
        field_1435: 175,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fpx
    field_2670: {
        field_1435: 16,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fpz
    field_2671: {
        field_1435: 177,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fqa
    field_2672: {
        field_1435: 120,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._fqc
    field_2673: {
        field_1435: 3,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fqe
    field_2674: {
        field_1435: 184,
        field_1436: -2
    },
    // 855 obf: bootstrap.zs._fqf
    field_2675: {
        field_1435: 95,
        field_1436: 5
    },
    // 855 obf: bootstrap.zs._fqh
    field_2676: {
        field_1435: 36,
        field_1436: 1
    },
    // 855 obf: bootstrap.zs._fqj
    field_2677: {
        field_1435: 183,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fql
    field_2678: {
        field_1435: 77,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fqm
    field_2679: {
        field_1435: 127,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fqo
    field_2680: {
        field_1435: 1,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fqp
    field_2681: {
        field_1435: 41,
        field_1436: 6
    },
    // 855 obf: bootstrap.zs._fqq
    field_2682: {
        field_1435: 65,
        field_1436: 2
    },
    // 855 obf: bootstrap.zs._fqs
    field_2683: {
        field_1435: 31,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fqu
    field_2684: {
        field_1435: 10,
        field_1436: 3
    },
    // 855 obf: bootstrap.zs._fqv
    field_2685: {
        field_1435: 2,
        field_1436: -2
    }
};
// 855 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 855 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 855 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 855 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_1435] = entry;
    namesById[entry.field_1435] = key;
}

// 855 obf: bootstrap.zs.b
// 855 obf: bootstrap.zs
export const ServerProt = records as Record<keyof typeof records, Entry> & {
    field_1556: (Entry | undefined)[];
    field_2686: (string | undefined)[];
};
// 855 obf: bootstrap.zs._dxj
ServerProt.field_1556 = byId;
// 855 obf: bootstrap.zs._dxl
ServerProt.field_2686 = namesById;
