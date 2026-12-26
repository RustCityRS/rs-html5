import type { Packet } from '../bytepacking/Packet';
import type { LinkMap } from '../game/runetek5/scene/LinkMap';
import type { CoordFine } from '../game/shared/movement/CoordFine';
import { MapConstants } from '../constants/MapConstants';
import { vec3 } from '../glMatrix/vec3';

// 822 obf: bootstrap.lz.a
// 822 obf: bootstrap.lz
export class class_118 {
    // 822 obf: bootstrap.lz._bdo
    readonly method_2519: (arg0: unknown) => void;

    // 822 obf: bootstrap.lz._fdw
    readonly method_2524: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.lz._khj
    readonly method_2579: () => void;

    // 822 obf: bootstrap.lz._fdt
    readonly method_2523: () => { field_1567: Float32Array; field_3027: Float32Array; field_3028: Float32Array } | undefined;

    // 822 obf: bootstrap.lz.setDestination
    readonly setDestination: (arg0: CoordFine) => void;

    // 822 obf: bootstrap.lz._bdn
    method_347: (arg0: unknown) => void;

    // 822 obf: bootstrap.lz._fdx
    method_1783: (arg0: CoordFine) => void;

    // 822 obf: bootstrap.lz.stop
    readonly stop: () => void;

    // 822 obf: bootstrap.lz._kb
    readonly ready: () => boolean;

    // 822 obf: bootstrap.lz._fea
    readonly method_2526: (
        arg0: {
            // 822 obf: bootstrap._hen
            method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: boolean,
        arg3: boolean
    ) => undefined;

    // 822 obf: bootstrap.lz._kj
    readonly method_1936: (arg0: Packet) => void;

    // 822 obf: bootstrap.lz.<init>
    constructor() {
        let var1: () => boolean;
        let var2 = false;
        const var3 = vec3.create();
        const var4 = vec3.create();
        this.method_2519 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_2524 = (arg0: Float32Array) => {
            vec3.set(var4, arg0);
        };
        this.method_2579 = () => {
            var10 = true;
        };
        this.method_2523 = () => {
            if (!var1()) {
                return undefined;
            }
            return {
                field_1567: var3,
                field_3027: var4,
                field_3028: var8
            };
        };
        this.setDestination = (arg0: {
            // 822 obf: bootstrap._gxd
            field_1460: unknown;
            // 822 obf: bootstrap.level
            level: number;
        }) => {
            var2 = true;
            vec3.set(arg0.field_1460 as unknown[], var4);
            if (var7 === -1) {
                vec3.set(arg0.field_1460 as unknown[], var3);
                (vec3.method_225 as ((arg0: typeof var8) => number[]) & typeof vec3.method_225)(var8);
            }
            var7 = arg0.level;
        };
        this.method_347 = (arg0: unknown) => {
            (vec3.set as ((arg0_2: typeof var3, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var3, arg0);
        };
        this.method_1783 = (arg0: CoordFine) => {
            arg0.level = var7;
            this.method_347(arg0.field_1460);
        };
        this.stop = () => {
            vec3.set(var3, var4);
            (vec3.method_225 as ((arg0: typeof var8) => number[]) & typeof vec3.method_225)(var8);
        };
        this.ready = () => {
            return var2;
        };
        this.method_2526 = (
            arg0: {
                // 822 obf: bootstrap._hen
                method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
            },
            arg1: LinkMap,
            arg2: boolean,
            arg3: boolean
        ) => {
            if (!var1() || !var10) {
                return;
            }
            var10 = false;
            if (arg0 === undefined) {
                return;
            }
            if (!arg2) {
                return;
            }
            var6(var9);
            let var1_2 = var7;
            if (arg1.method_1673(var9[0] >> MapConstants.field_1135, var9[2] >> MapConstants.field_1135)) {
                var1_2 = var7 + 1;
            }
            let var2 = arg0.method_1675(var1_2, var9[0], var9[2], true, arg3);
            if (var2 === -1) {
                return undefined;
            }
            var2 += MapConstants.field_1133;
            if (var9[1] < var2) {
                var4[1] = var2;
            }
        };
        this.method_1936 = (arg0: Packet) => {
            var2 = true;
            arg0.method_840(var4);
        };
        const var6 = this.method_2524;
        let var7 = -1;
        const var8 = vec3.create();
        const var9 = vec3.create();
        let var10 = false;
        var1 = this.ready;
    }
}
