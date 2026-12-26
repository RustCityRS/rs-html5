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

// Candidate method: _ic = build
// Candidate method: _ir = gatherDrawCommands
// Candidate method: _jc = destroy

// 789 obf: bootstrap.mg.b
const field_5569 = mat3_.create();
// 789 obf: bootstrap.mg.c
const field_5570 = vec3.create();
// 789 obf: bootstrap.mg
export class HintTrail {
    // 789 obf: bootstrap.mg._hk
    field_1481: {
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_259: unknown;
    };
    // 789 obf: bootstrap.mg._fej
    field_2708: number;
    // 789 obf: bootstrap.mg._chq
    model$1: unknown;
    // 789 obf: bootstrap.mg._fer
    field_1719!: number;
    // 789 obf: bootstrap.mg._fes
    field_2709!: number[];
    // 789 obf: bootstrap.mg._feu
    field_2710!: number[];
    // 789 obf: bootstrap.mg._fek
    field_2711: number[];
    // 789 obf: bootstrap.mg._fem
    field_2712: number[];
    // 789 obf: bootstrap.mg._fen
    field_2713: number[];
    // 789 obf: bootstrap.mg._nj
    renderModel: ModelRT7 | null;
    // 789 obf: bootstrap.mg._feo
    field_2714: number;
    // 789 obf: bootstrap.mg._chm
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

    // 789 obf: bootstrap.mg.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._bk
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 789 obf: bootstrap._bj
            field_259: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: number
    );
    // 789 obf: bootstrap.mg.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._bk
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 789 obf: bootstrap._bj
            field_259: unknown;
        },
        arg1?: GraphNode,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('617 ');
        }
        this.field_2708 = 0;

        this.field_2711 = Array<number>(64);
        this.field_2712 = Array<number>(64);
        this.field_2713 = Array<number>(64);
        this.renderModel = null;
        this.field_2714 = 0;
        this.field_2715 = false;

        BrowserRuntime.method_36(this, Entity, arg1, arg2, arg3, EntityType.field_1675, arg4);
        this.field_1481 = arg0;
    }

    // 789 obf: bootstrap.mg._ic
    method_1537(): null | undefined {
        if (this.renderModel !== null) {
            return null;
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

    // 789 obf: bootstrap.mg._jc
    method_135(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_167();
            this.renderModel = null;
        }
        (
            this.node as ({
                method_1005: () => { getHeight: () => number };
                method_1405: (arg0: unknown) => void;
                method_422: (arg0: unknown) => void;
                method_1435: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1791: () => void }
        ).method_1791();
    }

    // 789 obf: bootstrap.mg._iv
    method_1414(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (!this.field_2715) {
                for (let var1 = 0; var1 < this.field_2714; var1++) {
                    const var2 = this.method_2313(var1);
                    if (!var2) {
                        this.method_1417(false);
                        return;
                    }
                }
                this.field_2715 = true;
            }
            this.method_1413();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        if (this.renderModel === null) {
            this.method_1419(false);
            return;
        }
        const var3 = EffectManager.method_715();
        if (var3!.method_459(EffectId.field_542)) {
            this.method_1419(false);
            return;
        }
        if (ReflectionManager.method_802()) {
            this.method_1419(false);
            return;
        }
        this.method_1419(true);
    }

    // 789 obf: bootstrap.mg._ir
    method_647(arg0: unknown, arg1: unknown, arg2: number[], arg3: unknown, arg4: unknown): void {
        for (let var1 = 0; var1 < this.field_2714; var1++) {
            arg2[12] = this.field_2711[var1];
            arg2[13] = this.field_2713[var1];
            arg2[14] = this.field_2712[var1];
            const var2 = mat4.create(arg2);
            (
                this.renderModel!.method_647 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg3,
                    arg2: typeof arg1,
                    arg3_2: typeof var2,
                    arg4_2: typeof field_5569,
                    arg5: undefined,
                    arg6: boolean,
                    arg7: typeof arg4,
                    arg8: undefined
                ) => void) &
                    typeof ModelRT7.prototype.method_647
            )(arg0, arg3, arg1, var2, field_5569, undefined, false, arg4, undefined);
        }
    }

    // 789 obf: bootstrap.mg._it
    mainDraw(arg0: unknown, arg1: number[], arg2: unknown, arg3: unknown): void {
        for (let var1 = 0; var1 < this.field_2714; var1++) {
            arg1[12] = this.field_2711[var1];
            arg1[13] = this.field_2713[var1];
            arg1[14] = this.field_2712[var1];
            (
                this.renderModel!.method_870 as ((
                    arg0_2: typeof arg2,
                    arg1_2: typeof arg0,
                    arg2_2: typeof arg1,
                    arg3_2: typeof field_5569,
                    arg4: undefined,
                    arg5: boolean,
                    arg6: typeof arg3,
                    arg7: undefined
                ) => boolean | undefined) &
                    typeof ModelRT7.prototype.method_870
            )(arg2, arg0, arg1, field_5569, undefined, false, arg3, undefined);
        }
    }

    // 789 obf: bootstrap.mg._ja
    method_1413(): void {
        this.method_1412(DrawableSortFlags.field_1555);
    }

    // 789 obf: bootstrap.mg._fep
    method_2312(arg0: unknown, arg1: number, arg2: number[], arg3: number[]): void {
        this.field_2711 = new Array<number>();
        this.field_2712 = new Array<number>();
        if (this.model$1 !== arg0) {
            this.renderModel = null;
        }
        this.model$1 = arg0;
        this.field_1719 = arg1;
        this.field_2709 = arg2;
        this.field_2710 = arg3;
        let var1 = new CoordGrid(this.method_1393(), this.field_2709[0], this.field_2710[0]);
        this.field_2714 = 0;
        this.field_2715 = true;
        for (let var2 = 0; var2 < this.field_1719; var2++) {
            const var3 = new CoordGrid(this.method_1393(), this.field_2709[var2], this.field_2710[var2]);
            while (var1.x !== var3.x || var1.field_118 !== var3.field_118) {
                if (var1.x < var3.x) {
                    var1.x++;
                } else if (var1.x > var3.x) {
                    var1.x--;
                }

                if (var1.field_118 < var3.field_118) {
                    var1.field_118++;
                } else if (var1.field_118 > var3.field_118) {
                    var1.field_118--;
                }

                this.field_2711[this.field_2714] = var1.x * MapConstants.field_101 + MapConstants.field_101 / 2;
                this.field_2712[this.field_2714] = var1.field_118 * MapConstants.field_101 + MapConstants.field_101 / 2;
                this.method_2313(this.field_2714);
                this.field_2714++;
            }
            var1 = var3;
        }
    }

    // 789 obf: bootstrap.mg._few
    method_2313(arg0: number): boolean {
        let var1 = this.method_1393();
        const var2 = (this.method_1397() as { method_1436: () => unknown }).method_1436();
        if ((var2 as { method_1437: (arg0: number, arg1: number) => unknown }).method_1437(this.field_2711[arg0] >> MapConstants.field_103, this.field_2712[arg0] >> MapConstants.field_103)) {
            var1++;
        }
        const var3 = this.world!.method_1438().method_1439(var1, this.field_2711[arg0], this.field_2712[arg0], true, true);
        if (var3 === -1) {
            this.field_2715 = false;
        } else {
            this.field_2713[arg0] = var3;
        }
        return var3 !== -1;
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
