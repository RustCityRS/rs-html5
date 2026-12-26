import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';

// 855 obf: bootstrap.bul.a
// 855 obf: bootstrap.bul
export class LookatOrientation {
    // 855 obf: bootstrap.bul._xiw
    readonly method_2045: () => number[] | Float32Array;

    // 855 obf: bootstrap.bul._xiy
    readonly method_2046: (arg0: number) => void;

    // 855 obf: bootstrap.bul._xiz
    readonly method_2047: (arg0: number) => void;

    // 855 obf: bootstrap.bul._kd
    readonly method_2012: (arg0: unknown) => void;

    // 855 obf: bootstrap.bul._xjb
    readonly method_2048: (arg0: unknown) => void;

    // 855 obf: bootstrap.bul._xjd
    readonly method_2049: (arg0: number) => void;

    // 855 obf: bootstrap.bul._xje
    readonly method_2050: (arg0: number) => void;

    // 855 obf: bootstrap.bul._xjf
    readonly method_2051: (arg0: number, arg1: number, arg2: number) => void;

    // 855 obf: bootstrap.bul._pn
    service: () => boolean;

    // 855 obf: bootstrap.bul._xjh
    readonly method_2052: (arg0: number[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;

    // 855 obf: bootstrap.bul._duo
    readonly method_2015: () => undefined;

    // 855 obf: bootstrap.bul._kb
    readonly method_2016: (arg0: unknown) => void;

    // 855 obf: bootstrap.bul._dun
    readonly method_2017: (arg0: unknown) => void;

    // 855 obf: bootstrap.bul._duw
    readonly method_2018: (arg0: {
        // 855 obf: bootstrap._gxm
        field_1638: unknown;
    }) => void;

    // 855 obf: bootstrap.bul._kg
    readonly method_2019: () => number;

    // 855 obf: bootstrap.bul._jw
    readonly ready: () => boolean;

    // 855 obf: bootstrap.bul._kh
    readonly method_2009: (arg0: { method_660: (arg0: unknown) => void }, arg1?: unknown) => void;

    // 855 obf: bootstrap.bul.<init>
    constructor() {
        const var1 = quat4.create();
        const var2 = quat4.create();
        const var3 = quat4.method_316();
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
        const var16 = mat4.method_316();
        const var17 = mat3_.method_316();
        const var18 = vec3.create();
        const var19 = vec3.create();
        const method_7834 = (arg0: Float32Array): void => {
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
        this.method_2045 = () => {
            return var3;
        };
        this.method_2046 = (arg0: number) => {
            var7 = arg0;
        };
        this.method_2047 = (arg0: number) => {
            var8 = arg0;
        };
        this.method_2012 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var18, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var18, arg0);
        };
        this.method_2048 = (arg0: unknown) => {
            vec3.set(arg0 as unknown[], var18);
        };
        this.method_2049 = (arg0: number) => {
            var6 = arg0;
        };
        this.method_2050 = (arg0: number) => {
            var5 = arg0;
        };
        this.method_2051 = (arg0: number, arg1: number, arg2: number) => {
            quat4.method_316(var3);
            mat3_.method_318(arg0, arg1, arg2, 0, 1, 0, var17);
            mat3_.method_320(var2, var17);
            quat4.method_783(var2);
            quat4.method_326(var3, var2);
            var4 = true;
        };
        this.service = () => {
            if (var5 !== 0 || var6 !== 0) {
                var15[0] = 1;
                var15[1] = 0;
                var15[2] = 0;
                quat4.method_781(var15, AngleConversion.method_311(var5), var2);
                quat4.method_326(var3, var2);
                var15[0] = 0;
                var15[1] = 1;
                var15[2] = 0;
                quat4.method_785(var15, var3);
                (vec3.normalize as ((arg0: typeof var15) => number[]) & typeof vec3.normalize)(var15);
                quat4.method_781(var15, -AngleConversion.method_311(var6), var2);
                quat4.method_326(var3, var2);
                var5 = 0;
                var6 = 0;
            }
            if (var8 !== 0 || var7 !== 0) {
                const var1 = vec3.create();
                var15[0] = 0;
                var15[1] = 0;
                var15[2] = var8;
                quat4.method_783(var3);
                quat4.method_785(var15, var3);
                (vec3.add as ((arg0: typeof var1, arg1: typeof var15) => unknown[]) & typeof vec3.add)(var1, var15);
                var15[0] = var7;
                var15[1] = 0;
                var15[2] = 0;
                quat4.method_785(var15, var3);
                quat4.method_783(var3);
                var15[1] *= -1;
                (vec3.add as ((arg0: typeof var1, arg1: typeof var15) => unknown[]) & typeof vec3.add)(var1, var15);
                vec3.set(var18, var19);
                (vec3.add as ((arg0: typeof var19, arg1: typeof var1) => unknown[]) & typeof vec3.add)(var19, var1);
                method_7834(var19);
                var8 = 0;
                var7 = 0;
                return true;
            }
            return false;
        };
        this.method_2052 = (arg0: number[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => {
            var9 = arg1 == -1 ? -1 : arg0[0] - arg1 * MapConstants.field_1418;
            var10 = arg2 == -1 ? -1 : arg0[0] + arg2 * MapConstants.field_1418;
            var11 = arg5 == -1 ? -1 : arg0[1] - arg5 * MapConstants.field_1418;
            var12 = arg6 == -1 ? -1 : arg0[1] + arg6 * MapConstants.field_1418;
            var13 = arg3 == -1 ? -1 : arg0[2] - arg3 * MapConstants.field_1418;
            var14 = arg4 == -1 ? -1 : arg0[2] + arg4 * MapConstants.field_1418;
        };
        this.method_2015 = () => {
            return undefined;
        };
        this.method_2016 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var18, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var18, arg0);
        };
        this.method_2017 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var19, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var19, arg0);
        };
        this.method_2018 = (arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: unknown;
        }) => {
            this.method_2012(arg0.field_1638);
        };
        this.method_2019 = () => {
            return 0;
        };
        this.ready = () => {
            return var4;
        };
        this.method_2009 = (arg0: { method_660: (arg0: number[] | Float32Array) => void }, arg1?: unknown) => {
            arg0.method_660(var3);
            var4 = true;
        };
        const var22 = this.ready;
    }
}
