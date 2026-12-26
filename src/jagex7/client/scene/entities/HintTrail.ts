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

// Candidate method: _hw = build
// Candidate method: _ih = gatherDrawCommands
// Candidate method: _iq = destroy

// 780 obf: bootstrap.ji.a
const field_6491 = mat3_.create();
// 780 obf: bootstrap.ji.c
const field_6492 = vec3.create();
// 780 obf: bootstrap.ji
export class HintTrail {
    // 780 obf: bootstrap.ji._hd
    field_1457: {
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
        field_266: unknown;
    };
    // 780 obf: bootstrap.ji._fcj
    field_4006: number;
    // 780 obf: bootstrap.ji._chp
    model$1: unknown;
    // 780 obf: bootstrap.ji._fct
    field_3319!: number;
    // 780 obf: bootstrap.ji._fcv
    field_4007!: number[];
    // 780 obf: bootstrap.ji._fcx
    field_4008!: number[];
    // 780 obf: bootstrap.ji._fcl
    field_4009: number[];
    // 780 obf: bootstrap.ji._fcm
    field_4010: number[];
    // 780 obf: bootstrap.ji._fco
    field_4011: number[];
    // 780 obf: bootstrap.ji._mz
    renderModel: ModelRT7 | null;
    // 780 obf: bootstrap.ji._fcq
    field_4012: number;
    // 780 obf: bootstrap.ji._chm
    field_3724: boolean;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: () => GraphNode;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.ji.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._bo
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 780 obf: bootstrap._bk
            field_266: unknown;
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: number
    );
    // 780 obf: bootstrap.ji.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._bo
            js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number) => unknown };
            // 780 obf: bootstrap._bk
            field_266: unknown;
        },
        arg1?: GraphNode,
        arg2?: unknown,
        arg3?: unknown,
        arg4?: number
    ) {
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('803 ');
        }
        this.field_4006 = 0;

        this.field_4009 = Array<number>(64);
        this.field_4010 = Array<number>(64);
        this.field_4011 = Array<number>(64);
        this.renderModel = null;
        this.field_4012 = 0;
        this.field_3724 = false;

        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_1450, arg4);
        this.field_1457 = arg0;
    }

    // 780 obf: bootstrap.ji._hw
    method_1470(): null | undefined {
        if (this.renderModel !== null) {
            return null;
        }
        const var1 = this.field_1457.js5ResourceProvider.getFile(Js5Archive.field_876, this.model$1, 0, Js5FetchPriority.COPY);
        if (var1 === null) {
            return null;
        }
        const var2 = new (Model as (new (arg0: typeof var1) => Model) & typeof Model)(var1);
        if (var2.method_1900() < 13) {
            var2.method_1904(MapConstants.field_938);
        }
        this.renderModel = new ModelRT7(var2, undefined, this.field_1457.field_266);
        this.renderModel.method_574();
    }

    // 780 obf: bootstrap.ji._iq
    method_607(): void {
        if (this.renderModel !== null) {
            this.renderModel.method_582();
            this.renderModel = null;
        }
        (
            this.node as ({
                method_1058: () => { getHeight: () => number };
                method_1406: (arg0: unknown) => void;
                method_46: (arg0: unknown) => void;
                method_1435: () => Float32Array<ArrayBufferLike>;
            } | null) & { method_1488: () => void }
        ).method_1488();
    }

    // 780 obf: bootstrap.ji._il
    method_1348(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (!this.field_3724) {
                for (let var1 = 0; var1 < this.field_4012; var1++) {
                    const var2 = this.method_3800(var1);
                    if (!var2) {
                        this.method_1417(false);
                        return;
                    }
                }
                this.field_3724 = true;
            }
            this.method_1414();
            this.method_1417(true);
        } else if (!this.method_1416()) {
            return;
        }

        if (this.renderModel === null) {
            this.method_1419(false);
            return;
        }
        const var3 = EffectManager.method_889();
        if (var3!.method_178(EffectId.field_385)) {
            this.method_1419(false);
            return;
        }
        if (ReflectionManager.method_949()) {
            this.method_1419(false);
            return;
        }
        this.method_1419(true);
    }

    // 780 obf: bootstrap.ji._ih
    method_707(arg0: unknown, arg1: unknown, arg2: number[], arg3: unknown, arg4: unknown): void {
        for (let var1 = 0; var1 < this.field_4012; var1++) {
            arg2[12] = this.field_4009[var1];
            arg2[13] = this.field_4011[var1];
            arg2[14] = this.field_4010[var1];
            const var2 = mat4.create(arg2);
            (
                this.renderModel!.method_707 as ((
                    arg0_2: typeof arg0,
                    arg1_2: typeof arg3,
                    arg2: typeof arg1,
                    arg3_2: typeof var2,
                    arg4_2: typeof field_6491,
                    arg5: undefined,
                    arg6: boolean,
                    arg7: typeof arg4,
                    arg8: undefined
                ) => void) &
                    typeof ModelRT7.prototype.method_707
            )(arg0, arg3, arg1, var2, field_6491, undefined, false, arg4, undefined);
        }
    }

    // 780 obf: bootstrap.ji._ij
    mainDraw(arg0: unknown, arg1: number[], arg2: unknown, arg3: unknown): void {
        for (let var1 = 0; var1 < this.field_4012; var1++) {
            arg1[12] = this.field_4009[var1];
            arg1[13] = this.field_4011[var1];
            arg1[14] = this.field_4010[var1];
            (
                this.renderModel!.method_768 as ((
                    arg0_2: typeof arg2,
                    arg1_2: typeof arg0,
                    arg2_2: typeof arg1,
                    arg3_2: typeof field_6491,
                    arg4: undefined,
                    arg5: boolean,
                    arg6: typeof arg3,
                    arg7: undefined
                ) => boolean | undefined) &
                    typeof ModelRT7.prototype.method_768
            )(arg2, arg0, arg1, field_6491, undefined, false, arg3, undefined);
        }
    }

    // 780 obf: bootstrap.ji._io
    method_1414(): void {
        this.method_1413(DrawableSortFlags.field_1278);
    }

    // 780 obf: bootstrap.ji._fcs
    method_3799(arg0: unknown, arg1: number, arg2: number[], arg3: number[]): void {
        this.field_4009 = new Array<number>();
        this.field_4010 = new Array<number>();
        if (this.model$1 !== arg0) {
            this.renderModel = null;
        }
        this.model$1 = arg0;
        this.field_3319 = arg1;
        this.field_4007 = arg2;
        this.field_4008 = arg3;
        let var1 = new CoordGrid(this.method_1394(), this.field_4007[0], this.field_4008[0]);
        this.field_4012 = 0;
        this.field_3724 = true;
        for (let var2 = 0; var2 < this.field_3319; var2++) {
            const var3 = new CoordGrid(this.method_1394(), this.field_4007[var2], this.field_4008[var2]);
            while (var1.x !== var3.x || var1.field_954 !== var3.field_954) {
                if (var1.x < var3.x) {
                    var1.x++;
                } else if (var1.x > var3.x) {
                    var1.x--;
                }

                if (var1.field_954 < var3.field_954) {
                    var1.field_954++;
                } else if (var1.field_954 > var3.field_954) {
                    var1.field_954--;
                }

                this.field_4009[this.field_4012] = var1.x * MapConstants.field_937 + MapConstants.field_937 / 2;
                this.field_4010[this.field_4012] = var1.field_954 * MapConstants.field_937 + MapConstants.field_937 / 2;
                this.method_3800(this.field_4012);
                this.field_4012++;
            }
            var1 = var3;
        }
    }

    // 780 obf: bootstrap.ji._fcz
    method_3800(arg0: number): boolean {
        let var1 = this.method_1394();
        const var2 = (this.method_1398() as { method_1436: () => unknown }).method_1436();
        if ((var2 as { method_1437: (arg0: number, arg1: number) => unknown }).method_1437(this.field_4009[arg0] >> MapConstants.field_939, this.field_4010[arg0] >> MapConstants.field_939)) {
            var1++;
        }
        const var3 = this.world!.method_1438().method_1439(var1, this.field_4009[arg0], this.field_4010[arg0], true, true);
        if (var3 === -1) {
            this.field_3724 = false;
        } else {
            this.field_4011[arg0] = var3;
        }
        return var3 !== -1;
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
