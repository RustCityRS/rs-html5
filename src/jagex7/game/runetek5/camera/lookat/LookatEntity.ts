import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 854 obf: bootstrap.bnm
export interface LookatEntity {
    // 854 obf: bootstrap.bnm._ifs
    method_3377: (arg0: unknown) => void;

    // 854 obf: bootstrap.bnm._kh
    method_2286: (arg0: unknown) => void;

    // 854 obf: bootstrap.bnm._ift
    method_3378: () => { method_1475: () => number; method_828: (arg0: Float32Array) => void; method_1079: () => { method_831: unknown } };

    // 854 obf: bootstrap.bnm._ifu
    method_2407: (arg0: {
        // 854 obf: bootstrap._fau
        entity: unknown;
        // 854 obf: bootstrap._kvc
        field_3682: unknown;
        // 854 obf: bootstrap._fav
        field_3683: boolean;
    }) => void;

    // 854 obf: bootstrap.bnm._dvi
    method_3379: () => { field_3684: Float32Array; field_3685: Float32Array; field_3686: Float32Array } | undefined;

    // 854 obf: bootstrap.bnm._kg
    method_2285: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 854 obf: bootstrap.bnm._dvg
    method_3380: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 854 obf: bootstrap.bnm._dvp
    method_3381: (arg0: CoordFine) => void;

    // 854 obf: bootstrap.bnm._kj
    method_2287: () => number;

    // 854 obf: bootstrap.bnm._kd
    ready: () => boolean;

    // 854 obf: bootstrap.bnm._kl
    method_2288: (arg0: Packet, arg1: { field_2342: { method_2315: (arg0: unknown) => unknown }; field_2341: typeof NPCList }) => void;

    // 854 obf: bootstrap.bnm._fbm
    method_3382: (arg0: typeof Client) => void;
}

// 854 obf: bootstrap.bnm.a
// 854 obf: bootstrap.bnm
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 854 obf: bootstrap._fwe
        method_1475: () => number;

        // 854 obf: bootstrap._bdg
        method_828: (arg0: Float32Array) => void;

        // 854 obf: bootstrap._fue
        method_1079: () => { method_831: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 854 obf: bootstrap.bnm._ifs
        method_3377(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 854 obf: bootstrap.bnm._kh
        method_2286(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 854 obf: bootstrap.bnm._ift
        method_3378() {
            return var3;
        },

        // 854 obf: bootstrap.bnm._ifu
        method_2407(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 854 obf: bootstrap._fwe
                method_1475: () => number;

                // 854 obf: bootstrap._bdg
                method_828: (arg0: Float32Array) => void;

                // 854 obf: bootstrap._fue
                method_1079: () => { method_831: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_3682 as unknown[], var5);
            var6 = arg0.field_3683;
            var9 = var3.method_1475();
        },

        // 854 obf: bootstrap.bnm._dvi
        method_3379() {
            if (!var1()) {
                return undefined;
            }
            var3.method_828(var8);
            return {
                field_3684: var7,
                field_3685: var8,
                field_3686: var10
            };
        },

        // 854 obf: bootstrap.bnm._kg
        method_2285(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1079().method_831(var2);
                quat4.method_40(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 854 obf: bootstrap.bnm._dvg
        method_3380(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1079().method_831(var2);
                quat4.method_40(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 854 obf: bootstrap.bnm._dvp
        method_3381(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_2286(arg0.field_1468);
        },

        // 854 obf: bootstrap.bnm._kj
        method_2287(): number {
            return 0;
        },

        // 854 obf: bootstrap.bnm._kd
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 854 obf: bootstrap.bnm._kl
    Object.defineProperty(var11, 'method_2288', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_112();
            if (var1 === CameraEntityType.field_1043) {
                var3 = arg1.field_2342.method_2315(var2) as {
                    // 854 obf: bootstrap._fwe
                    method_1475: () => number;

                    // 854 obf: bootstrap._bdg
                    method_828: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._fue
                    method_1079: () => { method_831: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_2341.method_2314(var2) as {
                    // 854 obf: bootstrap._fwe
                    method_1475: () => number;

                    // 854 obf: bootstrap._bdg
                    method_828: (arg0: Float32Array) => void;

                    // 854 obf: bootstrap._fue
                    method_1079: () => { method_831: (arg0: Float32Array) => void };
                };
            }
            arg0.method_174(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 854 obf: bootstrap.bnm._fbm
    Object.defineProperty(var11, 'method_3382', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 854 obf: bootstrap._cns
            field_2342: { method_2315: (arg0: unknown) => unknown };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2312: () => unknown };
        }): void => {
            var3 = arg0.field_2342.method_2315(arg0.method_2311().method_2312()) as {
                // 854 obf: bootstrap._fwe
                method_1475: () => number;

                // 854 obf: bootstrap._bdg
                method_828: (arg0: Float32Array) => void;

                // 854 obf: bootstrap._fue
                method_1079: () => { method_831: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
