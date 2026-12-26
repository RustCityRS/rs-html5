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

// Candidate method: _ia = build
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.bje.b
const field_6670 = mat3_.create();
// 783 obf: bootstrap.bje.d
const field_6671 = vec3.create();
// 783 obf: bootstrap.bje.c
const field_6672 = vec3.create();
// 783 obf: bootstrap.bje
export class HintArrowPointer {
    // 783 obf: bootstrap.bje._hk
    field_2814: {
        field_2701: { method_2343: (arg0: unknown) => { node: unknown } };
        field_2702: { method_1748: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_159: unknown;
    };
    // 783 obf: bootstrap.bje._chf
    field_559: number;
    // 783 obf: bootstrap.bje._chg
    model$1: unknown;
    // 783 obf: bootstrap.bje._chi
    field_3950: unknown;
    // 783 obf: bootstrap.bje._chj
    field_1785: { field_1452: number[] };
    // 783 obf: bootstrap.bje._chl
    field_934: number;
    // 783 obf: bootstrap.bje._nj
    renderModel: ModelRT7 | null;
    // 783 obf: bootstrap.bje._chb
    field_4097: { method_1432: () => number[] } | undefined;
    // 783 obf: bootstrap.bje._chd
    field_3105: boolean;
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

    // 783 obf: bootstrap.bje.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._od
            field_2701: { method_2343: (arg0: unknown) => { node: unknown } };
            // 783 obf: bootstrap._clx
            field_2702: { method_1748: (arg0: unknown) => { node: unknown } };
            // 783 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 783 obf: bootstrap._bh
            field_159: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 783 obf: bootstrap._gqk
            field_1452: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('948 ');
        }
        this.renderModel = null;
        this.field_4097 = undefined;
        this.field_3105 = false;
        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_2302, arg4);
        this.field_2814 = arg0;
        this.field_559 = arg5;
        this.model$1 = arg6;
        this.field_3950 = arg7;
        this.field_1785 = arg8;
        this.field_934 = arg9;
        if (this.field_559 === HintArrowType.field_3506) {
            this.field_4097 = this.field_2814.field_2701.method_2343(this.field_3950).node as { method_1432: () => number[] } | undefined;
        }
        if (this.field_559 === HintArrowType.field_3508) {
            this.field_4097 = this.field_2814.field_2702.method_1748(this.field_3950).node as { method_1432: () => number[] } | undefined;
        }
    }

    // 783 obf: bootstrap.bje._chn
    method_3869(): unknown {
        return this.model$1;
    }

    // 783 obf: bootstrap.bje._il
    method_1009(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_610(arg2, field_6670);
        (
            this.renderModel!.method_1009 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_6670,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.method_1009
        )(arg0, arg3, arg1, arg2, field_6670, undefined, false, arg4, undefined);
    }

    // 783 obf: bootstrap.bje._ir
    method_1648(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1649(arg0)) {
            if (this.renderModel === null || this.renderModel.method_1297() === 0) {
                this.method_1651(false);
                return;
            }
            (
                this.method_1632() as {
                    method_1671: () => { method_3641: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .method_1671()
                .method_3641(this.method_1656(), this.renderModel.method_1287(), arg1, true, true);
            this.method_1647();
            this.method_1651(true);
            const var1 = EffectManager.method_1055();
            if (var1!.method_707(EffectId.field_370)) {
                this.method_1653(false);
                return;
            }
        } else if (!this.method_1650()) {
            return;
        }

        const var2 = this.method_1337().method_1432();
        if (this.field_559 === HintArrowType.field_3507) {
            if (this.field_934 !== -1) {
                if ((this.field_934 << 9) * (this.field_934 << 9) < (var2[0] - this.field_1785.field_1452[0]) * (var2[0] - this.field_1785.field_1452[0]) + (var2[2] - this.field_1785.field_1452[2]) * (var2[2] - this.field_1785.field_1452[2])) {
                    this.method_1653(false);
                    return;
                }
            }
        }
        if (this.field_559 === HintArrowType.field_3506 || this.field_559 === HintArrowType.field_3508) {
            const var3 = this.field_4097!.method_1432();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1653(false);
                return;
            }
        }
        this.method_1653(true);
    }

    // 783 obf: bootstrap.bje._io
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_610(arg1, field_6670);
        (
            this.renderModel!.method_1120 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_6670,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_1120
        )(arg2, arg0, arg1, field_6670, undefined, false, arg3, undefined);
    }

    // 783 obf: bootstrap.bje._cho
    method_3446(): void {
        const var1 = this.method_1337().method_1432();
        let var2 = (this.method_1458() as { method_1454: () => number }).method_1454();
        if (this.field_559 === HintArrowType.field_3507) {
            var2 += Math.atan2(this.field_1785.field_1452[0] - var1[0], this.field_1785.field_1452[2] - var1[2]);
        } else if (this.field_559 === HintArrowType.field_3506 || this.field_559 === HintArrowType.field_3508) {
            const var3 = this.field_4097!.method_1432();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                method_1287: () => { getHeight: () => number };
                method_1437: (arg0: unknown) => void;
                method_615: (arg0: unknown) => void;
                method_1432: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1453: (arg0: unknown) => void }
        ).method_1453(var2);
    }

    // 783 obf: bootstrap.bje._ia
    method_2043(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_2814.js5ResourceProvider.getFile(Js5Archive.field_996, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1819() < 13) {
            var2.method_1823(MapConstants.field_1587);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_2814.field_159);
        this.renderModel.method_65();
    }

    // 783 obf: bootstrap.bje._it
    method_68(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_66();
            this.renderModel = null;
        }
        this.method_1337().method_1446();
    }

    // 783 obf: bootstrap.bje._is
    method_1647(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_1302()) {
                var1! |= DrawableSortFlags.field_2289;
            }
            if (this.renderModel.method_1303()) {
                var1! |= DrawableSortFlags.field_2287;
            }
        }
        (this.method_1646 as ((arg0: typeof var1) => void) & typeof this.method_1646)(var1);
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
