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

// 854 obf: bootstrap.et.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// Candidate method: _rz = mainLogic

// 854 obf: bootstrap.et.c
const field_5837 = vec3.create();
// 854 obf: bootstrap.et
export class HintArrow {
    // 854 obf: bootstrap.et._hq
    field_2833: {
        field_2342: { method_2315: (arg0: undefined) => { method_1079: () => { method_854: unknown } } };
        field_2341: { method_2314: (arg0: undefined) => { method_1079: () => { method_854: unknown } } };
        sceneManager: { method_2308: () => unknown };
        method_2311: () => { method_2315: () => { method_1079: () => unknown } };
        field_2329: { method_2107: () => number };
        field_261: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_1369: {
                method_1253: (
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
    // 854 obf: bootstrap.et._cho
    field_1066: number;
    // 854 obf: bootstrap.et._eyp
    field_2837: number;
    // 854 obf: bootstrap.et._eyq
    field_2838: number;
    // 854 obf: bootstrap.et._chs
    field_2834: unknown;
    // 854 obf: bootstrap.et._chu
    field_1518: { field_1468: number[] } | undefined;
    // 854 obf: bootstrap.et._chw
    field_1446: number;
    // 854 obf: bootstrap.et._chn
    field_2836: boolean;
    // 854 obf: bootstrap.et._eyl
    field_2839: {
        height: number;
        width: number;
        field_1378: {
            method_586: () => {
                method_564: (arg0: unknown) => { field_570: unknown; field_571: unknown; field_572: unknown; field_573: unknown };
                method_558: () => unknown;
            };
            method_571: () => unknown;
        };
    } | null;
    // 854 obf: bootstrap.et._eyn
    field_2840: Float32Array;
    // 854 obf: bootstrap.et._cku
    world!: { method_2193: () => { method_854: (arg0: null) => void }; method_1987: () => unknown; method_2209: () => number };
    // 854 obf: bootstrap.bui._fui
    method_300!: typeof Entity.prototype.method_300;
    // 854 obf: bootstrap.bui._ftn
    field_435!: number;
    // 854 obf: bootstrap.bui._fue
    method_1079!: () => GraphNode;
    // 854 obf: bootstrap.bui._fug
    method_778!: typeof Entity.prototype.method_778;
    // 854 obf: bootstrap.bui._fuh
    method_1445!: typeof Entity.prototype.method_1445;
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
    // 854 obf: bootstrap.bui._ftp
    field_1503!: number;
    // 854 obf: bootstrap.bui._ftq
    field_1504: { field_1505: unknown; field_1506: unknown }[] | undefined;
    // 854 obf: bootstrap.bui.level
    level!: number;
    // 854 obf: bootstrap.bui._fso
    field_1507: unknown;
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

    // 854 obf: bootstrap.et.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap._cns
            field_2342: { method_2315: (arg0: undefined) => { method_1079: () => { method_854: unknown } } };
            // 854 obf: bootstrap._oi
            field_2341: { method_2314: (arg0: undefined) => { method_1079: () => { method_854: unknown } } };
            // 854 obf: bootstrap._clo
            sceneManager: { method_2308: () => unknown };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2315: () => { method_1079: () => unknown } };
            // 854 obf: bootstrap._bwz
            field_2329: { method_2107: () => number };
            // 854 obf: bootstrap._bi
            field_261: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_1369: {
                    method_1253: (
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
    // 854 obf: bootstrap.et.<init>
    constructor(
        arg0: {
            // 854 obf: bootstrap._cns
            field_2342: { method_2315: (arg0: undefined) => { method_1079: () => { method_854: unknown } } };
            // 854 obf: bootstrap._oi
            field_2341: { method_2314: (arg0: undefined) => { method_1079: () => { method_854: unknown } } };
            // 854 obf: bootstrap._clo
            sceneManager: { method_2308: () => unknown };

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2315: () => { method_1079: () => unknown } };
            // 854 obf: bootstrap._bwz
            field_2329: { method_2107: () => number };
            // 854 obf: bootstrap._bi
            field_261: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_1369: {
                    method_1253: (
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
        arg9: { field_1468: number[] } | undefined,
        arg10: number
    ) {
        this.field_2834 = undefined;
        this.field_1518 = undefined;

        this.field_2836 = false;
        this.field_2839 = null;
        this.field_2840 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1160 ');
        }

        (
            BrowserRuntime.method_16 as (
                arg0: HintArrow,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1052, arg4);
        this.field_2833 = arg0;
        this.field_1066 = arg5;
        this.field_2837 = arg6;
        this.field_2838 = arg8;
        this.field_2834 = arg7;
        this.field_1518 = arg9;
        this.field_1446 = arg10;
    }

    // 854 obf: bootstrap.et._eys
    method_2318(): number {
        return this.field_2837;
    }

    // 854 obf: bootstrap.et._eyu
    method_2319(): unknown {
        return this.field_2834;
    }

    // 854 obf: bootstrap.et._rz
    method_291(): undefined {
        if (this.field_1066 === HintArrowType.field_2830 || this.field_1066 === HintArrowType.field_2832 || this.field_1066 === HintArrowType.field_2831) {
            const var1 = this.method_778();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1708: () => unknown }).method_1708()) {
                if (this.field_1066 === HintArrowType.field_2832) {
                    const var2 = (
                        this.field_2833.field_2342.method_2315 as ((arg0: unknown) => { method_1079: () => { method_854: unknown } }) &
                            typeof this.field_2833.field_2342.method_2315
                    )(this.field_2834);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1079().method_1764();
                    }
                    (var2.method_1079().method_854 as (arg0: unknown) => void)(this.method_1079());
                } else if (this.field_1066 === HintArrowType.field_2830) {
                    const var3 = (
                        this.field_2833.field_2341.method_2314 as ((arg0: unknown) => { method_1079: () => { method_854: unknown } }) &
                            typeof this.field_2833.field_2341.method_2314
                    )(this.field_2834);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1079().method_1764();
                    }
                    (var3.method_1079().method_854 as (arg0: unknown) => void)(this.method_1079());
                } else if (this.field_1066 === HintArrowType.field_2831) {
                    if (this.world !== this.field_2833.sceneManager.method_2308()) {
                        this.world = this.field_2833.sceneManager.method_2308() as {
                            method_2193: () => { method_854: (arg0: null) => void };
                            method_1987: () => unknown;
                            method_2209: () => number;
                        };
                        (this.world.method_2193().method_854 as (arg0: unknown) => void)(this.method_1079());
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.et._jh
    method_1467(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1468(arg0)) {
            if (this.method_778() === undefined) {
                this.method_1470(false);
            } else if (!this.field_2836) {
                this.method_2320();
                this.method_1470(false);
            } else {
                this.method_1466();
                this.method_1470(true);
            }
        } else if (!this.method_1469()) {
            return;
        }

        if (ReflectionManager.method_344()) {
            this.method_1472(false);
            return;
        }
        if (this.world.method_1987()) {
            return;
        }
        const var1 = EffectManager.method_703();
        const var2 = var1!.method_126(EffectId.field_87);
        if (var2) {
            this.method_1472(false);
            return;
        }
        const var3 = HardCodedSprites.method_2105(
            HardCodedSprites.field_2330.field_2338 as {
                field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
                field_587: number;
            }
        );
        if (var3 === null) {
            this.method_1472(false);
            return;
        }
        (this.field_2839 as
            | {
                  height: number;
                  width: number;
                  field_1378: {
                      method_586: () => SpriteAtlasManager;
                      method_571: () => unknown;
                  };
              }
            | { field_1378: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_2837];
        const var4 = this.method_1079().method_1488();
        vec3.set(var4, this.field_2840);
        if (this.field_1066 === HintArrowType.field_2831) {
            const var5 = this.field_2833.method_2311().method_2315().method_1079();
            (var5 as { method_48: (arg0: Float32Array<ArrayBufferLike>) => void }).method_48(field_5837);
            const var6 = this.field_2840[0] - field_5837[0];
            const var7 = this.field_2840[2] - field_5837[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_1446 * MapConstants.field_982;
            if (var8 > var9 * var9) {
                this.method_1472(false);
                return;
            }
        } else if (this.field_1066 === HintArrowType.field_2830 || this.field_1066 === HintArrowType.field_2832) {
            this.field_2840[1] += (this.method_778() as { method_1762: () => { method_1482: () => number } }).method_1762().method_1482();
        }

        let var10 = true;
        if (this.field_1066 === HintArrowType.field_2830) {
            const var11 = (GameShell.field_1329 * 1e3) / this.field_2838 / 2;
            var10 = this.field_2833.field_2329.method_2107() % (var11 * 2) < var11;
        } else if (this.field_1066 === HintArrowType.field_2831) {
            var10 = this.field_2833.field_2329.method_2107() % 20 < 10;
        } else if (this.field_1066 === HintArrowType.field_2832) {
            var10 = true;
        }

        if (!var10) {
            this.method_1472(false);
            return;
        }
        (
            ScreenSpace.method_2089 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2089>) &
                typeof ScreenSpace.method_2089
        )(this.field_2840, this.method_1450());
        if (!ScreenSpace.method_2090(this.field_2840)) {
            this.method_1472(false);
            return;
        }
        this.method_1472(true);
    }

    // 854 obf: bootstrap.et._jf
    method_612(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_612(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_717, method_4726);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_2841: HintArrow }).field_2841 = this;
        (var1 as { field_413: unknown }).field_413 = arg1;
        (var1 as { field_1525: unknown }).field_1525 = arg2;
        (var1 as { field_1526: unknown }).field_1526 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 854 obf: bootstrap.et._jg
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 = 1 / this.world.method_2209();
        const var2 = this.field_2833.field_261.getCanvasWidth();
        const var3 = this.field_2833.field_261.getCanvasHeight();
        const var4 = ((this.field_2840[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_2840[1] + 1) * var3 * var1) / 2 - this.field_2839!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_2839!.width / 2;
        const var7 = this.field_2839!.field_1378.method_586();
        const var8 = var7.method_564(this.field_2839!.field_1378.method_571());
        this.field_2833.field_261.field_1369.method_1253(
            var6,
            var5,
            var6 + this.field_2839!.width,
            var5 + this.field_2839!.height,
            0xffffffff,
            var8.field_570,
            var8.field_571,
            var8.field_572,
            var8.field_573,
            var7.method_558(),
            false
        );
    }

    // 854 obf: bootstrap.et._jl
    method_302(): void {
        this.method_1079().method_1764();
    }

    // 854 obf: bootstrap.et._eyy
    method_2320(): void {
        if (this.field_1066 === HintArrowType.field_2831) {
            const var1 = (
                this.method_1450() as {
                    method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1491()
                .method_1492(this.method_1475(), this.field_1518!.field_1468[0], this.field_1518!.field_1468[2], true);
            this.field_2840[0] = this.field_1518!.field_1468[0];
            this.field_2840[1] = 0;
            this.field_2840[2] = this.field_1518!.field_1468[2];
            if (var1 !== -1) {
                this.field_2840[1] = this.field_1518!.field_1468[1] + var1;
                this.field_2836 = true;
            }
            (
                this.node as ({
                    method_89: () => { getHeight: () => number };
                    method_1458: (arg0: unknown) => void;
                    method_48: (arg0: unknown) => void;
                    method_1488: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1766: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1766(this.field_2840);
        } else if (this.field_1066 === HintArrowType.field_2830 || this.field_1066 === HintArrowType.field_2832) {
            this.field_2836 = true;
        }
    }

    // 854 obf: bootstrap.et._jk
    method_1466(): void {
        this.method_1465(DrawableSortFlags.field_1499);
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
// 854 obf: bootstrap.et.d
class HintArrowDInstanceImpl {
    // 854 obf: bootstrap.et.d._bqp
    shaderTypeID: number;
    // 854 obf: bootstrap.et.d._eyw
    field_2841: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 854 obf: bootstrap.et.d._bqw
    field_413: undefined;
    // 854 obf: bootstrap.et.d._cvc
    field_1525: undefined;
    // 854 obf: bootstrap.et.d._cve
    field_1526: undefined;
    // 854 obf: bootstrap.et.d._cvg
    alphaMode: undefined;
    // 854 obf: bootstrap.yl._duv
    field_399: unknown;
    // 854 obf: bootstrap.yl._brv
    drawEyeDepth!: number;
    // 854 obf: bootstrap.yl._gaj
    field_711!: boolean;
    // 854 obf: bootstrap.yl._ozw
    field_712!: number;
    // 854 obf: bootstrap.yl._gak
    field_713!: boolean;

    // 854 obf: bootstrap.et.d.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_249.id;
        this.field_2841 = undefined;
        this.field_413 = undefined;
        this.field_1525 = undefined;
        this.field_1526 = undefined;
        this.alphaMode = undefined;
    }

    // 854 obf: bootstrap.et.d._bcb
    execute(): void {
        this.field_2841!.mainDraw(this.field_413, this.field_1525, this.field_1526, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 854 obf: bootstrap.et.b
const method_4726 = () => {
    return new HintArrowDInstanceImpl();
};
