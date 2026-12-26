import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 789 obf: bootstrap.yd
export interface LookatEntity {
    // 789 obf: bootstrap.yd._hxq
    method_2964: (arg0: unknown) => void;

    // 789 obf: bootstrap.yd._kb
    method_2954: (arg0: unknown) => void;

    // 789 obf: bootstrap.yd._hxr
    method_2965: () => { method_1422: () => number; method_573: (arg0: Float32Array) => void; method_1266: () => { method_780: unknown } };

    // 789 obf: bootstrap.yd._hxt
    method_2966: (arg0: {
        // 789 obf: bootstrap._ezs
        entity: unknown;
        // 789 obf: bootstrap._kmr
        field_2173: unknown;
        // 789 obf: bootstrap._ezt
        field_2175: boolean;
    }) => void;

    // 789 obf: bootstrap.yd._dwa
    method_2961: () => { field_3314: Float32Array; field_3315: Float32Array; field_2178: Float32Array } | undefined;

    // 789 obf: bootstrap.yd._jz
    method_2953: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 789 obf: bootstrap.yd._dvy
    method_2960: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 789 obf: bootstrap.yd._dwh
    method_2963: (arg0: CoordFine) => void;

    // 789 obf: bootstrap.yd._kd
    method_2955: () => number;

    // 789 obf: bootstrap.yd._jv
    ready: () => boolean;

    // 789 obf: bootstrap.yd._kf
    method_2020: (arg0: Packet, arg1: { field_1663: { method_1629: (arg0: unknown) => unknown }; field_1662: typeof NPCList }) => void;

    // 789 obf: bootstrap.yd._fam
    method_2021: (arg0: typeof Client) => void;
}

// 789 obf: bootstrap.yd.a
// 789 obf: bootstrap.yd
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 789 obf: bootstrap._fuu
        method_1422: () => number;

        // 789 obf: bootstrap._bct
        method_573: (arg0: Float32Array) => void;

        // 789 obf: bootstrap._fsp
        method_1266: () => { method_780: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 789 obf: bootstrap.yd._hxq
        method_2964(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 789 obf: bootstrap.yd._kb
        method_2954(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 789 obf: bootstrap.yd._hxr
        method_2965() {
            return var3;
        },

        // 789 obf: bootstrap.yd._hxt
        method_2966(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 789 obf: bootstrap._fuu
                method_1422: () => number;

                // 789 obf: bootstrap._bct
                method_573: (arg0: Float32Array) => void;

                // 789 obf: bootstrap._fsp
                method_1266: () => { method_780: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_2173 as unknown[], var5);
            var6 = arg0.field_2175;
            var9 = var3.method_1422();
        },

        // 789 obf: bootstrap.yd._dwa
        method_2961() {
            if (!var1()) {
                return undefined;
            }
            var3.method_573(var8);
            return {
                field_3314: var7,
                field_3315: var8,
                field_2178: var10
            };
        },

        // 789 obf: bootstrap.yd._jz
        method_2953(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1266().method_780(var2);
                quat4.method_414(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 789 obf: bootstrap.yd._dvy
        method_2960(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1266().method_780(var2);
                quat4.method_414(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 789 obf: bootstrap.yd._dwh
        method_2963(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_2954(arg0.field_117);
        },

        // 789 obf: bootstrap.yd._kd
        method_2955(): number {
            return 0;
        },

        // 789 obf: bootstrap.yd._jv
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 789 obf: bootstrap.yd._kf
    Object.defineProperty(var11, 'method_2020', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_46();
            if (var1 === CameraEntityType.field_1665) {
                var3 = arg1.field_1663.method_1629(var2) as {
                    // 789 obf: bootstrap._fuu
                    method_1422: () => number;

                    // 789 obf: bootstrap._bct
                    method_573: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._fsp
                    method_1266: () => { method_780: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_1662.method_1638(var2) as {
                    // 789 obf: bootstrap._fuu
                    method_1422: () => number;

                    // 789 obf: bootstrap._bct
                    method_573: (arg0: Float32Array) => void;

                    // 789 obf: bootstrap._fsp
                    method_1266: () => { method_780: (arg0: Float32Array) => void };
                };
            }
            arg0.method_304(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 789 obf: bootstrap.yd._fam
    Object.defineProperty(var11, 'method_2021', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 789 obf: bootstrap._cms
            field_1663: { method_1629: (arg0: unknown) => unknown };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1712: () => unknown };
        }): void => {
            var3 = arg0.field_1663.method_1629(arg0.method_1784().method_1712()) as {
                // 789 obf: bootstrap._fuu
                method_1422: () => number;

                // 789 obf: bootstrap._bct
                method_573: (arg0: Float32Array) => void;

                // 789 obf: bootstrap._fsp
                method_1266: () => { method_780: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
