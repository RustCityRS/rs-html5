import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { LinkMap } from '../../scene/LinkMap';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';

// 855 obf: bootstrap.bor.a
// 855 obf: bootstrap.bor
export class PositionPoint {
    // 855 obf: bootstrap.bor._bdc
    readonly method_2182: (arg0: unknown) => void;

    // 855 obf: bootstrap.bor._fag
    readonly method_2214: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.bor._klx
    readonly method_2220: (arg0: boolean) => void;

    // 855 obf: bootstrap.bor._fae
    readonly method_2213: () => { field_2437: Float32Array; field_2438: Float32Array; field_2321: Float32Array } | undefined;

    // 855 obf: bootstrap.bor.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 855 obf: bootstrap.bor._bda
    method_229: (arg0: unknown) => void;

    // 855 obf: bootstrap.bor._fai
    method_2215: (arg0: CoordFine) => void;

    // 855 obf: bootstrap.bor.stop
    readonly stop: () => void;

    // 855 obf: bootstrap.bor._jw
    readonly ready: () => boolean;

    // 855 obf: bootstrap.bor._fal
    readonly method_2217: (
        arg0: {
            // 855 obf: bootstrap._hfe
            method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: boolean,
        arg3: boolean
    ) => undefined;

    // 855 obf: bootstrap.bor._kh
    readonly method_2009: (arg0: Packet) => void;

    // 855 obf: bootstrap.bor.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        this.method_2182 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2214 = (arg0: Float32Array) => {
            vec3.set(var4, arg0);
        };
        this.method_2220 = (arg0: boolean) => {
            var10 = arg0;
        };
        this.method_2213 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_2437: var3,
                field_2438: var4,
                field_2321: var8
            };
        };
        this.setDestination = (arg0: {
            // 855 obf: bootstrap._gxm
            field_1638: unknown;
            // 855 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_1638 as unknown[], var4);
            if (var7 === -1) {
                vec3.set(arg0.field_1638 as unknown[], var3);
                (vec3.method_316 as ((arg0: typeof var8) => number[]) & typeof vec3.method_316)(var8);
            }
            var7 = arg0.level;
        };
        this.method_229 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2215 = (arg0: CoordFine) => {
            arg0.level = var7;
            this.method_229(arg0.field_1638);
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_316 as ((arg0: typeof var8) => number[]) & typeof vec3.method_316)(var8);
        };
        this.ready = () => {
            return var2;
        };
        this.method_2217 = (
            arg0: {
                // 855 obf: bootstrap._hfe
                method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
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
            if (arg1.method_1329(var9[0] >> MapConstants.field_1420, var9[2] >> MapConstants.field_1420)) {
                var1_2 = var7 + 1;
            }
            let var2 = arg0.method_1331(var1_2, var9[0], var9[2], true, arg3);
            if (var2 === -1) {
                return undefined;
            }
            var2 += MapConstants.field_1418;
            if (var9[1] < var2) {
                var4[1] = var2;
            }
        };
        this.method_2009 = (arg0: Packet) => {
            var2 = true;
            arg0.method_660(var4);
        };
        const var6 = this.method_2214;
        let var7 = -1;
        const var8 = vec3.create();
        const var9 = vec3.create();
        let var10 = false;
        var1 = this.ready;
    }
}
