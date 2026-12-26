import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import { vec3 } from '../../../../glMatrix/vec3';

// 831 obf: bootstrap.xh.a
// 831 obf: bootstrap.xh
export class LookatPoint {
    // 831 obf: bootstrap.xh._kg
    readonly method_2965: (arg0: unknown) => void;

    // 831 obf: bootstrap.xh._dxw
    readonly method_2970: (arg0: unknown) => void;

    // 831 obf: bootstrap.xh._dxy
    readonly method_2968: () => { field_3524: Float32Array; field_3525: Float32Array; field_3526: Float32Array } | undefined;

    // 831 obf: bootstrap.xh._dye
    readonly method_2999: (arg0: CoordFine) => void;

    // 831 obf: bootstrap.xh._kd
    readonly method_2969: (arg0: unknown) => void;

    // 831 obf: bootstrap.xh._dyf
    readonly method_2971: (arg0: CoordFine) => void;

    // 831 obf: bootstrap.xh._ki
    readonly method_2972: () => number;

    // 831 obf: bootstrap.xh.stop
    readonly stop: () => void;

    // 831 obf: bootstrap.xh._kb
    readonly ready: () => boolean;

    // 831 obf: bootstrap.xh._kj
    readonly method_2391: (arg0: Packet) => void;

    // 831 obf: bootstrap.xh.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2965 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2970 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_2968 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_3524: var3,
                field_3525: var4,
                field_3526: var6
            };
        };
        this.method_2999 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_1920);
            if (var5 === -1) {
                vec3.set(arg0.field_1920, var3);
                (vec3.method_168 as ((arg0: typeof var6) => number[]) & typeof vec3.method_168)(var6);
            }
            var5 = arg0.level;
        };
        this.method_2969 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2971 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_2965(arg0.field_1920);
        };
        this.method_2972 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_168 as ((arg0: typeof var6) => number[]) & typeof vec3.method_168)(var6);
        };
        this.ready = () => {
            return var2;
        };
        this.method_2391 = (arg0: Packet) => {
            var2 = true;
            arg0.method_240(var4);
        };
        var1 = this.ready;
    }
}
