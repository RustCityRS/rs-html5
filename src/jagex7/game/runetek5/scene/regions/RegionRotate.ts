import { MapConstants } from '../../../../constants/MapConstants';

// 854 obf: bootstrap.bjf.b
// 854 obf: bootstrap.bjf
export class RegionRotate {
    // Candidate method: _qmv = regionRotateLocationX
    // Candidate method: _qmw = regionRotateLocationZ
    // 854 obf: bootstrap.bjf.c
    static readonly #field_5339 = MapConstants.field_981 - 1;

    // 854 obf: bootstrap.bjf.a
    static readonly #field_5340 = MapConstants.field_995 - 1;

    private constructor() {}

    // 854 obf: bootstrap.bjf._qmr
    static method_1502(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5339 - arg0;
        } else {
            return RegionRotate.#field_5339 - arg1;
        }
    }

    // 854 obf: bootstrap.bjf._qms
    static method_1503(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5339 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5339 - arg1;
        } else {
            return arg0;
        }
    }

    // 854 obf: bootstrap.bjf._qmt
    static method_1504(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5340 - arg0;
        } else {
            return RegionRotate.#field_5340 - arg1;
        }
    }

    // 854 obf: bootstrap.bjf._qmu
    static method_1505(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5340 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_5340 - arg1;
        } else {
            return arg0;
        }
    }

    // 854 obf: bootstrap.bjf._qmv
    static method_1506(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_5339 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_5339 - arg1 - (arg4 - 1);
        }
    }

    // 854 obf: bootstrap.bjf._qmw
    static method_1507(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_5339 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_5339 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
