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

// 822 obf: bootstrap.pq.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// Candidate method: _rt = mainLogic

// 822 obf: bootstrap.pq.c
const field_7021 = vec3.create();
// 822 obf: bootstrap.pq
export class HintArrow {
    // 822 obf: bootstrap.pq._hn
    field_1611: {
        field_1592: { method_1608: (arg0: undefined) => { method_1355: () => { method_1237: unknown } } };
        field_1591: { method_1617: (arg0: undefined) => { method_1355: () => { method_1237: unknown } } };
        sceneManager: { method_1810: () => unknown };
        method_1809: () => { method_1608: () => { method_1355: () => unknown } };
        field_1612: { method_1681: () => number };
        field_236: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_844: {
                method_762: (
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
    // 822 obf: bootstrap.pq._chf
    field_1301: number;
    // 822 obf: bootstrap.pq._fbl
    field_3260: number;
    // 822 obf: bootstrap.pq._fbm
    field_4246: number;
    // 822 obf: bootstrap.pq._chj
    field_3085: unknown;
    // 822 obf: bootstrap.pq._chk
    field_1520: { field_1460: number[] } | undefined;
    // 822 obf: bootstrap.pq._chl
    field_1334: number;
    // 822 obf: bootstrap.pq._che
    field_3087: boolean;
    // 822 obf: bootstrap.pq._fbj
    field_4247: {
        height: number;
        width: number;
        field_837: {
            method_569: () => {
                method_403: (arg0: unknown) => { field_534: unknown; field_535: unknown; field_536: unknown; field_537: unknown };
                method_180: () => unknown;
            };
            method_554: () => unknown;
        };
    } | null;
    // 822 obf: bootstrap.pq._fbk
    field_4248: Float32Array;
    // 822 obf: bootstrap.pq._cue
    world!: { method_1811: () => { method_1237: (arg0: null) => void }; method_3999: () => number };
    // 822 obf: bootstrap.bdf._fwc
    method_129!: typeof Entity.prototype.method_129;
    // 822 obf: bootstrap.bdf._fvf
    field_234!: number;
    // 822 obf: bootstrap.bdf._jr
    method_1666!: typeof Entity.prototype.method_1666;
    // 822 obf: bootstrap.bdf._fyl
    method_1665!: typeof Entity.prototype.method_1665;
    // 822 obf: bootstrap.bdf._fvx
    method_1355!: () => GraphNode;
    // 822 obf: bootstrap.bdf._fvy
    method_1145!: typeof Entity.prototype.method_1145;
    // 822 obf: bootstrap.bdf._fwa
    method_1629!: typeof Entity.prototype.method_1629;
    // 822 obf: bootstrap.bdf._fwe
    method_1630!: typeof Entity.prototype.method_1630;
    // 822 obf: bootstrap.bdf._fwf
    method_1631!: typeof Entity.prototype.method_1631;
    // 822 obf: bootstrap.bdf._fwg
    method_1632!: typeof Entity.prototype.method_1632;
    // 822 obf: bootstrap.bdf._fwi
    method_1633!: typeof Entity.prototype.method_1633;
    // 822 obf: bootstrap.bdf._fwk
    method_1634!: typeof Entity.prototype.method_1634;
    // 822 obf: bootstrap.bdf._fwm
    method_1635!: typeof Entity.prototype.method_1635;
    // 822 obf: bootstrap.bdf._fwn
    method_1636!: typeof Entity.prototype.method_1636;
    // 822 obf: bootstrap.bdf._fwo
    method_1637!: typeof Entity.prototype.method_1637;
    // 822 obf: bootstrap.bdf._fwq
    method_1638!: typeof Entity.prototype.method_1638;
    // 822 obf: bootstrap.bdf._fws
    method_1639!: typeof Entity.prototype.method_1639;
    // 822 obf: bootstrap.bdf._fwt
    method_1640!: typeof Entity.prototype.method_1640;
    // 822 obf: bootstrap.bdf._fwv
    method_1641!: typeof Entity.prototype.method_1641;
    // 822 obf: bootstrap.bdf._fwx
    method_939!: typeof Entity.prototype.method_939;
    // 822 obf: bootstrap.bdf._fwz
    method_1642!: typeof Entity.prototype.method_1642;
    // 822 obf: bootstrap.bdf._fxb
    method_1628!: typeof Entity.prototype.method_1628;
    // 822 obf: bootstrap.bdf._fxd
    method_1643!: typeof Entity.prototype.method_1643;
    // 822 obf: bootstrap.bdf._fxf
    method_1644!: typeof Entity.prototype.method_1644;
    // 822 obf: bootstrap.bdf._fxh
    method_1645!: typeof Entity.prototype.method_1645;
    // 822 obf: bootstrap.bdf._fxi
    method_1646!: typeof Entity.prototype.method_1646;
    // 822 obf: bootstrap.bdf._fxk
    method_1647!: typeof Entity.prototype.method_1647;
    // 822 obf: bootstrap.bdf._bdn
    method_347!: typeof Entity.prototype.method_347;
    // 822 obf: bootstrap.bdf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 822 obf: bootstrap.bdf._fxl
    method_1648!: typeof Entity.prototype.method_1648;
    // 822 obf: bootstrap.bdf._fxm
    method_1649!: typeof Entity.prototype.method_1649;
    // 822 obf: bootstrap.bdf._fxo
    method_1651!: typeof Entity.prototype.method_1651;
    // 822 obf: bootstrap.bdf._fxs
    method_1652!: typeof Entity.prototype.method_1652;
    // 822 obf: bootstrap.bdf._fxu
    method_1653!: typeof Entity.prototype.method_1653;
    // 822 obf: bootstrap.bdf._fxv
    method_1654!: typeof Entity.prototype.method_1654;
    // 822 obf: bootstrap.bdf._fxw
    method_1655!: typeof Entity.prototype.method_1655;
    // 822 obf: bootstrap.bdf._fxx
    method_1656!: typeof Entity.prototype.method_1656;
    // 822 obf: bootstrap.bdf._fxy
    method_1657!: typeof Entity.prototype.method_1657;
    // 822 obf: bootstrap.bdf._fxz
    method_1658!: typeof Entity.prototype.method_1658;
    // 822 obf: bootstrap.bdf._fya
    method_1659!: typeof Entity.prototype.method_1659;
    // 822 obf: bootstrap.bdf._fyb
    method_1660!: typeof Entity.prototype.method_1660;
    // 822 obf: bootstrap.bdf._fyf
    method_1661!: typeof Entity.prototype.method_1661;
    // 822 obf: bootstrap.bdf._fyh
    method_1662!: typeof Entity.prototype.method_1662;
    // 822 obf: bootstrap.bdf._fyj
    method_1663!: typeof Entity.prototype.method_1663;
    // 822 obf: bootstrap.bdf._fyk
    method_1664!: typeof Entity.prototype.method_1664;
    // 822 obf: bootstrap.bdf._fym
    method_1667!: typeof Entity.prototype.method_1667;
    // 822 obf: bootstrap.bdf._fyo
    method_1668!: typeof Entity.prototype.method_1668;
    // 822 obf: bootstrap.bdf._fyr
    method_1669!: typeof Entity.prototype.method_1669;
    // 822 obf: bootstrap.bdf._fys
    method_1670!: typeof Entity.prototype.method_1670;
    // 822 obf: bootstrap.bdf.node
    node!: {
        method_939: () => { getHeight: () => number };
        method_1642: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_251: (arg0: unknown) => void;
        method_1671: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 822 obf: bootstrap.bdf.parent
    parent!: { method_1641: unknown } | null;
    // 822 obf: bootstrap.bdf._fvg
    field_1613!: number;
    // 822 obf: bootstrap.bdf._fvi
    field_1614: { field_1615: unknown; field_1616: unknown }[] | undefined;
    // 822 obf: bootstrap.bdf.level
    level!: number;
    // 822 obf: bootstrap.bdf._fuf
    field_1617: unknown;
    // 822 obf: bootstrap.bdf._fvk
    field_1618!: number;
    // 822 obf: bootstrap.bdf._fvl
    field_1619!: number;
    // 822 obf: bootstrap.bdf._fvn
    field_1620!: boolean;
    // 822 obf: bootstrap.bdf._fvo
    field_1621: unknown;
    // 822 obf: bootstrap.bdf._fvq
    field_1622!: boolean;
    // 822 obf: bootstrap.bdf._fvr
    field_1623!: number;
    // 822 obf: bootstrap.bdf._fxq
    field_1624: unknown;
    // 822 obf: bootstrap.bdf._fvs
    field_1625!: boolean;
    // 822 obf: bootstrap.bdf._fvt
    field_1626!: boolean;
    // 822 obf: bootstrap.bdf._fvv
    field_1627!: boolean;

    // 822 obf: bootstrap.pq.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap._cnc
            field_1592: { method_1608: (arg0: undefined) => { method_1355: () => { method_1237: unknown } } };
            // 822 obf: bootstrap._oe
            field_1591: { method_1617: (arg0: undefined) => { method_1355: () => { method_1237: unknown } } };
            // 822 obf: bootstrap._cla
            sceneManager: { method_1810: () => unknown };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1608: () => { method_1355: () => unknown } };
            // 822 obf: bootstrap._bwx
            field_1612: { method_1681: () => number };
            // 822 obf: bootstrap._bi
            field_236: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_844: {
                    method_762: (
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
    // 822 obf: bootstrap.pq.<init>
    constructor(
        arg0: {
            // 822 obf: bootstrap._cnc
            field_1592: { method_1608: (arg0: undefined) => { method_1355: () => { method_1237: unknown } } };
            // 822 obf: bootstrap._oe
            field_1591: { method_1617: (arg0: undefined) => { method_1355: () => { method_1237: unknown } } };
            // 822 obf: bootstrap._cla
            sceneManager: { method_1810: () => unknown };

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1608: () => { method_1355: () => unknown } };
            // 822 obf: bootstrap._bwx
            field_1612: { method_1681: () => number };
            // 822 obf: bootstrap._bi
            field_236: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_844: {
                    method_762: (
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
        arg9: { field_1460: number[] } | undefined,
        arg10: number
    ) {
        this.field_3085 = undefined;
        this.field_1520 = undefined;

        this.field_3087 = false;
        this.field_4247 = null;
        this.field_4248 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('897 ');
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1604, arg4);
        this.field_1611 = arg0;
        this.field_1301 = arg5;
        this.field_3260 = arg6;
        this.field_4246 = arg8;
        this.field_3085 = arg7;
        this.field_1520 = arg9;
        this.field_1334 = arg10;
    }

    // 822 obf: bootstrap.pq._fbn
    method_2969(): number {
        return this.field_3260;
    }

    // 822 obf: bootstrap.pq._fbp
    method_4035(): unknown {
        return this.field_3085;
    }

    // 822 obf: bootstrap.pq._rt
    method_196(): undefined {
        if (this.field_1301 === HintArrowType.field_3082 || this.field_1301 === HintArrowType.field_3084 || this.field_1301 === HintArrowType.field_3083) {
            const var1 = this.method_1145();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1823: () => unknown }).method_1823()) {
                if (this.field_1301 === HintArrowType.field_3084) {
                    const var2 = (
                        this.field_1611.field_1592.method_1608 as ((arg0: unknown) => { method_1355: () => { method_1237: unknown } }) &
                            typeof this.field_1611.field_1592.method_1608
                    )(this.field_3085);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1355().method_1816();
                    }
                    (var2.method_1355().method_1237 as (arg0: unknown) => void)(this.method_1355());
                } else if (this.field_1301 === HintArrowType.field_3082) {
                    const var3 = (
                        this.field_1611.field_1591.method_1617 as ((arg0: unknown) => { method_1355: () => { method_1237: unknown } }) &
                            typeof this.field_1611.field_1591.method_1617
                    )(this.field_3085);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1355().method_1816();
                    }
                    (var3.method_1355().method_1237 as (arg0: unknown) => void)(this.method_1355());
                } else if (this.field_1301 === HintArrowType.field_3083) {
                    if (this.world !== this.field_1611.sceneManager.method_1810()) {
                        this.world = this.field_1611.sceneManager.method_1810() as {
                            method_1811: () => { method_1237: (arg0: null) => void };
                            method_3999: () => number;
                        };
                        (this.world.method_1811().method_1237 as (arg0: unknown) => void)(this.method_1355());
                    }
                }
            }
        }
    }

    // 822 obf: bootstrap.pq._jh
    method_1178(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1651(arg0)) {
            if (this.method_1145() === undefined) {
                this.method_1653(false);
            } else if (!this.field_3087) {
                this.method_4036();
                this.method_1653(false);
            } else {
                this.method_1650();
                this.method_1653(true);
            }
        } else if (!this.method_1652()) {
            return;
        }

        if (ReflectionManager.method_716()) {
            this.method_1655(false);
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_285(EffectId.field_384);
        if (var2) {
            this.method_1655(false);
            return;
        }
        const var3 = HardCodedSprites.method_1834(
            HardCodedSprites.field_1746.field_1754 as {
                field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
                field_614: number;
            }
        );
        if (var3 === null) {
            this.method_1655(false);
            return;
        }
        (this.field_4247 as
            | {
                  height: number;
                  width: number;
                  field_837: {
                      method_569: () => SpriteAtlasManager;
                      method_554: () => unknown;
                  };
              }
            | { field_837: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_3260];
        const var4 = this.method_1355().method_1671();
        vec3.set(var4, this.field_4248);
        if (this.field_1301 === HintArrowType.field_3083) {
            const var5 = this.field_1611.method_1809().method_1608().method_1355();
            (var5 as { method_251: (arg0: Float32Array<ArrayBufferLike>) => void }).method_251(field_7021);
            const var6 = this.field_4248[0] - field_7021[0];
            const var7 = this.field_4248[2] - field_7021[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_1334 * MapConstants.field_1133;
            if (var8 > var9 * var9) {
                this.method_1655(false);
                return;
            }
        } else if (this.field_1301 === HintArrowType.field_3082 || this.field_1301 === HintArrowType.field_3084) {
            this.field_4248[1] += (this.method_1145() as { method_1873: () => { method_1665: () => number } }).method_1873().method_1665();
        }

        let var10 = true;
        if (this.field_1301 === HintArrowType.field_3082) {
            const var11 = (GameShell.field_1006 * 1e3) / this.field_4246 / 2;
            var10 = this.field_1611.field_1612.method_1681() % (var11 * 2) < var11;
        } else if (this.field_1301 === HintArrowType.field_3083) {
            var10 = this.field_1611.field_1612.method_1681() % 20 < 10;
        } else if (this.field_1301 === HintArrowType.field_3084) {
            var10 = true;
        }

        if (!var10) {
            this.method_1655(false);
            return;
        }
        (
            ScreenSpace.method_2213 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2213>) &
                typeof ScreenSpace.method_2213
        )(this.field_4248, this.method_1634());
        if (!ScreenSpace.method_2214(this.field_4248)) {
            this.method_1655(false);
            return;
        }
        this.method_1655(true);
    }

    // 822 obf: bootstrap.pq._jd
    method_334(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_334(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_444, method_5393);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_4249: HintArrow }).field_4249 = this;
        (var1 as { field_495: unknown }).field_495 = arg1;
        (var1 as { field_3675: unknown }).field_3675 = arg2;
        (var1 as { field_3676: unknown }).field_3676 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 822 obf: bootstrap.pq._jf
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 = 1 / this.world.method_3999();
        const var2 = this.field_1611.field_236.getCanvasWidth();
        const var3 = this.field_1611.field_236.getCanvasHeight();
        const var4 = ((this.field_4248[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_4248[1] + 1) * var3 * var1) / 2 - this.field_4247!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_4247!.width / 2;
        const var7 = this.field_4247!.field_837.method_569();
        const var8 = var7.method_403(this.field_4247!.field_837.method_554());
        this.field_1611.field_236.field_844.method_762(
            var6,
            var5,
            var6 + this.field_4247!.width,
            var5 + this.field_4247!.height,
            0xffffffff,
            var8.field_534,
            var8.field_535,
            var8.field_536,
            var8.field_537,
            var7.method_180(),
            false
        );
    }

    // 822 obf: bootstrap.pq._jk
    method_150(): void {
        this.method_1355().method_1816();
    }

    // 822 obf: bootstrap.pq._fbr
    method_4036(): void {
        if (this.field_1301 === HintArrowType.field_3083) {
            const var1 = (
                this.method_1634() as {
                    method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1674()
                .method_1675(this.method_1658(), this.field_1520!.field_1460[0], this.field_1520!.field_1460[2], true);
            this.field_4248[0] = this.field_1520!.field_1460[0];
            this.field_4248[1] = 0;
            this.field_4248[2] = this.field_1520!.field_1460[2];
            if (var1 !== -1) {
                this.field_4248[1] = this.field_1520!.field_1460[1] + var1;
                this.field_3087 = true;
            }
            (
                this.node as ({
                    method_939: () => { getHeight: () => number };
                    method_1642: (arg0: unknown) => void;
                    method_251: (arg0: unknown) => void;
                    method_1671: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1822: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1822(this.field_4248);
        } else if (this.field_1301 === HintArrowType.field_3082 || this.field_1301 === HintArrowType.field_3084) {
            this.field_3087 = true;
        }
    }

    // 822 obf: bootstrap.pq._ji
    method_1650(): void {
        this.method_1649(DrawableSortFlags.field_1499);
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
// 822 obf: bootstrap.pq.d
class HintArrowDInstanceImpl {
    // 822 obf: bootstrap.pq.d._bqi
    shaderTypeID: number;
    // 822 obf: bootstrap.pq.d._fbq
    field_4249: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 822 obf: bootstrap.pq.d._bqo
    field_495: undefined;
    // 822 obf: bootstrap.pq.d._cut
    field_3675: undefined;
    // 822 obf: bootstrap.pq.d._cuu
    field_3676: undefined;
    // 822 obf: bootstrap.pq.d._cuw
    alphaMode: undefined;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth!: number;
    // 822 obf: bootstrap.nf._gbt
    field_482!: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483!: number;
    // 822 obf: bootstrap.nf._gbu
    field_484!: boolean;

    // 822 obf: bootstrap.pq.d.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_220.id;
        this.field_4249 = undefined;
        this.field_495 = undefined;
        this.field_3675 = undefined;
        this.field_3676 = undefined;
        this.alphaMode = undefined;
    }

    // 822 obf: bootstrap.pq.d._bcg
    execute(): void {
        this.field_4249!.mainDraw(this.field_495, this.field_3675, this.field_3676, this.alphaMode);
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

// 822 obf: bootstrap.pq.b
const method_5393 = () => {
    return new HintArrowDInstanceImpl();
};
