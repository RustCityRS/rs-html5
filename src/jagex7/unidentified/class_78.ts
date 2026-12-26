import type { Packet } from '../bytepacking/Packet';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { vec3 } from '../glMatrix/vec3';

// 789 obf: bootstrap.bqy.a
// 789 obf: bootstrap.bqy
export class class_78 {
    // 789 obf: bootstrap.bqy._bcu
    readonly method_2010: (arg0: unknown) => void;

    // 789 obf: bootstrap.bqy._ezy
    readonly method_2014: () => { field_1659: Float32Array; field_2177: Float32Array; field_2178: Float32Array } | undefined;

    // 789 obf: bootstrap.bqy.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 789 obf: bootstrap.bqy._bct
    method_573: (arg0: unknown) => void;

    // 789 obf: bootstrap.bqy._fad
    method_1758: (arg0: CoordFine) => void;

    // 789 obf: bootstrap.bqy.stop
    readonly stop: () => void;

    // 789 obf: bootstrap.bqy._jv
    ready: () => boolean;

    // 789 obf: bootstrap.bqy._kf
    readonly method_2020: (arg0: Packet) => void;

    // 789 obf: bootstrap.bqy.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2010 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2014 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_1659: var3,
                field_2177: var4,
                field_2178: var6
            };
        };
        this.setDestination = (arg0: {
            // 789 obf: bootstrap._gsz
            field_117: unknown;
            // 789 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_117 as unknown[], var4);
            if (var5 === -1) {
                vec3.set(arg0.field_117 as unknown[], var3);
                (vec3.method_369 as ((arg0: typeof var6) => number[]) & typeof vec3.method_369)(var6);
            }
            var5 = arg0.level;
        };
        this.method_573 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_1758 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_573(arg0.field_117);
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
