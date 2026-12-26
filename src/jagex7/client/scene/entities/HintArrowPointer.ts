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

// Candidate method: _ih = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.fp.a
const field_6398 = mat3_.create();
// 831 obf: bootstrap.fp.d
const field_6399 = vec3.create();
// 831 obf: bootstrap.fp.c
const field_6400 = vec3.create();
// 831 obf: bootstrap.fp
export class HintArrowPointer {
    // 831 obf: bootstrap.fp._hn
    field_2118: {
        field_2177: { method_1699: (arg0: unknown) => { node: unknown } };
        field_2178: { method_1690: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_936: unknown;
    };
    // 831 obf: bootstrap.fp._cid
    field_371: number;
    // 831 obf: bootstrap.fp._cif
    model$1: unknown;
    // 831 obf: bootstrap.fp._cih
    field_3376: unknown;
    // 831 obf: bootstrap.fp._cij
    field_1990: { field_1920: number[] };
    // 831 obf: bootstrap.fp._cil
    field_1571: number;
    // 831 obf: bootstrap.fp._oe
    renderModel: ModelRT7 | null;
    // 831 obf: bootstrap.fp._cia
    field_4038: { method_1678: () => number[] } | undefined;
    // 831 obf: bootstrap.fp._cic
    field_3377: boolean;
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

    // 831 obf: bootstrap.fp.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._om
            field_2177: { method_1699: (arg0: unknown) => { node: unknown } };
            // 831 obf: bootstrap._cnv
            field_2178: { method_1690: (arg0: unknown) => { node: unknown } };
            // 831 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 831 obf: bootstrap._bh
            field_936: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 831 obf: bootstrap._gzb
            field_1920: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('44 ');
        }
        this.renderModel = null;
        this.field_4038 = undefined;
        this.field_3377 = false;
        BrowserRuntime.method_36(this, Entity, arg1, arg2, arg3, EntityType.field_2088, arg4);
        this.field_2118 = arg0;
        this.field_371 = arg5;
        this.model$1 = arg6;
        this.field_3376 = arg7;
        this.field_1990 = arg8;
        this.field_1571 = arg9;
        if (this.field_371 === HintArrowType.field_3371) {
            this.field_4038 = this.field_2118.field_2177.method_1699(this.field_3376).node as { method_1678: () => number[] } | undefined;
        }
        if (this.field_371 === HintArrowType.field_3373) {
            this.field_4038 = this.field_2118.field_2178.method_1690(this.field_3376).node as { method_1678: () => number[] } | undefined;
        }
    }

    // 831 obf: bootstrap.fp._cin
    method_3579(): unknown {
        return this.model$1;
    }

    // 831 obf: bootstrap.fp._it
    method_569(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_370(arg2, field_6398);
        (
            this.renderModel!.method_569 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_6398,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.method_569
        )(arg0, arg3, arg1, arg2, field_6398, undefined, false, arg4, undefined);
    }

    // 831 obf: bootstrap.fp._ja
    method_1369(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1658(arg0)) {
            if (this.renderModel === null || this.renderModel.method_1034() === 0) {
                this.method_1660(false);
                return;
            }
            (
                this.method_1641() as {
                    method_1681: () => { method_2483: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .method_1681()
                .method_2483(this.method_1665(), this.renderModel.method_1024(), arg1, true, true);
            this.method_1657();
            this.method_1660(true);
            const var1 = EffectManager.method_758();
            if (var1!.method_356(EffectId.field_645)) {
                this.method_1662(false);
                return;
            }
        } else if (!this.method_1659()) {
            return;
        }

        const var2 = this.method_1290().method_1678();
        if (this.field_371 === HintArrowType.field_3372) {
            if (this.field_1571 !== -1) {
                if ((this.field_1571 << 9) * (this.field_1571 << 9) < (var2[0] - this.field_1990.field_1920[0]) * (var2[0] - this.field_1990.field_1920[0]) + (var2[2] - this.field_1990.field_1920[2]) * (var2[2] - this.field_1990.field_1920[2])) {
                    this.method_1662(false);
                    return;
                }
            }
        }
        if (this.field_371 === HintArrowType.field_3371 || this.field_371 === HintArrowType.field_3373) {
            const var3 = this.field_4038!.method_1678();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1662(false);
                return;
            }
        }
        this.method_1662(true);
    }

    // 831 obf: bootstrap.fp._iv
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_370(arg1, field_6398);
        (
            this.renderModel!.method_844 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_6398,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_844
        )(arg2, arg0, arg1, field_6398, undefined, false, arg3, undefined);
    }

    // 831 obf: bootstrap.fp._cio
    method_3560(): void {
        const var1 = this.method_1290().method_1678();
        let var2 = (this.method_645() as { method_1893: () => number }).method_1893();
        if (this.field_371 === HintArrowType.field_3372) {
            var2 += Math.atan2(this.field_1990.field_1920[0] - var1[0], this.field_1990.field_1920[2] - var1[2]);
        } else if (this.field_371 === HintArrowType.field_3371 || this.field_371 === HintArrowType.field_3373) {
            const var3 = this.field_4038!.method_1678();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                method_1024: () => { getHeight: () => number };
                method_1649: (arg0: unknown) => void;
                method_375: (arg0: unknown) => void;
                method_1678: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1892: (arg0: unknown) => void }
        ).method_1892(var2);
    }

    // 831 obf: bootstrap.fp._ih
    method_1507(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_2118.js5ResourceProvider.getFile(Js5Archive.field_1063, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1573() < 13) {
            var2.method_1576(MapConstants.field_913);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_2118.field_936);
        this.renderModel.method_417();
    }

    // 831 obf: bootstrap.fp._je
    method_420(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_418();
            this.renderModel = null;
        }
        this.method_1290().method_1817();
    }

    // 831 obf: bootstrap.fp._jc
    method_1657(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_1039()) {
                var1! |= DrawableSortFlags.field_1833;
            }
            if (this.renderModel.method_1040()) {
                var1! |= DrawableSortFlags.field_1831;
            }
        }
        (this.method_1656 as ((arg0: typeof var1) => void) & typeof this.method_1656)(var1);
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
