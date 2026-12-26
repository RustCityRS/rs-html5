import type { Packet } from '../bytepacking/Packet';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { vec3 } from '../glMatrix/vec3';

// 783 obf: bootstrap.eo.a
// 783 obf: bootstrap.eo
export class class_105 {
    // 783 obf: bootstrap.eo._bdb
    readonly method_2701: (arg0: unknown) => void;

    // 783 obf: bootstrap.eo._exv
    readonly method_2702: () => { field_2832: Float32Array; field_3097: Float32Array; field_2056: Float32Array } | undefined;

    // 783 obf: bootstrap.eo.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 783 obf: bootstrap.eo._bda
    method_745: (arg0: unknown) => void;

    // 783 obf: bootstrap.eo._exz
    method_2412: (arg0: CoordFine) => void;

    // 783 obf: bootstrap.eo.stop
    readonly stop: () => void;

    // 783 obf: bootstrap.eo._jo
    readonly ready: () => boolean;

    // 783 obf: bootstrap.eo._jw
    readonly method_1498: (arg0: Packet) => void;

    // 783 obf: bootstrap.eo.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2701 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2702 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2832: var3,
                field_3097: var4,
                field_2056: var6
            };
        };
        this.setDestination = (arg0: {
            // 783 obf: bootstrap._gqk
            field_1452: unknown;
            // 783 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_1452 as unknown[], var4);
            if (var5 === -1) {
                vec3.set(arg0.field_1452 as unknown[], var3);
                (vec3.method_590 as ((arg0: typeof var6) => number[]) & typeof vec3.method_590)(var6);
            }
            var5 = arg0.level;
        };
        this.method_745 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2412 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_745(arg0.field_1452);
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_590 as ((arg0: typeof var6) => number[]) & typeof vec3.method_590)(var6);
        };
        this.ready = () => {
            return var2 && var5 !== -1;
        };
        this.method_1498 = (arg0: Packet) => {
            arg0.method_482(var4);
        };
        var1 = this.ready;
    }
}
