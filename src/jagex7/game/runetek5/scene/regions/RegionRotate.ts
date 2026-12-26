import { MapConstants } from '../../../../constants/MapConstants';

// 780 obf: bootstrap.brw.b
// 780 obf: bootstrap.brw
export class RegionRotate {
    // Candidate method: _pmw = regionRotateLocationX
    // Candidate method: _pmy = regionRotateLocationZ
    // 780 obf: bootstrap.brw.c
    static readonly #field_6262 = MapConstants.field_936 - 1;

    // 780 obf: bootstrap.brw.a
    static readonly #field_6263 = MapConstants.field_950 - 1;

    private constructor() {}

    // 780 obf: bootstrap.brw._pmq
    static method_3557(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6262 - arg0;
        } else {
            return RegionRotate.#field_6262 - arg1;
        }
    }

    // 780 obf: bootstrap.brw._pmr
    static method_3558(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6262 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6262 - arg1;
        } else {
            return arg0;
        }
    }

    // 780 obf: bootstrap.brw._pms
    static method_3559(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6263 - arg0;
        } else {
            return RegionRotate.#field_6263 - arg1;
        }
    }

    // 780 obf: bootstrap.brw._pmu
    static method_3560(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6263 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6263 - arg1;
        } else {
            return arg0;
        }
    }

    // 780 obf: bootstrap.brw._pmw
    static method_3561(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6262 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_6262 - arg1 - (arg4 - 1);
        }
    }

    // 780 obf: bootstrap.brw._pmy
    static method_3562(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6262 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_6262 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
