import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { LinkMap } from '../../scene/LinkMap';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';

// 858 obf: bootstrap.bdb
export interface PositionPoint {
    // 858 obf: bootstrap.bdb._bdq
    method_2249: (arg0: unknown) => void;

    // 858 obf: bootstrap.bdb._fai
    method_2254: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.bdb._klp
    method_2263: (arg0: boolean) => void;

    // 858 obf: bootstrap.bdb._faf
    method_2253: () => { field_1678: Float32Array; field_1947: Float32Array; field_1923: Float32Array } | undefined;

    // 858 obf: bootstrap.bdb.setDestination
    setDestination: (arg0: CoordFine) => void;

    // 858 obf: bootstrap.bdb._bdo
    getPosition: (arg0: unknown) => void;

    // 858 obf: bootstrap.bdb._faj
    method_1902: (arg0: CoordFine) => void;

    // 858 obf: bootstrap.bdb.stop
    stop: () => void;

    // 858 obf: bootstrap.bdb._jn
    ready: () => boolean;

    // 858 obf: bootstrap.bdb._fam
    method_2256: (
        arg0: {
            // 858 obf: bootstrap._hee
            method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
        },
        arg1: LinkMap,
        arg2: unknown,
        arg3: unknown
    ) => undefined;

    // 858 obf: bootstrap.bdb._jz
    method_1457: (arg0: Packet) => void;
}

// 858 obf: bootstrap.bdb.a
// 858 obf: bootstrap.bdb
export const PositionPoint = () => {
    let var1: () => boolean;

    let var2 = false;
    const var3 = vec3.create();

    const var4 = vec3.create();

    const var5 = {
        // 858 obf: bootstrap.bdb._bdq
        method_2249(arg0: Float32Array | number[]): void {
            vec3.set(var3, arg0);
        },

        // 858 obf: bootstrap.bdb._fai
        method_2254(arg0: Float32Array): void {
            vec3.set(var4, arg0);
        },

        // 858 obf: bootstrap.bdb._klp
        method_2263(arg0: boolean): void {
            var10 = arg0;
        },

        // 858 obf: bootstrap.bdb._faf
        method_2253() {
            if (!var1()) {
                return undefined;
            }
            return {
                field_1678: var3,
                field_1947: var4,
                field_1923: var8
            };
        },

        // 858 obf: bootstrap.bdb.setDestination
        setDestination(arg0: CoordFine): void {
            var2 = true;
            vec3.set(arg0.field_851, var4);
            if (var7 === -1) {
                vec3.set(arg0.field_851, var3);
                vec3.identity(var8);
            }
            var7 = arg0.level;
        },

        // 858 obf: bootstrap.bdb._bdo
        getPosition(arg0: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var3, arg0);
        },

        // 858 obf: bootstrap.bdb._faj
        method_1902(arg0: CoordFine): void {
            arg0.level = var7;
            var5.getPosition(arg0.field_851);
        },

        // 858 obf: bootstrap.bdb.stop
        stop(): void {
            vec3.set(var3, var4);
            vec3.identity(var8);
        },

        // 858 obf: bootstrap.bdb._jn
        ready(): boolean {
            return var2;
        },

        // 858 obf: bootstrap.bdb._fam
        method_2256(
            arg0: {
                // 858 obf: bootstrap._hee
                method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number;
            },
            arg1: LinkMap,
            arg2: unknown,
            arg3: unknown
        ) {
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
            if (arg1.isLinkBelow(var9[0] >> MapConstants.TILE_BITS, var9[2] >> MapConstants.TILE_BITS)) {
                var1_2 = var7 + 1;
            }
            let var2 = arg0.method_1126(var1_2, var9[0], var9[2], true, arg3);
            if (var2 === -1) {
                return undefined;
            }
            var2 += MapConstants.FINE_PER_TILE;
            if (var9[1] < var2) {
                var4[1] = var2;
            }
        },

        // 858 obf: bootstrap.bdb._jz
        method_1457(arg0: Packet): void {
            var2 = true;
            arg0.gFloatArray(var4);
        }
    } as PositionPoint;

    const var6 = var5.method_2254;
    let var7 = -1;
    const var8 = vec3.create();
    const var9 = vec3.create();
    let var10 = false;

    var1 = var5.ready;

    return var5;
};
