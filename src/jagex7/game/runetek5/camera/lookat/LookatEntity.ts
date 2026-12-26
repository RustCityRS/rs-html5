import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 780 obf: bootstrap.vo
export interface LookatEntity {
    // 780 obf: bootstrap.vo._hvl
    method_2314: (arg0: unknown) => void;

    // 780 obf: bootstrap.vo._jo
    method_2304: (arg0: unknown) => void;

    // 780 obf: bootstrap.vo._hvm
    method_2315: () => { method_1422: () => number; method_842: (arg0: Float32Array) => void; method_1100: () => { method_845: unknown } };

    // 780 obf: bootstrap.vo._hvo
    method_2316: (arg0: {
        // 780 obf: bootstrap._eyc
        entity: unknown;
        // 780 obf: bootstrap._kjc
        field_2914: unknown;
        // 780 obf: bootstrap._eyg
        field_2915: boolean;
    }) => void;

    // 780 obf: bootstrap.vo._dvj
    method_2317: () => { field_2916: Float32Array; field_2917: Float32Array; field_2904: Float32Array } | undefined;

    // 780 obf: bootstrap.vo._jm
    method_2303: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 780 obf: bootstrap.vo._dvi
    method_2318: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 780 obf: bootstrap.vo._dvr
    method_2319: (arg0: CoordFine) => void;

    // 780 obf: bootstrap.vo._jq
    method_2305: () => number;

    // 780 obf: bootstrap.vo._ji
    ready: () => boolean;

    // 780 obf: bootstrap.vo._js
    method_61: (arg0: Packet, arg1: { field_1460: { method_1481: (arg0: unknown) => unknown }; field_1461: typeof NPCList }) => void;

    // 780 obf: bootstrap.vo._eyu
    method_2320: (arg0: typeof Client) => void;
}

// 780 obf: bootstrap.vo.a
// 780 obf: bootstrap.vo
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 780 obf: bootstrap._fsj
        method_1422: () => number;

        // 780 obf: bootstrap._bdj
        method_842: (arg0: Float32Array) => void;

        // 780 obf: bootstrap._fqg
        method_1100: () => { method_845: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 780 obf: bootstrap.vo._hvl
        method_2314(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var5, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var5, arg0);
        },

        // 780 obf: bootstrap.vo._jo
        method_2304(arg0: unknown): void {
            (vec3.set as ((arg0_2: typeof var7, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(var7, arg0);
        },

        // 780 obf: bootstrap.vo._hvm
        method_2315() {
            return var3;
        },

        // 780 obf: bootstrap.vo._hvo
        method_2316(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 780 obf: bootstrap._fsj
                method_1422: () => number;

                // 780 obf: bootstrap._bdj
                method_842: (arg0: Float32Array) => void;

                // 780 obf: bootstrap._fqg
                method_1100: () => { method_845: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_2914 as unknown[], var5);
            var6 = arg0.field_2915;
            var9 = var3.method_1422();
        },

        // 780 obf: bootstrap.vo._dvj
        method_2317() {
            if (!var1()) {
                return undefined;
            }
            var3.method_842(var8);
            return {
                field_2916: var7,
                field_2917: var8,
                field_2904: var10
            };
        },

        // 780 obf: bootstrap.vo._jm
        method_2303(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1100().method_845(var2);
                quat4.method_38(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var7) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var7);
        },

        // 780 obf: bootstrap.vo._dvi
        method_2318(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.method_1100().method_845(var2);
                quat4.method_38(var2, arg0);
            }
            (vec3.add as ((arg0: unknown[], arg1: typeof var8) => unknown[]) & typeof vec3.add)(arg0 as unknown[], var8);
        },

        // 780 obf: bootstrap.vo._dvr
        method_2319(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_2304(arg0.field_953);
        },

        // 780 obf: bootstrap.vo._jq
        method_2305(): number {
            return 0;
        },

        // 780 obf: bootstrap.vo._ji
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 780 obf: bootstrap.vo._js
    Object.defineProperty(var11, 'method_61', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: Packet, arg1: typeof Client): void => {
            const var1 = arg0.g1();
            const var2 = arg0.method_69();
            if (var1 === CameraEntityType.field_1440) {
                var3 = arg1.field_1460.method_1481(var2) as {
                    // 780 obf: bootstrap._fsj
                    method_1422: () => number;

                    // 780 obf: bootstrap._bdj
                    method_842: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._fqg
                    method_1100: () => { method_845: (arg0: Float32Array) => void };
                };
            } else {
                var3 = arg1.field_1461.method_1482(var2) as {
                    // 780 obf: bootstrap._fsj
                    method_1422: () => number;

                    // 780 obf: bootstrap._bdj
                    method_842: (arg0: Float32Array) => void;

                    // 780 obf: bootstrap._fqg
                    method_1100: () => { method_845: (arg0: Float32Array) => void };
                };
            }
            arg0.method_314(var5);
            var6 = arg0.g1() === 1;
            var4 = true;
        }
    });

    // 780 obf: bootstrap.vo._eyu
    Object.defineProperty(var11, 'method_2320', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 780 obf: bootstrap._cmm
            field_1460: { method_1481: (arg0: unknown) => unknown };

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1524: () => unknown };
        }): void => {
            var3 = arg0.field_1460.method_1481(arg0.method_1523().method_1524()) as {
                // 780 obf: bootstrap._fsj
                method_1422: () => number;

                // 780 obf: bootstrap._bdj
                method_842: (arg0: Float32Array) => void;

                // 780 obf: bootstrap._fqg
                method_1100: () => { method_845: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
