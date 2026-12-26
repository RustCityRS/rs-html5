import { MapConstants } from '../../../../constants/MapConstants';
import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';

// 858 obf: bootstrap.fj.a
// 858 obf: bootstrap.fj
export class LookatOrientation {
    // 858 obf: bootstrap.fj._xic
    readonly method_1443: () => number[] | Float32Array;

    // 858 obf: bootstrap.fj._xid
    readonly method_1444: (arg0: number) => void;

    // 858 obf: bootstrap.fj._xie
    readonly method_1445: (arg0: number) => void;

    // 858 obf: bootstrap.fj._jv
    readonly method_1446: (arg0: unknown) => void;

    // 858 obf: bootstrap.fj._xif
    readonly method_1447: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.fj._xig
    readonly method_1448: (arg0: number) => void;

    // 858 obf: bootstrap.fj._xii
    readonly method_1449: (arg0: number) => void;

    // 858 obf: bootstrap.fj._xik
    readonly method_1450: (arg0: number, arg1: number, arg2: number) => void;

    // 858 obf: bootstrap.fj._pk
    service: () => boolean;

    // 858 obf: bootstrap.fj._xim
    readonly method_1451: (arg0: number[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => void;

    // 858 obf: bootstrap.fj._dvi
    readonly method_1452: () => undefined;

    // 858 obf: bootstrap.fj._jr
    readonly method_1453: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.fj._dvg
    readonly method_1454: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.fj._dvp
    readonly method_1455: (arg0: {
        // 858 obf: bootstrap._gwe
        field_851: unknown;
    }) => void;

    // 858 obf: bootstrap.fj._jw
    readonly method_1456: () => number;

    // 858 obf: bootstrap.fj._jn
    readonly ready: () => boolean;

    // 858 obf: bootstrap.fj._jz
    readonly method_1457: (arg0: { gFloatArray: (arg0: unknown) => void }, arg1?: unknown) => void;

    // 858 obf: bootstrap.fj.<init>
    constructor() {
        const var1 = quat4.create();
        const var2 = quat4.create();
        const var3 = quat4.identity();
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
        const var16 = mat4.identity();
        const var17 = mat3_.identity();
        const var18 = vec3.create();
        const var19 = vec3.create();
        const method_6560 = (arg0: Float32Array): void => {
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
        this.method_1443 = () => {
            return var3;
        };
        this.method_1444 = (arg0: number) => {
            var7 = arg0;
        };
        this.method_1445 = (arg0: number) => {
            var8 = arg0;
        };
        this.method_1446 = (arg0: unknown) => {
            vec3.set(var18, arg0 as number[] | Float32Array<ArrayBufferLike>);
        };
        this.method_1447 = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            vec3.set(arg0, var18);
        };
        this.method_1448 = (arg0: number) => {
            var6 = arg0;
        };
        this.method_1449 = (arg0: number) => {
            var5 = arg0;
        };
        this.method_1450 = (arg0: number, arg1: number, arg2: number) => {
            quat4.identity(var3);
            mat3_.method_134(arg0, arg1, arg2, 0, 1, 0, var17);
            mat3_.method_135(var2, var17);
            quat4.conjugate(var2);
            quat4.multiply(var3, var2);
            var4 = true;
        };
        this.service = () => {
            if (var5 !== 0 || var6 !== 0) {
                var15[0] = 1;
                var15[1] = 0;
                var15[2] = 0;
                quat4.fromAngleAxis(var15, AngleConversion.method_1384(var5), var2);
                quat4.multiply(var3, var2);
                var15[0] = 0;
                var15[1] = 1;
                var15[2] = 0;
                quat4.method_348(var15, var3);
                vec3.normalize(var15);
                quat4.fromAngleAxis(var15, -AngleConversion.method_1384(var6), var2);
                quat4.multiply(var3, var2);
                var5 = 0;
                var6 = 0;
            }
            if (var8 !== 0 || var7 !== 0) {
                const var1 = vec3.create();
                var15[0] = 0;
                var15[1] = 0;
                var15[2] = var8;
                quat4.conjugate(var3);
                quat4.method_348(var15, var3);
                vec3.add(var1, var15);
                var15[0] = var7;
                var15[1] = 0;
                var15[2] = 0;
                quat4.method_348(var15, var3);
                quat4.conjugate(var3);
                var15[1] *= -1;
                vec3.add(var1, var15);
                vec3.set(var18, var19);
                vec3.add(var19, var1);
                method_6560(var19);
                var8 = 0;
                var7 = 0;
                return true;
            }
            return false;
        };
        this.method_1451 = (arg0: number[], arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6: number) => {
            var9 = arg1 == -1 ? -1 : arg0[0] - arg1 * MapConstants.FINE_PER_TILE;
            var10 = arg2 == -1 ? -1 : arg0[0] + arg2 * MapConstants.FINE_PER_TILE;
            var11 = arg5 == -1 ? -1 : arg0[1] - arg5 * MapConstants.FINE_PER_TILE;
            var12 = arg6 == -1 ? -1 : arg0[1] + arg6 * MapConstants.FINE_PER_TILE;
            var13 = arg3 == -1 ? -1 : arg0[2] - arg3 * MapConstants.FINE_PER_TILE;
            var14 = arg4 == -1 ? -1 : arg0[2] + arg4 * MapConstants.FINE_PER_TILE;
        };
        this.method_1452 = () => {
            return undefined;
        };
        this.method_1453 = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            vec3.set(var18, arg0);
        };
        this.method_1454 = (arg0: number[] | Float32Array<ArrayBufferLike>) => {
            vec3.set(var19, arg0);
        };
        this.method_1455 = (arg0: {
            // 858 obf: bootstrap._gwe
            field_851: unknown;
        }) => {
            this.method_1446(arg0.field_851);
        };
        this.method_1456 = () => {
            return 0;
        };
        this.ready = () => {
            return var4;
        };
        this.method_1457 = (arg0: { gFloatArray: (arg0: number[] | Float32Array) => void }, arg1?: unknown) => {
            arg0.gFloatArray(var3);
            var4 = true;
        };
        const var22 = this.ready;
    }
}
