import type { Packet } from '../../../../bytepacking/Packet';
import { MoveSpeed } from '../../movement/MoveSpeed';

// 854 mapped synthetic binding
const records = {
    // 854 obf: bootstrap.vu._fgd
    field_2389: {
        field_2390: 43,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fge
    field_2392: {
        field_2390: 66,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fgg
    field_2393: {
        field_2390: 107,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fgi
    field_2394: {
        field_2390: 25,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fgj
    field_2395: {
        field_2390: 145,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fgl
    field_2396: {
        field_2390: 36,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fgm
    field_2397: {
        field_2390: 55,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fgo
    field_2398: {
        field_2390: 154,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fgq
    field_2399: {
        field_2390: 33,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fgs
    field_2400: {
        field_2390: 31,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fgt
    field_2401: {
        field_2390: 149,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fgu
    field_2402: {
        field_2390: 65,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fgv
    field_2403: {
        field_2390: 9,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fgx
    field_2404: {
        field_2390: 63,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fgy
    field_2405: {
        field_2390: 126,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fha
    field_2406: {
        field_2390: 54,
        field_2391: 11
    },
    // 854 obf: bootstrap.vu._fhb
    field_2407: {
        field_2390: 41,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fhd
    field_2408: {
        field_2390: 161,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fhe
    field_2409: {
        field_2390: 58,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fhg
    field_2410: {
        field_2390: 104,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fhi
    field_2411: {
        field_2390: 6,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fhj
    field_2412: {
        field_2390: 117,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fhk
    field_2413: {
        field_2390: 15,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fhm
    field_2414: {
        field_2390: 7,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fhn
    field_2415: {
        field_2390: 184,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fho
    field_2416: {
        field_2390: 32,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fhp
    field_2417: {
        field_2390: 177,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fhq
    field_2418: {
        field_2390: 114,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fhs
    field_2419: {
        field_2390: 16,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fhu
    field_717: {
        field_2390: 13,
        field_2391: 14
    },
    // 854 obf: bootstrap.vu._fhw
    field_2420: {
        field_2390: 108,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fhx
    field_2421: {
        field_2390: 102,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fhz
    field_2422: {
        field_2390: 62,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fib
    field_2423: {
        field_2390: 80,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fid
    field_2424: {
        field_2390: 171,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fie
    field_2425: {
        field_2390: 46,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fig
    field_2426: {
        field_2390: 77,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fii
    field_2427: {
        field_2390: 19,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fij
    field_2428: {
        field_2390: 151,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fil
    field_2429: {
        field_2390: 56,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fim
    field_2430: {
        field_2390: 23,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fio
    field_2431: {
        field_2390: 144,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fiq
    field_2432: {
        field_2390: 67,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fis
    field_2433: {
        field_2390: 103,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fit
    field_2434: {
        field_2390: 53,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fiu
    field_2435: {
        field_2390: 86,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fiv
    field_2436: {
        field_2390: 49,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fix
    field_2437: {
        field_2390: 169,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fiz
    field_2438: {
        field_2390: 157,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fja
    field_2439: {
        field_2390: 189,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fjb
    field_2440: {
        field_2390: 17,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fjd
    field_2441: {
        field_2390: 84,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fje
    field_2442: {
        field_2390: 30,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fjg
    field_2443: {
        field_2390: 1,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fji
    field_2444: {
        field_2390: 180,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fjj
    field_2445: {
        field_2390: 170,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fjk
    field_2446: {
        field_2390: 109,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fjl
    field_2447: {
        field_2390: 90,
        field_2391: 21
    },
    // 854 obf: bootstrap.vu._fjm
    field_2448: {
        field_2390: 160,
        field_2391: 28
    },
    // 854 obf: bootstrap.vu._fjo
    field_2449: {
        field_2390: 91,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fjp
    field_2450: {
        field_2390: 70,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fjq
    field_2451: {
        field_2390: 127,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fjs
    field_2452: {
        field_2390: 94,
        field_2391: 3 + MoveSpeed.field_2207 * 4
    },
    // 854 obf: bootstrap.vu._fjt
    field_2453: {
        field_2390: 95,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fju
    field_2454: {
        field_2390: 96,
        field_2391: 12
    },
    // 854 obf: bootstrap.vu._fjv
    field_2455: {
        field_2390: 81,
        field_2391: 22
    },
    // 854 obf: bootstrap.vu._fjx
    field_2456: {
        field_2390: 98,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fjy
    field_2457: {
        field_2390: 59,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fka
    field_2458: {
        field_2390: 110,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._fkb
    field_2459: {
        field_2390: 3,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fkc
    field_2460: {
        field_2390: 60,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fke
    field_2461: {
        field_2390: 116,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fkg
    field_2462: {
        field_2390: 99,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fkh
    field_2463: {
        field_2390: 185,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fkj
    field_2464: {
        field_2390: 4,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fkk
    field_2465: {
        field_2390: 71,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fkl
    field_2466: {
        field_2390: 92,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fkn
    field_2467: {
        field_2390: 153,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._fko
    field_2468: {
        field_2390: 89,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fkp
    field_2469: {
        field_2390: 132,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fkq
    field_2470: {
        field_2390: 152,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fkr
    field_2471: {
        field_2390: 140,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fks
    field_2472: {
        field_2390: 129,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fku
    field_2473: {
        field_2390: 88,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fkv
    field_2474: {
        field_2390: 48,
        field_2391: 12
    },
    // 854 obf: bootstrap.vu._fkw
    field_2475: {
        field_2390: 182,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fkx
    field_2476: {
        field_2390: 39,
        field_2391: 19
    },
    // 854 obf: bootstrap.vu._fky
    field_2477: {
        field_2390: 38,
        field_2391: 23
    },
    // 854 obf: bootstrap.vu._fkz
    field_2478: {
        field_2390: 128,
        field_2391: 25
    },
    // 854 obf: bootstrap.vu._fla
    field_2479: {
        field_2390: 87,
        field_2391: 25
    },
    // 854 obf: bootstrap.vu._flb
    field_2480: {
        field_2390: 163,
        field_2391: 32
    },
    // 854 obf: bootstrap.vu._flc
    field_2481: {
        field_2390: 176,
        field_2391: 29
    },
    // 854 obf: bootstrap.vu._fld
    field_2482: {
        field_2390: 61,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fle
    field_2483: {
        field_2390: 124,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._flh
    field_2484: {
        field_2390: 122,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._flj
    field_2485: {
        field_2390: 120,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fll
    field_2486: {
        field_2390: 134,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._flm
    field_2487: {
        field_2390: 191,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fln
    field_2488: {
        field_2390: 137,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._flo
    field_2489: {
        field_2390: 42,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._flp
    field_2490: {
        field_2390: 0,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._flq
    field_2491: {
        field_2390: 44,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._flr
    field_2492: {
        field_2390: 113,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._flt
    field_2493: {
        field_2390: 190,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._flu
    field_2494: {
        field_2390: 159,
        field_2391: 7
    },
    // 854 obf: bootstrap.vu._flw
    field_2495: {
        field_2390: 57,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._flx
    field_2496: {
        field_2390: 181,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fly
    field_2497: {
        field_2390: 123,
        field_2391: 18
    },
    // 854 obf: bootstrap.vu._flz
    field_2498: {
        field_2390: 40,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fmb
    field_2499: {
        field_2390: 73,
        field_2391: 7
    },
    // 854 obf: bootstrap.vu._fmd
    field_2500: {
        field_2390: 97,
        field_2391: 7
    },
    // 854 obf: bootstrap.vu._fmf
    field_2501: {
        field_2390: 74,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fmh
    field_2502: {
        field_2390: 175,
        field_2391: 21
    },
    // 854 obf: bootstrap.vu._fmj
    field_2503: {
        field_2390: 155,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._fml
    field_2504: {
        field_2390: 100,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fmm
    field_2505: {
        field_2390: 8,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fmo
    field_2506: {
        field_2390: 51,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fmq
    field_2507: {
        field_2390: 121,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fms
    field_2508: {
        field_2390: 83,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fmu
    field_2509: {
        field_2390: 18,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fmw
    field_2510: {
        field_2390: 146,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fmx
    field_2511: {
        field_2390: 34,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fmz
    field_2512: {
        field_2390: 14,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fna
    field_2513: {
        field_2390: 141,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fnc
    field_2514: {
        field_2390: 158,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fne
    field_2515: {
        field_2390: 188,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fng
    field_2516: {
        field_2390: 179,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fnh
    field_2517: {
        field_2390: 50,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fni
    field_2518: {
        field_2390: 21,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fnj
    field_2519: {
        field_2390: 115,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fnk
    field_2520: {
        field_2390: 64,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fnm
    field_2521: {
        field_2390: 111,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fnn
    field_2522: {
        field_2390: 47,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fno
    field_2523: {
        field_2390: 72,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fnq
    field_2524: {
        field_2390: 24,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fns
    field_1815: {
        field_2390: 135,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fnu
    field_2525: {
        field_2390: 136,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fnw
    field_2526: {
        field_2390: 68,
        field_2391: 9
    },
    // 854 obf: bootstrap.vu._fny
    field_2527: {
        field_2390: 138,
        field_2391: 9
    },
    // 854 obf: bootstrap.vu._fob
    field_2528: {
        field_2390: 27,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._foc
    field_2529: {
        field_2390: 186,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._foe
    method_2152: {
        field_2390: 29,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fof
    field_2530: {
        field_2390: 82,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._foh
    field_2531: {
        field_2390: 2,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._foi
    field_2532: {
        field_2390: 142,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fok
    field_2533: {
        field_2390: 20,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fom
    field_2534: {
        field_2390: 131,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fon
    field_2535: {
        field_2390: 78,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._foq
    field_2536: {
        field_2390: 37,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fos
    field_2537: {
        field_2390: 178,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fot
    field_2538: {
        field_2390: 150,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fou
    field_2539: {
        field_2390: 130,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fow
    field_2540: {
        field_2390: 76,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fox
    field_2541: {
        field_2390: 148,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._foy
    field_2542: {
        field_2390: 125,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fpa
    field_2543: {
        field_2390: 167,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fpc
    field_2544: {
        field_2390: 156,
        field_2391: 0
    },
    // 854 obf: bootstrap.vu._fpe
    field_2545: {
        field_2390: 35,
        field_2391: 10
    },
    // 854 obf: bootstrap.vu._fpg
    field_2546: {
        field_2390: 11,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fpi
    field_2547: {
        field_2390: 101,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fpk
    field_2548: {
        field_2390: 75,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fpm
    field_2549: {
        field_2390: 173,
        field_2391: 4
    },
    // 854 obf: bootstrap.vu._fpn
    field_2550: {
        field_2390: 162,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fpo
    field_2551: {
        field_2390: 143,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fpp
    field_2552: {
        field_2390: 164,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fpr
    field_2553: {
        field_2390: 147,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fpt
    field_2554: {
        field_2390: 10,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fpv
    field_2555: {
        field_2390: 28,
        field_2391: 9
    },
    // 854 obf: bootstrap.vu._fpx
    field_2556: {
        field_2390: 106,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fpy
    field_2557: {
        field_2390: 133,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fqa
    field_2558: {
        field_2390: 79,
        field_2391: 8
    },
    // 854 obf: bootstrap.vu._fqb
    field_2559: {
        field_2390: 119,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fqc
    field_2560: {
        field_2390: 172,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fqe
    field_2561: {
        field_2390: 166,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fqf
    field_2562: {
        field_2390: 174,
        field_2391: -1
    },
    // 854 obf: bootstrap.vu._fqh
    field_2563: {
        field_2390: 118,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fqj
    field_2564: {
        field_2390: 93,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fql
    field_2565: {
        field_2390: 187,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fqn
    field_2566: {
        field_2390: 12,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._fqo
    field_2567: {
        field_2390: 69,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fqq
    field_2568: {
        field_2390: 22,
        field_2391: -2
    },
    // 854 obf: bootstrap.vu._fqr
    field_2569: {
        field_2390: 45,
        field_2391: 5
    },
    // 854 obf: bootstrap.vu._fqs
    field_2570: {
        field_2390: 5,
        field_2391: 1
    },
    // 854 obf: bootstrap.vu._fqt
    field_2571: {
        field_2390: 52,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._fqv
    field_2572: {
        field_2390: 183,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._fqx
    field_2573: {
        field_2390: 85,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fqy
    field_2574: {
        field_2390: 112,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fra
    field_2575: {
        field_2390: 26,
        field_2391: 6
    },
    // 854 obf: bootstrap.vu._frb
    field_2576: {
        field_2390: 168,
        field_2391: 2
    },
    // 854 obf: bootstrap.vu._frc
    field_2577: {
        field_2390: 139,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._fre
    field_2578: {
        field_2390: 105,
        field_2391: 3
    },
    // 854 obf: bootstrap.vu._frg
    field_2579: {
        field_2390: 165,
        field_2391: -2
    }
};
// 854 mapped synthetic type
type Entry = (typeof records)[keyof typeof records] & { handler?: (arg0: Packet, arg1: number) => unknown };
// 854 mapped synthetic binding
const entries: Record<string, Entry> = records;
// 854 mapped synthetic binding
const byId = new Array<Entry | undefined>(255);
// 854 mapped synthetic binding
const namesById = new Array<string | undefined>(255);
for (const key in entries) {
    const entry = entries[key];
    byId[entry.field_2390] = entry;
    namesById[entry.field_2390] = key;
}

// 854 obf: bootstrap.vu.d
// 854 obf: bootstrap.vu
export const ServerProt = records as Record<keyof typeof records, Entry> & {
    field_2580: (Entry | undefined)[];
    field_2581: (string | undefined)[];
};
// 854 obf: bootstrap.vu._dxy
ServerProt.field_2580 = byId;
// 854 obf: bootstrap.vu._dxz
ServerProt.field_2581 = namesById;
