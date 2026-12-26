import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 783 obf: bootstrap.kr.s
let field_5631: boolean;

// 783 obf: bootstrap.kr.t
// 783 obf: bootstrap.kr
export class LODConstants {
    // 783 obf: bootstrap.kr.a
    static readonly #field_5632 = MapConstants.field_1599 * 4;

    // 783 obf: bootstrap.kr.i
    static readonly #field_5633 = MapConstants.field_1599 * 8;

    // 783 obf: bootstrap.kr.m
    static readonly #field_5634 = MapConstants.field_1599 * 12;

    // 783 obf: bootstrap.kr.h
    static readonly #field_5635 = MapConstants.field_1599 * 16;

    // 783 obf: bootstrap.kr.e
    static readonly #field_5636 = MapConstants.field_1598;

    // 783 obf: bootstrap.kr.b
    static readonly #field_5637 = MapConstants.field_1598 * 4;

    // 783 obf: bootstrap.kr.v
    static readonly #field_5638 = MapConstants.field_1598 * 30;

    private constructor() {}

    // 783 obf: bootstrap.kr.n
    // 783 obf: bootstrap.kr._ulg
    static getDistanceForMinSq(): number {
        return LODConstants.#field_5637 * LODConstants.#field_5637;
    }

    // 783 obf: bootstrap.kr._ulh
    static getDistanceForMin(): number {
        return LODConstants.#field_5637;
    }

    // 783 obf: bootstrap.kr.j
    // 783 obf: bootstrap.kr._uli
    static method_2629(): number {
        return LODConstants.#field_5638 * LODConstants.#field_5638;
    }

    // 783 obf: bootstrap.kr._ulj
    static method_2630(): number {
        return LODConstants.#field_5638;
    }

    // 783 obf: bootstrap.kr._ulk
    static getWorldMapDistanceForHigh(): number {
        return LODConstants.#field_5640;
    }

    // 783 obf: bootstrap.kr._ulm
    static getWorldMapDistanceForMedium(): number {
        return LODConstants.#field_5641;
    }

    // 783 obf: bootstrap.kr._uln
    static getWorldMapDistanceForLow(): number {
        return LODConstants.#field_5642;
    }

    // 783 obf: bootstrap.kr._ulo
    static setWorldMapDistanceForHigh(arg0: number): number {
        return (LODConstants.#field_5640 = arg0);
    }

    // 783 obf: bootstrap.kr._ulp
    static setWorldMapDistanceForMedium(arg0: number): number {
        return (LODConstants.#field_5641 = arg0);
    }

    // 783 obf: bootstrap.kr._ulr
    static setWorldMapDistanceForLow(arg0: number): number {
        return (LODConstants.#field_5642 = arg0);
    }

    // 783 obf: bootstrap.kr._ult
    static method_2631(): number {
        if (field_5631) {
            return LODLevel.field_1521;
        } else {
            return LODConstants.#field_5643;
        }
    }

    // 783 obf: bootstrap.kr._ulv
    static method_2632(arg0: number): void {
        LODConstants.#field_5643 = arg0;
    }

    // 783 obf: bootstrap.kr._ulx
    static method_2633(): number {
        return LODConstants.#field_5644;
    }

    // 783 obf: bootstrap.kr._ulz
    static method_2634(arg0: number): void {
        LODConstants.#field_5644 = arg0;
    }

    // 783 obf: bootstrap.kr._ttc
    static method_2635(arg0: boolean): void {
        field_5631 = arg0;
    }

    // 783 obf: bootstrap.kr._kgd
    static getDistanceForLOD(): number {
        if (field_5631) {
            return LODConstants.#method_4579() + MapConstants.field_1586 * 2;
        } else if (LODConstants.#field_5643 === LODLevel.field_1183) {
            return LODConstants.#field_5632 + MapConstants.field_1586 * 2;
        } else if (LODConstants.#field_5643 === LODLevel.HIGH) {
            return LODConstants.#field_5633 + MapConstants.field_1586 * 2;
        } else if (LODConstants.#field_5643 === LODLevel.field_960) {
            return LODConstants.#field_5634 + MapConstants.field_1586 * 2;
        } else if (LODConstants.#field_5643 === LODLevel.LOW) {
            return LODConstants.#field_5635 + MapConstants.field_1586 * 2;
        } else {
            return LODConstants.#method_4577() + MapConstants.field_1586 * 2;
        }
    }

    // 783 obf: bootstrap.kr._uma
    static method_2636(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_5631) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_5643 === LODLevel.field_1183) {
            var1 = 1;
        } else if (LODConstants.#field_5643 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_5643 === LODLevel.field_960) {
            var1 = 3;
        } else if (LODConstants.#field_5643 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_1687 - MapConstants.field_1586 / 2, arg2]);
    }

    // 783 obf: bootstrap.kr._ikl
    static getLODForDistance(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_5644 !== -1) {
            return LODConstants.#field_5644;
        } else if (arg0 < LODConstants.#field_5632 * LODConstants.#field_5632) {
            return LODLevel.field_1183;
        } else if (arg0 < LODConstants.#field_5633 * LODConstants.#field_5633) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_5634 * LODConstants.#field_5634) {
            return LODLevel.field_960;
        } else if (arg0 < LODConstants.#field_5635 * LODConstants.#field_5635) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.getDistanceForMinSq()) {
            return LODLevel.field_1503;
        } else {
            return LODLevel.field_1522;
        }
    }

    // 783 obf: bootstrap.kr._umb
    static method_2637(): number {
        return LODConstants.#field_5632;
    }

    // 783 obf: bootstrap.kr._umc
    static method_2638(): number {
        return LODConstants.#field_5633;
    }

    // 783 obf: bootstrap.kr._umd
    static method_2639(): number {
        return LODConstants.#field_5634;
    }

    // 783 obf: bootstrap.kr._umf
    static method_2640(): number {
        return LODConstants.#field_5635;
    }

    // 783 obf: bootstrap.kr._umh
    // 783 obf: bootstrap.kr.u
    static getWorldMapLODForDistance(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_1521;
        } else if (arg0 < LODConstants.#field_5640 * LODConstants.#field_5640) {
            return LODLevel.field_1519;
        } else if (arg0 < LODConstants.#field_5641 * LODConstants.#field_5641) {
            return LODLevel.field_1520;
        } else {
            return LODLevel.field_1521;
        }
    }

    // 783 obf: bootstrap.kr.k
    static readonly #method_4577 = LODConstants.getDistanceForMin;

    // 783 obf: bootstrap.kr.g
    static readonly #method_4579 = LODConstants.method_2630;

    // 783 obf: bootstrap.kr.q
    static #field_5640 = 15e4;

    // 783 obf: bootstrap.kr.o
    static #field_5641 = 325e3;

    // 783 obf: bootstrap.kr.r
    static #field_5642 = 45e4;

    // 783 obf: bootstrap.kr.c
    static #field_5643 = LODLevel.field_1183;

    // 783 obf: bootstrap.kr.d
    static #field_5644 = -1;
}

// 783 obf: bootstrap.kr.s
field_5631 = false;
