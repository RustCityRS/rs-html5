import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { LinkMap } from '../../scene/LinkMap';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';

// 854 obf: bootstrap.lp.a
// 854 obf: bootstrap.lp
export class PositionPoint {
    // 854 obf: bootstrap.lp._bdi
    readonly method_3376: (arg0: unknown) => void;

    // 854 obf: bootstrap.lp._fbc
    readonly method_3383: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.lp._kle
    readonly method_2415: (arg0: boolean) => void;

    // 854 obf: bootstrap.lp._fba
    readonly method_3384: () => { field_3687: Float32Array; field_3688: Float32Array; field_3686: Float32Array } | undefined;

    // 854 obf: bootstrap.lp.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 854 obf: bootstrap.lp._bdg
    method_828: (arg0: unknown) => void;

    // 854 obf: bootstrap.lp._fbe
    method_2402: (arg0: CoordFine) => void;

    // 854 obf: bootstrap.lp.stop
    readonly stop: () => void;

    // 854 obf: bootstrap.lp._kd
    readonly ready: () => boolean;

    // 854 obf: bootstrap.lp._fbi
    readonly method_3385: (
        arg0: {
            // 854 obf: bootstrap._het
            method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: boolean,
        arg3: boolean
    ) => undefined;

    // 854 obf: bootstrap.lp._kl
    readonly method_2288: (arg0: Packet) => void;

    // 854 obf: bootstrap.lp.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        this.method_3376 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_3383 = (arg0: Float32Array) => {
            vec3.set(var4, arg0);
        };
        this.method_2415 = (arg0: boolean) => {
            var10 = arg0;
        };
        this.method_3384 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_3687: var3,
                field_3688: var4,
                field_3686: var8
            };
        };
        this.setDestination = (arg0: {
            // 854 obf: bootstrap._gxi
            field_1468: unknown;
            // 854 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_1468 as unknown[], var4);
            if (var7 === -1) {
                vec3.set(arg0.field_1468 as unknown[], var3);
                (vec3.method_22 as ((arg0: typeof var8) => number[]) & typeof vec3.method_22)(var8);
            }
            var7 = arg0.level;
        };
        this.method_828 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2402 = (arg0: CoordFine) => {
            arg0.level = var7;
            this.method_828(arg0.field_1468);
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_22 as ((arg0: typeof var8) => number[]) & typeof vec3.method_22)(var8);
        };
        this.ready = () => {
            return var2;
        };
        this.method_3385 = (
            arg0: {
                // 854 obf: bootstrap._het
                method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            if (arg1.method_1490(var9[0] >> MapConstants.field_984, var9[2] >> MapConstants.field_984)) {
                var1_2 = var7 + 1;
            }
            let var2 = arg0.method_1492(var1_2, var9[0], var9[2], true, arg3);
            if (var2 === -1) {
                return undefined;
            }
            var2 += MapConstants.field_982;
            if (var9[1] < var2) {
                var4[1] = var2;
            }
        };
        this.method_2288 = (arg0: Packet) => {
            var2 = true;
            arg0.method_174(var4);
        };
        const var6 = this.method_3383;
        let var7 = -1;
        const var8 = vec3.create();
        const var9 = vec3.create();
        let var10 = false;
        var1 = this.ready;
    }
}
