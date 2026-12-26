import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 822 obf: bootstrap.zy
export interface LookatEntity {
    // 822 obf: bootstrap.zy._icb
    method_2530: (arg0: unknown) => void;

    // 822 obf: bootstrap.zy._kh
    method_2531: (arg0: unknown) => void;

    // 822 obf: bootstrap.zy._icc
    method_2532: () => { method_1658: () => number; method_347: (arg0: Float32Array) => void; method_1355: () => { method_350: unknown } };

    // 822 obf: bootstrap.zy._ice
    method_2533: (arg0: {
        // 822 obf: bootstrap._fdl
        entity: unknown;
        // 822 obf: bootstrap._kqo
        field_3023: unknown;
        // 822 obf: bootstrap._fdn
        field_3025: boolean;
    }) => void;

    // 822 obf: bootstrap.zy._dxs
    method_2534: () => { field_3041: Float32Array; field_3042: Float32Array; field_3028: Float32Array } | undefined;

    // 822 obf: bootstrap.zy._kf
    method_2535: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 822 obf: bootstrap.zy._dxr
    method_2536: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 822 obf: bootstrap.zy._dyb
    method_2537: (arg0: CoordFine) => void;

    // 822 obf: bootstrap.zy._ki
    method_2538: () => number;

    // 822 obf: bootstrap.zy._kb
    ready: () => boolean;

    // 822 obf: bootstrap.zy._kj
    method_1936: (arg0: Packet, arg1: { field_1592: { method_1608: (arg0: unknown) => unknown }; field_1591: typeof NPCList }) => void;

    // 822 obf: bootstrap.zy._fef
    method_2529: (arg0: typeof Client) => void;
}

// 822 obf: bootstrap.zy.a
// 822 obf: bootstrap.zy
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 822 obf: bootstrap._fxz
        method_1658: () => number;

        // 822 obf: bootstrap._bdn
        method_347: (arg0: Float32Array) => void;

        // 822 obf: bootstrap._fvx
        method_1355: () => { method_350: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 822 obf: bootstrap.zy._icb
        method_2530(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 822 obf: bootstrap.zy._kh
        method_2531(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 822 obf: bootstrap.zy._icc
        method_2532() {
            return var3;
        },

        // 822 obf: bootstrap.zy._ice
        method_2533(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 822 obf: bootstrap._fxz
                method_1658: () => number;

                // 822 obf: bootstrap._bdn
                method_347: (arg0: Float32Array) => void;

                // 822 obf: bootstrap._fvx
                method_1355: () => { method_350: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_3023 as unknown[], var5);
            var6 = arg0.field_3025;
            var9 = var3.method_1658();
        },

        // 822 obf: bootstrap.zy._dxs
        method_2534() {
            if (!var1()) {
                return undefined;
            }
            var3.method_347(var8);
            return {
                field_3041: var7,
                field_3042: var8,
                field_3028: var10
            };
        },

        // 822 obf: bootstrap.zy._kf
        method_2535(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1355().method_350(var2);
                quat4.method_243(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 822 obf: bootstrap.zy._dxr
        method_2536(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1355().method_350(var2);
                quat4.method_243(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 822 obf: bootstrap.zy._dyb
        method_2537(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_2531(arg0.field_1460);
        },

        // 822 obf: bootstrap.zy._ki
        method_2538(): number {
            return 0;
        },

        // 822 obf: bootstrap.zy._kb
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 822 obf: bootstrap.zy._kj
    Object.defineProperty(var11, 'method_1936', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_116();
            if (var1 === CameraEntityType.field_1548) {
                var3 = arg1.field_1592.method_1608(var2) as {
                    // 822 obf: bootstrap._fxz
                    method_1658: () => number;

                    // 822 obf: bootstrap._bdn
                    method_347: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._fvx
                    method_1355: () => { method_350: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_1591.method_1617(var2) as {
                    // 822 obf: bootstrap._fxz
                    method_1658: () => number;

                    // 822 obf: bootstrap._bdn
                    method_347: (arg0: Float32Array) => void;

                    // 822 obf: bootstrap._fvx
                    method_1355: () => { method_350: (arg0: Float32Array) => void };
                };
            }
            arg0.method_840(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 822 obf: bootstrap.zy._fef
    Object.defineProperty(var11, 'method_2529', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 822 obf: bootstrap._cnc
            field_1592: { method_1608: (arg0: unknown) => unknown };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1737: () => unknown };
        }): void => {
            var3 = arg0.field_1592.method_1608(arg0.method_1809().method_1737()) as {
                // 822 obf: bootstrap._fxz
                method_1658: () => number;

                // 822 obf: bootstrap._bdn
                method_347: (arg0: Float32Array) => void;

                // 822 obf: bootstrap._fvx
                method_1355: () => { method_350: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
