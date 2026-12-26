import { MapConstants } from '../../../../constants/MapConstants';

// 789 obf: bootstrap.biw.b
// 789 obf: bootstrap.biw
export class RegionRotate {
    // Candidate method: _puz = regionRotateLocationX
    // Candidate method: _pvb = regionRotateLocationZ
    // 789 obf: bootstrap.biw.c
    static readonly #field_5990 = MapConstants.field_100 - 1;

    // 789 obf: bootstrap.biw.a
    static readonly #field_5991 = MapConstants.field_114 - 1;

    private constructor() {}

    // 789 obf: bootstrap.biw._puv
    static method_3122(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5990 - arg0;
        } else {
            return RegionRotate.#field_5990 - arg1;
        }
    }

    // 789 obf: bootstrap.biw._puw
    static method_3123(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5990 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5990 - arg1;
        } else {
            return arg0;
        }
    }

    // 789 obf: bootstrap.biw._pux
    static method_3124(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5991 - arg0;
        } else {
            return RegionRotate.#field_5991 - arg1;
        }
    }

    // 789 obf: bootstrap.biw._puy
    static method_3125(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5991 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5991 - arg1;
        } else {
            return arg0;
        }
    }

    // 789 obf: bootstrap.biw._puz
    static method_3126(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_5990 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_5990 - arg1 - (arg4 - 1);
        }
    }

    // 789 obf: bootstrap.biw._pvb
    static method_3127(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5990 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_5990 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
