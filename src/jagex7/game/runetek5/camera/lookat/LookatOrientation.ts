import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';

// 822 obf: bootstrap.bon.a
// 822 obf: bootstrap.bon
export class LookatOrientation {
    // 822 obf: bootstrap.bon._wtz
    readonly method_2567: (arg0: number) => void;

    // 822 obf: bootstrap.bon._wua
    readonly method_2568: (arg0: number) => void;

    // 822 obf: bootstrap.bon._kh
    readonly method_2531: (arg0: unknown) => void;

    // 822 obf: bootstrap.bon._wub
    readonly method_2569: (arg0: unknown) => void;

    // 822 obf: bootstrap.bon._wuc
    readonly method_2570: () => boolean;

    // 822 obf: bootstrap.bon._wue
    readonly method_2571: (arg0: number) => void;

    // 822 obf: bootstrap.bon._wuf
    readonly method_2572: (arg0: number) => void;

    // 822 obf: bootstrap.bon._wuh
    readonly method_2573: (arg0: number, arg1: number, arg2: number) => void;

    // 822 obf: bootstrap.bon._kpa
    readonly getViewMatrix: (arg0: number[] | Float32Array<ArrayBufferLike>) => unknown;

    // 822 obf: bootstrap.bon._dxs
    readonly method_2534: () => undefined;

    // 822 obf: bootstrap.bon._kf
    readonly method_2535: (arg0: unknown) => void;

    // 822 obf: bootstrap.bon._dxr
    readonly method_2536: (arg0: unknown) => void;

    // 822 obf: bootstrap.bon._dyb
    readonly method_2537: (arg0: {
        // 822 obf: bootstrap._gxd
        field_1460: unknown;
    }) => void;

    // 822 obf: bootstrap.bon._ki
    readonly method_2538: () => number;

    // 822 obf: bootstrap.bon._kb
    readonly ready: () => boolean;

    // 822 obf: bootstrap.bon._kj
    readonly method_1936: (arg0: { method_840: (arg0: unknown) => void }, arg1?: unknown) => void;

    // 822 obf: bootstrap.bon.<init>
    constructor() {
        const var1 = quat4.create();
        const var2 = quat4.create();
        const var3 = quat4.method_225();
        let var4 = false;
        let var5 = 0;
        let var6 = 0;
        let var7 = 0;
        let var8 = 0;
        const var9 = new Float64Array(3);
        const var10 = mat4.method_225();
        const var11 = mat3_.method_225();
        const var12 = vec3.create();
        let var13 = false;
        this.method_2567 = (arg0: number) => {
            var7 = arg0;
        };
        this.method_2568 = (arg0: number) => {
            var8 = arg0;
        };
        this.method_2531 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        };
        this.method_2569 = (arg0: unknown) => {
            vec3.set(arg0 as unknown[], var12);
        };
        this.method_2570 = () => {
            return var13;
        };
        this.method_2571 = (arg0: number) => {
            var6 = arg0;
        };
        this.method_2572 = (arg0: number) => {
            var5 = arg0;
        };
        this.method_2573 = (arg0: number, arg1: number, arg2: number) => {
            quat4.method_225(var3);
            mat3_.method_240(arg0, arg1, arg2, 0, 1, 0, var11);
            mat3_.method_242(var2, var11);
            quat4.method_548(var2);
            quat4.method_227(var3, var2);
            var4 = true;
        };
        this.getViewMatrix = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            if (var5 !== 0 || var6 !== 0) {
                var9[0] = 1;
                var9[1] = 0;
                var9[2] = 0;
                quat4.method_546(var9, AngleConversion.method_1603(var5), var2);
                quat4.method_227(var3, var2);
                var9[0] = 0;
                var9[1] = 1;
                var9[2] = 0;
                quat4.method_550(var9, var3);
                quat4.method_546(var9, -AngleConversion.method_1603(var6), var2);
                quat4.method_227(var3, var2);
                var5 = 0;
                var6 = 0;
            }
            if (var8 !== 0) {
                var9[0] = 0;
                var9[1] = 0;
                var9[2] = var8;
                quat4.method_548(var3);
                quat4.method_550(var9, var3);
                quat4.method_548(var3);
                (vec3.add as ((arg0: typeof var12, arg1: typeof var9) => unknown[]) & typeof vec3.add)(var12, var9);
                var13 = true;
                var8 = 0;
            }
            if (var7 !== 0) {
                var9[0] = var7;
                var9[1] = 0;
                var9[2] = 0;
                quat4.method_548(var3);
                quat4.method_550(var9, var3);
                quat4.method_548(var3);
                var9[1] *= -1;
                (vec3.add as ((arg0: typeof var12, arg1: typeof var9) => unknown[]) & typeof vec3.add)(var12, var9);
                var13 = true;
                var7 = 0;
            }
            quat4.method_241(var3, arg0);
            mat4.method_225(var10);
            mat4.translate(var10, var12);

            mat4.method_227(var10, arg0, arg0);
            return arg0;
        };
        this.method_2534 = () => {
            return undefined;
        };
        this.method_2535 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        };
        this.method_2536 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var12, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var12, arg0);
        };
        this.method_2537 = (arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: unknown;
        }) => {
            this.method_2531(arg0.field_1460);
        };
        this.method_2538 = () => {
            return 0;
        };
        this.ready = () => {
            return var4;
        };
        this.method_1936 = (arg0: { method_840: (arg0: number[] | Float32Array) => void }, arg1?: unknown) => {
            arg0.method_840(var3);
            var4 = true;
        };
        const var15 = this.ready;
    }
}
