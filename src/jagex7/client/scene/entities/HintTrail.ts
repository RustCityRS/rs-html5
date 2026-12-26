import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';

import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../constants/MapConstants';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { Model } from '../../../graphics/runetek5/model/Model';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';

// Candidate method: _ia = build
// Candidate method: _il = gatherDrawCommands
// Candidate method: _it = destroy

// 783 obf: bootstrap.fj.b
const field_5683 = mat3_.create();
// 783 obf: bootstrap.fj.c
const field_5684 = vec3.create();
// 783 obf: bootstrap.fj
export class HintTrail {
    // 783 obf: bootstrap.fj._hk
    field_2814: {
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_159: unknown;
    };
    // 783 obf: bootstrap.fj._fcj
    field_3098: number;
    // 783 obf: bootstrap.fj._chg
    model$1: unknown;
    // 783 obf: bootstrap.fj._fct
    field_2851!: number;
    // 783 obf: bootstrap.fj._fcu
    field_3099!: unknown[];
    // 783 obf: bootstrap.fj._fcw
    field_3100!: unknown[];
    // 783 obf: bootstrap.fj._fck
    field_3101: number[];
    // 783 obf: bootstrap.fj._fcm
    field_3102: number[];
    // 783 obf: bootstrap.fj._fco
    field_3103: number[];
    // 783 obf: bootstrap.fj._nj
    renderModel: ModelRT7 | null;
    // 783 obf: bootstrap.fj._fcq
    field_3104: number;
    // 783 obf: bootstrap.fj._chd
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

