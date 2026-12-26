import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 855 obf: bootstrap.bik
export interface LookatEntity {
    // 855 obf: bootstrap.bik._igc
    method_2011: (arg0: unknown) => void;

    // 855 obf: bootstrap.bik._kd
    method_2012: (arg0: unknown) => void;

    // 855 obf: bootstrap.bik._ige
    method_2013: () => { method_1838: () => number; method_229: (arg0: Float32Array) => void; method_1336: () => { method_858: unknown } };

    // 855 obf: bootstrap.bik._igf
    method_2014: (arg0: {
        // 855 obf: bootstrap._ezx
        entity: unknown;
        // 855 obf: bootstrap._kvp
        field_2316: unknown;
        // 855 obf: bootstrap._ezz
        field_2317: boolean;
    }) => void;

    // 855 obf: bootstrap.bik._duo
    method_2015: () => { field_2319: Float32Array; field_2320: Float32Array; field_2321: Float32Array } | undefined;

    // 855 obf: bootstrap.bik._kb
    method_2016: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 855 obf: bootstrap.bik._dun
    method_2017: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 855 obf: bootstrap.bik._duw
    method_2018: (arg0: CoordFine) => void;

    // 855 obf: bootstrap.bik._kg
    method_2019: () => number;

    // 855 obf: bootstrap.bik._jw
    ready: () => boolean;

    // 855 obf: bootstrap.bik._kh
    method_2009: (arg0: Packet, arg1: { field_1583: { method_1150: (arg0: unknown) => unknown }; field_2318: typeof NPCList }) => void;

    // 855 obf: bootstrap.bik._fap
    method_2020: (arg0: typeof Client) => void;
}

// 855 obf: bootstrap.bik.a
// 855 obf: bootstrap.bik
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 855 obf: bootstrap._fwg
        method_1838: () => number;

        // 855 obf: bootstrap._bda
        method_229: (arg0: Float32Array) => void;

        // 855 obf: bootstrap._fue
        method_1336: () => { method_858: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 855 obf: bootstrap.bik._igc
        method_2011(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 855 obf: bootstrap.bik._kd
        method_2012(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 855 obf: bootstrap.bik._ige
        method_2013() {
            return var3;
        },

        // 855 obf: bootstrap.bik._igf
        method_2014(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 855 obf: bootstrap._fwg
                method_1838: () => number;

                // 855 obf: bootstrap._bda
                method_229: (arg0: Float32Array) => void;

                // 855 obf: bootstrap._fue
                method_1336: () => { method_858: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_2316 as unknown[], var5);
            var6 = arg0.field_2317;
            var9 = var3.method_1838();
        },

        // 855 obf: bootstrap.bik._duo
        method_2015() {
            if (!var1()) {
                return undefined;
            }
            var3.method_229(var8);
            return {
                field_2319: var7,
                field_2320: var8,
                field_2321: var10
            };
        },

        // 855 obf: bootstrap.bik._kb
        method_2016(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1336().method_858(var2);
                quat4.method_322(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 855 obf: bootstrap.bik._dun
        method_2017(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1336().method_858(var2);
                quat4.method_322(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 855 obf: bootstrap.bik._duw
        method_2018(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_2012(arg0.field_1638);
        },

        // 855 obf: bootstrap.bik._kg
        method_2019(): number {
            return 0;
        },

        // 855 obf: bootstrap.bik._jw
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 855 obf: bootstrap.bik._kh
    Object.defineProperty(var11, 'method_2009', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_142();
            if (var1 === CameraEntityType.field_1111) {
                var3 = arg1.field_1583.method_1150(var2) as {
                    // 855 obf: bootstrap._fwg
                    method_1838: () => number;

                    // 855 obf: bootstrap._bda
                    method_229: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._fue
                    method_1336: () => { method_858: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_2318.method_2010(var2) as {
                    // 855 obf: bootstrap._fwg
                    method_1838: () => number;

                    // 855 obf: bootstrap._bda
                    method_229: (arg0: Float32Array) => void;

                    // 855 obf: bootstrap._fue
                    method_1336: () => { method_858: (arg0: Float32Array) => void };
                };
            }
            arg0.method_660(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 855 obf: bootstrap.bik._fap
    Object.defineProperty(var11, 'method_2020', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 855 obf: bootstrap._cmw
            field_1583: { method_1150: (arg0: unknown) => unknown };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1153: () => unknown };
        }): void => {
            var3 = arg0.field_1583.method_1150(arg0.method_1149().method_1153()) as {
                // 855 obf: bootstrap._fwg
                method_1838: () => number;

                // 855 obf: bootstrap._bda
                method_229: (arg0: Float32Array) => void;

                // 855 obf: bootstrap._fue
                method_1336: () => { method_858: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
