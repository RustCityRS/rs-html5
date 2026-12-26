import { MapConstants } from '../../../constants/MapConstants';
import { CameraHelpers } from '../camera/CameraHelpers';
import { LODLevel } from './LODLevel';
// 789 obf: bootstrap.blh.s
let field_5398: boolean;

// 789 obf: bootstrap.blh.t
// 789 obf: bootstrap.blh
export class LODConstants {
    // 789 obf: bootstrap.blh.a
    static readonly #field_5399 = MapConstants.field_114 * 4;

    // 789 obf: bootstrap.blh.h
    static readonly #field_5400 = MapConstants.field_114 * 8;

    // 789 obf: bootstrap.blh.i
    static readonly #field_5401 = MapConstants.field_114 * 12;

    // 789 obf: bootstrap.blh.g
    static readonly #field_5402 = MapConstants.field_114 * 16;

    // 789 obf: bootstrap.blh.f
    static readonly #field_5403 = MapConstants.field_113;

    // 789 obf: bootstrap.blh.b
    static readonly #field_5404 = MapConstants.field_113 * 4;

    // 789 obf: bootstrap.blh.v
    static readonly #field_5405 = MapConstants.field_113 * 30;

    private constructor() {}

    // 789 obf: bootstrap.blh.n
    // 789 obf: bootstrap.blh._uxg
    static method_1967(): number {
        return LODConstants.#field_5404 * LODConstants.#field_5404;
    }

    // 789 obf: bootstrap.blh._uxi
    static method_1968(): number {
        return LODConstants.#field_5404;
    }

    // 789 obf: bootstrap.blh.k
    // 789 obf: bootstrap.blh._uxj
    static method_1969(): number {
        return LODConstants.#field_5405 * LODConstants.#field_5405;
    }

    // 789 obf: bootstrap.blh._uxl
    static method_1970(): number {
        return LODConstants.#field_5405;
    }

    // 789 obf: bootstrap.blh._uxm
    static method_1971(): number {
        return LODConstants.#field_5407;
    }

    // 789 obf: bootstrap.blh._uxo
    static method_1972(): number {
        return LODConstants.#field_5408;
    }

    // 789 obf: bootstrap.blh._uxq
    static method_1973(): number {
        return LODConstants.#field_5409;
    }

