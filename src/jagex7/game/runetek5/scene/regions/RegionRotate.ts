import { MapConstants } from '../../../../constants/MapConstants';

// 855 obf: bootstrap.brt.b
// 855 obf: bootstrap.brt
export class RegionRotate {
    // Candidate method: _qmz = regionRotateLocationX
    // Candidate method: _qnb = regionRotateLocationZ
    // 855 obf: bootstrap.brt.c
    static readonly #field_5913 = MapConstants.field_1417 - 1;

    // 855 obf: bootstrap.brt.a
    static readonly #field_5914 = MapConstants.field_1431 - 1;

    private constructor() {}

    // 855 obf: bootstrap.brt._qmr
    static method_2643(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5913 - arg0;
        } else {
            return RegionRotate.#field_5913 - arg1;
        }
    }

    // 855 obf: bootstrap.brt._qmt
    static method_2644(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5913 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5913 - arg1;
        } else {
            return arg0;
        }
    }

    // 855 obf: bootstrap.brt._qmv
    static method_2645(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5914 - arg0;
        } else {
            return RegionRotate.#field_5914 - arg1;
        }
    }

    // 855 obf: bootstrap.brt._qmx
    static method_2646(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5914 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5914 - arg1;
        } else {
            return arg0;
        }
    }

    // 855 obf: bootstrap.brt._qmz
    static method_2647(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_5913 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_5913 - arg1 - (arg4 - 1);
        }
    }

    // 855 obf: bootstrap.brt._qnb
    static method_2648(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5913 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_5913 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
