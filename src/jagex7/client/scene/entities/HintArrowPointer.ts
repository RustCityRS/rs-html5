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

// Candidate method: _ic = build
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bev.c
const field_6267 = mat3_.create();
// 789 obf: bootstrap.bev.d
const field_6268 = vec3.create();
// 789 obf: bootstrap.bev.b
const field_6269 = vec3.create();
// 789 obf: bootstrap.bev
export class HintArrowPointer {
    // 789 obf: bootstrap.bev._hk
    field_1481: {
        field_1662: { method_1638: (arg0: unknown) => { node: unknown } };
        field_1663: { method_1629: (arg0: unknown) => { node: unknown } };
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_259: unknown;
    };
    // 789 obf: bootstrap.bev._cho
    field_1177: number;
    // 789 obf: bootstrap.bev._chq
    model$1: unknown;
    // 789 obf: bootstrap.bev._chr
    field_3546: unknown;
    // 789 obf: bootstrap.bev._chs
    field_119: { field_117: number[] };
    // 789 obf: bootstrap.bev._cht
    field_1153: number;
    // 789 obf: bootstrap.bev._nj
    renderModel: ModelRT7 | null;
    // 789 obf: bootstrap.bev._chl
    field_3859: { method_1435: () => number[] } | undefined;
    // 789 obf: bootstrap.bev._chm
    field_2715: boolean;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: () => GraphNode;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
    // 789 obf: bootstrap.lc._fsv
    method_1393!: typeof Entity.prototype.method_1393;
    // 789 obf: bootstrap.lc._fsx
    method_1394!: typeof Entity.prototype.method_1394;
    // 789 obf: bootstrap.lc._fsy
    method_1395!: typeof Entity.prototype.method_1395;
    // 789 obf: bootstrap.lc._fsz
    method_1396!: typeof Entity.prototype.method_1396;
    // 789 obf: bootstrap.lc._ftb
    method_1397!: typeof Entity.prototype.method_1397;
    // 789 obf: bootstrap.lc._ftd
    method_1398!: typeof Entity.prototype.method_1398;
    // 789 obf: bootstrap.lc._ftf
    method_1399!: typeof Entity.prototype.method_1399;
    // 789 obf: bootstrap.lc._fth
    method_1400!: typeof Entity.prototype.method_1400;
    // 789 obf: bootstrap.lc._fti
    method_1401!: typeof Entity.prototype.method_1401;
    // 789 obf: bootstrap.lc._ftk
    method_1402!: typeof Entity.prototype.method_1402;
    // 789 obf: bootstrap.lc._ftm
    method_1403!: typeof Entity.prototype.method_1403;
    // 789 obf: bootstrap.lc._fto
    method_1404!: typeof Entity.prototype.method_1404;
    // 789 obf: bootstrap.lc._ftq
    method_1005!: typeof Entity.prototype.method_1005;
    // 789 obf: bootstrap.lc._fts
    method_1405!: typeof Entity.prototype.method_1405;
    // 789 obf: bootstrap.lc._ftt
    method_1391!: typeof Entity.prototype.method_1391;
    // 789 obf: bootstrap.lc._ftu
    method_1406!: typeof Entity.prototype.method_1406;
    // 789 obf: bootstrap.lc._ftw
    method_1407!: typeof Entity.prototype.method_1407;
    // 789 obf: bootstrap.lc._ftx
    method_1408!: typeof Entity.prototype.method_1408;
    // 789 obf: bootstrap.lc._ftz
    method_1409!: typeof Entity.prototype.method_1409;
    // 789 obf: bootstrap.lc._fua
    method_1410!: typeof Entity.prototype.method_1410;
    // 789 obf: bootstrap.lc._bct
    method_573!: typeof Entity.prototype.method_573;
    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 789 obf: bootstrap.lc._fuc
    method_1411!: typeof Entity.prototype.method_1411;
    // 789 obf: bootstrap.lc._fue
    method_1412!: typeof Entity.prototype.method_1412;
    // 789 obf: bootstrap.lc._fuf
    method_1415!: typeof Entity.prototype.method_1415;
    // 789 obf: bootstrap.lc._fui
    method_1416!: typeof Entity.prototype.method_1416;
    // 789 obf: bootstrap.lc._fuk
    method_1417!: typeof Entity.prototype.method_1417;
    // 789 obf: bootstrap.lc._fum
    method_1418!: typeof Entity.prototype.method_1418;
    // 789 obf: bootstrap.lc._fun
    method_1419!: typeof Entity.prototype.method_1419;
    // 789 obf: bootstrap.lc._fup
    method_1420!: typeof Entity.prototype.method_1420;
    // 789 obf: bootstrap.lc._fut
    method_1421!: typeof Entity.prototype.method_1421;
    // 789 obf: bootstrap.lc._fuu
    method_1422!: typeof Entity.prototype.method_1422;
    // 789 obf: bootstrap.lc._fuw
    method_1423!: typeof Entity.prototype.method_1423;
    // 789 obf: bootstrap.lc._fux
    method_1424!: typeof Entity.prototype.method_1424;
    // 789 obf: bootstrap.lc._fvd
    method_1425!: typeof Entity.prototype.method_1425;
    // 789 obf: bootstrap.lc._fvf
    method_1426!: typeof Entity.prototype.method_1426;
    // 789 obf: bootstrap.lc._fvh
    method_1427!: typeof Entity.prototype.method_1427;
    // 789 obf: bootstrap.lc._fvj
    method_1428!: typeof Entity.prototype.method_1428;
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
    // 789 obf: bootstrap.lc._jk
    method_1430!: typeof Entity.prototype.method_1430;
    // 789 obf: bootstrap.lc._fvn
    method_1431!: typeof Entity.prototype.method_1431;
    // 789 obf: bootstrap.lc._fvp
    method_1432!: typeof Entity.prototype.method_1432;
    // 789 obf: bootstrap.lc._fvr
    method_1433!: typeof Entity.prototype.method_1433;
    // 789 obf: bootstrap.lc._fvt
    method_1434!: typeof Entity.prototype.method_1434;
    // 789 obf: bootstrap.lc.node
    node!: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent!: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._ctl
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 789 obf: bootstrap.lc._fsa
    field_1412!: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413!: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414!: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416!: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417!: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419!: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420!: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421!: boolean;

