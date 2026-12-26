import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 831 obf: bootstrap.hx
export interface LookatEntity {
    // 831 obf: bootstrap.hx._ihl
    method_2964: (arg0: unknown) => void;

    // 831 obf: bootstrap.hx._kg
    method_2965: (arg0: unknown) => void;

    // 831 obf: bootstrap.hx._ihn
    method_2966: () => { method_1665: () => number; method_942: (arg0: Float32Array) => void; method_1290: () => { method_945: unknown } };

    // 831 obf: bootstrap.hx._ihp
    method_2967: (arg0: {
        // 831 obf: bootstrap._fdt
        entity: unknown;
        // 831 obf: bootstrap._kwu
        field_3522: unknown;
        // 831 obf: bootstrap._fdv
        field_3523: boolean;
    }) => void;

    // 831 obf: bootstrap.hx._dxy
    method_2968: () => { field_3524: Float32Array; field_3525: Float32Array; field_3526: Float32Array } | undefined;

    // 831 obf: bootstrap.hx._kd
    method_2969: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 831 obf: bootstrap.hx._dxw
    method_2970: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 831 obf: bootstrap.hx._dyf
    method_2971: (arg0: CoordFine) => void;

    // 831 obf: bootstrap.hx._ki
    method_2972: () => number;

    // 831 obf: bootstrap.hx._kb
    ready: () => boolean;

    // 831 obf: bootstrap.hx._kj
    method_2391: (arg0: Packet, arg1: { field_2178: { method_1690: (arg0: unknown) => unknown }; field_2177: typeof NPCList }) => void;

    // 831 obf: bootstrap.hx._fem
    method_2973: (arg0: typeof Client) => void;
}

// 831 obf: bootstrap.hx.a
// 831 obf: bootstrap.hx
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 831 obf: bootstrap._fyw
        method_1665: () => number;

        // 831 obf: bootstrap._bdx
        method_942: (arg0: Float32Array) => void;

        // 831 obf: bootstrap._fwu
        method_1290: () => { method_945: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 831 obf: bootstrap.hx._ihl
        method_2964(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 831 obf: bootstrap.hx._kg
        method_2965(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 831 obf: bootstrap.hx._ihn
        method_2966() {
            return var3;
        },

        // 831 obf: bootstrap.hx._ihp
        method_2967(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 831 obf: bootstrap._fyw
                method_1665: () => number;

                // 831 obf: bootstrap._bdx
                method_942: (arg0: Float32Array) => void;

                // 831 obf: bootstrap._fwu
                method_1290: () => { method_945: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_3522 as unknown[], var5);
            var6 = arg0.field_3523;
            var9 = var3.method_1665();
        },

        // 831 obf: bootstrap.hx._dxy
        method_2968() {
            if (!var1()) {
                return undefined;
            }
            var3.method_942(var8);
            return {
                field_3524: var7,
                field_3525: var8,
                field_3526: var10
            };
        },

        // 831 obf: bootstrap.hx._kd
        method_2969(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1290().method_945(var2);
                quat4.method_368(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 831 obf: bootstrap.hx._dxw
        method_2970(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1290().method_945(var2);
                quat4.method_368(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 831 obf: bootstrap.hx._dyf
        method_2971(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_2965(arg0.field_1920);
        },

        // 831 obf: bootstrap.hx._ki
        method_2972(): number {
            return 0;
        },

        // 831 obf: bootstrap.hx._kb
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 831 obf: bootstrap.hx._kj
    Object.defineProperty(var11, 'method_2391', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_226();
            if (var1 === CameraEntityType.field_295) {
                var3 = arg1.field_2178.method_1690(var2) as {
                    // 831 obf: bootstrap._fyw
                    method_1665: () => number;

                    // 831 obf: bootstrap._bdx
                    method_942: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._fwu
                    method_1290: () => { method_945: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_2177.method_1699(var2) as {
                    // 831 obf: bootstrap._fyw
                    method_1665: () => number;

                    // 831 obf: bootstrap._bdx
                    method_942: (arg0: Float32Array) => void;

                    // 831 obf: bootstrap._fwu
                    method_1290: () => { method_945: (arg0: Float32Array) => void };
                };
            }
            arg0.method_240(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 831 obf: bootstrap.hx._fem
    Object.defineProperty(var11, 'method_2973', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 831 obf: bootstrap._cnv
            field_2178: { method_1690: (arg0: unknown) => unknown };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1734: () => unknown };
        }): void => {
            var3 = arg0.field_2178.method_1690(arg0.method_1810().method_1734()) as {
                // 831 obf: bootstrap._fyw
                method_1665: () => number;

                // 831 obf: bootstrap._bdx
                method_942: (arg0: Float32Array) => void;

                // 831 obf: bootstrap._fwu
                method_1290: () => { method_945: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
