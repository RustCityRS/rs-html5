import { MapConstants } from '../../../../constants/MapConstants';

// 858 obf: bootstrap.bpl.b
// 858 obf: bootstrap.bpl
export class RegionRotate {
    // 858 obf: bootstrap.bpl.c
    static readonly #field_3750 = MapConstants.TILES_PER_ZONE - 1;

    // 858 obf: bootstrap.bpl.a
    static readonly #field_3751 = MapConstants.FINE_PER_ZONE - 1;

    private constructor() {}

    // 858 obf: bootstrap.bpl._qls
    static regionRotateX(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_3750 - arg0;
        } else {
            return RegionRotate.#field_3750 - arg1;
        }
    }

    // 858 obf: bootstrap.bpl._qlu
    static regionRotateZ(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_3750 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_3750 - arg1;
        } else {
            return arg0;
        }
    }

    // 858 obf: bootstrap.bpl._qlv
    static regionRotateFineX(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_3751 - arg0;
        } else {
            return RegionRotate.#field_3751 - arg1;
        }
    }

    // 858 obf: bootstrap.bpl._qlx
    static regionRotateFineZ(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_3751 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_3751 - arg1;
        } else {
            return arg0;
        }
    }

    // 858 obf: bootstrap.bpl._qlz
    static regionRotateLocationX(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_3750 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_3750 - arg1 - (arg4 - 1);
        }
    }

    // 858 obf: bootstrap.bpl._qmb
    static regionRotateLocationZ(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_3750 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_3750 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
