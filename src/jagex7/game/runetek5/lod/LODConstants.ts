import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 822 obf: bootstrap.caq.r
let field_5837: boolean;

// 822 obf: bootstrap.caq.t
// 822 obf: bootstrap.caq
export class LODConstants {
    // 822 obf: bootstrap.caq.a
    static readonly #field_5838 = MapConstants.field_1146 * 4;

    // 822 obf: bootstrap.caq.k
    static readonly #field_5839 = MapConstants.field_1146 * 8;

    // 822 obf: bootstrap.caq.m
    static readonly #field_5840 = MapConstants.field_1146 * 12;

    // 822 obf: bootstrap.caq.j
    static readonly #field_5841 = MapConstants.field_1146 * 16;

    // 822 obf: bootstrap.caq.h
    static readonly #field_5842 = MapConstants.field_1145;

    // 822 obf: bootstrap.caq.c
    static readonly #field_5843 = MapConstants.field_1145 * 4;

    // 822 obf: bootstrap.caq.u
    static readonly #field_5844 = MapConstants.field_1145 * 30;

    private constructor() {}

    // 822 obf: bootstrap.caq.d
    // 822 obf: bootstrap.caq._vmt
    static getDistanceForMinSq(): number {
        return LODConstants.#field_5843 * LODConstants.#field_5843;
    }

    // 822 obf: bootstrap.caq._vmu
    static getDistanceForMin(): number {
        return LODConstants.#field_5843;
    }

    // 822 obf: bootstrap.caq.x
    // 822 obf: bootstrap.caq._vmw
    static method_2356(): number {
        return LODConstants.#field_5844 * LODConstants.#field_5844;
    }

    // 822 obf: bootstrap.caq._vmx
    static method_2357(): number {
        return LODConstants.#field_5844;
    }

    // 822 obf: bootstrap.caq._vmy
    static getWorldMapDistanceForHigh(): number {
        return LODConstants.#field_5846;
    }

    // 822 obf: bootstrap.caq._vna
    static getWorldMapDistanceForMedium(): number {
        return LODConstants.#field_5847;
    }

    // 822 obf: bootstrap.caq._vnc
    static getWorldMapDistanceForLow(): number {
        return LODConstants.#field_5848;
    }

    // 822 obf: bootstrap.caq._vne
    static setWorldMapDistanceForHigh(arg0: number): number {
        return (LODConstants.#field_5846 = arg0);
    }

    // 822 obf: bootstrap.caq._vnf
    static setWorldMapDistanceForMedium(arg0: number): number {
        return (LODConstants.#field_5847 = arg0);
    }

    // 822 obf: bootstrap.caq._vng
    static setWorldMapDistanceForLow(arg0: number): number {
        return (LODConstants.#field_5848 = arg0);
    }

    // 822 obf: bootstrap.caq._vni
    static method_2358(): number {
        if (field_5837) {
            return LODLevel.field_1572;
        } else {
            return LODConstants.#field_5849;
        }
    }

    // 822 obf: bootstrap.caq._vnj
    static method_2359(arg0: number): void {
        LODConstants.#field_5849 = arg0;
    }

    // 822 obf: bootstrap.caq._vnk
    static method_2360(): number {
        return LODConstants.#field_5850;
    }

    // 822 obf: bootstrap.caq._vnl
    static method_2361(arg0: number): void {
        LODConstants.#field_5850 = arg0;
    }

    // 822 obf: bootstrap.caq._utk
    static method_2362(arg0: boolean): void {
        field_5837 = arg0;
    }

    // 822 obf: bootstrap.caq._kny
    static getDistanceForLOD(): number {
        if (field_5837) {
            return LODConstants.#method_4750() + MapConstants.field_1133 * 2;
        } else if (LODConstants.#field_5849 === LODLevel.field_395) {
            return LODConstants.#field_5838 + MapConstants.field_1133 * 2;
        } else if (LODConstants.#field_5849 === LODLevel.HIGH) {
            return LODConstants.#field_5839 + MapConstants.field_1133 * 2;
        } else if (LODConstants.#field_5849 === LODLevel.field_206) {
            return LODConstants.#field_5840 + MapConstants.field_1133 * 2;
        } else if (LODConstants.#field_5849 === LODLevel.LOW) {
            return LODConstants.#field_5841 + MapConstants.field_1133 * 2;
        } else {
            return LODConstants.#method_4748() + MapConstants.field_1133 * 2;
        }
    }

    // 822 obf: bootstrap.caq._vnn
    static method_2363(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_5837) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_5849 === LODLevel.field_395) {
            var1 = 1;
        } else if (LODConstants.#field_5849 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_5849 === LODLevel.field_206) {
            var1 = 3;
        } else if (LODConstants.#field_5849 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_1853 - MapConstants.field_1133 / 2, arg2]);
    }

    // 822 obf: bootstrap.caq._irn
    static getLODForDistance(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_5850 !== -1) {
            return LODConstants.#field_5850;
        } else if (arg0 < LODConstants.#field_5838 * LODConstants.#field_5838) {
            return LODLevel.field_395;
        } else if (arg0 < LODConstants.#field_5839 * LODConstants.#field_5839) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_5840 * LODConstants.#field_5840) {
            return LODLevel.field_206;
        } else if (arg0 < LODConstants.#field_5841 * LODConstants.#field_5841) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.getDistanceForMinSq()) {
            return LODLevel.field_1024;
        } else {
            return LODLevel.field_1573;
        }
    }

    // 822 obf: bootstrap.caq._vnp
    static method_2364(): number {
        return LODConstants.#field_5838;
    }

    // 822 obf: bootstrap.caq._vnr
    static method_2365(): number {
        return LODConstants.#field_5839;
    }

    // 822 obf: bootstrap.caq._vnt
    static method_2366(): number {
        return LODConstants.#field_5840;
    }

    // 822 obf: bootstrap.caq._vnv
    static method_2367(): number {
        return LODConstants.#field_5841;
    }

    // 822 obf: bootstrap.caq._vnw
    // 822 obf: bootstrap.caq.i
    static getWorldMapLODForDistance(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_1572;
        } else if (arg0 < LODConstants.#field_5846 * LODConstants.#field_5846) {
            return LODLevel.field_1570;
        } else if (arg0 < LODConstants.#field_5847 * LODConstants.#field_5847) {
            return LODLevel.field_1571;
        } else {
            return LODLevel.field_1572;
        }
    }

    // 822 obf: bootstrap.caq.b
    static readonly #method_4748 = LODConstants.getDistanceForMin;

    // 822 obf: bootstrap.caq.v
    static readonly #method_4750 = LODConstants.method_2357;

    // 822 obf: bootstrap.caq.o
    static #field_5846 = 15e4;

    // 822 obf: bootstrap.caq.n
    static #field_5847 = 325e3;

    // 822 obf: bootstrap.caq.q
    static #field_5848 = 45e4;

    // 822 obf: bootstrap.caq.e
    static #field_5849 = LODLevel.field_395;

    // 822 obf: bootstrap.caq.g
    static #field_5850 = -1;
}

// 822 obf: bootstrap.caq.r
field_5837 = false;
