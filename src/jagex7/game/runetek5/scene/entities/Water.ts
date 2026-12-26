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

// Candidate method: _il = gatherDrawCommands

// 783 obf: bootstrap.baj.b
const field_5687 = new Float32Array(3);
// 783 obf: bootstrap.baj.d
const field_5688 = [0, 0, 0];
// 783 obf: bootstrap.baj.a
const field_5689 = [0, 1, 0];
// 783 obf: bootstrap.baj
export class Water {
    // 783 obf: bootstrap.baj._bzf
    patchData:
        | {
              method_65: () => void;
              method_2713: () => { width: number; patchOrigin: number[]; length: number; rotation: Float32Array | number[] };
              method_66: () => void;
              method_1009: (
                  arg0: unknown,
                  arg1: unknown,
                  arg2: unknown,
                  arg3: unknown,
                  arg4: Float32Array,
                  arg5: Float32Array | undefined
              ) => void;
              method_1120: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void;
          }
        | undefined;
    // 783 obf: bootstrap.baj._bqh
    field_1249: Float32Array;
    // 783 obf: bootstrap.baj._bzh
    field_2368: number;
    // 783 obf: bootstrap.baj._bqj
    field_1250: Float32Array | undefined;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: () => GraphNode;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
    // 783 obf: bootstrap.sx._fqj
    method_1628!: typeof Entity.prototype.method_1628;
    // 783 obf: bootstrap.sx._fqk
    method_1629!: typeof Entity.prototype.method_1629;
    // 783 obf: bootstrap.sx._fql
    method_1630!: typeof Entity.prototype.method_1630;
    // 783 obf: bootstrap.sx._fqn
    method_1631!: typeof Entity.prototype.method_1631;
    // 783 obf: bootstrap.sx._fqo
    method_1632!: typeof Entity.prototype.method_1632;
    // 783 obf: bootstrap.sx._fqq
    method_1633!: typeof Entity.prototype.method_1633;
    // 783 obf: bootstrap.sx._fqs
    method_1634!: typeof Entity.prototype.method_1634;
    // 783 obf: bootstrap.sx._fqt
    method_1635!: typeof Entity.prototype.method_1635;
    // 783 obf: bootstrap.sx._fqv
    method_1636!: typeof Entity.prototype.method_1636;
    // 783 obf: bootstrap.sx._fqw
    method_1637!: typeof Entity.prototype.method_1637;
    // 783 obf: bootstrap.sx._fqx
    method_1638!: typeof Entity.prototype.method_1638;
    // 783 obf: bootstrap.sx._fqz
    method_1639!: typeof Entity.prototype.method_1639;
    // 783 obf: bootstrap.sx._frb
    method_1287!: typeof Entity.prototype.method_1287;
    // 783 obf: bootstrap.sx._frd
    method_1437!: typeof Entity.prototype.method_1437;
    // 783 obf: bootstrap.sx._frf
    method_1434!: typeof Entity.prototype.method_1434;
    // 783 obf: bootstrap.sx._frg
    method_1640!: typeof Entity.prototype.method_1640;
    // 783 obf: bootstrap.sx._frh
    method_1641!: typeof Entity.prototype.method_1641;
    // 783 obf: bootstrap.sx._fri
    method_1642!: typeof Entity.prototype.method_1642;
    // 783 obf: bootstrap.sx._frk
    method_1643!: typeof Entity.prototype.method_1643;
    // 783 obf: bootstrap.sx._frm
    method_1644!: typeof Entity.prototype.method_1644;
    // 783 obf: bootstrap.sx._bda
    method_745!: typeof Entity.prototype.method_745;
    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 783 obf: bootstrap.sx._frn
    method_1645!: typeof Entity.prototype.method_1645;
    // 783 obf: bootstrap.sx._fro
    method_1646!: typeof Entity.prototype.method_1646;
    // 783 obf: bootstrap.sx._frq
    method_1649!: typeof Entity.prototype.method_1649;
    // 783 obf: bootstrap.sx._frt
    method_1650!: typeof Entity.prototype.method_1650;
    // 783 obf: bootstrap.sx._fru
    method_1651!: typeof Entity.prototype.method_1651;
    // 783 obf: bootstrap.sx._frv
    method_1652!: typeof Entity.prototype.method_1652;
    // 783 obf: bootstrap.sx._frw
    method_1653!: typeof Entity.prototype.method_1653;
    // 783 obf: bootstrap.sx._fry
    method_1654!: typeof Entity.prototype.method_1654;
    // 783 obf: bootstrap.sx._frz
    method_1655!: typeof Entity.prototype.method_1655;
    // 783 obf: bootstrap.sx._fsb
    method_1656!: typeof Entity.prototype.method_1656;
    // 783 obf: bootstrap.sx._fsc
    method_1657!: typeof Entity.prototype.method_1657;
    // 783 obf: bootstrap.sx._fsd
    method_1658!: typeof Entity.prototype.method_1658;
    // 783 obf: bootstrap.sx._fsg
    method_1659!: typeof Entity.prototype.method_1659;
    // 783 obf: bootstrap.sx._fsi
    method_1660!: typeof Entity.prototype.method_1660;
    // 783 obf: bootstrap.sx._fsj
    method_1661!: typeof Entity.prototype.method_1661;
    // 783 obf: bootstrap.sx._fsk
    method_1662!: typeof Entity.prototype.method_1662;
    // 783 obf: bootstrap.sx._fsm
    method_1663!: typeof Entity.prototype.method_1663;
    // 783 obf: bootstrap.sx._je
    method_1664!: typeof Entity.prototype.method_1664;
    // 783 obf: bootstrap.sx._fso
    method_1665!: typeof Entity.prototype.method_1665;
    // 783 obf: bootstrap.sx._fsq
    method_1666!: typeof Entity.prototype.method_1666;
    // 783 obf: bootstrap.sx._fss
    method_1667!: typeof Entity.prototype.method_1667;
    // 783 obf: bootstrap.sx._fst
    method_1668!: typeof Entity.prototype.method_1668;
    // 783 obf: bootstrap.sx.node
    node!: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent!: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world!: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664!: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665!: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666!: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668!: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669!: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671!: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672!: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673!: boolean;

