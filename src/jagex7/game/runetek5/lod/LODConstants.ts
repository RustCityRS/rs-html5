import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 854 obf: bootstrap.brq.u
let field_5489: boolean;

// 854 obf: bootstrap.brq.v
// 854 obf: bootstrap.brq
export class LODConstants {
    // 854 obf: bootstrap.brq.a
    static readonly #field_5490 = MapConstants.field_995 * 4;

    // 854 obf: bootstrap.brq.j
    static readonly #field_5491 = MapConstants.field_995 * 8;

    // 854 obf: bootstrap.brq.m
    static readonly #field_5492 = MapConstants.field_995 * 12;

    // 854 obf: bootstrap.brq.h
    static readonly #field_5493 = MapConstants.field_995 * 16;

    // 854 obf: bootstrap.brq.e
    static readonly #field_5494 = MapConstants.field_994;

    // 854 obf: bootstrap.brq.b
    static readonly #field_5495 = MapConstants.field_994 * 4;

    // 854 obf: bootstrap.brq.x
    static readonly #field_5496 = MapConstants.field_994 * 30;

    private constructor() {}

    // 854 obf: bootstrap.brq.n
    // 854 obf: bootstrap.brq._vzw
    static getDistanceForMinSq(): number {
        return LODConstants.#field_5495 * LODConstants.#field_5495;
    }

    // 854 obf: bootstrap.brq._vzx
    static getDistanceForMin(): number {
        return LODConstants.#field_5495;
    }

    // 854 obf: bootstrap.brq.i
    // 854 obf: bootstrap.brq._vzy
    static method_1944(): number {
        return LODConstants.#field_5496 * LODConstants.#field_5496;
    }

    // 854 obf: bootstrap.brq._vzz
    static method_1945(): number {
        return LODConstants.#field_5496;
    }

    // 854 obf: bootstrap.brq._waa
    static getWorldMapDistanceForHigh(): number {
        return LODConstants.#field_5498;
    }

    // 854 obf: bootstrap.brq._wab
    static getWorldMapDistanceForMedium(): number {
        return LODConstants.#field_5499;
    }

    // 854 obf: bootstrap.brq._wac
    static getWorldMapDistanceForLow(): number {
        return LODConstants.#field_5500;
    }

    // 854 obf: bootstrap.brq._wae
    static setWorldMapDistanceForHigh(arg0: number): number {
        return (LODConstants.#field_5498 = arg0);
    }

    // 854 obf: bootstrap.brq._wag
    static setWorldMapDistanceForMedium(arg0: number): number {
        return (LODConstants.#field_5499 = arg0);
    }

    // 854 obf: bootstrap.brq._wah
    static setWorldMapDistanceForLow(arg0: number): number {
        return (LODConstants.#field_5500 = arg0);
    }

    // 854 obf: bootstrap.brq._wai
    static method_1946(): number {
        if (field_5489) {
            return LODLevel.field_978;
        } else {
            return LODConstants.#field_5501;
        }
    }

    // 854 obf: bootstrap.brq._wak
    static method_1947(arg0: number): void {
        LODConstants.#field_5501 = arg0;
    }

    // 854 obf: bootstrap.brq._wam
    static method_1948(): number {
        return LODConstants.#field_5502;
    }

    // 854 obf: bootstrap.brq._wan
    static method_1949(arg0: number): void {
        LODConstants.#field_5502 = arg0;
    }

    // 854 obf: bootstrap.brq._vgh
    static method_1950(arg0: boolean): void {
        field_5489 = arg0;
    }

    // 854 obf: bootstrap.brq._ksh
    static getDistanceForLOD(): number {
        if (field_5489) {
            return LODConstants.#method_4656() + MapConstants.field_982 * 2;
        } else if (LODConstants.#field_5501 === LODLevel.field_729) {
            return LODConstants.#field_5490 + MapConstants.field_982 * 2;
        } else if (LODConstants.#field_5501 === LODLevel.HIGH) {
            return LODConstants.#field_5491 + MapConstants.field_982 * 2;
        } else if (LODConstants.#field_5501 === LODLevel.field_458) {
            return LODConstants.#field_5492 + MapConstants.field_982 * 2;
        } else if (LODConstants.#field_5501 === LODLevel.LOW) {
            return LODConstants.#field_5493 + MapConstants.field_982 * 2;
        } else {
            return LODConstants.#method_4654() + MapConstants.field_982 * 2;
        }
    }

    // 854 obf: bootstrap.brq._wao
    static method_1951(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_5489) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_5501 === LODLevel.field_729) {
            var1 = 1;
        } else if (LODConstants.#field_5501 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_5501 === LODLevel.field_458) {
            var1 = 3;
        } else if (LODConstants.#field_5501 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_1879 - MapConstants.field_982 / 2, arg2]);
    }

    // 854 obf: bootstrap.brq._iuy
    static getLODForDistance(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_5502 !== -1) {
            return LODConstants.#field_5502;
        } else if (arg0 < LODConstants.#field_5490 * LODConstants.#field_5490) {
            return LODLevel.field_729;
        } else if (arg0 < LODConstants.#field_5491 * LODConstants.#field_5491) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_5492 * LODConstants.#field_5492) {
            return LODLevel.field_458;
        } else if (arg0 < LODConstants.#field_5493 * LODConstants.#field_5493) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.getDistanceForMinSq()) {
            return LODLevel.field_975;
        } else {
            return LODLevel.field_648;
        }
    }

    // 854 obf: bootstrap.brq._wap
    static getDistanceForMax(): number {
        return LODConstants.#field_5490;
    }

    // 854 obf: bootstrap.brq._waq
    static getDistanceForHigh(): number {
        return LODConstants.#field_5491;
    }

    // 854 obf: bootstrap.brq._war
    static getDistanceForMedium(): number {
        return LODConstants.#field_5492;
    }

    // 854 obf: bootstrap.brq._wat
    static getDistanceForLow(): number {
        return LODConstants.#field_5493;
    }

    // 854 obf: bootstrap.brq._wav
    // 854 obf: bootstrap.brq.o
    static getWorldMapLODForDistance(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_978;
        } else if (arg0 < LODConstants.#field_5498 * LODConstants.#field_5498) {
            return LODLevel.field_976;
        } else if (arg0 < LODConstants.#field_5499 * LODConstants.#field_5499) {
            return LODLevel.field_977;
        } else {
            return LODLevel.field_978;
        }
    }

    // 854 obf: bootstrap.brq.k
    static readonly #method_4654 = LODConstants.getDistanceForMin;

    // 854 obf: bootstrap.brq.g
    static readonly #method_4656 = LODConstants.method_1945;

    // 854 obf: bootstrap.brq.s
    static #field_5498 = 15e4;

    // 854 obf: bootstrap.brq.r
    static #field_5499 = 325e3;

    // 854 obf: bootstrap.brq.t
    static #field_5500 = 45e4;

    // 854 obf: bootstrap.brq.c
    static #field_5501 = LODLevel.field_729;

    // 854 obf: bootstrap.brq.d
    static #field_5502 = -1;
}

// 854 obf: bootstrap.brq.u
field_5489 = false;
