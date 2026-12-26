import { MapConstants } from '../../../../constants/MapConstants';

// 831 obf: bootstrap.bsp.b
// 831 obf: bootstrap.bsp
export class RegionRotate {
    // Candidate method: _qli = regionRotateLocationX
    // Candidate method: _qlk = regionRotateLocationZ
    // 831 obf: bootstrap.bsp.c
    static readonly #field_6115 = MapConstants.field_911 - 1;

    // 831 obf: bootstrap.bsp.a
    static readonly #field_6116 = MapConstants.field_925 - 1;

    private constructor() {}

    // 831 obf: bootstrap.bsp._qlb
    static method_2876(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6115 - arg0;
        } else {
            return RegionRotate.#field_6115 - arg1;
        }
    }

    // 831 obf: bootstrap.bsp._qld
    static method_2877(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6115 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6115 - arg1;
        } else {
            return arg0;
        }
    }

    // 831 obf: bootstrap.bsp._qle
    static method_2878(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6116 - arg0;
        } else {
            return RegionRotate.#field_6116 - arg1;
        }
    }

    // 831 obf: bootstrap.bsp._qlg
    static method_2879(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6116 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6116 - arg1;
        } else {
            return arg0;
        }
    }

    // 831 obf: bootstrap.bsp._qli
    static method_2880(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_6115 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_6115 - arg1 - (arg4 - 1);
        }
    }

    // 831 obf: bootstrap.bsp._qlk
    static method_2881(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6115 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_6115 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
