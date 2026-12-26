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

// Candidate method: _it = gatherDrawCommands

// 831 obf: bootstrap.ye.c
const field_5995 = new Float32Array(3);
// 831 obf: bootstrap.ye.b
const field_5996 = [0, 0, 0];
// 831 obf: bootstrap.ye.a
const field_5997 = [0, 1, 0];
// 831 obf: bootstrap.ye
export class Water {
    // 831 obf: bootstrap.ye._cal
    patchData:
        | {
              method_417: () => void;
              method_2578: () => { width: number; patchOrigin: number[]; length: number; rotation: Float32Array | number[] };
              method_418: () => void;
              method_569: (
                  arg0: unknown,
                  arg1: unknown,
                  arg2: unknown,
                  arg3: unknown,
                  arg4: Float32Array,
                  arg5: Float32Array | undefined
              ) => void;
              method_844: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void;
          }
        | undefined;
    // 831 obf: bootstrap.ye._bro
    field_1433: Float32Array;
    // 831 obf: bootstrap.ye._cam
    field_3057: number;
    // 831 obf: bootstrap.ye._brp
    field_1353: Float32Array | undefined;
    // 831 obf: bootstrap.on._fwu
    method_1290!: () => GraphNode;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fxc
    method_1637!: typeof Entity.prototype.method_1637;
    // 831 obf: bootstrap.on._fxd
    method_1638!: typeof Entity.prototype.method_1638;
    // 831 obf: bootstrap.on._fxf
    method_1639!: typeof Entity.prototype.method_1639;
    // 831 obf: bootstrap.on._fxg
    method_1640!: typeof Entity.prototype.method_1640;
    // 831 obf: bootstrap.on._fxh
    method_1641!: typeof Entity.prototype.method_1641;
    // 831 obf: bootstrap.on._fxi
    method_1642!: typeof Entity.prototype.method_1642;
    // 831 obf: bootstrap.on._fxk
    method_1643!: typeof Entity.prototype.method_1643;
    // 831 obf: bootstrap.on._fxm
    method_1644!: typeof Entity.prototype.method_1644;
    // 831 obf: bootstrap.on._fxo
    method_1645!: typeof Entity.prototype.method_1645;
    // 831 obf: bootstrap.on._fxp
    method_1646!: typeof Entity.prototype.method_1646;
    // 831 obf: bootstrap.on._fxr
    method_1647!: typeof Entity.prototype.method_1647;
    // 831 obf: bootstrap.on._fxt
    method_1648!: typeof Entity.prototype.method_1648;
    // 831 obf: bootstrap.on._fxu
    method_1024!: typeof Entity.prototype.method_1024;
    // 831 obf: bootstrap.on._fxv
    method_1649!: typeof Entity.prototype.method_1649;
    // 831 obf: bootstrap.on._fxx
    method_1635!: typeof Entity.prototype.method_1635;
    // 831 obf: bootstrap.on._fxy
    method_1650!: typeof Entity.prototype.method_1650;
    // 831 obf: bootstrap.on._fxz
    method_1651!: typeof Entity.prototype.method_1651;
    // 831 obf: bootstrap.on._fya
    method_1652!: typeof Entity.prototype.method_1652;
    // 831 obf: bootstrap.on._fyb
    method_1653!: typeof Entity.prototype.method_1653;
    // 831 obf: bootstrap.on._fyd
    method_1654!: typeof Entity.prototype.method_1654;
    // 831 obf: bootstrap.on._bdx
    method_942!: typeof Entity.prototype.method_942;
    // 831 obf: bootstrap.on.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 831 obf: bootstrap.on._fyf
    method_1655!: typeof Entity.prototype.method_1655;
    // 831 obf: bootstrap.on._fyh
    method_1656!: typeof Entity.prototype.method_1656;
    // 831 obf: bootstrap.on._fyi
    method_1658!: typeof Entity.prototype.method_1658;
    // 831 obf: bootstrap.on._fyl
    method_1659!: typeof Entity.prototype.method_1659;
    // 831 obf: bootstrap.on._fym
    method_1660!: typeof Entity.prototype.method_1660;
    // 831 obf: bootstrap.on._fyo
    method_1661!: typeof Entity.prototype.method_1661;
    // 831 obf: bootstrap.on._fyq
    method_1662!: typeof Entity.prototype.method_1662;
    // 831 obf: bootstrap.on._fys
    method_1663!: typeof Entity.prototype.method_1663;
    // 831 obf: bootstrap.on._fyu
    method_1664!: typeof Entity.prototype.method_1664;
    // 831 obf: bootstrap.on._fyw
    method_1665!: typeof Entity.prototype.method_1665;
    // 831 obf: bootstrap.on._fyy
    method_1666!: typeof Entity.prototype.method_1666;
    // 831 obf: bootstrap.on._fza
    method_1667!: typeof Entity.prototype.method_1667;
    // 831 obf: bootstrap.on._fzd
    method_1668!: typeof Entity.prototype.method_1668;
    // 831 obf: bootstrap.on._fze
    method_1669!: typeof Entity.prototype.method_1669;
    // 831 obf: bootstrap.on._fzf
    method_1670!: typeof Entity.prototype.method_1670;
    // 831 obf: bootstrap.on._fzh
    method_1671!: typeof Entity.prototype.method_1671;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._fzl
    method_1674!: typeof Entity.prototype.method_1674;
    // 831 obf: bootstrap.on._fzn
    method_1675!: typeof Entity.prototype.method_1675;
    // 831 obf: bootstrap.on._fzq
    method_1676!: typeof Entity.prototype.method_1676;
    // 831 obf: bootstrap.on._fzs
    method_1677!: typeof Entity.prototype.method_1677;
    // 831 obf: bootstrap.on.node
    node!: {
        method_1024: () => { getHeight: () => number };
        method_1649: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_375: (arg0: unknown) => void;
        method_1678: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 831 obf: bootstrap.on.parent
    parent!: { method_1648: unknown } | null;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
    // 831 obf: bootstrap.on._cut
    world!: {
        method_1679: () => { method_1680: (arg0: number, arg1: number) => boolean };
        method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 831 obf: bootstrap.on._fwg
    field_2161!: number;
    // 831 obf: bootstrap.on._fwi
    field_2162!: number;
    // 831 obf: bootstrap.on._fwj
    field_2163!: boolean;
    // 831 obf: bootstrap.on._fwk
    field_2164: unknown;
    // 831 obf: bootstrap.on._fwl
    field_2165!: boolean;
    // 831 obf: bootstrap.on._fwn
    field_2166!: number;
    // 831 obf: bootstrap.on._fyk
    field_2167: unknown;
    // 831 obf: bootstrap.on._fwp
    field_2168!: boolean;
    // 831 obf: bootstrap.on._fwq
    field_2169!: boolean;
    // 831 obf: bootstrap.on._fws
    field_2170!: boolean;

    // 831 obf: bootstrap.ye.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown);
    // 831 obf: bootstrap.ye.<init>
    constructor(arg0?: GraphNode, arg1?: unknown, arg2?: unknown, arg3?: typeof Water.prototype.patchData) {
        this.patchData = undefined;
        this.field_1433 = mat3_.create();
        this.field_3057 = 0;
        this.field_1353 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('39 ');
        }

        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_978, -1);
        this.patchData = arg3;
        this.patchData.method_417();
        this.field_3057 = Date.now();
        this.field_1353[3] = -1;
        const var1 = this.patchData.method_2578();
        const var2 = AABB(
            new Float32Array([-var1.width / 2, var1.patchOrigin[1], -var1.length / 2]),
            new Float32Array([var1.width / 2, var1.patchOrigin[1] + 1, var1.length / 2])
        );
        var2.transform(mat4.method_382(var1.rotation, field_5996));
        this.method_1649(var2);
    }