    // 789 obf: bootstrap.blh._uxs
    static method_1974(arg0: number): number {
        return (LODConstants.#field_5407 = arg0);
    }

    // 789 obf: bootstrap.blh._uxt
    static method_1975(arg0: number): number {
        return (LODConstants.#field_5408 = arg0);
    }

    // 789 obf: bootstrap.blh._uxu
    static method_1976(arg0: number): number {
        return (LODConstants.#field_5409 = arg0);
    }

    // 789 obf: bootstrap.blh._uxw
    static method_1977(): number {
        if (field_5398) {
            return LODLevel.field_1404;
        } else {
            return LODConstants.#field_5410;
        }
    }

    // 789 obf: bootstrap.blh._uxy
    static method_1978(arg0: number): void {
        LODConstants.#field_5410 = arg0;
    }

    // 789 obf: bootstrap.blh._uxz
    static method_1979(): number {
        return LODConstants.#field_5411;
    }

    // 789 obf: bootstrap.blh._uyb
    static method_1980(arg0: number): void {
        LODConstants.#field_5411 = arg0;
    }

    // 789 obf: bootstrap.blh._udw
    static method_1981(arg0: boolean): void {
        field_5398 = arg0;
    }

    // 789 obf: bootstrap.blh._kke
    static getDistanceForLOD(): number {
        if (field_5398) {
            return LODConstants.#method_4588() + MapConstants.field_101 * 2;
        } else if (LODConstants.#field_5410 === LODLevel.field_741) {
            return LODConstants.#field_5399 + MapConstants.field_101 * 2;
        } else if (LODConstants.#field_5410 === LODLevel.HIGH) {
            return LODConstants.#field_5400 + MapConstants.field_101 * 2;
        } else if (LODConstants.#field_5410 === LODLevel.field_213) {
            return LODConstants.#field_5401 + MapConstants.field_101 * 2;
        } else if (LODConstants.#field_5410 === LODLevel.LOW) {
            return LODConstants.#field_5402 + MapConstants.field_101 * 2;
        } else {
            return LODConstants.#method_4586() + MapConstants.field_101 * 2;
        }
    }

    // 789 obf: bootstrap.blh._uyd
    static method_1982(arg0: number, arg1: number, arg2: number): number | Float32Array {
        if (field_5398) {
            return 0;
        }
        let var1: number;
        if (LODConstants.#field_5410 === LODLevel.field_741) {
            var1 = 1;
        } else if (LODConstants.#field_5410 === LODLevel.HIGH) {
            var1 = 2;
        } else if (LODConstants.#field_5410 === LODLevel.field_213) {
            var1 = 3;
        } else if (LODConstants.#field_5410 === LODLevel.LOW) {
            var1 = 4;
        } else {
            var1 = 8;
        }

        return new Float32Array([arg2 - (arg0 * var1 * arg1) / CameraHelpers.field_2168 - MapConstants.field_101 / 2, arg2]);
    }

    // 789 obf: bootstrap.blh._imk
    static method_1983(arg0: number, arg1?: unknown): number {
        if (LODConstants.#field_5411 !== -1) {
            return LODConstants.#field_5411;
        } else if (arg0 < LODConstants.#field_5399 * LODConstants.#field_5399) {
            return LODLevel.field_741;
        } else if (arg0 < LODConstants.#field_5400 * LODConstants.#field_5400) {
            return LODLevel.HIGH;
        } else if (arg0 < LODConstants.#field_5401 * LODConstants.#field_5401) {
            return LODLevel.field_213;
        } else if (arg0 < LODConstants.#field_5402 * LODConstants.#field_5402) {
            return LODLevel.LOW;
        } else if (arg0 < LODConstants.method_1967()) {
            return LODLevel.field_1100;
        } else {
            return LODLevel.field_1405;
        }
    }

    // 789 obf: bootstrap.blh._uyf
    static method_1984(): number {
        return LODConstants.#field_5399;
    }

    // 789 obf: bootstrap.blh._uyh
    static method_1985(): number {
        return LODConstants.#field_5400;
    }

    // 789 obf: bootstrap.blh._uyj
    static method_1986(): number {
        return LODConstants.#field_5401;
    }

    // 789 obf: bootstrap.blh._uyk
    static method_1987(): number {
        return LODConstants.#field_5402;
    }

    // 789 obf: bootstrap.blh._uyl
    // 789 obf: bootstrap.blh.u
    static method_1988(arg0: number, arg1: unknown): number {
        if (arg1) {
            return LODLevel.field_1404;
        } else if (arg0 < LODConstants.#field_5407 * LODConstants.#field_5407) {
            return LODLevel.field_1402;
        } else if (arg0 < LODConstants.#field_5408 * LODConstants.#field_5408) {
            return LODLevel.field_1403;
        } else {
            return LODLevel.field_1404;
        }
    }

    // 789 obf: bootstrap.blh.m
    static readonly #method_4586 = LODConstants.method_1968;

    // 789 obf: bootstrap.blh.j
    static readonly #method_4588 = LODConstants.method_1970;

    // 789 obf: bootstrap.blh.q
    static #field_5407 = 15e4;

    // 789 obf: bootstrap.blh.o
    static #field_5408 = 325e3;

    // 789 obf: bootstrap.blh.r
    static #field_5409 = 45e4;

    // 789 obf: bootstrap.blh.d
    static #field_5410 = LODLevel.field_741;

    // 789 obf: bootstrap.blh.e
    static #field_5411 = -1;
}

// 789 obf: bootstrap.blh.s
field_5398 = false;
