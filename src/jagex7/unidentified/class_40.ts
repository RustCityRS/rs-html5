import type { Packet } from '../bytepacking/Packet';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { vec3 } from '../glMatrix/vec3';

// 783 obf: bootstrap.bki.a
// 783 obf: bootstrap.bki
export class class_40 {
    // 783 obf: bootstrap.bki._ju
    readonly method_1896: (arg0: unknown) => void;

    // 783 obf: bootstrap.bki._duq
    readonly method_1897: (arg0: unknown) => void;

    // 783 obf: bootstrap.bki._dur
    readonly method_1898: () => { field_2054: Float32Array; field_2055: Float32Array; field_2056: Float32Array } | undefined;

    // 783 obf: bootstrap.bki._dux
    readonly method_1899: (arg0: CoordFine) => void;

    // 783 obf: bootstrap.bki._js
    readonly method_1900: (arg0: unknown) => void;

    // 783 obf: bootstrap.bki._duz
    readonly method_1901: (arg0: CoordFine) => void;

    // 783 obf: bootstrap.bki._jv
    readonly method_1902: () => number;

    // 783 obf: bootstrap.bki.stop
    readonly stop: () => void;

    // 783 obf: bootstrap.bki._jo
    readonly ready: () => boolean;

    // 783 obf: bootstrap.bki._jw
    readonly method_1498: (arg0: Packet) => void;

    // 783 obf: bootstrap.bki.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_1896 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_1897 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_1898 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2054: var3,
                field_2055: var4,
                field_2056: var6
            };
        };
        this.method_1899 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_1452);
            if (var5 === -1) {
                vec3.set(arg0.field_1452, var3);
                (vec3.method_590 as ((arg0: typeof var6) => number[]) & typeof vec3.method_590)(var6);
            }
            var5 = arg0.level;
        };
        this.method_1900 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_1901 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_1896(arg0.field_1452);
        };
        this.method_1902 = () => {
            return 0;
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
