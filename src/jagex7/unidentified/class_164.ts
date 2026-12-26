import type { Packet } from '../bytepacking/Packet';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { vec3 } from '../glMatrix/vec3';

// 789 obf: bootstrap.td.a
// 789 obf: bootstrap.td
export class class_164 {
    // 789 obf: bootstrap.td._kb
    readonly method_2954: (arg0: unknown) => void;

    // 789 obf: bootstrap.td._dvy
    readonly method_2960: (arg0: unknown) => void;

    // 789 obf: bootstrap.td._dwa
    readonly method_2961: () => { field_3314: Float32Array; field_3315: Float32Array; field_2178: Float32Array } | undefined;

    // 789 obf: bootstrap.td._dwg
    readonly method_2962: (arg0: CoordFine) => void;

    // 789 obf: bootstrap.td._jz
    readonly method_2953: (arg0: unknown) => void;

    // 789 obf: bootstrap.td._dwh
    readonly method_2963: (arg0: CoordFine) => void;

    // 789 obf: bootstrap.td._kd
    readonly method_2955: () => number;

    // 789 obf: bootstrap.td.stop
    readonly stop: () => void;

    // 789 obf: bootstrap.td._jv
    ready: () => boolean;

    // 789 obf: bootstrap.td._kf
    readonly method_2020: (arg0: Packet) => void;

    // 789 obf: bootstrap.td.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2954 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2960 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_2961 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_3314: var3,
                field_3315: var4,
                field_2178: var6
            };
        };
        this.method_2962 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_117);
            if (var5 === -1) {
                vec3.set(arg0.field_117, var3);
                (vec3.method_369 as ((arg0: typeof var6) => number[]) & typeof vec3.method_369)(var6);
            }
            var5 = arg0.level;
        };
        this.method_2953 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2963 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_2954(arg0.field_117);
        };
        this.method_2955 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_369 as ((arg0: typeof var6) => number[]) & typeof vec3.method_369)(var6);
        };
        this.ready = () => {
            return var2 && var5 !== -1;
        };
        this.method_2020 = (arg0: Packet) => {
            arg0.method_304(var4);
        };
        var1 = this.ready;
    }
}
