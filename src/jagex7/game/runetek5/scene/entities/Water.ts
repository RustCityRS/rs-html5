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

// 855 obf: bootstrap.bvl.c
const field_5842 = new Float32Array(3);
// 855 obf: bootstrap.bvl.b
const field_5843 = [0, 0, 0];
// 855 obf: bootstrap.bvl.a
const field_5844 = [0, 1, 0];
// 855 obf: bootstrap.bvl
export class Water {
    // 855 obf: bootstrap.bvl._bze
    patchData:
        | {
              method_90: () => void;
              method_2521: () => { width: number; patchOrigin: number[]; length: number; rotation: Float32Array | number[] };
              method_91: () => void;
              method_561: (
                  arg0: unknown,
                  arg1: unknown,
                  arg2: unknown,
                  arg3: unknown,
                  arg4: Float32Array,
                  arg5: Float32Array | undefined
              ) => void;
              method_485: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: Float32Array, arg4: Float32Array | undefined) => void;
          }
        | undefined;
    // 855 obf: bootstrap.bvl._bqs
    field_1026: Float32Array;
    // 855 obf: bootstrap.bvl._bzf
    field_2132: number;
    // 855 obf: bootstrap.bvl._bqu
    field_892: Float32Array | undefined;
    // 855 obf: bootstrap.qa._fue
    method_1336!: () => GraphNode;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ckf
    world!: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => boolean };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.bvl.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown);
    // 855 obf: bootstrap.bvl.<init>
    constructor(arg0?: GraphNode, arg1?: unknown, arg2?: unknown, arg3?: typeof Water.prototype.patchData) {
        this.patchData = undefined;
        this.field_1026 = mat3_.create();
        this.field_2132 = 0;
        this.field_892 = new Float32Array(4);
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('825 ');
        }

        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_701, -1);
        this.patchData = arg3;
        this.patchData.method_90();
        this.field_2132 = Date.now();
        this.field_892[3] = -1;
        const var1 = this.patchData.method_2521();
        const var2 = AABB(
            new Float32Array([-var1.width / 2, var1.patchOrigin[1], -var1.length / 2]),
            new Float32Array([var1.width / 2, var1.patchOrigin[1] + 1, var1.length / 2])
        );
        var2.transform(mat4.method_350(var1.rotation, field_5843));
        this.method_1822(var2);
    }

    // 855 obf: bootstrap.bvl._bzg
    method_2551(): unknown {
        return this.patchData;
    }

    // 855 obf: bootstrap.bvl._jd
    method_93(): void {
        if (this.patchData !== undefined) {
            this.patchData.method_91();
            this.patchData = undefined;
        }
    }

    // 855 obf: bootstrap.bvl._ja
    method_1736(
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined;
    method_1736(
        this: Water,
        arg0: unknown,
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: unknown
    ): void | undefined {
        if (this.method_1831(arg0)) {
            if ((this as Water & { waterPatches: unknown }).waterPatches === null) {
                this.method_1833(false);
                return;
            }
            if (this.field_892 !== undefined && this.field_892[3] < 0) {
                this.field_892[3] = (Date.now() - this.field_2132) / 1e3 - 1;
                if (this.field_892[3] >= 0) {
                    this.field_892 = undefined;
                }
            }
            mat4.method_338(arg1, this.field_1026);
            this.method_1830();
            this.method_1833(true);
        } else if (!this.method_1832()) {
            return;
        }

        const var1 = EffectManager.method_753();
        if (var1!.method_379(EffectId.field_742)) {
            this.method_1835(false);
            return;
        }
        if (ReflectionManager.method_910()) {
            this.method_1835(false);
            return;
        }
        this.method_1835(true);
    }

    // 855 obf: bootstrap.bvl._it
    method_561(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        this.patchData!.method_561(arg0, arg3, arg1, arg2, this.field_1026, this.field_892);
    }

    // 855 obf: bootstrap.bvl._iu
    mainDraw(arg0: unknown, arg1: unknown, arg2: unknown, arg3?: unknown): void {
        this.patchData!.method_485(arg2, arg0, arg1, this.field_1026, this.field_892);
    }

    // 855 obf: bootstrap.bvl._jc
    method_1830(): void {
        this.method_1829(DrawableSortFlags.field_1997);
    }

    // 855 obf: bootstrap.bvl._bzi
    method_1865(arg0: unknown, arg1: Float32Array | number[]): void {
        const var1 = this.patchData!.method_2521();
        const var2 = mat4.create();
        mat4.set(arg1, var2);
        var2[12] += var1.patchOrigin[0];
        var2[14] += var1.patchOrigin[2];
        this.patchData!.method_485(1, arg0, var2, this.field_1026, undefined);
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
