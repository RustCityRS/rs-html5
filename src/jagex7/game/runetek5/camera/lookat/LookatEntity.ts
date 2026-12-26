import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 783 obf: bootstrap.th
export interface LookatEntity {
    // 783 obf: bootstrap.th._huu
    method_3317: (arg0: unknown) => void;

    // 783 obf: bootstrap.th._ju
    method_1896: (arg0: unknown) => void;

    // 783 obf: bootstrap.th._huv
    method_3318: () => { method_1656: () => number; method_745: (arg0: Float32Array) => void; method_1337: () => { method_1237: unknown } };

    // 783 obf: bootstrap.th._hux
    method_1730: (arg0: {
        // 783 obf: bootstrap._exp
        entity: unknown;
        // 783 obf: bootstrap._kip
        field_3628: unknown;
        // 783 obf: bootstrap._exq
        field_3629: boolean;
    }) => void;

    // 783 obf: bootstrap.th._dur
    method_1898: () => { field_2054: Float32Array; field_2055: Float32Array; field_2056: Float32Array } | undefined;

    // 783 obf: bootstrap.th._js
    method_1900: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 783 obf: bootstrap.th._duq
    method_1897: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 783 obf: bootstrap.th._duz
    method_1901: (arg0: CoordFine) => void;

    // 783 obf: bootstrap.th._jv
    method_1902: () => number;

    // 783 obf: bootstrap.th._jo
    ready: () => boolean;

    // 783 obf: bootstrap.th._jw
    method_1498: (arg0: Packet, arg1: { field_2702: { method_1748: (arg0: unknown) => unknown }; field_2701: typeof NPCList }) => void;

    // 783 obf: bootstrap.th._eyi
    method_3319: (arg0: typeof Client) => void;
}

// 783 obf: bootstrap.th.a
// 783 obf: bootstrap.th
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 783 obf: bootstrap._fsb
        method_1656: () => number;

        // 783 obf: bootstrap._bda
        method_745: (arg0: Float32Array) => void;

        // 783 obf: bootstrap._fqd
        method_1337: () => { method_1237: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 783 obf: bootstrap.th._huu
        method_3317(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 783 obf: bootstrap.th._ju
        method_1896(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 783 obf: bootstrap.th._huv
        method_3318() {
            return var3;
        },

        // 783 obf: bootstrap.th._hux
        method_1730(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 783 obf: bootstrap._fsb
                method_1656: () => number;

                // 783 obf: bootstrap._bda
                method_745: (arg0: Float32Array) => void;

                // 783 obf: bootstrap._fqd
                method_1337: () => { method_1237: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_3628 as unknown[], var5);
            var6 = arg0.field_3629;
            var9 = var3.method_1656();
        },

        // 783 obf: bootstrap.th._dur
        method_1898() {
            if (!var1()) {
                return undefined;
            }
            var3.method_745(var8);
            return {
                field_2054: var7,
                field_2055: var8,
                field_2056: var10
            };
        },

        // 783 obf: bootstrap.th._js
        method_1900(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1337().method_1237(var2);
                quat4.method_594(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 783 obf: bootstrap.th._duq
        method_1897(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1337().method_1237(var2);
                quat4.method_594(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 783 obf: bootstrap.th._duz
        method_1901(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_1896(arg0.field_1452);
        },

        // 783 obf: bootstrap.th._jv
        method_1902(): number {
            return 0;
        },

        // 783 obf: bootstrap.th._jo
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 783 obf: bootstrap.th._jw
    Object.defineProperty(var11, 'method_1498', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_171();
            if (var1 === CameraEntityType.field_1812) {
                var3 = arg1.field_2702.method_1748(var2) as {
                    // 783 obf: bootstrap._fsb
                    method_1656: () => number;

                    // 783 obf: bootstrap._bda
                    method_745: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._fqd
                    method_1337: () => { method_1237: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_2701.method_2343(var2) as {
                    // 783 obf: bootstrap._fsb
                    method_1656: () => number;

                    // 783 obf: bootstrap._bda
                    method_745: (arg0: Float32Array) => void;

                    // 783 obf: bootstrap._fqd
                    method_1337: () => { method_1237: (arg0: Float32Array) => void };
                };
            }
            arg0.method_482(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 783 obf: bootstrap.th._eyi
    Object.defineProperty(var11, 'method_3319', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 783 obf: bootstrap._clx
            field_2702: { method_1748: (arg0: unknown) => unknown };

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_2373: () => unknown };
        }): void => {
            var3 = arg0.field_2702.method_1748(arg0.method_1744().method_2373()) as {
                // 783 obf: bootstrap._fsb
                method_1656: () => number;

                // 783 obf: bootstrap._bda
                method_745: (arg0: Float32Array) => void;

                // 783 obf: bootstrap._fqd
                method_1337: () => { method_1237: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
