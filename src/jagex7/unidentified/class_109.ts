import type { Packet } from '../bytepacking/Packet';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { vec3 } from '../glMatrix/vec3';

// 780 obf: bootstrap.cf.a
// 780 obf: bootstrap.cf
export class class_109 {
    // 780 obf: bootstrap.cf._bdk
    readonly method_2306: (arg0: unknown) => void;

    // 780 obf: bootstrap.cf._eyk
    readonly method_2307: () => { field_2330: Float32Array; field_2903: Float32Array; field_2904: Float32Array } | undefined;

    // 780 obf: bootstrap.cf.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 780 obf: bootstrap.cf._bdj
    method_842: (arg0: unknown) => void;

    // 780 obf: bootstrap.cf._eyn
    method_2308: (arg0: CoordFine) => void;

    // 780 obf: bootstrap.cf.stop
    readonly stop: () => void;

    // 780 obf: bootstrap.cf._ji
    readonly ready: () => boolean;

    // 780 obf: bootstrap.cf._js
    readonly method_61: (arg0: Packet) => void;

    // 780 obf: bootstrap.cf.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2306 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2307 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2330: var3,
                field_2903: var4,
                field_2904: var6
            };
        };
        this.setDestination = (arg0: {
            // 780 obf: bootstrap._gqs
            field_953: unknown;
            // 780 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_953 as unknown[], var4);
            if (var5 === -1) {
                vec3.set(arg0.field_953 as unknown[], var3);
                (vec3.method_22 as ((arg0: typeof var6) => number[]) & typeof vec3.method_22)(var6);
            }
            var5 = arg0.level;
        };
        this.method_842 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2308 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_842(arg0.field_953);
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
