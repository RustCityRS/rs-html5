import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 780 obf: bootstrap.bqu.o
let field_5464: boolean;

// 780 obf: bootstrap.bqu.p
// 780 obf: bootstrap.bqu
export class LODConstants {
    // Candidate method: _kgk = getDistanceForLOD
    // 780 obf: bootstrap.bqu.a
    static readonly #field_5465 = MapConstants.field_950 * 4;

    // 780 obf: bootstrap.bqu.i
    static readonly #field_5466 = MapConstants.field_950 * 8;

    // 780 obf: bootstrap.bqu.j
    static readonly #field_5467 = MapConstants.field_950 * 12;

    // 780 obf: bootstrap.bqu.h
    static readonly #field_5468 = MapConstants.field_950 * 16;

    // 780 obf: bootstrap.bqu.f
    static readonly #field_5469 = MapConstants.field_949;

    // 780 obf: bootstrap.bqu.b
    static readonly #field_5470 = MapConstants.field_949 * 4;

    // 780 obf: bootstrap.bqu.q
    static readonly #field_5471 = MapConstants.field_949 * 30;

    private constructor() {}

    // 780 obf: bootstrap.bqu.u
    // 780 obf: bootstrap.bqu._ukm
    static getDistanceForMinSq(): number {
        return LODConstants.#field_5470 * LODConstants.#field_5470;
    }

    // 780 obf: bootstrap.bqu._uko
    static getDistanceForMin(): number {
        return LODConstants.#field_5470;
    }

    // 780 obf: bootstrap.bqu.s
    // 780 obf: bootstrap.bqu._ukp
    static method_2266(): number {
        return LODConstants.#field_5471 * LODConstants.#field_5471;
    }

    // 780 obf: bootstrap.bqu._ukq
    static method_2267(): number {
        return LODConstants.#field_5471;
    }

    // 780 obf: bootstrap.bqu._ukr
    static getWorldMapDistanceForHigh(): number {
        return LODConstants.#field_5473;
    }

    // 780 obf: bootstrap.bqu._uks
    static getWorldMapDistanceForMedium(): number {
        return LODConstants.#field_5474;
    }

    // 780 obf: bootstrap.bqu._uku
    static getWorldMapDistanceForLow(): number {
        return LODConstants.#field_5475;
    }

    // 780 obf: bootstrap.bqu._ukw
    static setWorldMapDistanceForHigh(arg0: number): number {
        return (LODConstants.#field_5473 = arg0);
    }

    // 780 obf: bootstrap.bqu._ukx
    static setWorldMapDistanceForMedium(arg0: number): number {
        return (LODConstants.#field_5474 = arg0);
    }

    // 780 obf: bootstrap.bqu._uky
    static setWorldMapDistanceForLow(arg0: number): number {
        return (LODConstants.#field_5475 = arg0);
    }

    // 780 obf: bootstrap.bqu._ula
    static method_2268(): number {
        if (field_5464) {
            return LODLevel.field_542;
        } else {
            return LODConstants.#field_5476;
        }
    }

    // 780 obf: bootstrap.bqu._ulc
    static method_2269(arg0: number): void {
        LODConstants.#field_5476 = arg0;
    }

    // 780 obf: bootstrap.bqu._uld
    static method_2270(): number {
        return LODConstants.#field_5477;
    }

    // 780 obf: bootstrap.bqu._ule
    static method_2271(arg0: number): void {
        LODConstants.#field_5477 = arg0;
    }

    // 780 obf: bootstrap.bqu._tsa
    static method_2272(arg0: boolean): void {
        field_5464 = arg0;
    }

    // 780 obf: bootstrap.bqu._kgk
    static method_2273(): number {
        if (field_5464) {
            return LODConstants.#method_4472() + MapConstants.field_937 * 2;
        } else if (LODConstants.#field_5476 === LODLevel.field_537) {
            return LODConstants.#field_5465 + MapConstants.field_937 * 2;
        } else if (LODConstants.#field_5476 === LODLevel.HIGH) {
            return LODConstants.#field_5466 + MapConstants.field_937 * 2;
        } else if (LODConstants.#field_5476 === LODLevel.field_538) {
            return LODConstants.#field_5467 + MapConstants.field_937 * 2;
        } else if (LODConstants.#field_5476 === LODLevel.LOW) {
            return LODConstants.#field_5468 + MapConstants.field_937 * 2;
        } else {
            return LODConstants.#method_4470() + MapConstants.field_937 * 2;
        }
    }

    // 780 obf: bootstrap.bqu._ulf
    static method_2274(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_5464) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_5476 === LODLevel.field_537) {
            var1 = 1;
        } else if (LODConstants.#field_5476 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_5476 === LODLevel.field_538) {
            var1 = 3;
        } else if (LODConstants.#field_5476 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_2869 - MapConstants.field_937 / 2, arg2]);
    }

    // 780 obf: bootstrap.bqu._ikv
    static getLODForDistance(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_5477 !== -1) {
            return LODConstants.#field_5477;
        } else if (arg0 < LODConstants.#field_5465 * LODConstants.#field_5465) {
            return LODLevel.field_537;
        } else if (arg0 < LODConstants.#field_5466 * LODConstants.#field_5466) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_5467 * LODConstants.#field_5467) {
            return LODLevel.field_538;
        } else if (arg0 < LODConstants.#field_5468 * LODConstants.#field_5468) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.getDistanceForMinSq()) {
            return LODLevel.field_539;
        } else {
            return LODLevel.field_543;
        }
    }

    // 780 obf: bootstrap.bqu._ulg
    static method_2275(): number {
        return LODConstants.#field_5465;
    }

    // 780 obf: bootstrap.bqu._ulh
    static method_2276(): number {
        return LODConstants.#field_5466;
    }

    // 780 obf: bootstrap.bqu._uli
    static method_2277(): number {
        return LODConstants.#field_5467;
    }

    // 780 obf: bootstrap.bqu._ulk
    static method_2278(): number {
        return LODConstants.#field_5468;
    }

    // 780 obf: bootstrap.bqu._ull
    // 780 obf: bootstrap.bqu.g
    static getWorldMapLODForDistance(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_542;
        } else if (arg0 < LODConstants.#field_5473 * LODConstants.#field_5473) {
            return LODLevel.field_540;
        } else if (arg0 < LODConstants.#field_5474 * LODConstants.#field_5474) {
            return LODLevel.field_541;
        } else {
            return LODLevel.field_542;
        }
    }

    // 780 obf: bootstrap.bqu.t
    static readonly #method_4470 = LODConstants.getDistanceForMin;

    // 780 obf: bootstrap.bqu.r
    static readonly #method_4472 = LODConstants.method_2267;

    // 780 obf: bootstrap.bqu.m
    static #field_5473 = 15e4;

    // 780 obf: bootstrap.bqu.k
    static #field_5474 = 325e3;

    // 780 obf: bootstrap.bqu.n
    static #field_5475 = 45e4;

    // 780 obf: bootstrap.bqu.d
    static #field_5476 = LODLevel.field_537;

    // 780 obf: bootstrap.bqu.e
    static #field_5477 = -1;
}

// 780 obf: bootstrap.bqu.o
field_5464 = false;
