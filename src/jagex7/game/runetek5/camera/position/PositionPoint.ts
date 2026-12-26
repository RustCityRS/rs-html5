import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { LinkMap } from '../../scene/LinkMap';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';

// 831 obf: bootstrap.hy.a
// 831 obf: bootstrap.hy
export class PositionPoint {
    // 831 obf: bootstrap.hy._bdy
    readonly method_2963: (arg0: unknown) => void;

    // 831 obf: bootstrap.hy._fed
    readonly method_2974: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.hy._kns
    readonly method_2975: (arg0: boolean) => void;

    // 831 obf: bootstrap.hy._fea
    readonly method_2976: () => { field_2174: Float32Array; field_3527: Float32Array; field_3526: Float32Array } | undefined;

    // 831 obf: bootstrap.hy.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 831 obf: bootstrap.hy._bdx
    method_942: (arg0: unknown) => void;

    // 831 obf: bootstrap.hy._fee
    method_1784: (arg0: CoordFine) => void;

    // 831 obf: bootstrap.hy.stop
    readonly stop: () => void;

    // 831 obf: bootstrap.hy._kb
    readonly ready: () => boolean;

    // 831 obf: bootstrap.hy._feh
    readonly method_2977: (
        arg0: {
            // 831 obf: bootstrap._hgt
            method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: boolean,
        arg3: boolean
    ) => undefined;

    // 831 obf: bootstrap.hy._kj
    readonly method_2391: (arg0: Packet) => void;

    // 831 obf: bootstrap.hy.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        this.method_2963 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2974 = (arg0: Float32Array) => {
            vec3.set(var4, arg0);
        };
        this.method_2975 = (arg0: boolean) => {
            var10 = arg0;
        };
        this.method_2976 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2174: var3,
                field_3527: var4,
                field_3526: var8
            };
        };
        this.setDestination = (arg0: {
            // 831 obf: bootstrap._gzb
            field_1920: unknown;
            // 831 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_1920 as unknown[], var4);
            if (var7 === -1) {
                vec3.set(arg0.field_1920 as unknown[], var3);
                (vec3.method_168 as ((arg0: typeof var8) => number[]) & typeof vec3.method_168)(var8);
            }
            var7 = arg0.level;
        };
        this.method_942 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_1784 = (arg0: CoordFine) => {
            arg0.level = var7;
            this.method_942(arg0.field_1920);
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_168 as ((arg0: typeof var8) => number[]) & typeof vec3.method_168)(var8);
        };
        this.ready = () => {
            return var2;
        };
        this.method_2977 = (
            arg0: {
                // 831 obf: bootstrap._hgt
                method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
            },
            arg1: LinkMap,
            arg2: boolean,
            arg3: boolean
        ) => {
            if (!var1() || !var10) {
                return;
            }
            if (arg0 === undefined) {
                return;
            }
            if (!arg2) {
                return;
            }
            var6(var9);
            let var1_2 = var7;
            if (arg1.method_1680(var9[0] >> MapConstants.field_914, var9[2] >> MapConstants.field_914)) {
                var1_2 = var7 + 1;
            }
            let var2 = arg0.method_1682(var1_2, var9[0], var9[2], true, arg3);
            if (var2 === -1) {
                return undefined;
            }
            var2 += MapConstants.field_912;
            if (var9[1] < var2) {
                var4[1] = var2;
            }
        };
        this.method_2391 = (arg0: Packet) => {
            var2 = true;
            arg0.method_240(var4);
        };
        const var6 = this.method_2974;
        let var7 = -1;
        const var8 = vec3.create();
        const var9 = vec3.create();
        let var10 = false;
        var1 = this.ready;
    }
}
