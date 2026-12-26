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
// Candidate method: _jd = gatherDrawCommands
// Candidate method: _jk = destroy

// 822 obf: bootstrap.vv.b
const field_5907 = mat3_.create();
// 822 obf: bootstrap.vv.d
const field_5908 = vec3.create();
// 822 obf: bootstrap.vv.c
const field_5909 = vec3.create();
// 822 obf: bootstrap.vv
export class HintArrowPointer {
    // 822 obf: bootstrap.vv._hn
    field_1611: {
        field_1591: { method_1617: (arg0: unknown) => { node: unknown } };
        field_1592: { method_1608: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_236: unknown;
    };
    // 822 obf: bootstrap.vv._chf
    field_1301: number;
    // 822 obf: bootstrap.vv._chh
    model$1: unknown;
    // 822 obf: bootstrap.vv._chj
    field_3085: unknown;
    // 822 obf: bootstrap.vv._chk
    field_1520: { field_1460: number[] };
    // 822 obf: bootstrap.vv._chl
    field_1334: number;
    // 822 obf: bootstrap.vv._nk
    renderModel: ModelRT7 | null;
    // 822 obf: bootstrap.vv._chd
    field_3086: { method_1671: () => number[] } | undefined;
    // 822 obf: bootstrap.vv._che
    field_3087: boolean;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: () => GraphNode;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._jr
    method_1666!: typeof Entity.prototype.method_1666;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._cue
    world!: {
        method_1672: () => { method_1673: (arg0: number, arg1: number) => boolean };
        method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.vv.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap._oe
            field_1591: { method_1617: (arg0: unknown) => { node: unknown } };
            // 822 obf: bootstrap._cnc
            field_1592: { method_1608: (arg0: unknown) => { node: unknown } };
            // 822 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 822 obf: bootstrap._bi
            field_236: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 822 obf: bootstrap._gxd
            field_1460: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('781 ');
        }
        this.renderModel = null;
        this.field_3086 = undefined;
        this.field_3087 = false;
        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_1604, arg4);
        this.field_1611 = arg0;
        this.field_1301 = arg5;
        this.model$1 = arg6;
        this.field_3085 = arg7;
        this.field_1520 = arg8;
        this.field_1334 = arg9;
        if (this.field_1301 === HintArrowType.field_3082) {
            this.field_3086 = this.field_1611.field_1591.method_1617(this.field_3085).node as { method_1671: () => number[] } | undefined;
        }
        if (this.field_1301 === HintArrowType.field_3084) {
            this.field_3086 = this.field_1611.field_1592.method_1608(this.field_3085).node as { method_1671: () => number[] } | undefined;
        }
    }

    // 822 obf: bootstrap.vv._chn
    method_2646(): unknown {
        return this.model$1;
    }

    // 822 obf: bootstrap.vv._jd
    method_334(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_246(arg2, field_5907);
        (
            this.renderModel!.method_334 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_5907,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.method_334
        )(arg0, arg3, arg1, arg2, field_5907, undefined, false, arg4, undefined);
    }

    // 822 obf: bootstrap.vv._jh
    method_1178(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1651(arg0)) {
            if (this.renderModel === null || this.renderModel.method_949() === 0) {
                this.method_1653(false);
                return;
            }
            (
                this.method_1634() as {
                    method_1674: () => { method_2493: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .method_1674()
                .method_2493(this.method_1658(), this.renderModel.method_939(), arg1, true, true);
            this.method_1650();
            this.method_1653(true);
            const var1 = EffectManager.getEffectState();
            if (var1!.method_285(EffectId.field_384)) {
                this.method_1655(false);
                return;
            }
        } else if (!this.method_1652()) {
            return;
        }

        const var2 = this.method_1355().method_1671();
        if (this.field_1301 === HintArrowType.field_3083) {
            if (this.field_1334 !== -1) {
                if ((this.field_1334 << 9) * (this.field_1334 << 9) < (var2[0] - this.field_1520.field_1460[0]) * (var2[0] - this.field_1520.field_1460[0]) + (var2[2] - this.field_1520.field_1460[2]) * (var2[2] - this.field_1520.field_1460[2])) {
                    this.method_1655(false);
                    return;
                }
            }
        }
        if (this.field_1301 === HintArrowType.field_3082 || this.field_1301 === HintArrowType.field_3084) {
            const var3 = this.field_3086!.method_1671();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1655(false);
                return;
            }
        }
        this.method_1655(true);
    }

    // 822 obf: bootstrap.vv._jf
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_246(arg1, field_5907);
        (
            this.renderModel!.method_601 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_5907,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_601
        )(arg2, arg0, arg1, field_5907, undefined, false, arg3, undefined);
    }

    // 822 obf: bootstrap.vv._chp
    method_2647(): void {
        const var1 = this.method_1355().method_1671();
        let var2 = (this.method_1145() as { method_1879: () => number }).method_1879();
        if (this.field_1301 === HintArrowType.field_3083) {
            var2 += Math.atan2(this.field_1520.field_1460[0] - var1[0], this.field_1520.field_1460[2] - var1[2]);
        } else if (this.field_1301 === HintArrowType.field_3082 || this.field_1301 === HintArrowType.field_3084) {
            const var3 = this.field_3086!.method_1671();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                method_939: () => { getHeight: () => number };
                method_1642: (arg0: unknown) => void;
                method_251: (arg0: unknown) => void;
                method_1671: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1878: (arg0: unknown) => void }
        ).method_1878(var2);
    }

    // 822 obf: bootstrap.vv._ih
    method_1529(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_1611.js5ResourceProvider.getFile(Js5Archive.field_568, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1093() < 13) {
            var2.method_1100(MapConstants.field_1134);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_1611.field_236);
        this.renderModel.method_155();
    }

    // 822 obf: bootstrap.vv._jk
    method_150(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_156();
            this.renderModel = null;
        }
        this.method_1355().method_1816();
    }

    // 822 obf: bootstrap.vv._ji
    method_1650(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_954()) {
                var1! |= DrawableSortFlags.field_1501;
            }
            if (this.renderModel.method_955()) {
                var1! |= DrawableSortFlags.field_1499;
            }
        }
        (this.method_1649 as ((arg0: typeof var1) => void) & typeof this.method_1649)(var1);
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