    // 783 obf: bootstrap.baj.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown);
    // 783 obf: bootstrap.baj.<init>
    constructor(arg0?: GraphNode, arg1?: unknown, arg2?: unknown, arg3?: typeof Water.prototype.patchData) {
        this.patchData = undefined;
        this.field_1249 = mat3_.create();
        this.field_2368 = 0;
        this.field_1250 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('943 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_884, -1);
        this.patchData = arg3;
        this.patchData.method_65();
        this.field_2368 = Date.now();
        this.field_1250[3] = -1;
        const var1 = this.patchData.method_2713();
        const var2 = AABB(
            new Float32Array([-var1.width / 2, var1.patchOrigin[1], -var1.length / 2]),
            new Float32Array([var1.width / 2, var1.patchOrigin[1] + 1, var1.length / 2])
        );
        var2.transform(mat4.method_622(var1.rotation, field_5688));
        this.method_1437(var2);
    }

    // 783 obf: bootstrap.baj._bzi
    method_2712(): unknown {
        return this.patchData;
    }

    // 783 obf: bootstrap.baj._it
    method_68(): void {
        if (this.patchData !== undefined) {
            this.patchData.method_66();
            this.patchData = undefined;
        }
    }

    // 783 obf: bootstrap.baj._ir
    method_1648(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined;
    method_1648(
        this: Water,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1649(arg0)) {
            if ((this as Water & { waterPatches: unknown }).waterPatches === null) {
                this.method_1651(false);
                return;
            }
            if (this.field_1250 !== undefined && this.field_1250[3] < 0) {
                this.field_1250[3] = (Date.now() - this.field_2368) / 1e3 - 1;
                if (this.field_1250[3] >= 0) {
                    this.field_1250 = undefined;
                }
            }
            mat4.method_610(arg1, this.field_1249);
            this.method_1647();
            this.method_1651(true);
        } else if (!this.method_1650()) {
            return;
        }

        const var1 = EffectManager.method_1055();
        if (var1!.method_707(EffectId.field_370)) {
            this.method_1653(false);
            return;
        }
        if (ReflectionManager.method_943()) {
            this.method_1653(false);
            return;
        }
        this.method_1653(true);
    }

    // 783 obf: bootstrap.baj._il
    method_1009(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        this.patchData!.method_1009(arg0, arg3, arg1, arg2, this.field_1249, this.field_1250);
    }

    // 783 obf: bootstrap.baj._io
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        this.patchData!.method_1120(arg2, arg0, arg1, this.field_1249, this.field_1250);
    }

    // 783 obf: bootstrap.baj._is
    method_1647(): void {
        this.method_1646(DrawableSortFlags.field_2288);
    }

    // 783 obf: bootstrap.baj._bzj
    method_2009(arg0: unknown, arg1: Float32Array | number[]): void {
        const var1 = this.patchData!.method_2713();
        const var2 = mat4.create();
        mat4.set(arg1, var2);
        var2[12] += var1.patchOrigin[0];
        var2[14] += var1.patchOrigin[2];
        this.patchData!.method_1120(1, arg0, var2, this.field_1249, undefined);
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
