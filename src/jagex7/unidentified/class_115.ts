import type { Packet } from '../bytepacking/Packet';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { vec3 } from '../glMatrix/vec3';

// 780 obf: bootstrap.dr.a
// 780 obf: bootstrap.dr
export class class_115 {
    // 780 obf: bootstrap.dr._jo
    readonly method_2304: (arg0: unknown) => void;

    // 780 obf: bootstrap.dr._dvi
    readonly method_2318: (arg0: unknown) => void;

    // 780 obf: bootstrap.dr._dvj
    readonly method_2317: () => { field_2916: Float32Array; field_2917: Float32Array; field_2904: Float32Array } | undefined;

    // 780 obf: bootstrap.dr._dvq
    readonly method_2323: (arg0: CoordFine) => void;

    // 780 obf: bootstrap.dr._jm
    readonly method_2303: (arg0: unknown) => void;

    // 780 obf: bootstrap.dr._dvr
    readonly method_2319: (arg0: CoordFine) => void;

    // 780 obf: bootstrap.dr._jq
    readonly method_2305: () => number;

    // 780 obf: bootstrap.dr.stop
    readonly stop: () => void;

    // 780 obf: bootstrap.dr._ji
    readonly ready: () => boolean;

    // 780 obf: bootstrap.dr._js
    readonly method_61: (arg0: Packet) => void;

    // 780 obf: bootstrap.dr.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2304 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2318 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_2317 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2916: var3,
                field_2917: var4,
                field_2904: var6
            };
        };
        this.method_2323 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_953);
            if (var5 === -1) {
                vec3.set(arg0.field_953, var3);
                (vec3.method_22 as ((arg0: typeof var6) => number[]) & typeof vec3.method_22)(var6);
            }
            var5 = arg0.level;
        };
        this.method_2303 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2319 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_2304(arg0.field_953);
        };
        this.method_2305 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_22 as ((arg0: typeof var6) => number[]) & typeof vec3.method_22)(var6);
        };
        this.ready = () => {
            return var2 && var5 !== -1;
        };
        this.method_61 = (arg0: Packet) => {
            arg0.method_314(var4);
        };
        var1 = this.ready;
    }
}
