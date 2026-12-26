import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import type { SpriteAtlasManager } from '../../../graphics/runetek7/materials/sprites/SpriteAtlasManager';

import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import { MapConstants } from '../../../constants/MapConstants';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { vec3 } from '../../../glMatrix/vec3';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ShaderType } from '../../../graphics/runetek7/materials/shaders/ShaderType';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { DrawCommand } from '../../../graphics/runetek7/renderer/DrawCommand';
import { DrawCommandPool } from '../../../graphics/runetek7/renderer/DrawCommandPool';
import { DrawCommandType } from '../../../graphics/runetek7/renderer/DrawCommandType';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../HintArrowType';

// 789 obf: bootstrap.bwk.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// 789 obf: bootstrap.bwk.c
const field_6064 = vec3.create();
// 789 obf: bootstrap.bwk
export class HintArrow {
    // 789 obf: bootstrap.bwk._hk
    field_1481: {
        field_1663: { method_1629: (arg0: undefined) => { method_1266: () => { method_437: unknown } } };
        field_1662: { method_1638: (arg0: undefined) => { method_1266: () => { method_437: unknown } } };
        method_1784: () => { method_1629: () => { method_1266: () => unknown } };
        field_1482: { method_1492: () => number };
        field_259: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_928: {
                method_812: (
                    arg0: number,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: number,
                    arg5: unknown,
                    arg6: unknown,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: boolean
                ) => void;
            };
        };
    };
    // 789 obf: bootstrap.bwk._cho
    field_1177: number;
    // 789 obf: bootstrap.bwk._exv
    field_3544: number;
    // 789 obf: bootstrap.bwk._exw
    field_3545: number;
    // 789 obf: bootstrap.bwk._chr
    field_3546: unknown;
    // 789 obf: bootstrap.bwk._chs
    field_119: { field_117: number[] } | undefined;
    // 789 obf: bootstrap.bwk._cht
    field_1153: number;
    // 789 obf: bootstrap.bwk._chm
    field_2715: boolean;
    // 789 obf: bootstrap.bwk._exp
    field_3547: {
        height: number;
        width: number;
        field_855: {
            method_824: () => {
                method_237: (arg0: unknown) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_195: () => unknown;
            };
            method_249: () => unknown;
        };
    } | null;
    // 789 obf: bootstrap.bwk._exr
    field_3548: Float32Array;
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

    // 789 obf: bootstrap.bwk.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._cms
            field_1663: { method_1629: (arg0: undefined) => { method_1266: () => { method_437: unknown } } };
            // 789 obf: bootstrap._oc
            field_1662: { method_1638: (arg0: undefined) => { method_1266: () => { method_437: unknown } } };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1629: () => { method_1266: () => unknown } };
            // 789 obf: bootstrap._bxb
            field_1482: { method_1492: () => number };
            // 789 obf: bootstrap._bj
            field_259: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_928: {
                    method_812: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: unknown,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: boolean
                    ) => void;
                };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: unknown,
        arg8: number,
        arg9: unknown,
        arg10: number
    );
    // 789 obf: bootstrap.bwk.<init>
    constructor(
        arg0: {
            // 789 obf: bootstrap._cms
            field_1663: { method_1629: (arg0: undefined) => { method_1266: () => { method_437: unknown } } };
            // 789 obf: bootstrap._oc
            field_1662: { method_1638: (arg0: undefined) => { method_1266: () => { method_437: unknown } } };

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1629: () => { method_1266: () => unknown } };
            // 789 obf: bootstrap._bxb
            field_1482: { method_1492: () => number };
            // 789 obf: bootstrap._bj
            field_259: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_928: {
                    method_812: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: unknown,
                        arg6: unknown,
                        arg7: unknown,
                        arg8: unknown,
                        arg9: unknown,
                        arg10: boolean
                    ) => void;
                };
            };
        },
        arg1: GraphNode,
        arg2: unknown,
        arg3: unknown,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: unknown,
        arg8: number,
        arg9: { field_117: number[] } | undefined,
        arg10: number
    ) {
        this.field_3546 = undefined;
        this.field_119 = undefined;

        this.field_2715 = false;
        this.field_3547 = null;
        this.field_3548 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('593 ');
        }

        BrowserRuntime.method_36(this, Entity, arg1, arg2, arg3, EntityType.field_1674, arg4);
        this.field_1481 = arg0;
        this.field_1177 = arg5;
        this.field_3544 = arg6;
        this.field_3545 = arg8;
        this.field_3546 = arg7;
        this.field_119 = arg9;
        this.field_1153 = arg10;
    }

    // 789 obf: bootstrap.bwk._exy
    method_3197(): number {
        return this.field_3544;
    }

    // 789 obf: bootstrap.bwk._eya
    method_3198(): unknown {
        return this.field_3546;
    }

    // 789 obf: bootstrap.bwk._rm
    method_142(): undefined {
        if (this.field_1177 === HintArrowType.field_3541 || this.field_1177 === HintArrowType.field_3543) {
            const var1 = this.method_435();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1798: () => unknown }).method_1798()) {
                if (this.field_1177 === HintArrowType.field_3543) {
                    const var2 = (
                        this.field_1481.field_1663.method_1629 as ((arg0: unknown) => { method_1266: () => { method_437: unknown } }) &
                            typeof this.field_1481.field_1663.method_1629
                    )(this.field_3546);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1266().method_1791();
                    }
                    (var2.method_1266().method_437 as (arg0: unknown) => void)(this.method_1266());
                } else if (this.field_1177 === HintArrowType.field_3541) {
                    const var3 = (
                        this.field_1481.field_1662.method_1638 as ((arg0: unknown) => { method_1266: () => { method_437: unknown } }) &
                            typeof this.field_1481.field_1662.method_1638
                    )(this.field_3546);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1266().method_1791();
                    }
                    (var3.method_1266().method_437 as (arg0: unknown) => void)(this.method_1266());
                }
            }
        }
    }

    // 789 obf: bootstrap.bwk._iv
    method_1414(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.method_435() === undefined) {
                this.method_1417(false);
            } else if (!this.field_2715) {
                this.method_3199();
                this.method_1417(false);
            } else {
                this.method_1413();
                this.method_1417(true);
            }
        } else if (!this.method_1416()) {
            return;
        }

        if (ReflectionManager.method_802()) {
            this.method_1419(false);
            return;
        }
        const var1 = EffectManager.method_715();
        const var2 = var1!.method_459(EffectId.field_542);
        if (var2) {
            this.method_1419(false);
            return;
        }
        const var3 = HardCodedSprites.method_1481(
            HardCodedSprites.field_1498.field_1506 as {
                field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
                field_480: number;
            }
        );
        if (var3 === null) {
            this.method_1419(false);
            return;
        }
        (this.field_3547 as
            | {
                  height: number;
                  width: number;
                  field_855: {
                      method_824: () => SpriteAtlasManager;
                      method_249: () => unknown;
                  };
              }
            | { field_855: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_3544];
        const var4 = this.method_1266().method_1435();
        vec3.set(var4, this.field_3548);
        if (this.field_1177 === HintArrowType.field_3542) {
            const var5 = this.field_1481.method_1784().method_1629().method_1266();
            (var5 as { method_422: (arg0: Float32Array<ArrayBufferLike>) => void }).method_422(field_6064);
            const var6 = this.field_3548[0] - field_6064[0];
            const var7 = this.field_3548[2] - field_6064[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_1153 * MapConstants.field_101;
            if (var8 > var9 * var9) {
                this.method_1419(false);
                return;
            }
        } else if (this.field_1177 === HintArrowType.field_3541 || this.field_1177 === HintArrowType.field_3543) {
            this.field_3548[1] += (this.method_435() as { method_1952: () => { method_1429: () => number } }).method_1952().method_1429();
        }

        let var10 = true;
        if (this.field_1177 === HintArrowType.field_3541) {
            const var11 = (GameShell.field_1030 * 1e3) / this.field_3545 / 2;
            var10 = this.field_1481.field_1482.method_1492() % (var11 * 2) < var11;
        } else if (this.field_1177 === HintArrowType.field_3542) {
            var10 = this.field_1481.field_1482.method_1492() % 20 < 10;
        } else if (this.field_1177 === HintArrowType.field_3543) {
            var10 = true;
        }

        if (!var10) {
            this.method_1419(false);
            return;
        }
        (
            ScreenSpace.method_1835 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_1835>) &
                typeof ScreenSpace.method_1835
        )(this.field_3548, this.method_1397());
        if (!ScreenSpace.method_1836(this.field_3548)) {
            this.method_1419(false);
            return;
        }
        this.method_1419(true);
    }

    // 789 obf: bootstrap.bwk._ir
    method_647(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_647(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_725, method_4755);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3549: HintArrow }).field_3549 = this;
        (var1 as { field_699: unknown }).field_699 = arg1;
        (var1 as { field_3550: unknown }).field_3550 = arg2;
        (var1 as { field_3551: unknown }).field_3551 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 789 obf: bootstrap.bwk._it
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 =
            1 /
            (
                this.world as ({
                    method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
                } | null) & { method_3200: () => number }
            ).method_3200();
        const var2 = this.field_1481.field_259.getCanvasWidth();
        const var3 = this.field_1481.field_259.getCanvasHeight();
        const var4 = ((this.field_3548[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_3548[1] + 1) * var3 * var1) / 2 - this.field_3547!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_3547!.width / 2;
        const var7 = this.field_3547!.field_855.method_824();
        const var8 = var7.method_237(this.field_3547!.field_855.method_249());
        this.field_1481.field_259.field_928.method_812(
            var6,
            var5,
            var6 + this.field_3547!.width,
            var5 + this.field_3547!.height,
            0xffffffff,
            var8.field_319,
            var8.field_321,
            var8.field_320,
            var8.field_322,
            var7.method_195(),
            false
        );
    }

    // 789 obf: bootstrap.bwk._jc
    method_135(): void {
        this.method_1266().method_1791();
    }

    // 789 obf: bootstrap.bwk._eyd
    method_3199(): void {
        if (this.field_1177 === HintArrowType.field_3542) {
            const var1 = (
                this.method_1397() as {
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1438()
                .method_1439(this.method_1422(), this.field_119!.field_117[0], this.field_119!.field_117[2], true);
            this.field_3548[0] = this.field_119!.field_117[0];
            this.field_3548[1] = 0;
            this.field_3548[2] = this.field_119!.field_117[2];
            if (var1 !== -1) {
                this.field_3548[1] = this.field_119!.field_117[1] + var1;
                this.field_2715 = true;
            }
            (
                this.node as ({
                    method_1005: () => { getHeight: () => number };
                    method_1405: (arg0: unknown) => void;
                    method_422: (arg0: unknown) => void;
                    method_1435: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1797: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1797(this.field_3548);
        } else if (this.field_1177 === HintArrowType.field_3541 || this.field_1177 === HintArrowType.field_3543) {
            this.field_2715 = true;
        }
    }

    // 789 obf: bootstrap.bwk._ja
    method_1413(): void {
        this.method_1412(DrawableSortFlags.field_1555);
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
// 789 obf: bootstrap.bwk.d
class HintArrowDInstanceImpl {
    // 789 obf: bootstrap.bwk.d._bqh
    shaderTypeID: number;
    // 789 obf: bootstrap.bwk.d._eyb
    field_3549: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 789 obf: bootstrap.bwk.d._bqo
    field_699: undefined;
    // 789 obf: bootstrap.bwk.d._ctw
    field_3550: undefined;
    // 789 obf: bootstrap.bwk.d._cty
    field_3551: undefined;
    // 789 obf: bootstrap.bwk.d._cua
    alphaMode: undefined;
    // 789 obf: bootstrap.bqf._dvk
    field_703: unknown;
    // 789 obf: bootstrap.bqf._brj
    drawEyeDepth!: number;
    // 789 obf: bootstrap.bqf._fzd
    field_737!: boolean;
    // 789 obf: bootstrap.bqf._olo
    field_738!: number;
    // 789 obf: bootstrap.bqf._fzf
    field_739!: boolean;

    // 789 obf: bootstrap.bwk.d.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_246.id;
        this.field_3549 = undefined;
        this.field_699 = undefined;
        this.field_3550 = undefined;
        this.field_3551 = undefined;
        this.alphaMode = undefined;
    }

    // 789 obf: bootstrap.bwk.d._bbn
    execute(): void {
        this.field_3549!.mainDraw(this.field_699, this.field_3550, this.field_3551, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 789 obf: bootstrap.bwk.b
const method_4755 = () => {
    return new HintArrowDInstanceImpl();
};
