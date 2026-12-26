import { MapConstants } from '../../../../constants/MapConstants';

// 822 obf: bootstrap.ez.b
// 822 obf: bootstrap.ez
export class RegionRotate {
    // Candidate method: _qea = regionRotateLocationX
    // Candidate method: _qeb = regionRotateLocationZ
    // 822 obf: bootstrap.ez.c
    static readonly #field_6399 = MapConstants.field_1132 - 1;

    // 822 obf: bootstrap.ez.a
    static readonly #field_6400 = MapConstants.field_1146 - 1;

    private constructor() {}

    // 822 obf: bootstrap.ez._qdt
    static method_3663(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6399 - arg0;
        } else {
            return RegionRotate.#field_6399 - arg1;
        }
    }

    // 822 obf: bootstrap.ez._qdv
    static method_3664(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6399 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6399 - arg1;
        } else {
            return arg0;
        }
    }

    // 822 obf: bootstrap.ez._qdx
    static method_3665(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg0;
        } else if (arg2 === 1) {
            return arg1;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6400 - arg0;
        } else {
            return RegionRotate.#field_6400 - arg1;
        }
    }

    // 822 obf: bootstrap.ez._qdz
    static method_3666(arg0: number, arg1: number, arg2: number): number {
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6400 - arg0;
        } else if (arg2 === 2) {
            return RegionRotate.#field_6400 - arg1;
        } else {
            return arg0;
        }
    }

    // 822 obf: bootstrap.ez._qea
    static method_3667(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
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
            return RegionRotate.#field_6399 - arg0 - (arg3 - 1);
        } else {
            return RegionRotate.#field_6399 - arg1 - (arg4 - 1);
        }
    }

    // 822 obf: bootstrap.ez._qeb
    static method_3668(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): number {
        if ((arg5 & 1) === 1) {
            const var1 = arg3;
            arg3 = arg4;
            arg4 = var1;
        }
        arg2 &= 3;
        if (arg2 === 0) {
            return arg1;
        } else if (arg2 === 1) {
            return RegionRotate.#field_6399 - arg0 - (arg3 - 1);
        } else if (arg2 === 2) {
            return RegionRotate.#field_6399 - arg1 - (arg4 - 1);
        } else {
            return arg0;
        }
    }
}
