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

// 780 obf: bootstrap.bbq.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// 780 obf: bootstrap.bbq.c
const field_6489 = vec3.create();
// 780 obf: bootstrap.bbq
export class HintArrow {
    // 780 obf: bootstrap.bbq._hd
    field_1457: {
        field_1460: { method_1481: (arg0: undefined) => { method_1100: () => { method_1092: unknown } } };
        field_1461: { method_1482: (arg0: undefined) => { method_1100: () => { method_1092: unknown } } };
        method_1523: () => { method_1481: () => { method_1100: () => unknown } };
        field_1459: { method_1480: () => number };
        field_266: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_927: {
                method_228: (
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
    // 780 obf: bootstrap.bbq._chn
    field_559: number;
    // 780 obf: bootstrap.bbq._ewk
    field_3424: number;
    // 780 obf: bootstrap.bbq._ewl
    field_4000: number;
    // 780 obf: bootstrap.bbq._chr
    field_3722: unknown;
    // 780 obf: bootstrap.bbq._chs
    field_955: { field_953: number[] } | undefined;
    // 780 obf: bootstrap.bbq._chu
    field_1184: number;
    // 780 obf: bootstrap.bbq._chm
    field_3724: boolean;
    // 780 obf: bootstrap.bbq._ewh
    field_4001: {
        height: number;
        width: number;
        field_465: {
            method_240: () => {
                method_241: (arg0: unknown) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_242: () => unknown;
            };
            method_243: () => unknown;
        };
    } | null;
    // 780 obf: bootstrap.bbq._ewj
    field_4002: Float32Array;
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

    // 780 obf: bootstrap.bbq.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._cmm
            field_1460: { method_1481: (arg0: undefined) => { method_1100: () => { method_1092: unknown } } };
            // 780 obf: bootstrap._nv
            field_1461: { method_1482: (arg0: undefined) => { method_1100: () => { method_1092: unknown } } };

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1481: () => { method_1100: () => unknown } };
            // 780 obf: bootstrap._bwp
            field_1459: { method_1480: () => number };
            // 780 obf: bootstrap._bk
            field_266: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_927: {
                    method_228: (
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
    // 780 obf: bootstrap.bbq.<init>
    constructor(
        arg0: {
            // 780 obf: bootstrap._cmm
            field_1460: { method_1481: (arg0: undefined) => { method_1100: () => { method_1092: unknown } } };
            // 780 obf: bootstrap._nv
            field_1461: { method_1482: (arg0: undefined) => { method_1100: () => { method_1092: unknown } } };

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1481: () => { method_1100: () => unknown } };
            // 780 obf: bootstrap._bwp
            field_1459: { method_1480: () => number };
            // 780 obf: bootstrap._bk
            field_266: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_927: {
                    method_228: (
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
        arg9: { field_953: number[] } | undefined,
        arg10: number
    ) {
        this.field_3722 = undefined;
        this.field_955 = undefined;

        this.field_3724 = false;
        this.field_4001 = null;
        this.field_4002 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('779 ');
        }

        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_1449, arg4);
        this.field_1457 = arg0;
        this.field_559 = arg5;
        this.field_3424 = arg6;
        this.field_4000 = arg8;
        this.field_3722 = arg7;
        this.field_955 = arg9;
        this.field_1184 = arg10;
    }

    // 780 obf: bootstrap.bbq._ewm
    method_3088(): number {
        return this.field_3424;
    }

    // 780 obf: bootstrap.bbq._ewn
    method_3797(): unknown {
        return this.field_3722;
    }

    // 780 obf: bootstrap.bbq._rn
    method_567(): undefined {
        if (this.field_559 === HintArrowType.field_3525 || this.field_559 === HintArrowType.field_3527) {
            const var1 = this.method_1090();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1540: () => unknown }).method_1540()) {
                if (this.field_559 === HintArrowType.field_3527) {
                    const var2 = (
                        this.field_1457.field_1460.method_1481 as ((arg0: unknown) => { method_1100: () => { method_1092: unknown } }) &
                            typeof this.field_1457.field_1460.method_1481
                    )(this.field_3722);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1100().method_1488();
                    }
                    (var2.method_1100().method_1092 as (arg0: unknown) => void)(this.method_1100());
                } else if (this.field_559 === HintArrowType.field_3525) {
                    const var3 = (
                        this.field_1457.field_1461.method_1482 as ((arg0: unknown) => { method_1100: () => { method_1092: unknown } }) &
                            typeof this.field_1457.field_1461.method_1482
                    )(this.field_3722);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1100().method_1488();
                    }
                    (var3.method_1100().method_1092 as (arg0: unknown) => void)(this.method_1100());
                }
            }
        }
    }

    // 780 obf: bootstrap.bbq._il
    method_1348(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1415(arg0)) {
            if (this.method_1090() === undefined) {
                this.method_1417(false);
            } else if (!this.field_3724) {
                this.method_3798();
                this.method_1417(false);
            } else {
                this.method_1414();
                this.method_1417(true);
            }
        } else if (!this.method_1416()) {
            return;
        }

        if (ReflectionManager.method_949()) {
            this.method_1419(false);
            return;
        }
        const var1 = EffectManager.method_889();
        const var2 = var1!.method_178(EffectId.field_385);
        if (var2) {
            this.method_1419(false);
            return;
        }
        const var3 = HardCodedSprites.method_2586(
            HardCodedSprites.field_3032.field_3042 as {
                field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
                field_327: unknown;
            }
        );
        if (var3 === null) {
            this.method_1419(false);
            return;
        }
        (this.field_4001 as
            | {
                  height: number;
                  width: number;
                  field_465: {
                      method_240: () => SpriteAtlasManager;
                      method_243: () => unknown;
                  };
              }
            | { field_465: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_3424];
        const var4 = this.method_1100().method_1435();
        vec3.set(var4, this.field_4002);
        if (this.field_559 === HintArrowType.field_3526) {
            const var5 = this.field_1457.method_1523().method_1481().method_1100();
            (var5 as { method_46: (arg0: Float32Array<ArrayBufferLike>) => void }).method_46(field_6489);
            const var6 = this.field_4002[0] - field_6489[0];
            const var7 = this.field_4002[2] - field_6489[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_1184 * MapConstants.field_937;
            if (var8 > var9 * var9) {
                this.method_1419(false);
                return;
            }
        } else if (this.field_559 === HintArrowType.field_3525 || this.field_559 === HintArrowType.field_3527) {
            this.field_4002[1] += (this.method_1090() as { method_1538: () => { method_1429: () => number } }).method_1538().method_1429();
        }

        let var10 = true;
        if (this.field_559 === HintArrowType.field_3525) {
            const var11 = (GameShell.field_698 * 1e3) / this.field_4000 / 2;
            var10 = this.field_1457.field_1459.method_1480() % (var11 * 2) < var11;
        } else if (this.field_559 === HintArrowType.field_3526) {
            var10 = this.field_1457.field_1459.method_1480() % 20 < 10;
        } else if (this.field_559 === HintArrowType.field_3527) {
            var10 = true;
        }

        if (!var10) {
            this.method_1419(false);
            return;
        }
        (
            ScreenSpace.method_2844 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2844>) &
                typeof ScreenSpace.method_2844
        )(this.field_4002, this.method_1398());
        if (!ScreenSpace.method_2845(this.field_4002)) {
            this.method_1419(false);
            return;
        }
        this.method_1419(true);
    }

    // 780 obf: bootstrap.bbq._ih
    method_707(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_707(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_827, method_5055);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_4003: HintArrow }).field_4003 = this;
        (var1 as { field_280: unknown }).field_280 = arg1;
        (var1 as { field_3742: unknown }).field_3742 = arg2;
        (var1 as { field_3906: unknown }).field_3906 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 780 obf: bootstrap.bbq._ij
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 =
            1 /
            (
                this.world as ({
                    method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
                } | null) & { method_3734: () => number }
            ).method_3734();
        const var2 = this.field_1457.field_266.getCanvasWidth();
        const var3 = this.field_1457.field_266.getCanvasHeight();
        const var4 = ((this.field_4002[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_4002[1] + 1) * var3 * var1) / 2 - this.field_4001!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_4001!.width / 2;
        const var7 = this.field_4001!.field_465.method_240();
        const var8 = var7.method_241(this.field_4001!.field_465.method_243());
        this.field_1457.field_266.field_927.method_228(
            var6,
            var5,
            var6 + this.field_4001!.width,
            var5 + this.field_4001!.height,
            0xffffffff,
            var8.field_461,
            var8.field_462,
            var8.field_463,
            var8.field_464,
            var7.method_242(),
            false
        );
    }

    // 780 obf: bootstrap.bbq._iq
    method_607(): void {
        this.method_1100().method_1488();
    }

    // 780 obf: bootstrap.bbq._ewq
    method_3798(): void {
        if (this.field_559 === HintArrowType.field_3526) {
            const var1 = (
                this.method_1398() as {
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1438()
                .method_1439(this.method_1422(), this.field_955!.field_953[0], this.field_955!.field_953[2], true);
            this.field_4002[0] = this.field_955!.field_953[0];
            this.field_4002[1] = 0;
            this.field_4002[2] = this.field_955!.field_953[2];
            if (var1 !== -1) {
                this.field_4002[1] = this.field_955!.field_953[1] + var1;
                this.field_3724 = true;
            }
            (
                this.node as ({
                    method_1058: () => { getHeight: () => number };
                    method_1406: (arg0: unknown) => void;
                    method_46: (arg0: unknown) => void;
                    method_1435: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1486: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1486(this.field_4002);
        } else if (this.field_559 === HintArrowType.field_3525 || this.field_559 === HintArrowType.field_3527) {
            this.field_3724 = true;
        }
    }

    // 780 obf: bootstrap.bbq._io
    method_1414(): void {
        this.method_1413(DrawableSortFlags.field_1278);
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
// 780 obf: bootstrap.bbq.d
class HintArrowDInstanceImpl {
    // 780 obf: bootstrap.bbq.d._bqb
    shaderTypeID: number;
    // 780 obf: bootstrap.bbq.d._ewo
    field_4003: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 780 obf: bootstrap.bbq.d._bqh
    field_280: undefined;
    // 780 obf: bootstrap.bbq.d._cti
    field_3742: undefined;
    // 780 obf: bootstrap.bbq.d._ctj
    field_3906: undefined;
    // 780 obf: bootstrap.bbq.d._ctl
    alphaMode: undefined;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth!: number;
    // 780 obf: bootstrap.gi._fwm
    field_909!: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910!: number;
    // 780 obf: bootstrap.gi._fwn
    field_911!: boolean;

    // 780 obf: bootstrap.bbq.d.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_773.id;
        this.field_4003 = undefined;
        this.field_280 = undefined;
        this.field_3742 = undefined;
        this.field_3906 = undefined;
        this.alphaMode = undefined;
    }

    // 780 obf: bootstrap.bbq.d._bce
    execute(): void {
        this.field_4003!.mainDraw(this.field_280, this.field_3742, this.field_3906, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 780 obf: bootstrap.bbq.b
const method_5055 = () => {
    return new HintArrowDInstanceImpl();
};
