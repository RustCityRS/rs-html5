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

// Candidate method: _is = build
// Candidate method: _jf = gatherDrawCommands
// Candidate method: _jl = destroy

// 854 obf: bootstrap.fo.b
const field_5834 = mat3_.create();
// 854 obf: bootstrap.fo.d
const field_5835 = vec3.create();
// 854 obf: bootstrap.fo.c
const field_5836 = vec3.create();
// 854 obf: bootstrap.fo
export class HintArrowPointer {
    // 854 obf: bootstrap.fo._hq
    field_2833: {
        field_2341: { method_2314: (arg0: unknown) => { node: unknown } };
        field_2342: { method_2315: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_261: unknown;
    };
    // 854 obf: bootstrap.fo._cho
    field_1066: number;
    // 854 obf: bootstrap.fo._chq
    model$1: unknown;
    // 854 obf: bootstrap.fo._chs
    field_2834: unknown;
    // 854 obf: bootstrap.fo._chu
    field_1518: { field_1468: number[] };
    // 854 obf: bootstrap.fo._chw
    field_1446: number;
    // 854 obf: bootstrap.fo._nv
    renderModel: ModelRT7 | null;
    // 854 obf: bootstrap.fo._chm
    field_2835: { method_1488: () => number[] } | undefined;
    // 854 obf: bootstrap.fo._chn
    field_2836: boolean;
    // 854 obf: bootstrap.bui._fue
    method_1079!: () => GraphNode;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._fuk
    method_1446!: typeof Entity.prototype.method_1446;
    // 854 obf: bootstrap.bui._ful
    method_1447!: typeof Entity.prototype.method_1447;
    // 854 obf: bootstrap.bui._fum
    method_1448!: typeof Entity.prototype.method_1448;
    // 854 obf: bootstrap.bui._fun
    method_1449!: typeof Entity.prototype.method_1449;
    // 854 obf: bootstrap.bui._fuo
    method_1450!: typeof Entity.prototype.method_1450;
    // 854 obf: bootstrap.bui._fuq
    method_1451!: typeof Entity.prototype.method_1451;
    // 854 obf: bootstrap.bui._fut
    method_1452!: typeof Entity.prototype.method_1452;
    // 854 obf: bootstrap.bui._fuv
    method_1453!: typeof Entity.prototype.method_1453;
    // 854 obf: bootstrap.bui._fuw
    method_1454!: typeof Entity.prototype.method_1454;
    // 854 obf: bootstrap.bui._fuy
    method_1455!: typeof Entity.prototype.method_1455;
    // 854 obf: bootstrap.bui._fuz
    method_1456!: typeof Entity.prototype.method_1456;
    // 854 obf: bootstrap.bui._fva
    method_1457!: typeof Entity.prototype.method_1457;
    // 854 obf: bootstrap.bui._fvc
    method_89!: typeof Entity.prototype.method_89;
    // 854 obf: bootstrap.bui._fvd
    method_1458!: typeof Entity.prototype.method_1458;
    // 854 obf: bootstrap.bui._fve
    method_989!: typeof Entity.prototype.method_989;
    // 854 obf: bootstrap.bui._fvg
    method_1459!: typeof Entity.prototype.method_1459;
    // 854 obf: bootstrap.bui._fvh
    method_1460!: typeof Entity.prototype.method_1460;
    // 854 obf: bootstrap.bui._fvj
    method_1461!: typeof Entity.prototype.method_1461;
    // 854 obf: bootstrap.bui._fvl
    method_1462!: typeof Entity.prototype.method_1462;
    // 854 obf: bootstrap.bui._fvm
    method_1463!: typeof Entity.prototype.method_1463;
    // 854 obf: bootstrap.bui._bdg
    method_828!: typeof Entity.prototype.method_828;
    // 854 obf: bootstrap.bui.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 854 obf: bootstrap.bui._fvo
    method_1464!: typeof Entity.prototype.method_1464;
    // 854 obf: bootstrap.bui._fvp
    method_1465!: typeof Entity.prototype.method_1465;
    // 854 obf: bootstrap.bui._fvr
    method_1468!: typeof Entity.prototype.method_1468;
    // 854 obf: bootstrap.bui._fvu
    method_1469!: typeof Entity.prototype.method_1469;
    // 854 obf: bootstrap.bui._fvw
    method_1470!: typeof Entity.prototype.method_1470;
    // 854 obf: bootstrap.bui._fvy
    method_1471!: typeof Entity.prototype.method_1471;
    // 854 obf: bootstrap.bui._fwa
    method_1472!: typeof Entity.prototype.method_1472;
    // 854 obf: bootstrap.bui._fwb
    method_1473!: typeof Entity.prototype.method_1473;
    // 854 obf: bootstrap.bui._fwc
    method_1474!: typeof Entity.prototype.method_1474;
    // 854 obf: bootstrap.bui._fwe
    method_1475!: typeof Entity.prototype.method_1475;
    // 854 obf: bootstrap.bui._fwg
    method_1476!: typeof Entity.prototype.method_1476;
    // 854 obf: bootstrap.bui._fwh
    method_1477!: typeof Entity.prototype.method_1477;
    // 854 obf: bootstrap.bui._fwl
    method_1478!: typeof Entity.prototype.method_1478;
    // 854 obf: bootstrap.bui._fwn
    method_1479!: typeof Entity.prototype.method_1479;
    // 854 obf: bootstrap.bui._fwp
    method_1480!: typeof Entity.prototype.method_1480;
    // 854 obf: bootstrap.bui._fwr
    method_1481!: typeof Entity.prototype.method_1481;
    // 854 obf: bootstrap.bui._fwt
    method_1482!: typeof Entity.prototype.method_1482;
    // 854 obf: bootstrap.bui._jr
    method_1483!: typeof Entity.prototype.method_1483;
    // 854 obf: bootstrap.bui._fwu
    method_1484!: typeof Entity.prototype.method_1484;
    // 854 obf: bootstrap.bui._fww
    method_1485!: typeof Entity.prototype.method_1485;
    // 854 obf: bootstrap.bui._fwy
    method_1486!: typeof Entity.prototype.method_1486;
    // 854 obf: bootstrap.bui._fxa
    method_1487!: typeof Entity.prototype.method_1487;
    // 854 obf: bootstrap.bui.node
    node!: {
        method_89: () => { getHeight: () => number };
        method_1458: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_48: (arg0: unknown) => void;
        method_1488: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 854 obf: bootstrap.bui.parent
    parent!: { method_1457: unknown } | null;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
    // 854 obf: bootstrap.bui._cku
    world!: {
        method_1489: () => { method_1490: (arg0: number, arg1: number) => boolean };
        method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 854 obf: bootstrap.bui._ftr
    field_1508!: number;
    // 854 obf: bootstrap.bui._ftt
    field_1509!: number;
    // 854 obf: bootstrap.bui._ftv
    field_1510!: boolean;
    // 854 obf: bootstrap.bui._ftw
    field_1511: unknown;
    // 854 obf: bootstrap.bui._ftx
    field_1512!: boolean;
    // 854 obf: bootstrap.bui._ftz
    field_1513!: number;
    // 854 obf: bootstrap.bui._fvs
    field_1514: unknown;
    // 854 obf: bootstrap.bui._fua
    field_1515!: boolean;
    // 854 obf: bootstrap.bui._fub
    field_1516!: boolean;
    // 854 obf: bootstrap.bui._fud
    field_1517!: boolean;

    // 854 obf: bootstrap.fo.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap._oi
            field_2341: { method_2314: (arg0: unknown) => { node: unknown } };
            // 854 obf: bootstrap._cns
            field_2342: { method_2315: (arg0: unknown) => { node: unknown } };
            // 854 obf: bootstrap._bj
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 854 obf: bootstrap._bi
            field_261: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 854 obf: bootstrap._gxi
            field_1468: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1039 ');
        }
        this.renderModel = null;
        this.field_2835 = undefined;
        this.field_2836 = false;
        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_1052, arg4);
        this.field_2833 = arg0;
        this.field_1066 = arg5;
        this.model$1 = arg6;
        this.field_2834 = arg7;
        this.field_1518 = arg8;
        this.field_1446 = arg9;
        if (this.field_1066 === HintArrowType.field_2830) {
            this.field_2835 = this.field_2833.field_2341.method_2314(this.field_2834).node as { method_1488: () => number[] } | undefined;
        }
        if (this.field_1066 === HintArrowType.field_2832) {
            this.field_2835 = this.field_2833.field_2342.method_2315(this.field_2834).node as { method_1488: () => number[] } | undefined;
        }
    }

