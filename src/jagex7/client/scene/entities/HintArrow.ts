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

// 831 obf: bootstrap.bfu.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.bfu.c
const field_6057 = vec3.create();
// 831 obf: bootstrap.bfu
export class HintArrow {
    // 831 obf: bootstrap.bfu._hn
    field_2118: {
        field_2178: { method_1690: (arg0: undefined) => { method_1290: () => { method_1059: unknown } } };
        field_2177: { method_1699: (arg0: undefined) => { method_1290: () => { method_1059: unknown } } };
        sceneManager: { method_1811: () => unknown };
        method_1810: () => { method_1690: () => { method_1290: () => unknown } };
        field_2119: { method_1607: () => number };
        field_936: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_1543: {
                method_1072: (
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
    // 831 obf: bootstrap.bfu._cid
    field_371: number;
    // 831 obf: bootstrap.bfu._fbs
    field_3374: number;
    // 831 obf: bootstrap.bfu._fbt
    field_3375: number;
    // 831 obf: bootstrap.bfu._cih
    field_3376: unknown;
    // 831 obf: bootstrap.bfu._cij
    field_1990: { field_1920: number[] } | undefined;
    // 831 obf: bootstrap.bfu._cil
    field_1571: number;
    // 831 obf: bootstrap.bfu._cic
    field_3377: boolean;
    // 831 obf: bootstrap.bfu._fbm
    field_3378: {
        height: number;
        width: number;
        field_1838: {
            method_814: () => {
                method_791: (arg0: unknown) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_767: () => unknown;
            };
            method_798: () => unknown;
        };
    } | null;
    // 831 obf: bootstrap.bfu._fbq
    field_3379: Float32Array;
    // 831 obf: bootstrap.bfu._cut
    world!: { method_1812: () => { method_1059: (arg0: null) => void }; method_2806: () => number };
    // 831 obf: bootstrap.on._fxa
    method_181!: typeof Entity.prototype.method_181;
    // 831 obf: bootstrap.on._fwc
    field_1020!: number;
    // 831 obf: bootstrap.on._jm
    method_1673!: typeof Entity.prototype.method_1673;
    // 831 obf: bootstrap.on._fzj
    method_1672!: typeof Entity.prototype.method_1672;
    // 831 obf: bootstrap.on._fwu
    method_1290!: () => GraphNode;
    // 831 obf: bootstrap.on._fww
    method_645!: typeof Entity.prototype.method_645;
    // 831 obf: bootstrap.on._fwy
    method_1636!: typeof Entity.prototype.method_1636;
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
    // 831 obf: bootstrap.on._fwd
    field_2156!: number;
    // 831 obf: bootstrap.on._fwe
    field_2157: { field_2158: unknown; field_2159: unknown }[] | undefined;
    // 831 obf: bootstrap.on.level
    level!: number;
    // 831 obf: bootstrap.on._fve
    field_2160: unknown;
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

    // 831 obf: bootstrap.bfu.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._cnv
            field_2178: { method_1690: (arg0: undefined) => { method_1290: () => { method_1059: unknown } } };
            // 831 obf: bootstrap._om
            field_2177: { method_1699: (arg0: undefined) => { method_1290: () => { method_1059: unknown } } };
            // 831 obf: bootstrap._clu
            sceneManager: { method_1811: () => unknown };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1690: () => { method_1290: () => unknown } };
            // 831 obf: bootstrap._bxs
            field_2119: { method_1607: () => number };
            // 831 obf: bootstrap._bh
            field_936: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_1543: {
                    method_1072: (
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
    // 831 obf: bootstrap.bfu.<init>
    constructor(
        arg0: {
            // 831 obf: bootstrap._cnv
            field_2178: { method_1690: (arg0: undefined) => { method_1290: () => { method_1059: unknown } } };
            // 831 obf: bootstrap._om
            field_2177: { method_1699: (arg0: undefined) => { method_1290: () => { method_1059: unknown } } };
            // 831 obf: bootstrap._clu
            sceneManager: { method_1811: () => unknown };

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1690: () => { method_1290: () => unknown } };
            // 831 obf: bootstrap._bxs
            field_2119: { method_1607: () => number };
            // 831 obf: bootstrap._bh
            field_936: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_1543: {
                    method_1072: (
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
        arg9: { field_1920: number[] } | undefined,
        arg10: number
    ) {
        this.field_3376 = undefined;
        this.field_1990 = undefined;

        this.field_3377 = false;
        this.field_3378 = null;
        this.field_3379 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('160 ');
        }

        (
            BrowserRuntime.method_36 as (
                arg0: HintArrow,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.field_2088, arg4);
        this.field_2118 = arg0;
        this.field_371 = arg5;
        this.field_3374 = arg6;
        this.field_3375 = arg8;
        this.field_3376 = arg7;
        this.field_1990 = arg9;
        this.field_1571 = arg10;
    }

    // 831 obf: bootstrap.bfu._fbv
    method_2803(): number {
        return this.field_3374;
    }

    // 831 obf: bootstrap.bfu._fbw
    method_2804(): unknown {
        return this.field_3376;
    }

    // 831 obf: bootstrap.bfu._sg
    method_434(): undefined {
        if (this.field_371 === HintArrowType.field_3371 || this.field_371 === HintArrowType.field_3373 || this.field_371 === HintArrowType.field_3372) {
            const var1 = this.method_645();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1824: () => unknown }).method_1824()) {
                if (this.field_371 === HintArrowType.field_3373) {
                    const var2 = (
                        this.field_2118.field_2178.method_1690 as ((arg0: unknown) => { method_1290: () => { method_1059: unknown } }) &
                            typeof this.field_2118.field_2178.method_1690
                    )(this.field_3376);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1290().method_1817();
                    }
                    (var2.method_1290().method_1059 as (arg0: unknown) => void)(this.method_1290());
                } else if (this.field_371 === HintArrowType.field_3371) {
                    const var3 = (
                        this.field_2118.field_2177.method_1699 as ((arg0: unknown) => { method_1290: () => { method_1059: unknown } }) &
                            typeof this.field_2118.field_2177.method_1699
                    )(this.field_3376);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1290().method_1817();
                    }
                    (var3.method_1290().method_1059 as (arg0: unknown) => void)(this.method_1290());
                } else if (this.field_371 === HintArrowType.field_3372) {
                    if (this.world !== this.field_2118.sceneManager.method_1811()) {
                        this.world = this.field_2118.sceneManager.method_1811() as {
                            method_1812: () => { method_1059: (arg0: null) => void };
                            method_2806: () => number;
                        };
                        (this.world.method_1812().method_1059 as (arg0: unknown) => void)(this.method_1290());
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.bfu._ja
    method_1369(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1658(arg0)) {
            if (this.method_645() === undefined) {
                this.method_1660(false);
            } else if (!this.field_3377) {
                this.method_2805();
                this.method_1660(false);
            } else {
                this.method_1657();
                this.method_1660(true);
            }
        } else if (!this.method_1659()) {
            return;
        }

        if (ReflectionManager.method_914()) {
            this.method_1662(false);
            return;
        }
        const var1 = EffectManager.method_758();
        const var2 = var1!.method_356(EffectId.field_645);
        if (var2) {
            this.method_1662(false);
            return;
        }
        const var3 = HardCodedSprites.method_1700(
            HardCodedSprites.field_2179.field_2187 as {
                field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
                field_1267: number;
            }
        );
        if (var3 === null) {
            this.method_1662(false);
            return;
        }
        (this.field_3378 as
            | {
                  height: number;
                  width: number;
                  field_1838: {
                      method_814: () => SpriteAtlasManager;
                      method_798: () => unknown;
                  };
              }
            | { field_1838: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_3374];
        const var4 = this.method_1290().method_1678();
        vec3.set(var4, this.field_3379);
        if (this.field_371 === HintArrowType.field_3372) {
            const var5 = this.field_2118.method_1810().method_1690().method_1290();
            (var5 as { method_375: (arg0: Float32Array<ArrayBufferLike>) => void }).method_375(field_6057);
            const var6 = this.field_3379[0] - field_6057[0];
            const var7 = this.field_3379[2] - field_6057[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_1571 * MapConstants.field_912;
            if (var8 > var9 * var9) {
                this.method_1662(false);
                return;
            }
        } else if (this.field_371 === HintArrowType.field_3371 || this.field_371 === HintArrowType.field_3373) {
            this.field_3379[1] += (this.method_645() as { method_1887: () => { method_1672: () => number } }).method_1887().method_1672();
        }

        let var10 = true;
        if (this.field_371 === HintArrowType.field_3371) {
            const var11 = (GameShell.field_553 * 1e3) / this.field_3375 / 2;
            var10 = this.field_2118.field_2119.method_1607() % (var11 * 2) < var11;
        } else if (this.field_371 === HintArrowType.field_3372) {
            var10 = this.field_2118.field_2119.method_1607() % 20 < 10;
        } else if (this.field_371 === HintArrowType.field_3373) {
            var10 = true;
        }

        if (!var10) {
            this.method_1662(false);
            return;
        }
        (
            ScreenSpace.method_2419 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2419>) &
                typeof ScreenSpace.method_2419
        )(this.field_3379, this.method_1641());
        if (!ScreenSpace.method_2420(this.field_3379)) {
            this.method_1662(false);
            return;
        }
        this.method_1662(true);
    }

    // 831 obf: bootstrap.bfu._it
    method_569(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_569(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_136, method_4797);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3380: HintArrow }).field_3380 = this;
        (var1 as { field_1015: unknown }).field_1015 = arg1;
        (var1 as { field_2941: unknown }).field_2941 = arg2;
        (var1 as { field_3381: unknown }).field_3381 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 831 obf: bootstrap.bfu._iv
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 = 1 / this.world.method_2806();
        const var2 = this.field_2118.field_936.getCanvasWidth();
        const var3 = this.field_2118.field_936.getCanvasHeight();
        const var4 = ((this.field_3379[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_3379[1] + 1) * var3 * var1) / 2 - this.field_3378!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_3378!.width / 2;
        const var7 = this.field_3378!.field_1838.method_814();
        const var8 = var7.method_791(this.field_3378!.field_1838.method_798());
        this.field_2118.field_936.field_1543.method_1072(
            var6,
            var5,
            var6 + this.field_3378!.width,
            var5 + this.field_3378!.height,
            0xffffffff,
            var8.field_1094,
            var8.field_1095,
            var8.field_1096,
            var8.field_1097,
            var7.method_767(),
            false
        );
    }

    // 831 obf: bootstrap.bfu._je
    method_420(): void {
        this.method_1290().method_1817();
    }

    // 831 obf: bootstrap.bfu._fca
    method_2805(): void {
        if (this.field_371 === HintArrowType.field_3372) {
            const var1 = (
                this.method_1641() as {
                    method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1681()
                .method_1682(this.method_1665(), this.field_1990!.field_1920[0], this.field_1990!.field_1920[2], true);
            this.field_3379[0] = this.field_1990!.field_1920[0];
            this.field_3379[1] = 0;
            this.field_3379[2] = this.field_1990!.field_1920[2];
            if (var1 !== -1) {
                this.field_3379[1] = this.field_1990!.field_1920[1] + var1;
                this.field_3377 = true;
            }
            (
                this.node as ({
                    method_1024: () => { getHeight: () => number };
                    method_1649: (arg0: unknown) => void;
                    method_375: (arg0: unknown) => void;
                    method_1678: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1823: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1823(this.field_3379);
        } else if (this.field_371 === HintArrowType.field_3371 || this.field_371 === HintArrowType.field_3373) {
            this.field_3377 = true;
        }
    }

    // 831 obf: bootstrap.bfu._jc
    method_1657(): void {
        this.method_1656(DrawableSortFlags.field_1831);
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
// 831 obf: bootstrap.bfu.d
class HintArrowDInstanceImpl {
    // 831 obf: bootstrap.bfu.d._brf
    shaderTypeID: number;
    // 831 obf: bootstrap.bfu.d._fby
    field_3380: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 831 obf: bootstrap.bfu.d._brm
    field_1015: undefined;
    // 831 obf: bootstrap.bfu.d._cvf
    field_2941: undefined;
    // 831 obf: bootstrap.bfu.d._cvh
    field_3381: undefined;
    // 831 obf: bootstrap.bfu.d._cvj
    alphaMode: undefined;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth!: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105!: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106!: number;
    // 831 obf: bootstrap.bor._gct
    field_1107!: boolean;

    // 831 obf: bootstrap.bfu.d.<init>
    constructor() {
        (BrowserRuntime.method_36 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_980.id;
        this.field_3380 = undefined;
        this.field_1015 = undefined;
        this.field_2941 = undefined;
        this.field_3381 = undefined;
        this.alphaMode = undefined;
    }

    // 831 obf: bootstrap.bfu.d._bcq
    execute(): void {
        this.field_3380!.mainDraw(this.field_1015, this.field_2941, this.field_3381, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 831 obf: bootstrap.bfu.b
const method_4797 = () => {
    return new HintArrowDInstanceImpl();
};
