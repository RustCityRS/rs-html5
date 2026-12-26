import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Client } from '../../../../../Client';
import type { Packet } from '../../../../bytepacking/Packet';
import type { NPCList } from '../../../../client/scene/NPCList';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';
import { CameraEntityType } from '../CameraEntityType';

// 858 obf: bootstrap.xo
export interface LookatEntity {
    // 858 obf: bootstrap.xo._ift
    method_2214: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.xo._jv
    method_1446: (arg0: unknown) => void;

    // 858 obf: bootstrap.xo._ifv
    method_2215: () => {
        method_1115: () => number;
        getPosition: (arg0: Float32Array) => void;
        getNode: () => { getRotationQuat: unknown };
    };

    // 858 obf: bootstrap.xo._ifx
    method_2216: (arg0: {
        // 858 obf: bootstrap._ezz
        entity: unknown;
        // 858 obf: bootstrap._kve
        field_1919: Float32Array | Float64Array | number[];
        // 858 obf: bootstrap._fab
        field_1920: boolean;
    }) => void;

    // 858 obf: bootstrap.xo._dvi
    method_1452: () => { field_1921: Float32Array; field_1922: Float32Array; field_1923: Float32Array } | undefined;

    // 858 obf: bootstrap.xo._jr
    method_1453: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.xo._dvg
    method_1454: (arg0: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.xo._dvp
    method_1455: (arg0: CoordFine) => void;

    // 858 obf: bootstrap.xo._jw
    method_1456: () => number;

    // 858 obf: bootstrap.xo._jn
    ready: () => boolean;

    // 858 obf: bootstrap.xo._jz
    method_1457: (arg0: Packet, arg1: typeof Client) => void;

    // 858 obf: bootstrap.xo._fap
    method_2217: (arg0: typeof Client) => void;
}

// 858 obf: bootstrap.xo.a
// 858 obf: bootstrap.xo
export const LookatEntity = () => {
    let var1: () => boolean;

    const var2 = quat4.create();
    let var3: {
        // 858 obf: bootstrap._fvq
        method_1115: () => number;

        // 858 obf: bootstrap._bdo
        getPosition: (arg0: Float32Array) => void;

        // 858 obf: bootstrap._fts
        getNode: () => { getRotationQuat: (arg0: Float32Array) => void };
    };
    let var4 = false;
    const var5 = vec3.create();

    let var6 = false;
    const var7 = vec3.create();

    const var8 = vec3.create();
    let var9 = -1;
    const var10 = vec3.create();

    const var11 = {
        // 858 obf: bootstrap.xo._ift
        method_2214(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
        },

        // 858 obf: bootstrap.xo._jv
        method_1446(arg0: Float32Array | number[]): void {
            vec3.set(var7, arg0);
        },

        // 858 obf: bootstrap.xo._ifv
        method_2215() {
            return var3;
        },

        // 858 obf: bootstrap.xo._ifx
        method_2216(arg0): void {
            var4 = true;
            var3 = arg0.entity as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => void };
            };
            vec3.set(arg0.field_1919, var5);
            var6 = arg0.field_1920;
            var9 = var3.method_1115();
        },

        // 858 obf: bootstrap.xo._dvi
        method_1452() {
            if (!var1()) {
                return undefined;
            }
            var3.getPosition(var8);
            return {
                field_1921: var7,
                field_1922: var8,
                field_1923: var10
            };
        },

        // 858 obf: bootstrap.xo._jr
        method_1453(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.getNode().getRotationQuat(var2);
                quat4.multiplyVec3(var2, arg0);
            }
            vec3.add(arg0, var7);
        },

        // 858 obf: bootstrap.xo._dvg
        method_1454(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var5, arg0);
            if (var6) {
                var3.getNode().getRotationQuat(var2);
                quat4.multiplyVec3(var2, arg0);
            }
            vec3.add(arg0, var8);
        },

        // 858 obf: bootstrap.xo._dvp
        method_1455(arg0: CoordFine): void {
            arg0.level = var9;
            var11.method_1446(arg0.field_851);
        },

        // 858 obf: bootstrap.xo._jw
        method_1456(): number {
            return 0;
        },

        // 858 obf: bootstrap.xo._jn
        ready(): boolean {
            return var4 && var3 !== undefined;
        }
    } as LookatEntity;
    var1 = var11.ready;

    // 858 obf: bootstrap.xo._jz
    var11.method_1457 = (arg0: Packet, arg1: typeof Client): void => {
        const var1 = arg0.g1();
        const var2 = arg0.g2();
        if (var1 === CameraEntityType.PLAYER) {
            var3 = arg1.playerList.getPlayer(var2) as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => void };
            };
        } else {
            var3 = arg1.npcList.getNPC(var2) as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => void };
            };
        }
        arg0.gFloatArray(var5);
        var6 = arg0.g1() === 1;
        var4 = true;
    };

    // 858 obf: bootstrap.xo._fap
    Object.defineProperty(var11, 'method_2217', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (arg0: {
            // 858 obf: bootstrap._cod
            playerList: { getPlayer: (arg0: unknown) => unknown };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getSlotID: () => unknown };
        }): void => {
            var3 = arg0.playerList.getPlayer(arg0.getUserDetails().getSlotID()) as {
                // 858 obf: bootstrap._fvq
                method_1115: () => number;

                // 858 obf: bootstrap._bdo
                getPosition: (arg0: Float32Array) => void;

                // 858 obf: bootstrap._fts
                getNode: () => { getRotationQuat: (arg0: Float32Array) => void };
            };
        }
    });
    return var11;
};
