import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import { vec3 } from '../../../../glMatrix/vec3';

// 855 obf: bootstrap.dc.a
// 855 obf: bootstrap.dc
export class LookatPoint {
    // 855 obf: bootstrap.dc._kd
    readonly method_2012: (arg0: unknown) => void;

    // 855 obf: bootstrap.dc._dun
    readonly method_2017: (arg0: unknown) => void;

    // 855 obf: bootstrap.dc._duo
    readonly method_2015: () => { field_2319: Float32Array; field_2320: Float32Array; field_2321: Float32Array } | undefined;

    // 855 obf: bootstrap.dc._duu
    readonly method_2053: (arg0: CoordFine) => void;

    // 855 obf: bootstrap.dc._kb
    readonly method_2016: (arg0: unknown) => void;

    // 855 obf: bootstrap.dc._duw
    readonly method_2018: (arg0: CoordFine) => void;

    // 855 obf: bootstrap.dc._kg
    readonly method_2019: () => number;

    // 855 obf: bootstrap.dc.stop
    readonly stop: () => void;

    // 855 obf: bootstrap.dc._jw
    readonly ready: () => boolean;

    // 855 obf: bootstrap.dc._kh
    readonly method_2009: (arg0: Packet) => void;

    // 855 obf: bootstrap.dc.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        let var5 = -1;
        const var6 = vec3.create();
        this.method_2012 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2017 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var4, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var4, arg0);
        };
        this.method_2015 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2319: var3,
                field_2320: var4,
                field_2321: var6
            };
        };
        this.method_2053 = (arg0: CoordFine) => {
            var2 = true;
            var4.set(arg0.field_1638);
            if (var5 === -1) {
                vec3.set(arg0.field_1638, var3);
                (vec3.method_316 as ((arg0: typeof var6) => number[]) & typeof vec3.method_316)(var6);
            }
            var5 = arg0.level;
        };
        this.method_2016 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2018 = (arg0: CoordFine) => {
            arg0.level = var5;
            this.method_2012(arg0.field_1638);
        };
        this.method_2019 = () => {
            return 0;
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_316 as ((arg0: typeof var6) => number[]) & typeof vec3.method_316)(var6);
        };
        this.ready = () => {
            return var2;
        };
        this.method_2009 = (arg0: Packet) => {
            var2 = true;
            arg0.method_660(var4);
        };
        var1 = this.ready;
    }
}
