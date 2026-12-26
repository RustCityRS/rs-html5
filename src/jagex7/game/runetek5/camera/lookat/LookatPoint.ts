import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import { vec3 } from '../../../../glMatrix/vec3';

// 854 obf: bootstrap.ex.a
// 854 obf: bootstrap.ex
export class LookatPoint {
    // 854 obf: bootstrap.ex._kh
    readonly method_2286: (arg0: unknown) => void;

    // 854 obf: bootstrap.ex._dvg
    readonly method_3380: (arg0: unknown) => void;

    // 854 obf: bootstrap.ex._dvi
    readonly method_3379: () => { field_3684: Float32Array; field_3685: Float32Array; field_3686: Float32Array } | undefined;

    // 854 obf: bootstrap.ex._dvn
    readonly method_3390: (arg0: CoordFine) => void;

    // 854 obf: bootstrap.ex._kg
    readonly method_2285: (arg0: unknown) => void;

    // 854 obf: bootstrap.ex._dvp
    readonly method_3381: (arg0: CoordFine) => void;

    // 854 obf: bootstrap.ex._kj
    readonly method_2287: () => number;

    // 854 obf: bootstrap.ex.stop
    readonly stop: () => void;

    // 854 obf: bootstrap.ex._kd
    readonly ready: () => boolean;

    // 854 obf: bootstrap.ex._kl
    readonly method_2288: (arg0: Packet) => void;

    // 854 obf: bootstrap.ex.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2286 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_3380 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_3379 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_3684: var3,
                field_3685: var4,
                field_3686: var6
            };
        };
        this.method_3390 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_1468);
            if (var5 === -1) {
                vec3.set(arg0.field_1468, var3);
                (vec3.method_22 as ((arg0: typeof var6) => number[]) & typeof vec3.method_22)(var6);
            }
            var5 = arg0.level;
        };
        this.method_2285 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_3381 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_2286(arg0.field_1468);
        };
        this.method_2287 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_22 as ((arg0: typeof var6) => number[]) & typeof vec3.method_22)(var6);
        };
        this.ready = () => {
            return var2;
        };
        this.method_2288 = (arg0: Packet) => {
            var2 = true;
            arg0.method_174(var4);
        };
        var1 = this.ready;
    }
}
