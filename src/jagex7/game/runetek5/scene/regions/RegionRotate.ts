import { MapConstants } from '../../../../constants/MapConstants';

// 783 obf: bootstrap.ux.b
// 783 obf: bootstrap.ux
export class RegionRotate {
    // Candidate method: _pmy = regionRotateLocationX
    // Candidate method: _pmz = regionRotateLocationZ
    // 783 obf: bootstrap.ux.c
    static readonly #field_5948 = MapConstants.field_1585 - 1;

    // 783 obf: bootstrap.ux.a
    static readonly #field_5949 = MapConstants.field_1599 - 1;

    private constructor() {}

    // 783 obf: bootstrap.ux._pmq
    static method_3129(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5948 - arg0;
        } else {
            return RegionRotate.#field_5948 - arg1;
        }
    }

    // 783 obf: bootstrap.ux._pms
    static method_3130(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5948 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5948 - arg1;
        } else {
            return arg0;
        }
    }

    // 783 obf: bootstrap.ux._pmu
    static method_3131(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5949 - arg0;
        } else {
            return RegionRotate.#field_5949 - arg1;
        }
    }

    // 783 obf: bootstrap.ux._pmw
    static method_3132(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5949 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5949 - arg1;
        } else {
            return arg0;
        }
    }

    // 783 obf: bootstrap.ux._pmy
    static method_3133(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_5948 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_5948 - arg1 - (arg4 - 1);
        }
    }

    // 783 obf: bootstrap.ux._pmz
    static method_3134(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5948 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_5948 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
