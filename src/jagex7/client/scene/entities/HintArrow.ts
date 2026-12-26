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

// 783 obf: bootstrap.um.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// 783 obf: bootstrap.um.c
const field_6431 = vec3.create();
// 783 obf: bootstrap.um
export class HintArrow {
    // 783 obf: bootstrap.um._hk
    field_2814: {
        field_2702: { method_1748: (arg0: undefined) => { method_1337: () => { method_1444: unknown } } };
        field_2701: { method_2343: (arg0: undefined) => { method_1337: () => { method_1444: unknown } } };
        method_1744: () => { method_1748: () => { method_1337: () => unknown } };
        field_1693: { method_1746: () => number };
        field_159: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_215: {
                method_771: (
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
    // 783 obf: bootstrap.um._chf
    field_559: number;
    // 783 obf: bootstrap.um._evu
    field_3686: number;
    // 783 obf: bootstrap.um._evw
    field_3949: number;
    // 783 obf: bootstrap.um._chi
    field_3950: unknown;
    // 783 obf: bootstrap.um._chj
    field_1785: { field_1452: number[] } | undefined;
    // 783 obf: bootstrap.um._chl
    field_934: number;
    // 783 obf: bootstrap.um._chd
    field_3105: boolean;
    // 783 obf: bootstrap.um._evq
    field_3951: {
        height: number;
        width: number;
        field_970: {
            method_783: () => {
                method_755: (arg0: unknown) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_749: () => unknown;
            };
            method_784: () => unknown;
        };
    } | null;
    // 783 obf: bootstrap.um._evs
    field_3952: Float32Array;
    // 783 obf: bootstrap.sx._fqd
    method_1337!: () => GraphNode;
    // 783 obf: bootstrap.sx._fqf
    method_1458!: typeof Entity.prototype.method_1458;
    // 783 obf: bootstrap.sx._fqg
    method_1445!: typeof Entity.prototype.method_1445;
    // 783 obf: bootstrap.sx._fqh
    method_53!: typeof Entity.prototype.method_53;
    // 783 obf: bootstrap.sx._fqj
    method_1628!: typeof Entity.prototype.method_1628;
    // 783 obf: bootstrap.sx._fqk
    method_1629!: typeof Entity.prototype.method_1629;
    // 783 obf: bootstrap.sx._fql
    method_1630!: typeof Entity.prototype.method_1630;
    // 783 obf: bootstrap.sx._fqn
    method_1631!: typeof Entity.prototype.method_1631;
    // 783 obf: bootstrap.sx._fqo
    method_1632!: typeof Entity.prototype.method_1632;
    // 783 obf: bootstrap.sx._fqq
    method_1633!: typeof Entity.prototype.method_1633;
    // 783 obf: bootstrap.sx._fqs
    method_1634!: typeof Entity.prototype.method_1634;
    // 783 obf: bootstrap.sx._fqt
    method_1635!: typeof Entity.prototype.method_1635;
    // 783 obf: bootstrap.sx._fqv
    method_1636!: typeof Entity.prototype.method_1636;
    // 783 obf: bootstrap.sx._fqw
    method_1637!: typeof Entity.prototype.method_1637;
    // 783 obf: bootstrap.sx._fqx
    method_1638!: typeof Entity.prototype.method_1638;
    // 783 obf: bootstrap.sx._fqz
    method_1639!: typeof Entity.prototype.method_1639;
    // 783 obf: bootstrap.sx._frb
    method_1287!: typeof Entity.prototype.method_1287;
    // 783 obf: bootstrap.sx._frd
    method_1437!: typeof Entity.prototype.method_1437;
    // 783 obf: bootstrap.sx._frf
    method_1434!: typeof Entity.prototype.method_1434;
    // 783 obf: bootstrap.sx._frg
    method_1640!: typeof Entity.prototype.method_1640;
    // 783 obf: bootstrap.sx._frh
    method_1641!: typeof Entity.prototype.method_1641;
    // 783 obf: bootstrap.sx._fri
    method_1642!: typeof Entity.prototype.method_1642;
    // 783 obf: bootstrap.sx._frk
    method_1643!: typeof Entity.prototype.method_1643;
    // 783 obf: bootstrap.sx._frm
    method_1644!: typeof Entity.prototype.method_1644;
    // 783 obf: bootstrap.sx._bda
    method_745!: typeof Entity.prototype.method_745;
    // 783 obf: bootstrap.sx.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 783 obf: bootstrap.sx._frn
    method_1645!: typeof Entity.prototype.method_1645;
    // 783 obf: bootstrap.sx._fro
    method_1646!: typeof Entity.prototype.method_1646;
    // 783 obf: bootstrap.sx._frq
    method_1649!: typeof Entity.prototype.method_1649;
    // 783 obf: bootstrap.sx._frt
    method_1650!: typeof Entity.prototype.method_1650;
    // 783 obf: bootstrap.sx._fru
    method_1651!: typeof Entity.prototype.method_1651;
    // 783 obf: bootstrap.sx._frv
    method_1652!: typeof Entity.prototype.method_1652;
    // 783 obf: bootstrap.sx._frw
    method_1653!: typeof Entity.prototype.method_1653;
    // 783 obf: bootstrap.sx._fry
    method_1654!: typeof Entity.prototype.method_1654;
    // 783 obf: bootstrap.sx._frz
    method_1655!: typeof Entity.prototype.method_1655;
    // 783 obf: bootstrap.sx._fsb
    method_1656!: typeof Entity.prototype.method_1656;
    // 783 obf: bootstrap.sx._fsc
    method_1657!: typeof Entity.prototype.method_1657;
    // 783 obf: bootstrap.sx._fsd
    method_1658!: typeof Entity.prototype.method_1658;
    // 783 obf: bootstrap.sx._fsg
    method_1659!: typeof Entity.prototype.method_1659;
    // 783 obf: bootstrap.sx._fsi
    method_1660!: typeof Entity.prototype.method_1660;
    // 783 obf: bootstrap.sx._fsj
    method_1661!: typeof Entity.prototype.method_1661;
    // 783 obf: bootstrap.sx._fsk
    method_1662!: typeof Entity.prototype.method_1662;
    // 783 obf: bootstrap.sx._fsm
    method_1663!: typeof Entity.prototype.method_1663;
    // 783 obf: bootstrap.sx._je
    method_1664!: typeof Entity.prototype.method_1664;
    // 783 obf: bootstrap.sx._fso
    method_1665!: typeof Entity.prototype.method_1665;
    // 783 obf: bootstrap.sx._fsq
    method_1666!: typeof Entity.prototype.method_1666;
    // 783 obf: bootstrap.sx._fss
    method_1667!: typeof Entity.prototype.method_1667;
    // 783 obf: bootstrap.sx._fst
    method_1668!: typeof Entity.prototype.method_1668;
    // 783 obf: bootstrap.sx.node
    node!: {
        method_1287: () => { getHeight: () => number };
        method_1437: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_615: (arg0: unknown) => void;
        method_1432: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 783 obf: bootstrap.sx.parent
    parent!: { method_1639: unknown } | null;
    // 783 obf: bootstrap.sx._fpn
    field_83!: number;
    // 783 obf: bootstrap.sx._fpp
    field_1659!: number;
    // 783 obf: bootstrap.sx._fpq
    field_1660: { field_1661: unknown; field_1662: unknown }[] | undefined;
    // 783 obf: bootstrap.sx.level
    level!: number;
    // 783 obf: bootstrap.sx._fol
    field_1663: unknown;
    // 783 obf: bootstrap.sx._csr
    world!: {
        method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
        method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 783 obf: bootstrap.sx._fpr
    field_1664!: number;
    // 783 obf: bootstrap.sx._fpt
    field_1665!: number;
    // 783 obf: bootstrap.sx._fpu
    field_1666!: boolean;
    // 783 obf: bootstrap.sx._fpv
    field_1667: unknown;
    // 783 obf: bootstrap.sx._fpx
    field_1668!: boolean;
    // 783 obf: bootstrap.sx._fpy
    field_1669!: number;
    // 783 obf: bootstrap.sx._frr
    field_1670: unknown;
    // 783 obf: bootstrap.sx._fpz
    field_1671!: boolean;
    // 783 obf: bootstrap.sx._fqb
    field_1672!: boolean;
    // 783 obf: bootstrap.sx._fqc
    field_1673!: boolean;

    // 783 obf: bootstrap.um.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._clx
            field_2702: { method_1748: (arg0: undefined) => { method_1337: () => { method_1444: unknown } } };
            // 783 obf: bootstrap._od
            field_2701: { method_2343: (arg0: undefined) => { method_1337: () => { method_1444: unknown } } };

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_1748: () => { method_1337: () => unknown } };
            // 783 obf: bootstrap._bwm
            field_1693: { method_1746: () => number };
            // 783 obf: bootstrap._bh
            field_159: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_215: {
                    method_771: (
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
    // 783 obf: bootstrap.um.<init>
    constructor(
        arg0: {
            // 783 obf: bootstrap._clx
            field_2702: { method_1748: (arg0: undefined) => { method_1337: () => { method_1444: unknown } } };
            // 783 obf: bootstrap._od
            field_2701: { method_2343: (arg0: undefined) => { method_1337: () => { method_1444: unknown } } };

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_1748: () => { method_1337: () => unknown } };
            // 783 obf: bootstrap._bwm
            field_1693: { method_1746: () => number };
            // 783 obf: bootstrap._bh
            field_159: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_215: {
                    method_771: (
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
        arg9: { field_1452: number[] } | undefined,
        arg10: number
    ) {
        this.field_3950 = undefined;
        this.field_1785 = undefined;

        this.field_3105 = false;
        this.field_3951 = null;
        this.field_3952 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1055 ');
        }

        BrowserRuntime.method_16(this, Entity, arg1, arg2, arg3, EntityType.field_2302, arg4);
        this.field_2814 = arg0;
        this.field_559 = arg5;
        this.field_3686 = arg6;
        this.field_3949 = arg8;
        this.field_3950 = arg7;
        this.field_1785 = arg9;
        this.field_934 = arg10;
    }

    // 783 obf: bootstrap.um._evy
    method_3439(): number {
        return this.field_3686;
    }

    // 783 obf: bootstrap.um._evz
    method_3793(): unknown {
        return this.field_3950;
    }

    // 783 obf: bootstrap.um._rq
    method_698(): undefined {
        if (this.field_559 === HintArrowType.field_3506 || this.field_559 === HintArrowType.field_3508) {
            const var1 = this.method_1458();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1443: () => unknown }).method_1443()) {
                if (this.field_559 === HintArrowType.field_3508) {
                    const var2 = (
                        this.field_2814.field_2702.method_1748 as ((arg0: unknown) => { method_1337: () => { method_1444: unknown } }) &
                            typeof this.field_2814.field_2702.method_1748
                    )(this.field_3950);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1337().method_1446();
                    }
                    (var2.method_1337().method_1444 as (arg0: unknown) => void)(this.method_1337());
                } else if (this.field_559 === HintArrowType.field_3506) {
                    const var3 = (
                        this.field_2814.field_2701.method_2343 as ((arg0: unknown) => { method_1337: () => { method_1444: unknown } }) &
                            typeof this.field_2814.field_2701.method_2343
                    )(this.field_3950);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1337().method_1446();
                    }
                    (var3.method_1337().method_1444 as (arg0: unknown) => void)(this.method_1337());
                }
            }
        }
    }

    // 783 obf: bootstrap.um._ir
    method_1648(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1649(arg0)) {
            if (this.method_1458() === undefined) {
                this.method_1651(false);
            } else if (!this.field_3105) {
                this.method_3794();
                this.method_1651(false);
            } else {
                this.method_1647();
                this.method_1651(true);
            }
        } else if (!this.method_1650()) {
            return;
        }

        if (ReflectionManager.method_943()) {
            this.method_1653(false);
            return;
        }
        const var1 = EffectManager.method_1055();
        const var2 = var1!.method_707(EffectId.field_370);
        if (var2) {
            this.method_1653(false);
            return;
        }
        const var3 = HardCodedSprites.method_2169(
            HardCodedSprites.field_2635.field_2645 as {
                field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
                field_634: unknown;
            }
        );
        if (var3 === null) {
            this.method_1653(false);
            return;
        }
        (this.field_3951 as
            | {
                  height: number;
                  width: number;
                  field_970: {
                      method_783: () => SpriteAtlasManager;
                      method_784: () => unknown;
                  };
              }
            | { field_970: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_3686];
        const var4 = this.method_1337().method_1432();
        vec3.set(var4, this.field_3952);
        if (this.field_559 === HintArrowType.field_3507) {
            const var5 = this.field_2814.method_1744().method_1748().method_1337();
            (var5 as { method_615: (arg0: Float32Array<ArrayBufferLike>) => void }).method_615(field_6431);
            const var6 = this.field_3952[0] - field_6431[0];
            const var7 = this.field_3952[2] - field_6431[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_934 * MapConstants.field_1586;
            if (var8 > var9 * var9) {
                this.method_1653(false);
                return;
            }
        } else if (this.field_559 === HintArrowType.field_3506 || this.field_559 === HintArrowType.field_3508) {
            this.field_3952[1] += (this.method_1458() as { method_1441: () => { method_1663: () => number } }).method_1441().method_1663();
        }

        let var10 = true;
        if (this.field_559 === HintArrowType.field_3506) {
            const var11 = (GameShell.field_542 * 1e3) / this.field_3949 / 2;
            var10 = this.field_2814.field_1693.method_1746() % (var11 * 2) < var11;
        } else if (this.field_559 === HintArrowType.field_3507) {
            var10 = this.field_2814.field_1693.method_1746() % 20 < 10;
        } else if (this.field_559 === HintArrowType.field_3508) {
            var10 = true;
        }

        if (!var10) {
            this.method_1653(false);
            return;
        }
        (
            ScreenSpace.method_2271 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2271>) &
                typeof ScreenSpace.method_2271
        )(this.field_3952, this.method_1632());
        if (!ScreenSpace.method_2272(this.field_3952)) {
            this.method_1653(false);
            return;
        }
        this.method_1653(true);
    }

    // 783 obf: bootstrap.um._il
    method_1009(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_1009(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_1194, method_5050);
        (var1 as { drawEyeDepth: unknown }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_3953: HintArrow }).field_3953 = this;
        (var1 as { field_842: unknown }).field_842 = arg1;
        (var1 as { field_3463: unknown }).field_3463 = arg2;
        (var1 as { field_3464: unknown }).field_3464 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 783 obf: bootstrap.um._io
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 =
            1 /
            (
                this.world as ({
                    method_1669: () => { method_1670: (arg0: number, arg1: number) => boolean };
                    method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
                } | null) & { method_3654: () => number }
            ).method_3654();
        const var2 = this.field_2814.field_159.getCanvasWidth();
        const var3 = this.field_2814.field_159.getCanvasHeight();
        const var4 = ((this.field_3952[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_3952[1] + 1) * var3 * var1) / 2 - this.field_3951!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_3951!.width / 2;
        const var7 = this.field_3951!.field_970.method_783();
        const var8 = var7.method_755(this.field_3951!.field_970.method_784());
        this.field_2814.field_159.field_215.method_771(
            var6,
            var5,
            var6 + this.field_3951!.width,
            var5 + this.field_3951!.height,
            0xffffffff,
            var8.field_907,
            var8.field_908,
            var8.field_909,
            var8.field_910,
            var7.method_749(),
            false
        );
    }

    // 783 obf: bootstrap.um._it
    method_68(): void {
        this.method_1337().method_1446();
    }

    // 783 obf: bootstrap.um._ewd
    method_3794(): void {
        if (this.field_559 === HintArrowType.field_3507) {
            const var1 = (
                this.method_1632() as {
                    method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1671()
                .method_1672(this.method_1656(), this.field_1785!.field_1452[0], this.field_1785!.field_1452[2], true);
            this.field_3952[0] = this.field_1785!.field_1452[0];
            this.field_3952[1] = 0;
            this.field_3952[2] = this.field_1785!.field_1452[2];
            if (var1 !== -1) {
                this.field_3952[1] = this.field_1785!.field_1452[1] + var1;
                this.field_3105 = true;
            }
            (
                this.node as ({
                    method_1287: () => { getHeight: () => number };
                    method_1437: (arg0: unknown) => void;
                    method_615: (arg0: unknown) => void;
                    method_1432: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1448: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1448(this.field_3952);
        } else if (this.field_559 === HintArrowType.field_3506 || this.field_559 === HintArrowType.field_3508) {
            this.field_3105 = true;
        }
    }

    // 783 obf: bootstrap.um._is
    method_1647(): void {
        this.method_1646(DrawableSortFlags.field_2287);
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
// 783 obf: bootstrap.um.d
class HintArrowDInstanceImpl {
    // 783 obf: bootstrap.um.d._bpz
    shaderTypeID: number;
    // 783 obf: bootstrap.um.d._ewb
    field_3953: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 783 obf: bootstrap.um.d._bqd
    field_842: undefined;
    // 783 obf: bootstrap.um.d._ctc
    field_3463: undefined;
    // 783 obf: bootstrap.um.d._ctd
    field_3464: undefined;
    // 783 obf: bootstrap.um.d._cte
    alphaMode: undefined;
    // 783 obf: bootstrap.bzt._duc
    field_912: unknown;
    // 783 obf: bootstrap.bzt._brb
    drawEyeDepth!: number;
    // 783 obf: bootstrap.bzt._fwb
    field_1197!: boolean;
    // 783 obf: bootstrap.bzt._oex
    field_1198!: number;
    // 783 obf: bootstrap.bzt._fwc
    field_1199!: boolean;

    // 783 obf: bootstrap.um.d.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_146.id;
        this.field_3953 = undefined;
        this.field_842 = undefined;
        this.field_3463 = undefined;
        this.field_3464 = undefined;
        this.alphaMode = undefined;
    }

    // 783 obf: bootstrap.um.d._bbq
    execute(): void {
        this.field_3953!.mainDraw(this.field_842, this.field_3463, this.field_3464, this.alphaMode);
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

// 783 obf: bootstrap.um.b
const method_5050 = () => {
    return new HintArrowDInstanceImpl();
};
