import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 858 obf: bootstrap.bvz.u
let field_3776: boolean;

// 858 obf: bootstrap.bvz.v
// 858 obf: bootstrap.bvz
export class LODConstants {
    // 858 obf: bootstrap.bvz.a
    static readonly #field_3777 = MapConstants.FINE_PER_ZONE * 4;

    // 858 obf: bootstrap.bvz.m
    static readonly #field_3778 = MapConstants.FINE_PER_ZONE * 8;

    // 858 obf: bootstrap.bvz.n
    static readonly #field_3779 = MapConstants.FINE_PER_ZONE * 12;

    // 858 obf: bootstrap.bvz.k
    static readonly #field_3780 = MapConstants.FINE_PER_ZONE * 16;

    // 858 obf: bootstrap.bvz.j
    static readonly #field_3781 = MapConstants.FINE_PER_SQUARE;

    // 858 obf: bootstrap.bvz.b
    static readonly #field_3782 = MapConstants.FINE_PER_SQUARE * 4;

    // 858 obf: bootstrap.bvz.x
    static readonly #field_3783 = MapConstants.FINE_PER_SQUARE * 30;

    private constructor() {}

    // 858 obf: bootstrap.bvz.h
    // 858 obf: bootstrap.bvz._vyq
    static getDistanceForMinSq(): number {
        return LODConstants.#field_3782 * LODConstants.#field_3782;
    }

    // 858 obf: bootstrap.bvz._vys
    static getDistanceForMin(): number {
        return LODConstants.#field_3782;
    }

    // 858 obf: bootstrap.bvz.d
    // 858 obf: bootstrap.bvz._vyt
    static method_1392(): number {
        return LODConstants.#field_3783 * LODConstants.#field_3783;
    }

    // 858 obf: bootstrap.bvz._vyu
    static method_1393(): number {
        return LODConstants.#field_3783;
    }

    // 858 obf: bootstrap.bvz._vyw
    static getWorldMapDistanceForHigh(): number {
        return LODConstants.#field_3785;
    }

    // 858 obf: bootstrap.bvz._vyx
    static getWorldMapDistanceForMedium(): number {
        return LODConstants.#field_3786;
    }

    // 858 obf: bootstrap.bvz._vyy
    static getWorldMapDistanceForLow(): number {
        return LODConstants.#field_3787;
    }

    // 858 obf: bootstrap.bvz._vyz
    static setWorldMapDistanceForHigh(arg0: number): number {
        return (LODConstants.#field_3785 = arg0);
    }

    // 858 obf: bootstrap.bvz._vzb
    static setWorldMapDistanceForMedium(arg0: number): number {
        return (LODConstants.#field_3786 = arg0);
    }

    // 858 obf: bootstrap.bvz._vzd
    static setWorldMapDistanceForLow(arg0: number): number {
        return (LODConstants.#field_3787 = arg0);
    }

    // 858 obf: bootstrap.bvz._vzf
    static method_1394(): number {
        if (field_3776) {
            return LODLevel.WORLDMAP_MIN;
        } else {
            return LODConstants.#field_3788;
        }
    }

    // 858 obf: bootstrap.bvz._vzh
    static method_1395(arg0: number): void {
        LODConstants.#field_3788 = arg0;
    }

    // 858 obf: bootstrap.bvz._vzi
    static method_1396(): number {
        return LODConstants.#field_3789;
    }

    // 858 obf: bootstrap.bvz._vzk
    static method_1397(arg0: number): void {
        LODConstants.#field_3789 = arg0;
    }

    // 858 obf: bootstrap.bvz._vev
    static method_1398(arg0: boolean): void {
        field_3776 = arg0;
    }

    // 858 obf: bootstrap.bvz._ksm
    static getDistanceForLOD(): number {
        if (field_3776) {
            return LODConstants.#method_3472() + MapConstants.FINE_PER_TILE * 2;
        } else if (LODConstants.#field_3788 === LODLevel.MAX) {
            return LODConstants.#field_3777 + MapConstants.FINE_PER_TILE * 2;
        } else if (LODConstants.#field_3788 === LODLevel.HIGH) {
            return LODConstants.#field_3778 + MapConstants.FINE_PER_TILE * 2;
        } else if (LODConstants.#field_3788 === LODLevel.MEDIUM) {
            return LODConstants.#field_3779 + MapConstants.FINE_PER_TILE * 2;
        } else if (LODConstants.#field_3788 === LODLevel.LOW) {
            return LODConstants.#field_3780 + MapConstants.FINE_PER_TILE * 2;
        } else {
            return LODConstants.#method_3470() + MapConstants.FINE_PER_TILE * 2;
        }
    }

    // 858 obf: bootstrap.bvz._vzl
    static method_1399(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_3776) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_3788 === LODLevel.MAX) {
            var1 = 1;
        } else if (LODConstants.#field_3788 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_3788 === LODLevel.MEDIUM) {
            var1 = 3;
        } else if (LODConstants.#field_3788 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_1419 - MapConstants.FINE_PER_TILE / 2, arg2]);
    }

    // 858 obf: bootstrap.bvz._iuy
    static getLODForDistance(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_3789 !== -1) {
            return LODConstants.#field_3789;
        } else if (arg0 < LODConstants.#field_3777 * LODConstants.#field_3777) {
            return LODLevel.MAX;
        } else if (arg0 < LODConstants.#field_3778 * LODConstants.#field_3778) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_3779 * LODConstants.#field_3779) {
            return LODLevel.MEDIUM;
        } else if (arg0 < LODConstants.#field_3780 * LODConstants.#field_3780) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.getDistanceForMinSq()) {
            return LODLevel.MIN;
        } else {
            return LODLevel.NONE;
        }
    }

    // 858 obf: bootstrap.bvz._vzm
    static getDistanceForMax(): number {
        return LODConstants.#field_3777;
    }

    // 858 obf: bootstrap.bvz._vzo
    static getDistanceForHigh(): number {
        return LODConstants.#field_3778;
    }

    // 858 obf: bootstrap.bvz._vzp
    static getDistanceForMedium(): number {
        return LODConstants.#field_3779;
    }

    // 858 obf: bootstrap.bvz._vzq
    static getDistanceForLow(): number {
        return LODConstants.#field_3780;
    }

    // 858 obf: bootstrap.bvz._vzr
    // 858 obf: bootstrap.bvz.q
    static getWorldMapLODForDistance(arg0: number, arg1: boolean): number {
        if (arg1) {
            return LODLevel.WORLDMAP_MIN;
        } else if (arg0 < LODConstants.#field_3785 * LODConstants.#field_3785) {
            return LODLevel.WORLDMAP_HIGH;
        } else if (arg0 < LODConstants.#field_3786 * LODConstants.#field_3786) {
            return LODLevel.WORLDMAP_MEDIUM;
        } else {
            return LODLevel.WORLDMAP_MIN;
        }
    }

    // 858 obf: bootstrap.bvz.e
    static readonly #method_3470 = LODConstants.getDistanceForMin;

    // 858 obf: bootstrap.bvz.c
    static readonly #method_3472 = LODConstants.method_1393;

    // 858 obf: bootstrap.bvz.s
    static #field_3785 = 15e4;

    // 858 obf: bootstrap.bvz.r
    static #field_3786 = 325e3;

    // 858 obf: bootstrap.bvz.t
    static #field_3787 = 45e4;

    // 858 obf: bootstrap.bvz.g
    static #field_3788 = LODLevel.MAX;

    // 858 obf: bootstrap.bvz.i
    static #field_3789 = -1;
}

// 858 obf: bootstrap.bvz.u
field_3776 = false;
