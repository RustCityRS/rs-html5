import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 831 obf: bootstrap.wu.s
let field_6101: boolean;

// 831 obf: bootstrap.wu.t
// 831 obf: bootstrap.wu
export class LODConstants {
    // 831 obf: bootstrap.wu.a
    static readonly #field_6102 = MapConstants.field_925 * 4;

    // 831 obf: bootstrap.wu.j
    static readonly #field_6103 = MapConstants.field_925 * 8;

    // 831 obf: bootstrap.wu.m
    static readonly #field_6104 = MapConstants.field_925 * 12;

    // 831 obf: bootstrap.wu.h
    static readonly #field_6105 = MapConstants.field_925 * 16;

    // 831 obf: bootstrap.wu.e
    static readonly #field_6106 = MapConstants.field_924;

    // 831 obf: bootstrap.wu.b
    static readonly #field_6107 = MapConstants.field_924 * 4;

    // 831 obf: bootstrap.wu.v
    static readonly #field_6108 = MapConstants.field_924 * 30;

    private constructor() {}

    // 831 obf: bootstrap.wu.n
    // 831 obf: bootstrap.wu._vwv
    static method_2837(): number {
        return LODConstants.#field_6107 * LODConstants.#field_6107;
    }

    // 831 obf: bootstrap.wu._vww
    static method_2838(): number {
        return LODConstants.#field_6107;
    }

    // 831 obf: bootstrap.wu.i
    // 831 obf: bootstrap.wu._vwx
    static method_2839(): number {
        return LODConstants.#field_6108 * LODConstants.#field_6108;
    }

    // 831 obf: bootstrap.wu._vwy
    static method_2840(): number {
        return LODConstants.#field_6108;
    }

    // 831 obf: bootstrap.wu._vwz
    static method_2841(): number {
        return LODConstants.#field_6110;
    }

    // 831 obf: bootstrap.wu._vxb
    static method_2842(): number {
        return LODConstants.#field_6111;
    }

    // 831 obf: bootstrap.wu._vxc
    static method_2843(): number {
        return LODConstants.#field_6112;
    }

    // 831 obf: bootstrap.wu._vxd
    static method_2844(arg0: number): number {
        return (LODConstants.#field_6110 = arg0);
    }

    // 831 obf: bootstrap.wu._vxf
    static method_2845(arg0: number): number {
        return (LODConstants.#field_6111 = arg0);
    }

    // 831 obf: bootstrap.wu._vxh
    static method_2846(arg0: number): number {
        return (LODConstants.#field_6112 = arg0);
    }

    // 831 obf: bootstrap.wu._vxi
    static method_2847(): number {
        if (field_6101) {
            return LODLevel.field_2095;
        } else {
            return LODConstants.#field_6113;
        }
    }

    // 831 obf: bootstrap.wu._vxk
    static method_2848(arg0: number): void {
        LODConstants.#field_6113 = arg0;
    }

    // 831 obf: bootstrap.wu._vxl
    static method_2849(): number {
        return LODConstants.#field_6114;
    }

    // 831 obf: bootstrap.wu._vxm
    static method_2850(arg0: number): void {
        LODConstants.#field_6114 = arg0;
    }

    // 831 obf: bootstrap.wu._vdt
    static method_2851(arg0: boolean): void {
        field_6101 = arg0;
    }

    // 831 obf: bootstrap.wu._kug
    static getDistanceForLOD(): number {
        if (field_6101) {
            return LODConstants.#method_4806() + MapConstants.field_912 * 2;
        } else if (LODConstants.#field_6113 === LODLevel.field_660) {
            return LODConstants.#field_6102 + MapConstants.field_912 * 2;
        } else if (LODConstants.#field_6113 === LODLevel.HIGH) {
            return LODConstants.#field_6103 + MapConstants.field_912 * 2;
        } else if (LODConstants.#field_6113 === LODLevel.field_891) {
            return LODConstants.#field_6104 + MapConstants.field_912 * 2;
        } else if (LODConstants.#field_6113 === LODLevel.LOW) {
            return LODConstants.#field_6105 + MapConstants.field_912 * 2;
        } else {
            return LODConstants.#method_4804() + MapConstants.field_912 * 2;
        }
    }

    // 831 obf: bootstrap.wu._vxo
    static method_2852(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_6101) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_6113 === LODLevel.field_660) {
            var1 = 1;
        } else if (LODConstants.#field_6113 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_6113 === LODLevel.field_891) {
            var1 = 3;
        } else if (LODConstants.#field_6113 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_3192 - MapConstants.field_912 / 2, arg2]);
    }

    // 831 obf: bootstrap.wu._ixe
    static method_2853(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_6114 !== -1) {
            return LODConstants.#field_6114;
        } else if (arg0 < LODConstants.#field_6102 * LODConstants.#field_6102) {
            return LODLevel.field_660;
        } else if (arg0 < LODConstants.#field_6103 * LODConstants.#field_6103) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_6104 * LODConstants.#field_6104) {
            return LODLevel.field_891;
        } else if (arg0 < LODConstants.#field_6105 * LODConstants.#field_6105) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.method_2837()) {
            return LODLevel.field_1624;
        } else {
            return LODLevel.field_288;
        }
    }

    // 831 obf: bootstrap.wu._vxp
    static method_2854(): number {
        return LODConstants.#field_6102;
    }

    // 831 obf: bootstrap.wu._vxq
    static method_2855(): number {
        return LODConstants.#field_6103;
    }

    // 831 obf: bootstrap.wu._vxs
    static method_2856(): number {
        return LODConstants.#field_6104;
    }

    // 831 obf: bootstrap.wu._vxu
    static method_2857(): number {
        return LODConstants.#field_6105;
    }

    // 831 obf: bootstrap.wu._vxw
    // 831 obf: bootstrap.wu.u
    static method_2858(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_2095;
        } else if (arg0 < LODConstants.#field_6110 * LODConstants.#field_6110) {
            return LODLevel.field_2093;
        } else if (arg0 < LODConstants.#field_6111 * LODConstants.#field_6111) {
            return LODLevel.field_2094;
        } else {
            return LODLevel.field_2095;
        }
    }

    // 831 obf: bootstrap.wu.k
    static readonly #method_4804 = LODConstants.method_2838;

    // 831 obf: bootstrap.wu.g
    static readonly #method_4806 = LODConstants.method_2840;

    // 831 obf: bootstrap.wu.q
    static #field_6110 = 15e4;

    // 831 obf: bootstrap.wu.o
    static #field_6111 = 325e3;

    // 831 obf: bootstrap.wu.r
    static #field_6112 = 45e4;

    // 831 obf: bootstrap.wu.c
    static #field_6113 = LODLevel.field_660;

    // 831 obf: bootstrap.wu.d
    static #field_6114 = -1;
}

// 831 obf: bootstrap.wu.s
field_6101 = false;
