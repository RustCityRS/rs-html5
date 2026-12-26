import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';

// 831 obf: bootstrap.bqv.a
// 831 obf: bootstrap.bqv
export class LookatOrientation {
    // 831 obf: bootstrap.bqv._xer
    readonly method_2978: () => number[] | Float32Array;

    // 831 obf: bootstrap.bqv._xet
    readonly method_2979: (arg0: number) => void;

    // 831 obf: bootstrap.bqv._xeu
    readonly method_2980: (arg0: number) => void;

    // 831 obf: bootstrap.bqv._kg
    readonly method_2965: (arg0: unknown) => void;

    // 831 obf: bootstrap.bqv._xew
    readonly method_2981: (arg0: unknown) => void;

    // 831 obf: bootstrap.bqv._xex
    readonly method_2982: (arg0: number) => void;

    // 831 obf: bootstrap.bqv._xez
    readonly method_2983: (arg0: number) => void;

    // 831 obf: bootstrap.bqv._xfa
    readonly method_2984: (arg0: number, arg1: number, arg2: number) => void;

    // 831 obf: bootstrap.bqv._pz
    service: () => boolean;

    // 831 obf: bootstrap.bqv._xfc
    readonly method_2985: (arg0: number[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;

    // 831 obf: bootstrap.bqv._dxy
    readonly method_2968: () => undefined;

    // 831 obf: bootstrap.bqv._kd
    readonly method_2969: (arg0: unknown) => void;

    // 831 obf: bootstrap.bqv._dxw
    readonly method_2970: (arg0: unknown) => void;

    // 831 obf: bootstrap.bqv._dyf
    readonly method_2971: (arg0: {
        // 831 obf: bootstrap._gzb
        field_1920: unknown;
    }) => void;

    // 831 obf: bootstrap.bqv._ki
    readonly method_2972: () => number;

    // 831 obf: bootstrap.bqv._kb
    readonly ready: () => boolean;

    // 831 obf: bootstrap.bqv._kj
    readonly method_2391: (arg0: { method_240: (arg0: unknown) => void }, arg1?: unknown) => void;

    // 831 obf: bootstrap.bqv.<init>
    constructor() {
        const var1 = quat4.create();
        const var2 = quat4.create();
        const var3 = quat4.method_168();
        let var4 = false;
        let var5 = 0;
        let var6 = 0;
        let var7 = 0;
        let var8 = 0;
        let var9 = -1;
        let var10 = -1;
        let var11 = -1;
        let var12 = -1;
        let var13 = -1;
        let var14 = -1;
        const var15 = new Float64Array(3);
        const var16 = mat4.method_168();
        const var17 = mat3_.method_168();
        const var18 = vec3.create();
        const var19 = vec3.create();
        const method_7905 = (arg0: Float32Array): void => {
            if (var9 != -1 && arg0[0] < var9) {
                arg0[0] = var9;
            }
            if (var10 != -1 && arg0[0] > var10) {
                arg0[0] = var10;
            }
            if (var11 != -1 && arg0[1] < var11) {
                arg0[1] = var11;
            }
            if (var12 != -1 && arg0[1] > var12) {
                arg0[1] = var12;
            }
            if (var13 != -1 && arg0[2] < var13) {
                arg0[2] = var13;
            }
            if (var14 != -1 && arg0[2] > var14) {
                arg0[2] = var14;
            }
        };
        this.method_2978 = () => {
            return var3;
        };
        this.method_2979 = (arg0: number) => {
            var7 = arg0;
        };
        this.method_2980 = (arg0: number) => {
            var8 = arg0;
        };
        this.method_2965 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var18, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var18, arg0);
        };
        this.method_2981 = (arg0: unknown) => {
            vec3.set(arg0 as unknown[], var18);
        };
        this.method_2982 = (arg0: number) => {
            var6 = arg0;
        };
        this.method_2983 = (arg0: number) => {
            var5 = arg0;
        };
        this.method_2984 = (arg0: number, arg1: number, arg2: number) => {
            quat4.method_168(var3);
            mat3_.method_365(arg0, arg1, arg2, 0, 1, 0, var17);
            mat3_.method_367(var2, var17);
            quat4.method_607(var2);
            quat4.method_185(var3, var2);
            var4 = true;
        };
        this.service = () => {
            if (var5 !== 0 || var6 !== 0) {
                var15[0] = 1;
                var15[1] = 0;
                var15[2] = 0;
                quat4.method_605(var15, AngleConversion.method_1630(var5), var2);
                quat4.method_185(var3, var2);
                var15[0] = 0;
                var15[1] = 1;
                var15[2] = 0;
                quat4.method_609(var15, var3);
                (vec3.normalize as ((arg0: typeof var15) => number[]) & typeof vec3.normalize)(var15);
                quat4.method_605(var15, -AngleConversion.method_1630(var6), var2);
                quat4.method_185(var3, var2);
                var5 = 0;
                var6 = 0;
            }
            if (var8 !== 0 || var7 !== 0) {
                const var1 = vec3.create();
                var15[0] = 0;
                var15[1] = 0;
                var15[2] = var8;
                quat4.method_607(var3);
                quat4.method_609(var15, var3);
                (vec3.add as ((arg0: typeof var1, arg1: typeof var15) => unknown[]) & typeof vec3.add)(var1, var15);
                var15[0] = var7;
                var15[1] = 0;
                var15[2] = 0;
                quat4.method_609(var15, var3);
                quat4.method_607(var3);
                var15[1] *= -1;
                (vec3.add as ((arg0: typeof var1, arg1: typeof var15) => unknown[]) & typeof vec3.add)(var1, var15);
                vec3.set(var18, var19);
                (vec3.add as ((arg0: typeof var19, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var19, var1);
                method_7905(var19);
                var8 = 0;
                var7 = 0;
                return true;
            }
            return false;
        };
        this.method_2985 = (arg0: number[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => {
            var9 = arg1 == -1 ? -1 : arg0[0] - arg1 * MapConstants.field_912;
            var10 = arg2 == -1 ? -1 : arg0[0] + arg2 * MapConstants.field_912;
            var11 = arg5 == -1 ? -1 : arg0[1] - arg5 * MapConstants.field_912;
            var12 = arg6 == -1 ? -1 : arg0[1] + arg6 * MapConstants.field_912;
            var13 = arg3 == -1 ? -1 : arg0[2] - arg3 * MapConstants.field_912;
            var14 = arg4 == -1 ? -1 : arg0[2] + arg4 * MapConstants.field_912;
        };
        this.method_2968 = () => {
            return undefined;
        };
        this.method_2969 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var18, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var18, arg0);
        };
        this.method_2970 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var19, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var19, arg0);
        };
        this.method_2971 = (arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: unknown;
        }) => {
            this.method_2965(arg0.field_1920);
        };
        this.method_2972 = () => {
            return 0;
        };
        this.ready = () => {
            return var4;
        };
        this.method_2391 = (arg0: { method_240: (arg0: number[] | Float32Array) => void }, arg1?: unknown) => {
            arg0.method_240(var3);
            var4 = true;
        };
        const var22 = this.ready;
    }
}