    // 789 obf: bootstrap.bev.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._oc
            field_1662: { method_1638: (arg0: unknown) => { node: unknown } };
            // 789 obf: bootstrap._cms
            field_1663: { method_1629: (arg0: unknown) => { node: unknown } };
            // 789 obf: bootstrap._bk
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 789 obf: bootstrap._bj
            field_259: unknown;
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: {
            // 789 obf: bootstrap._gsz
            field_117: number[];
        },
        arg9: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('486 ');
        }
        this.renderModel = null;
        this.field_3859 = undefined;
        this.field_2715 = false;
        BrowserRuntime.method_36(this, Entity, arg1, arg2, arg3, EntityType.field_1674, arg4);
        this.field_1481 = arg0;
        this.field_1177 = arg5;
        this.model$1 = arg6;
        this.field_3546 = arg7;
        this.field_119 = arg8;
        this.field_1153 = arg9;
        if (this.field_1177 === HintArrowType.field_3541) {
            this.field_3859 = this.field_1481.field_1662.method_1638(this.field_3546).node as { method_1435: () => number[] } | undefined;
        }
        if (this.field_1177 === HintArrowType.field_3543) {
            this.field_3859 = this.field_1481.field_1663.method_1629(this.field_3546).node as { method_1435: () => number[] } | undefined;
        }
    }

    // 789 obf: bootstrap.bev._chv
    method_3607(): unknown {
        return this.model$1;
    }

    // 789 obf: bootstrap.bev._ir
    method_647(arg0: unknown, arg1: unknown, arg2: number[] | Float32Array<ArrayBufferLike>, arg3: unknown, arg4: unknown): void {
        mat4.method_417(arg2, field_6267);
        (
            this.renderModel!.method_647 as ((
                arg0_2: typeof arg0,
                arg1_2: typeof arg3,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4_2: typeof field_6267,
                arg5: undefined,
                arg6: boolean,
                arg7: typeof arg4,
                arg8: undefined
            ) => void) &
                typeof ModelRT7.prototype.method_647
        )(arg0, arg3, arg1, arg2, field_6267, undefined, false, arg4, undefined);
    }

    // 789 obf: bootstrap.bev._iv
    method_1414(arg0: unknown, arg1: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.renderModel === null || this.renderModel.method_1015() === 0) {
                this.method_1417(false);
                return;
            }
            (
                this.method_1397() as {
                    method_1438: () => { method_3374: (arg0: number, arg1: unknown, arg2: unknown, arg3: boolean, arg4: boolean) => void };
                }
            )
                .method_1438()
                .method_3374(this.method_1422(), this.renderModel.method_1005(), arg1, true, true);
            this.method_1413();
            this.method_1417(true);
            const var1 = EffectManager.method_715();
            if (var1!.method_459(EffectId.field_542)) {
                this.method_1419(false);
                return;
            }
        } else if (!this.method_1416()) {
            return;
        }

        const var2 = this.method_1266().method_1435();
        if (this.field_1177 === HintArrowType.field_3542) {
            if (this.field_1153 !== -1) {
                if ((this.field_1153 << 9) * (this.field_1153 << 9) < (var2[0] - this.field_119.field_117[0]) * (var2[0] - this.field_119.field_117[0]) + (var2[2] - this.field_119.field_117[2]) * (var2[2] - this.field_119.field_117[2])) {
                    this.method_1419(false);
                    return;
                }
            }
        }
        if (this.field_1177 === HintArrowType.field_3541 || this.field_1177 === HintArrowType.field_3543) {
            const var3 = this.field_3859!.method_1435();
            if (36e4 > (var2[0] - var3[0]) * (var2[0] - var3[0]) + (var2[2] - var3[2]) * (var2[2] - var3[2])) {
                this.method_1419(false);
                return;
            }
        }
        this.method_1419(true);
    }

    // 789 obf: bootstrap.bev._it
    mainDraw(arg0: unknown, arg1: number[] | Float32Array<ArrayBufferLike>, arg2: unknown, arg3: unknown): void {
        mat4.method_417(arg1, field_6267);
        (
            this.renderModel!.method_870 as ((
                arg0_2: typeof arg2,
                arg1_2: typeof arg0,
                arg2_2: typeof arg1,
                arg3_2: typeof field_6267,
                arg4: undefined,
                arg5: boolean,
                arg6: typeof arg3,
                arg7: undefined
            ) => boolean | undefined) &
                typeof ModelRT7.prototype.method_870
        )(arg2, arg0, arg1, field_6267, undefined, false, arg3, undefined);
    }

    // 789 obf: bootstrap.bev._chx
    method_3201(): void {
        const var1 = this.method_1266().method_1435();
        let var2 = (this.method_435() as { method_1957: () => number }).method_1957();
        if (this.field_1177 === HintArrowType.field_3542) {
            var2 += Math.atan2(this.field_119.field_117[0] - var1[0], this.field_119.field_117[2] - var1[2]);
        } else if (this.field_1177 === HintArrowType.field_3541 || this.field_1177 === HintArrowType.field_3543) {
            const var3 = this.field_3859!.method_1435();
            var2 += Math.atan2(var3[0] - var1[0], var3[2] - var1[2]);
        }

        (
            this.node as ({
                method_1005: () => { getHeight: () => number };
                method_1405: (arg0: unknown) => void;
                method_422: (arg0: unknown) => void;
                method_1435: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1956: (arg0: unknown) => void }
        ).method_1956(var2);
    }

    // 789 obf: bootstrap.bev._ic
    method_1537(): null | undefined {
        if (this.renderModel !== null) {
            return;
        }
        const var1 = this.field_1481.js5ResourceProvider.getFile(Js5Archive.field_277, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1470() < 13) {
            var2.method_1474(MapConstants.field_102);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_1481.field_259);
        this.renderModel.method_166();
    }

    // 789 obf: bootstrap.bev._jc
    method_135(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_167();
            this.renderModel = null;
        }
        this.method_1266().method_1791();
    }

    // 789 obf: bootstrap.bev._ja
    method_1413(): void {
        let var1: number | undefined;
        if (this.renderModel !== null) {
            if (this.renderModel.method_1020()) {
                var1! |= DrawableSortFlags.field_1557;
            }
            if (this.renderModel.method_1021()) {
                var1! |= DrawableSortFlags.field_1555;
            }
        }
        (this.method_1412 as ((arg0: typeof var1) => void) & typeof this.method_1412)(var1);
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