    // 854 obf: bootstrap.fo._chy
    method_2316(): unknown {
        return this.model$1;
    }

    // 854 obf: bootstrap.fo._jf
    method_612(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_43(arg2, field_5834);
        (
            this.renderModel!.method_612 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_5834,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.method_612
        )(arg0, arg3, arg1, arg2, field_5834, undefined, false, arg4, undefined);
    }

    // 854 obf: bootstrap.fo._jh
    method_1467(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1468(arg0)) {
            if (this.renderModel === null || this.renderModel.method_917() === 0) {
                this.method_1470(false);
                return;
            }
            (
                this.method_1450() as {
                    method_1491: () => { method_2186: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .method_1491()
                .method_2186(this.method_1475(), this.renderModel.method_89(), arg1, true, true);
            this.method_1466();
            this.method_1470(true);
            const var1 = EffectManager.method_703();
            if (var1!.method_126(EffectId.field_87)) {
                this.method_1472(false);
                return;
            }
        } else if (!this.method_1469()) {
            return;
        }

        const var2 = this.method_1079().method_1488();
        if (this.field_1066 === HintArrowType.field_2831) {
            if (this.field_1446 !== -1) {
                if ((this.field_1446 << 9) * (this.field_1446 << 9) < (var2[0] - this.field_1518.field_1468[0]) * (var2[0] - this.field_1518.field_1468[0]) + (var2[2] - this.field_1518.field_1468[2]) * (var2[2] - this.field_1518.field_1468[2])) {
                    this.method_1472(false);
                    return;
                }
            }
        }
        if (this.field_1066 === HintArrowType.field_2830 || this.field_1066 === HintArrowType.field_2832) {
            const var3 = this.field_2835!.method_1488();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1472(false);
                return;
            }
        }
        this.method_1472(true);
    }

    // 854 obf: bootstrap.fo._jg
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_43(arg1, field_5834);
        (
            this.renderModel!.method_755 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_5834,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_755
        )(arg2, arg0, arg1, field_5834, undefined, false, arg3, undefined);
    }