    // 783 obf: bootstrap.fj.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 783 obf: bootstrap._bh
            field_159: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: number
    );
    // 783 obf: bootstrap.fj.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 783 obf: bootstrap._bh
            field_159: unknown;
        },
        arg1?: GraphNode,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1079 ');
        }
        this.field_3098 = 0;

        this.field_3101 = Array<number>(64);
        this.field_3102 = Array<number>(64);
        this.field_3103 = Array<number>(64);
        this.renderModel = null;
        this.field_3104 = 0;
        this.field_3105 = false;

        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_2303, arg4);
        this.field_2814 = arg0;
    }

    // 783 obf: bootstrap.fj._ia
    method_2043(): null | undefined {
        if (this.renderModel !== null) {
            return null;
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

    // 783 obf: bootstrap.fj._it
    method_68(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_66();
            this.renderModel = null;
        }
        (
            this.node as ({
                method_1287: () => { getHeight: () => number };
                method_1437: (arg0: unknown) => void;
                method_615: (arg0: unknown) => void;
                method_1432: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1446: () => void }
        ).method_1446();
    }

    // 783 obf: bootstrap.fj._ir
    method_1648(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1649(arg0)) {
            if (!this.field_3105) {
                for (let var1 = 0; var1 < this.field_3104; var1++) {
                    const var2 = this.method_2705(var1);
                    if (!var2) {
                        this.method_1651(false);
                        return;
                    }
                }
                this.field_3105 = true;
            }
            this.method_1647();
            this.method_1651(true);
        } else if (!this.method_1650()) {
            return;
        }

        if (this.renderModel === null) {
            this.method_1653(false);
            return;
        }
        const var3 = EffectManager.method_1055();
        if (var3!.method_707(EffectId.field_370)) {
            this.method_1653(false);
            return;
        }
        if (ReflectionManager.method_943()) {
            this.method_1653(false);
            return;
        }
        this.method_1653(true);
    }

    // 783 obf: bootstrap.fj._il
    method_1009(arg0: unknown, arg1: unknown, arg2: number[], arg3: unknown, arg4: unknown): void {
        for (let var1 = 0; var1 < this.field_3104; var1++) {
            arg2[12] = this.field_3101[var1];
            arg2[13] = this.field_3103[var1];
            arg2[14] = this.field_3102[var1];
            const var2 = mat4.create(arg2);
            (
                this.renderModel!.method_1009 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg3,
                    arg2: typeof arg1,
                    arg3_2: typeof var2,
                    arg4_2: typeof field_5683,
                    arg5: undefined,
                    arg6: boolean,
                    arg7: typeof arg4,
                    arg8: undefined
                ) => void) &
                    typeof ModelRT7.prototype.method_1009
            )(arg0, arg3, arg1, var2, field_5683, undefined, false, arg4, undefined);
        }
    }

    // 783 obf: bootstrap.fj._io
    mainDraw(arg0: unknown, arg1: number[], arg2: unknown, arg3: unknown): void {
        for (let var1 = 0; var1 < this.field_3104; var1++) {
            arg1[12] = this.field_3101[var1];
            arg1[13] = this.field_3103[var1];
            arg1[14] = this.field_3102[var1];
            (
                this.renderModel!.method_1120 as ((
                    arg0_2: typeof arg2,
                    arg1_2: typeof arg0,
                    arg2_2: typeof arg1,
                    arg3_2: typeof field_5683,
                    arg4: undefined,
                    arg5: boolean,
                    arg6: typeof arg3,
                    arg7: undefined
                ) => boolean | undefined) &
                    typeof ModelRT7.prototype.method_1120
            )(arg2, arg0, arg1, field_5683, undefined, false, arg3, undefined);
        }
    }

    // 783 obf: bootstrap.fj._is
    method_1647(): void {
        this.method_1646(DrawableSortFlags.field_2287);
    }

    // 783 obf: bootstrap.fj._fcs
    method_2704(arg0: unknown, arg1: number, arg2: unknown[], arg3: unknown[]): void {
        this.field_3101 = new Array<number>();
        this.field_3102 = new Array<number>();
        if (this.model$1 !== arg0) {
            this.renderModel = null;
        }
        this.model$1 = arg0;
        this.field_2851 = arg1;
        this.field_3099 = arg2;
        this.field_3100 = arg3;
        let var1 = new (CoordGrid as (new (arg0: number, arg1: number | undefined, arg2: unknown) => CoordGrid) & typeof CoordGrid)(
            this.method_1628(),
            this.field_3099[0] as number | undefined,
            this.field_3100[0]
        );
        this.field_3104 = 0;
        this.field_3105 = true;
        for (let var2 = 0; var2 < this.field_2851; var2++) {
            const var3 = new (CoordGrid as (new (arg0: number, arg1: number | undefined, arg2: unknown) => CoordGrid) & typeof CoordGrid)(
                this.method_1628(),
                this.field_3099[var2] as number | undefined,
                this.field_3100[var2]
            );
            while (var1.x !== var3.x || var1.field_1784 !== var3.field_1784) {
                if (var1.x < var3.x) {
                    var1.x++;
                } else if (var1.x > var3.x) {
                    var1.x--;
                }

                if (var1.field_1784 < var3.field_1784) {
                    var1.field_1784++;
                } else if (var1.field_1784 > var3.field_1784) {
                    var1.field_1784--;
                }

                this.field_3101[this.field_3104] = var1.x * MapConstants.field_1586 + MapConstants.field_1586 / 2;
                this.field_3102[this.field_3104] = var1.field_1784 * MapConstants.field_1586 + MapConstants.field_1586 / 2;
                this.method_2705(this.field_3104);
                this.field_3104++;
            }
            var1 = var3;
        }
    }

    // 783 obf: bootstrap.fj._fcy
    method_2705(arg0: number): boolean {
        let var1 = this.method_1628();
        const var2 = (this.method_1632() as { method_1669: () => unknown }).method_1669();
        if ((var2 as { method_1670: (arg0: number, arg1: number) => unknown }).method_1670(this.field_3101[arg0] >> MapConstants.field_1588, this.field_3102[arg0] >> MapConstants.field_1588)) {
            var1++;
        }
        const var3 = this.world!.method_1671().method_1672(var1, this.field_3101[arg0], this.field_3102[arg0], true, true);
        if (var3 === -1) {
            this.field_3105 = false;
        } else {
            this.field_3103[arg0] = var3;
        }
        return var3 !== -1;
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
