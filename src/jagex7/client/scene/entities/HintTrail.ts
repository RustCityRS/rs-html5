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

// Candidate method: _ih = build
// Candidate method: _it = gatherDrawCommands
// Candidate method: _je = destroy

// 831 obf: bootstrap.bcy.a
const field_6777 = mat3_.create();
// 831 obf: bootstrap.bcy.c
const field_6778 = vec3.create();
// 831 obf: bootstrap.bcy
export class HintTrail {
    // 831 obf: bootstrap.bcy._hn
    field_2118: {
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_936: unknown;
    };
    // 831 obf: bootstrap.bcy._fii
    field_4212: number;
    // 831 obf: bootstrap.bcy._cif
    model$1: unknown;
    // 831 obf: bootstrap.bcy._fip
    field_2268!: number;
    // 831 obf: bootstrap.bcy._fiq
    field_4213!: number[];
    // 831 obf: bootstrap.bcy._fir
    field_4214!: number[];
    // 831 obf: bootstrap.bcy._fij
    field_4215: number[];
    // 831 obf: bootstrap.bcy._fil
    field_4216: number[];
    // 831 obf: bootstrap.bcy._fim
    field_4217: number[];
    // 831 obf: bootstrap.bcy._oe
    renderModel: ModelRT7 | null;
    // 831 obf: bootstrap.bcy._fin
    field_4218: number;
    // 831 obf: bootstrap.bcy._cic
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

    // 831 obf: bootstrap.bcy.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 831 obf: bootstrap._bh
            field_936: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: number
    );
    // 831 obf: bootstrap.bcy.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._bi
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 831 obf: bootstrap._bh
            field_936: unknown;
        },
        arg1?: GraphNode,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('184 ');
        }
        this.field_4212 = 0;

        this.field_4215 = Array<number>(64);
        this.field_4216 = Array<number>(64);
        this.field_4217 = Array<number>(64);
        this.renderModel = null;
        this.field_4218 = 0;
        this.field_3377 = false;

        BrowserRuntime.method_36(this, Entity, arg1, arg2, arg3, EntityType.field_2089, arg4);
        this.field_2118 = arg0;
    }

    // 831 obf: bootstrap.bcy._ih
    method_1507(): null | undefined {
        if (this.renderModel !== null) {
            return null;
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

    // 831 obf: bootstrap.bcy._je
    method_420(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_418();
            this.renderModel = null;
        }
        (
            this.node as ({
                method_1024: () => { getHeight: () => number };
                method_1649: (arg0: unknown) => void;
                method_375: (arg0: unknown) => void;
                method_1678: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1817: () => void }
        ).method_1817();
    }

    // 831 obf: bootstrap.bcy._ja
    method_1369(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1658(arg0)) {
            if (!this.field_3377) {
                for (let var1 = 0; var1 < this.field_4218; var1++) {
                    const var2 = this.method_3896(var1);
                    if (!var2) {
                        this.method_1660(false);
                        return;
                    }
                }
                this.field_3377 = true;
            }
            this.method_1657();
            this.method_1660(true);
        } else if (!this.method_1659()) {
            return;
        }

        if (this.renderModel === null) {
            this.method_1662(false);
            return;
        }
        const var3 = EffectManager.method_758();
        if (var3!.method_356(EffectId.field_645)) {
            this.method_1662(false);
            return;
        }
        if (ReflectionManager.method_914()) {
            this.method_1662(false);
            return;
        }
        this.method_1662(true);
    }

    // 831 obf: bootstrap.bcy._it
    method_569(arg0: unknown, arg1: unknown, arg2: number[], arg3: unknown, arg4: unknown): void {
        for (let var1 = 0; var1 < this.field_4218; var1++) {
            arg2[12] = this.field_4215[var1];
            arg2[13] = this.field_4217[var1];
            arg2[14] = this.field_4216[var1];
            const var2 = mat4.create(arg2);
            (
                this.renderModel!.method_569 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg3,
                    arg2: typeof arg1,
                    arg3_2: typeof var2,
                    arg4_2: typeof field_6777,
                    arg5: undefined,
                    arg6: boolean,
                    arg7: typeof arg4,
                    arg8: undefined
                ) => void) &
                    typeof ModelRT7.prototype.method_569
            )(arg0, arg3, arg1, var2, field_6777, undefined, false, arg4, undefined);
        }
    }

    // 831 obf: bootstrap.bcy._iv
    mainDraw(arg0: unknown, arg1: number[], arg2: unknown, arg3: unknown): void {
        for (let var1 = 0; var1 < this.field_4218; var1++) {
            arg1[12] = this.field_4215[var1];
            arg1[13] = this.field_4217[var1];
            arg1[14] = this.field_4216[var1];
            (
                this.renderModel!.method_844 as ((
                    arg0_2: typeof arg2,
                    arg1_2: typeof arg0,
                    arg2_2: typeof arg1,
                    arg3_2: typeof field_6777,
                    arg4: undefined,
                    arg5: boolean,
                    arg6: typeof arg3,
                    arg7: undefined
                ) => boolean | undefined) &
                    typeof ModelRT7.prototype.method_844
            )(arg2, arg0, arg1, field_6777, undefined, false, arg3, undefined);
        }
    }

    // 831 obf: bootstrap.bcy._jc
    method_1657(): void {
        this.method_1656(DrawableSortFlags.field_1831);
    }

    // 831 obf: bootstrap.bcy._fio
    method_3895(arg0: unknown, arg1: number, arg2: number[], arg3: number[]): void {
        this.field_4215 = new Array<number>();
        this.field_4216 = new Array<number>();
        if (this.model$1 !== arg0) {
            this.renderModel = null;
        }
        this.model$1 = arg0;
        this.field_2268 = arg1;
        this.field_4213 = arg2;
        this.field_4214 = arg3;
        let var1 = new CoordGrid(this.method_1637(), this.field_4213[0], this.field_4214[0]);
        this.field_4218 = 0;
        this.field_3377 = true;
        for (let var2 = 0; var2 < this.field_2268; var2++) {
            const var3 = new CoordGrid(this.method_1637(), this.field_4213[var2], this.field_4214[var2]);
            while (var1.x !== var3.x || var1.field_1989 !== var3.field_1989) {
                if (var1.x < var3.x) {
                    var1.x++;
                } else if (var1.x > var3.x) {
                    var1.x--;
                }

                if (var1.field_1989 < var3.field_1989) {
                    var1.field_1989++;
                } else if (var1.field_1989 > var3.field_1989) {
                    var1.field_1989--;
                }

                this.field_4215[this.field_4218] = var1.x * MapConstants.field_912 + MapConstants.field_912 / 2;
                this.field_4216[this.field_4218] = var1.field_1989 * MapConstants.field_912 + MapConstants.field_912 / 2;
                this.method_3896(this.field_4218);
                this.field_4218++;
            }
            var1 = var3;
        }
    }

    // 831 obf: bootstrap.bcy._fit
    method_3896(arg0: number): boolean {
        let var1 = this.method_1637();
        const var2 = (this.method_1641() as { method_1679: () => unknown }).method_1679();
        if ((var2 as { method_1680: (arg0: number, arg1: number) => unknown }).method_1680(this.field_4215[arg0] >> MapConstants.field_914, this.field_4216[arg0] >> MapConstants.field_914)) {
            var1++;
        }
        const var3 = this.world!.method_1681().method_1682(var1, this.field_4215[arg0], this.field_4216[arg0], true, true);
        if (var3 === -1) {
            this.field_3377 = false;
        } else {
            this.field_4217[arg0] = var3;
        }
        return var3 !== -1;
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
