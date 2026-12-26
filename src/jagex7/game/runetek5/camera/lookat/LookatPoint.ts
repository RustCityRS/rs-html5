import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import { vec3 } from '../../../../glMatrix/vec3';

// 858 obf: bootstrap.blp.a
// 858 obf: bootstrap.blp
export class LookatPoint {
    // 858 obf: bootstrap.blp._jv
    readonly method_1446: (arg0: unknown) => void;

    // 858 obf: bootstrap.blp._dvg
    readonly method_1454: (arg0: unknown) => void;

    // 858 obf: bootstrap.blp._dvi
    readonly method_1452: () => { field_1921: Float32Array; field_1922: Float32Array; field_1923: Float32Array } | undefined;

    // 858 obf: bootstrap.blp._dvn
    readonly method_2261: (arg0: CoordFine) => void;

    // 858 obf: bootstrap.blp._jr
    readonly method_1453: (arg0: unknown) => void;

    // 858 obf: bootstrap.blp._dvp
    readonly method_1455: (arg0: CoordFine) => void;

    // 858 obf: bootstrap.blp._jw
    readonly method_1456: () => number;

    // 858 obf: bootstrap.blp.stop
    readonly stop: () => void;

    // 858 obf: bootstrap.blp._jn
    readonly ready: () => boolean;

    // 858 obf: bootstrap.blp._jz
    readonly method_1457: (arg0: Packet) => void;

    // 858 obf: bootstrap.blp.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_1446 = (arg0: unknown) => {
            vec3.set(var3, arg0 as number[] | Float32Array<ArrayBufferLike>);
        };
        this.method_1454 = (arg0: unknown) => {
            vec3.set(var4, arg0 as number[] | Float32Array<ArrayBufferLike>);
        };
        this.method_1452 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_1921: var3,
                field_1922: var4,
                field_1923: var6
            };
        };
        this.method_2261 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_851);
            if (var5 === -1) {
                vec3.set(arg0.field_851, var3);
                vec3.identity(var6);
            }
            var5 = arg0.level;
        };
        this.method_1453 = (arg0: unknown) => {
            vec3.set(var3, arg0 as number[] | Float32Array<ArrayBufferLike>);
        };
        this.method_1455 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_1446(arg0.field_851);
        };
        this.method_1456 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            vec3.identity(var6);
        };
        this.ready = () => {
            return var2;
        };
        this.method_1457 = (arg0: Packet) => {
            var2 = true;
            arg0.gFloatArray(var4);
        };
        var1 = this.ready;
    }
}
