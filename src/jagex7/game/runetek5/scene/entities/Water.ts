import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../../graphics/runetek7/scenegraph/GraphNode';

import { mat3_ } from '../../../../glMatrix/mat3';
import { mat4 } from '../../../../glMatrix/mat4';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../../graphics/runetek7/effects/EffectManager';
import { ReflectionManager } from '../../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../../graphics/runetek7/renderer/DrawableSortFlags';
import { AABB } from '../../../../math/primitives/AABB';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// Candidate method: _ih = gatherDrawCommands

// 780 obf: bootstrap.bvy.b
const field_6054 = new Float32Array(3);
// 780 obf: bootstrap.bvy.d
const field_6055 = [0, 0, 0];
// 780 obf: bootstrap.bvy.a
const field_6056 = [0, 1, 0];
// 780 obf: bootstrap.bvy
export class Water {
    // 780 obf: bootstrap.bvy._bzl
    patchData:
        | {
              method_574: () => void;
              method_3375: () => { width: number; patchOrigin: number[]; length: number; rotation: Float32Array | number[] };
              method_582: () => void;
              method_707: (
                  arg0: unknown,
                  arg1: unknown,
                  arg2: unknown,
                  arg3: unknown,
                  arg4: Float32Array,
                  arg5: Float32Array | undefined
              ) => void;
              method_768: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void;
          }
        | undefined;
    // 780 obf: bootstrap.bvy._bql
    field_1110: Float32Array;
    // 780 obf: bootstrap.bvy._bzn
    field_3440: number;
    // 780 obf: bootstrap.bvy._bqm
    field_1111: Float32Array | undefined;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: () => GraphNode;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.bvy.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown);
    // 780 obf: bootstrap.bvy.<init>
    constructor(arg0?: GraphNode, arg1?: unknown, arg2?: unknown, arg3?: typeof Water.prototype.patchData) {
        this.patchData = undefined;
        this.field_1110 = mat3_.create();
        this.field_3440 = 0;
        this.field_1111 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('667 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_514, -1);
        this.patchData = arg3;
        this.patchData.method_574();
        this.field_3440 = Date.now();
        this.field_1111[3] = -1;
        const var1 = this.patchData.method_3375();
        const var2 = AABB(
            new Float32Array([-var1.width / 2, var1.patchOrigin[1], -var1.length / 2]),
            new Float32Array([var1.width / 2, var1.patchOrigin[1] + 1, var1.length / 2])
        );
        var2.transform(mat4.method_53(var1.rotation, field_6055));
        this.method_1406(var2);
    }

    // 780 obf: bootstrap.bvy._bzp
    method_3386(): unknown {
        return this.patchData;
    }

    // 780 obf: bootstrap.bvy._iq
    method_607(): void {
        if (this.patchData !== undefined) {
            this.patchData.method_582();
            this.patchData = undefined;
        }
    }

    // 780 obf: bootstrap.bvy._il
    method_1348(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined;
    method_1348(
        this: Water,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1415(arg0)) {
            if ((this as Water & { waterPatches: unknown }).waterPatches === null) {
                this.method_1417(false);
                return;
            }
            if (this.field_1111 !== undefined && this.field_1111[3] < 0) {
                this.field_1111[3] = (Date.now() - this.field_3440) / 1e3 - 1;
                if (this.field_1111[3] >= 0) {
                    this.field_1111 = undefined;
                }
            }
            mat4.method_41(arg1, this.field_1110);
            this.method_1414();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        const var1 = EffectManager.method_889();
        if (var1!.method_178(EffectId.field_385)) {
            this.method_1419(false);
            return;
        }
        if (ReflectionManager.method_949()) {
            this.method_1419(false);
            return;
        }
        this.method_1419(true);
    }

    // 780 obf: bootstrap.bvy._ih
    method_707(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        this.patchData!.method_707(arg0, arg3, arg1, arg2, this.field_1110, this.field_1111);
    }

    // 780 obf: bootstrap.bvy._ij
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        this.patchData!.method_768(arg2, arg0, arg1, this.field_1110, this.field_1111);
    }

    // 780 obf: bootstrap.bvy._io
    method_1414(): void {
        this.method_1413(DrawableSortFlags.field_1279);
    }

    // 780 obf: bootstrap.bvy._bzq
    method_2607(arg0: unknown, arg1: Float32Array | number[]): void {
        const var1 = this.patchData!.method_3375();
        const var2 = mat4.create();
        mat4.set(arg1, var2);
        var2[12] += var1.patchOrigin[0];
        var2[14] += var1.patchOrigin[2];
        this.patchData!.method_768(1, arg0, var2, this.field_1110, undefined);
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