    // 831 obf: bootstrap.ye._cao
    method_2589(): unknown {
        return this.patchData;
    }

    // 831 obf: bootstrap.ye._je
    method_420(): void {
        if (this.patchData !== undefined) {
            this.patchData.method_418();
            this.patchData = undefined;
        }
    }

    // 831 obf: bootstrap.ye._ja
    method_1369(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined;
    method_1369(
        this: Water,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1658(arg0)) {
            if ((this as Water & { waterPatches: unknown }).waterPatches === null) {
                this.method_1660(false);
                return;
            }
            if (this.field_1353 !== undefined && this.field_1353[3] < 0) {
                this.field_1353[3] = (Date.now() - this.field_3057) / 1e3 - 1;
                if (this.field_1353[3] >= 0) {
                    this.field_1353 = undefined;
                }
            }
            mat4.method_370(arg1, this.field_1433);
            this.method_1657();
            this.method_1660(true);
        } else if (!this.method_1659()) {
            return;
        }

        const var1 = EffectManager.method_758();
        if (var1!.method_356(EffectId.field_645)) {
            this.method_1662(false);
            return;
        }
        if (ReflectionManager.method_914()) {
            this.method_1662(false);
            return;
        }
        this.method_1662(true);
    }

    // 831 obf: bootstrap.ye._it
    method_569(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        this.patchData!.method_569(arg0, arg3, arg1, arg2, this.field_1433, this.field_1353);
    }

    // 831 obf: bootstrap.ye._iv
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        this.patchData!.method_844(arg2, arg0, arg1, this.field_1433, this.field_1353);
    }

    // 831 obf: bootstrap.ye._jc
    method_1657(): void {
        this.method_1656(DrawableSortFlags.field_1832);
    }

    // 831 obf: bootstrap.ye._cap
    method_2590(arg0: unknown, arg1: Float32Array | number[]): void {
        const var1 = this.patchData!.method_2578();
        const var2 = mat4.create();
        mat4.set(arg1, var2);
        var2[12] += var1.patchOrigin[0];
        var2[14] += var1.patchOrigin[2];
        this.patchData!.method_844(1, arg0, var2, this.field_1433, undefined);
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
