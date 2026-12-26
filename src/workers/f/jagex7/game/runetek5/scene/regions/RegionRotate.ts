import { MapConstants } from '../../../../constants/MapConstants';

// 858 obf: f.dlv.b
// 858 obf: f.dlv
export class RegionRotate {
    // 858 obf: f.dlv.c
    static readonly #field_6534 = MapConstants.TILES_PER_ZONE - 1;

    // 858 obf: f.dlv.a
    static readonly #field_6535 = MapConstants.FINE_PER_ZONE - 1;

    private constructor() {}

    // 858 obf: f.dlv._hig
    static regionRotateX(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6534 - arg0;
        } else {
            return RegionRotate.#field_6534 - arg1;
        }
    }

    // 858 obf: f.dlv._hii
    static regionRotateZ(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6534 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6534 - arg1;
        } else {
            return arg0;
        }
    }

    // 858 obf: f.dlv._hik
    static regionRotateFineX(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6535 - arg0;
        } else {
            return RegionRotate.#field_6535 - arg1;
        }
    }

    // 858 obf: f.dlv._hil
    static regionRotateFineZ(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6535 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6535 - arg1;
        } else {
            return arg0;
        }
    }

    // 858 obf: f.dlv._hin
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
            return RegionRotate.#field_6534 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_6534 - arg1 - (arg4 - 1);
        }
    }

    // 858 obf: f.dlv._hio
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
            return RegionRotate.#field_6534 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_6534 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
