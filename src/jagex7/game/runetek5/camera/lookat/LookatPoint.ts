import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import { vec3 } from '../../../../glMatrix/vec3';

// 822 obf: bootstrap.bdr.a
// 822 obf: bootstrap.bdr
export class LookatPoint {
    // 822 obf: bootstrap.bdr._kh
    readonly method_2531: (arg0: unknown) => void;

    // 822 obf: bootstrap.bdr._dxr
    readonly method_2536: (arg0: unknown) => void;

    // 822 obf: bootstrap.bdr._dxs
    readonly method_2534: () => { field_3041: Float32Array; field_3042: Float32Array; field_3028: Float32Array } | undefined;

    // 822 obf: bootstrap.bdr._dya
    readonly method_2578: (arg0: CoordFine) => void;

    // 822 obf: bootstrap.bdr._kf
    readonly method_2535: (arg0: unknown) => void;

    // 822 obf: bootstrap.bdr._dyb
    readonly method_2537: (arg0: CoordFine) => void;

    // 822 obf: bootstrap.bdr._ki
    readonly method_2538: () => number;

    // 822 obf: bootstrap.bdr.stop
    readonly stop: () => void;

    // 822 obf: bootstrap.bdr._kb
    readonly ready: () => boolean;

    // 822 obf: bootstrap.bdr._kj
    readonly method_1936: (arg0: Packet) => void;

    // 822 obf: bootstrap.bdr.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2531 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2536 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_2534 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_3041: var3,
                field_3042: var4,
                field_3028: var6
            };
        };
        this.method_2578 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_1460);
            if (var5 === -1) {
                vec3.set(arg0.field_1460, var3);
                (vec3.method_225 as ((arg0: typeof var6) => number[]) & typeof vec3.method_225)(var6);
            }
            var5 = arg0.level;
        };
        this.method_2535 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2537 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_2531(arg0.field_1460);
        };
        this.method_2538 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_225 as ((arg0: typeof var6) => number[]) & typeof vec3.method_225)(var6);
        };
        this.ready = () => {
            return var2;
        };
        this.method_1936 = (arg0: Packet) => {
            var2 = true;
            arg0.method_840(var4);
        };
        var1 = this.ready;
    }
}
