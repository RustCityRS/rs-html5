import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';

import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Model } from '../../../graphics/runetek5/model/Model';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { HintArrowType } from '../HintArrowType';

// Candidate method: _ie = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _jd = destroy

// 855 obf: bootstrap.oi.b
const field_6793 = mat3_.create();
// 855 obf: bootstrap.oi.d
const field_6794 = vec3.create();
// 855 obf: bootstrap.oi.c
const field_6795 = vec3.create();
// 855 obf: bootstrap.oi
export class HintArrowPointer {
    // 855 obf: bootstrap.oi._hn
    field_3189: {
        field_2318: { method_2010: (arg0: unknown) => { node: unknown } };
        field_1583: { method_1150: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_129: unknown;
    };
    // 855 obf: bootstrap.oi._chb
    field_598: number;
    // 855 obf: bootstrap.oi._chc
    model$1: unknown;
    // 855 obf: bootstrap.oi._chd
    field_4041: unknown;
    // 855 obf: bootstrap.oi._che
    field_2062: { field_1638: number[] };
    // 855 obf: bootstrap.oi._chg
    field_1644: number;
    // 855 obf: bootstrap.oi._ob
    renderModel: ModelRT7 | null;
    // 855 obf: bootstrap.oi._cgv
    field_4042: { method_1335: () => number[] } | undefined;
    // 855 obf: bootstrap.oi._cgy
    field_4043: boolean;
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

    // 855 obf: bootstrap.oi.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap._ol
            field_2318: { method_2010: (arg0: unknown) => { node: unknown } };
            // 855 obf: bootstrap._cmw
            field_1583: { method_1150: (arg0: unknown) => { node: unknown } };
            // 855 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 855 obf: bootstrap._bi
            field_129: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 855 obf: bootstrap._gxm
            field_1638: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('830 ');
        }
        this.renderModel = null;
        this.field_4042 = undefined;
        this.field_4043 = false;
        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_1629, arg4);
        this.field_3189 = arg0;
        this.field_598 = arg5;
        this.model$1 = arg6;
        this.field_4041 = arg7;
        this.field_2062 = arg8;
        this.field_1644 = arg9;
        if (this.field_598 === HintArrowType.field_3666) {
            this.field_4042 = this.field_3189.field_2318.method_2010(this.field_4041).node as { method_1335: () => number[] } | undefined;
        }
        if (this.field_598 === HintArrowType.field_3668) {
            this.field_4042 = this.field_3189.field_1583.method_1150(this.field_4041).node as { method_1335: () => number[] } | undefined;
        }
    }

    // 855 obf: bootstrap.oi._chi
    method_3951(): unknown {
        return this.model$1;
    }

    // 855 obf: bootstrap.oi._it
    method_561(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_338(arg2, field_6793);
        (
            this.renderModel!.method_561 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_6793,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.method_561
        )(arg0, arg3, arg1, arg2, field_6793, undefined, false, arg4, undefined);
    }

    // 855 obf: bootstrap.oi._ja
    method_1736(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1831(arg0)) {
            if (this.renderModel === null || this.renderModel.method_986() === 0) {
                this.method_1833(false);
                return;
            }
            (
                this.method_1814() as {
                    method_1330: () => { method_3929: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .method_1330()
                .method_3929(this.method_1838(), this.renderModel.method_976(), arg1, true, true);
            this.method_1830();
            this.method_1833(true);
            const var1 = EffectManager.method_753();
            if (var1!.method_379(EffectId.field_742)) {
                this.method_1835(false);
                return;
            }
        } else if (!this.method_1832()) {
            return;
        }

        const var2 = this.method_1336().method_1335();
        if (this.field_598 === HintArrowType.field_3667) {
            if (this.field_1644 !== -1) {
                if ((this.field_1644 << 9) * (this.field_1644 << 9) < (var2[0] - this.field_2062.field_1638[0]) * (var2[0] - this.field_2062.field_1638[0]) + (var2[2] - this.field_2062.field_1638[2]) * (var2[2] - this.field_2062.field_1638[2])) {
                    this.method_1835(false);
                    return;
                }
            }
        }
        if (this.field_598 === HintArrowType.field_3666 || this.field_598 === HintArrowType.field_3668) {
            const var3 = this.field_4042!.method_1335();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1835(false);
                return;
            }
        }
        this.method_1835(true);
    }

    // 855 obf: bootstrap.oi._iu
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_338(arg1, field_6793);
        (
            this.renderModel!.method_485 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_6793,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_485
        )(arg2, arg0, arg1, field_6793, undefined, false, arg3, undefined);
    }

    // 855 obf: bootstrap.oi._chj
    method_3952(): void {
        const var1 = this.method_1336().method_1335();
        let var2 = (this.method_1020() as { method_2198: () => number }).method_2198();
        if (this.field_598 === HintArrowType.field_3667) {
            var2 += Math.atan2(this.field_2062.field_1638[0] - var1[0], this.field_2062.field_1638[2] - var1[2]);
        } else if (this.field_598 === HintArrowType.field_3666 || this.field_598 === HintArrowType.field_3668) {
            const var3 = this.field_4042!.method_1335();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                method_976: () => { getHeight: () => number };
                method_1822: (arg0: unknown) => void;
                method_343: (arg0: unknown) => void;
                method_1335: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1898: (arg0: unknown) => void }
        ).method_1898(var2);
    }

    // 855 obf: bootstrap.oi._ie
    method_1712(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_3189.js5ResourceProvider.getFile(Js5Archive.field_394, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1939() < 13) {
            var2.method_1942(MapConstants.field_1419);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_3189.field_129);
        this.renderModel.method_90();
    }

    // 855 obf: bootstrap.oi._jd
    method_93(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_91();
            this.renderModel = null;
        }
        this.method_1336().method_2192();
    }

    // 855 obf: bootstrap.oi._jc
    method_1830(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_991()) {
                var1! |= DrawableSortFlags.field_1998;
            }
            if (this.renderModel.method_992()) {
                var1! |= DrawableSortFlags.field_1996;
            }
        }
        (this.method_1829 as ((arg0: typeof var1) => void) & typeof this.method_1829)(var1);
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