    // 854 obf: bootstrap.fo._cia
    method_2317(): void {
        const var1 = this.method_1079().method_1488();
        let var2 = (this.method_778() as { method_1770: () => number }).method_1770();
        if (this.field_1066 === HintArrowType.field_2831) {
            var2 += Math.atan2(this.field_1518.field_1468[0] - var1[0], this.field_1518.field_1468[2] - var1[2]);
        } else if (this.field_1066 === HintArrowType.field_2830 || this.field_1066 === HintArrowType.field_2832) {
            const var3 = this.field_2835!.method_1488();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                method_89: () => { getHeight: () => number };
                method_1458: (arg0: unknown) => void;
                method_48: (arg0: unknown) => void;
                method_1488: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1705: (arg0: unknown) => void }
        ).method_1705(var2);
    }

    // 854 obf: bootstrap.fo._is
    method_1616(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_2833.js5ResourceProvider.getFile(Js5Archive.field_655, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1742() < 13) {
            var2.method_1745(MapConstants.field_983);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_2833.field_261);
        this.renderModel.method_129();
    }

    // 854 obf: bootstrap.fo._jl
    method_302(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_128();
            this.renderModel = null;
        }
        this.method_1079().method_1764();
    }

    // 854 obf: bootstrap.fo._jk
    method_1466(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_922()) {
                var1! |= DrawableSortFlags.field_1501;
            }
            if (this.renderModel.method_923()) {
                var1! |= DrawableSortFlags.field_1499;
            }
        }
        (this.method_1465 as ((arg0: typeof var1) => void) & typeof this.method_1465)(var1);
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
