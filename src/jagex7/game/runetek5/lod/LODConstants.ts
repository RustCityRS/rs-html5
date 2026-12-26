import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 855 obf: bootstrap.bnu.o
let field_5738: boolean;

// 855 obf: bootstrap.bnu.q
// 855 obf: bootstrap.bnu
export class LODConstants {
    // 855 obf: bootstrap.bnu.a
    static readonly #field_5739 = MapConstants.field_1431 * 4;

    // 855 obf: bootstrap.bnu.i
    static readonly #field_5740 = MapConstants.field_1431 * 8;

    // 855 obf: bootstrap.bnu.j
    static readonly #field_5741 = MapConstants.field_1431 * 12;

    // 855 obf: bootstrap.bnu.h
    static readonly #field_5742 = MapConstants.field_1431 * 16;

    // 855 obf: bootstrap.bnu.g
    static readonly #field_5743 = MapConstants.field_1430;

    // 855 obf: bootstrap.bnu.b
    static readonly #field_5744 = MapConstants.field_1430 * 4;

    // 855 obf: bootstrap.bnu.r
    static readonly #field_5745 = MapConstants.field_1430 * 30;

    private constructor() {}

    // 855 obf: bootstrap.bnu.v
    // 855 obf: bootstrap.bnu._vza
    static getDistanceForMinSq(): number {
        return LODConstants.#field_5744 * LODConstants.#field_5744;
    }

    // 855 obf: bootstrap.bnu._vzb
    static getDistanceForMin(): number {
        return LODConstants.#field_5744;
    }

    // 855 obf: bootstrap.bnu.t
    // 855 obf: bootstrap.bnu._vzc
    static method_2293(): number {
        return LODConstants.#field_5745 * LODConstants.#field_5745;
    }

    // 855 obf: bootstrap.bnu._vze
    static method_2294(): number {
        return LODConstants.#field_5745;
    }

    // 855 obf: bootstrap.bnu._vzf
    static getWorldMapDistanceForHigh(): number {
        return LODConstants.#field_5747;
    }

    // 855 obf: bootstrap.bnu._vzh
    static getWorldMapDistanceForMedium(): number {
        return LODConstants.#field_5748;
    }

    // 855 obf: bootstrap.bnu._vzi
    static getWorldMapDistanceForLow(): number {
        return LODConstants.#field_5749;
    }

    // 855 obf: bootstrap.bnu._vzj
    static setWorldMapDistanceForHigh(arg0: number): number {
        return (LODConstants.#field_5747 = arg0);
    }

    // 855 obf: bootstrap.bnu._vzk
    static setWorldMapDistanceForMedium(arg0: number): number {
        return (LODConstants.#field_5748 = arg0);
    }

    // 855 obf: bootstrap.bnu._vzm
    static setWorldMapDistanceForLow(arg0: number): number {
        return (LODConstants.#field_5749 = arg0);
    }

    // 855 obf: bootstrap.bnu._vzo
    static method_2295(): number {
        if (field_5738) {
            return LODLevel.field_2034;
        } else {
            return LODConstants.#field_5750;
        }
    }

    // 855 obf: bootstrap.bnu._vzp
    static method_2296(arg0: number): void {
        LODConstants.#field_5750 = arg0;
    }

    // 855 obf: bootstrap.bnu._vzr
    static method_2297(): number {
        return LODConstants.#field_5751;
    }

    // 855 obf: bootstrap.bnu._vzs
    static method_2298(arg0: number): void {
        LODConstants.#field_5751 = arg0;
    }

    // 855 obf: bootstrap.bnu._vgb
    static method_2299(arg0: boolean): void {
        field_5738 = arg0;
    }

    // 855 obf: bootstrap.bnu._ktb
    static getDistanceForLOD(): number {
        if (field_5738) {
            return LODConstants.#method_4728() + MapConstants.field_1418 * 2;
        } else if (LODConstants.#field_5750 === LODLevel.field_821) {
            return LODConstants.#field_5739 + MapConstants.field_1418 * 2;
        } else if (LODConstants.#field_5750 === LODLevel.HIGH) {
            return LODConstants.#field_5740 + MapConstants.field_1418 * 2;
        } else if (LODConstants.#field_5750 === LODLevel.field_84) {
            return LODConstants.#field_5741 + MapConstants.field_1418 * 2;
        } else if (LODConstants.#field_5750 === LODLevel.LOW) {
            return LODConstants.#field_5742 + MapConstants.field_1418 * 2;
        } else {
            return LODConstants.#method_4726() + MapConstants.field_1418 * 2;
        }
    }

    // 855 obf: bootstrap.bnu._vzt
    static method_2300(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_5738) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_5750 === LODLevel.field_821) {
            var1 = 1;
        } else if (LODConstants.#field_5750 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_5750 === LODLevel.field_84) {
            var1 = 3;
        } else if (LODConstants.#field_5750 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_2431 - MapConstants.field_1418 / 2, arg2]);
    }

    // 855 obf: bootstrap.bnu._ivf
    static getLODForDistance(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_5751 !== -1) {
            return LODConstants.#field_5751;
        } else if (arg0 < LODConstants.#field_5739 * LODConstants.#field_5739) {
            return LODLevel.field_821;
        } else if (arg0 < LODConstants.#field_5740 * LODConstants.#field_5740) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_5741 * LODConstants.#field_5741) {
            return LODLevel.field_84;
        } else if (arg0 < LODConstants.#field_5742 * LODConstants.#field_5742) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.getDistanceForMinSq()) {
            return LODLevel.field_1883;
        } else {
            return LODLevel.field_326;
        }
    }

    // 855 obf: bootstrap.bnu._vzu
    static getDistanceForMax(): number {
        return LODConstants.#field_5739;
    }

    // 855 obf: bootstrap.bnu._vzv
    static getDistanceForHigh(): number {
        return LODConstants.#field_5740;
    }

    // 855 obf: bootstrap.bnu._vzw
    static getDistanceForMedium(): number {
        return LODConstants.#field_5741;
    }

    // 855 obf: bootstrap.bnu._vzy
    static getDistanceForLow(): number {
        return LODConstants.#field_5742;
    }

    // 855 obf: bootstrap.bnu._waa
    // 855 obf: bootstrap.bnu.x
    static getWorldMapLODForDistance(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_2034;
        } else if (arg0 < LODConstants.#field_5747 * LODConstants.#field_5747) {
            return LODLevel.field_2032;
        } else if (arg0 < LODConstants.#field_5748 * LODConstants.#field_5748) {
            return LODLevel.field_2033;
        } else {
            return LODLevel.field_2034;
        }
    }

    // 855 obf: bootstrap.bnu.u
    static readonly #method_4726 = LODConstants.getDistanceForMin;

    // 855 obf: bootstrap.bnu.s
    static readonly #method_4728 = LODConstants.method_2294;

    // 855 obf: bootstrap.bnu.m
    static #field_5747 = 15e4;

    // 855 obf: bootstrap.bnu.k
    static #field_5748 = 325e3;

    // 855 obf: bootstrap.bnu.n
    static #field_5749 = 45e4;

    // 855 obf: bootstrap.bnu.c
    static #field_5750 = LODLevel.field_821;

    // 855 obf: bootstrap.bnu.e
    static #field_5751 = -1;
}

// 855 obf: bootstrap.bnu.o
field_5738 = false;
