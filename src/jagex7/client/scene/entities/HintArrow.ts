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

// 855 obf: bootstrap.wf.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// Candidate method: _rw = mainLogic

// 855 obf: bootstrap.wf.c
const field_6796 = vec3.create();
// 855 obf: bootstrap.wf
export class HintArrow {
    // 855 obf: bootstrap.wf._hn
    field_3189: {
        field_1583: { method_1150: (arg0: undefined) => { method_1336: () => { method_1022: unknown } } };
        field_2318: { method_2010: (arg0: undefined) => { method_1336: () => { method_1022: unknown } } };
        sceneManager: { method_1323: () => unknown };
        method_1149: () => { method_1150: () => { method_1336: () => unknown } };
        field_1322: { method_2287: () => number };
        field_129: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_1107: {
                method_478: (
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
    // 855 obf: bootstrap.wf._chb
    field_598: number;
    // 855 obf: bootstrap.wf._exr
    field_4044: number;
    // 855 obf: bootstrap.wf._exv
    field_4045: number;
    // 855 obf: bootstrap.wf._chd
    field_4041: unknown;
    // 855 obf: bootstrap.wf._che
    field_2062: { field_1638: number[] } | undefined;
    // 855 obf: bootstrap.wf._chg
    field_1644: number;
    // 855 obf: bootstrap.wf._cgy
    field_4043: boolean;
    // 855 obf: bootstrap.wf._exo
    field_4046: {
        height: number;
        width: number;
        field_1323: {
            method_491: () => {
                method_120: (arg0: unknown) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_114: () => unknown;
            };
            method_204: () => unknown;
        };
    } | null;
    // 855 obf: bootstrap.wf._exq
    field_4047: Float32Array;
    // 855 obf: bootstrap.wf._ckf
    world!: { method_2376: () => { method_1022: (arg0: null) => void }; method_1324: () => unknown; method_3938: () => number };
    // 855 obf: bootstrap.qa._fuk
    method_89!: typeof Entity.prototype.method_89;
    // 855 obf: bootstrap.qa._ftj
    field_127!: number;
    // 855 obf: bootstrap.qa._fue
    method_1336!: () => GraphNode;
    // 855 obf: bootstrap.qa._fug
    method_1020!: typeof Entity.prototype.method_1020;
    // 855 obf: bootstrap.qa._fui
    method_1810!: typeof Entity.prototype.method_1810;
    // 855 obf: bootstrap.qa._ful
    method_1151!: typeof Entity.prototype.method_1151;
    // 855 obf: bootstrap.qa._fum
    method_1811!: typeof Entity.prototype.method_1811;
    // 855 obf: bootstrap.qa._fuo
    method_1812!: typeof Entity.prototype.method_1812;
    // 855 obf: bootstrap.qa._fup
    method_1813!: typeof Entity.prototype.method_1813;
    // 855 obf: bootstrap.qa._fut
    method_1814!: typeof Entity.prototype.method_1814;
    // 855 obf: bootstrap.qa._fuu
    method_1815!: typeof Entity.prototype.method_1815;
    // 855 obf: bootstrap.qa._fuv
    method_1816!: typeof Entity.prototype.method_1816;
    // 855 obf: bootstrap.qa._fuw
    method_1817!: typeof Entity.prototype.method_1817;
    // 855 obf: bootstrap.qa._fuy
    method_1818!: typeof Entity.prototype.method_1818;
    // 855 obf: bootstrap.qa._fva
    method_1819!: typeof Entity.prototype.method_1819;
    // 855 obf: bootstrap.qa._fvb
    method_1820!: typeof Entity.prototype.method_1820;
    // 855 obf: bootstrap.qa._fvc
    method_1821!: typeof Entity.prototype.method_1821;
    // 855 obf: bootstrap.qa._fve
    method_976!: typeof Entity.prototype.method_976;
    // 855 obf: bootstrap.qa._fvf
    method_1822!: typeof Entity.prototype.method_1822;
    // 855 obf: bootstrap.qa._fvg
    method_1809!: typeof Entity.prototype.method_1809;
    // 855 obf: bootstrap.qa._fvh
    method_1823!: typeof Entity.prototype.method_1823;
    // 855 obf: bootstrap.qa._fvj
    method_1824!: typeof Entity.prototype.method_1824;
    // 855 obf: bootstrap.qa._fvl
    method_1825!: typeof Entity.prototype.method_1825;
    // 855 obf: bootstrap.qa._fvm
    method_1826!: typeof Entity.prototype.method_1826;
    // 855 obf: bootstrap.qa._fvn
    method_1827!: typeof Entity.prototype.method_1827;
    // 855 obf: bootstrap.qa._bda
    method_229!: typeof Entity.prototype.method_229;
    // 855 obf: bootstrap.qa.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 855 obf: bootstrap.qa._fvp
    method_1828!: typeof Entity.prototype.method_1828;
    // 855 obf: bootstrap.qa._fvq
    method_1829!: typeof Entity.prototype.method_1829;
    // 855 obf: bootstrap.qa._fvs
    method_1831!: typeof Entity.prototype.method_1831;
    // 855 obf: bootstrap.qa._fvw
    method_1832!: typeof Entity.prototype.method_1832;
    // 855 obf: bootstrap.qa._fvx
    method_1833!: typeof Entity.prototype.method_1833;
    // 855 obf: bootstrap.qa._fvz
    method_1834!: typeof Entity.prototype.method_1834;
    // 855 obf: bootstrap.qa._fwb
    method_1835!: typeof Entity.prototype.method_1835;
    // 855 obf: bootstrap.qa._fwd
    method_1836!: typeof Entity.prototype.method_1836;
    // 855 obf: bootstrap.qa._fwf
    method_1837!: typeof Entity.prototype.method_1837;
    // 855 obf: bootstrap.qa._fwg
    method_1838!: typeof Entity.prototype.method_1838;
    // 855 obf: bootstrap.qa._fwi
    method_1839!: typeof Entity.prototype.method_1839;
    // 855 obf: bootstrap.qa._fwk
    method_1840!: typeof Entity.prototype.method_1840;
    // 855 obf: bootstrap.qa._fwo
    method_1841!: typeof Entity.prototype.method_1841;
    // 855 obf: bootstrap.qa._fwq
    method_1842!: typeof Entity.prototype.method_1842;
    // 855 obf: bootstrap.qa._fwr
    method_1843!: typeof Entity.prototype.method_1843;
    // 855 obf: bootstrap.qa._fwt
    method_1844!: typeof Entity.prototype.method_1844;
    // 855 obf: bootstrap.qa._fwv
    method_1845!: typeof Entity.prototype.method_1845;
    // 855 obf: bootstrap.qa._jl
    method_1846!: typeof Entity.prototype.method_1846;
    // 855 obf: bootstrap.qa._fwx
    method_1847!: typeof Entity.prototype.method_1847;
    // 855 obf: bootstrap.qa._fwy
    method_1848!: typeof Entity.prototype.method_1848;
    // 855 obf: bootstrap.qa._fxb
    method_1849!: typeof Entity.prototype.method_1849;
    // 855 obf: bootstrap.qa._fxc
    method_1850!: typeof Entity.prototype.method_1850;
    // 855 obf: bootstrap.qa.node
    node!: {
        method_976: () => { getHeight: () => number };
        method_1822: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_343: (arg0: unknown) => void;
        method_1335: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 855 obf: bootstrap.qa.parent
    parent!: { method_1821: unknown } | null;
    // 855 obf: bootstrap.qa._ftk
    field_2097!: number;
    // 855 obf: bootstrap.qa._ftl
    field_2098: { field_2099: unknown; field_2100: unknown }[] | undefined;
    // 855 obf: bootstrap.qa.level
    level!: number;
    // 855 obf: bootstrap.qa._fsk
    field_2101: unknown;
    // 855 obf: bootstrap.qa._ftn
    field_2102!: number;
    // 855 obf: bootstrap.qa._ftp
    field_2103!: number;
    // 855 obf: bootstrap.qa._ftr
    field_2104!: boolean;
    // 855 obf: bootstrap.qa._fts
    field_2105: unknown;
    // 855 obf: bootstrap.qa._ftu
    field_2106!: boolean;
    // 855 obf: bootstrap.qa._ftw
    field_2107!: number;
    // 855 obf: bootstrap.qa._fvu
    field_2108: unknown;
    // 855 obf: bootstrap.qa._fty
    field_2109!: boolean;
    // 855 obf: bootstrap.qa._fua
    field_2110!: boolean;
    // 855 obf: bootstrap.qa._fuc
    field_2111!: boolean;

    // 855 obf: bootstrap.wf.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap._cmw
            field_1583: { method_1150: (arg0: undefined) => { method_1336: () => { method_1022: unknown } } };
            // 855 obf: bootstrap._ol
            field_2318: { method_2010: (arg0: undefined) => { method_1336: () => { method_1022: unknown } } };
            // 855 obf: bootstrap._ckv
            sceneManager: { method_1323: () => unknown };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1150: () => { method_1336: () => unknown } };
            // 855 obf: bootstrap._bwq
            field_1322: { method_2287: () => number };
            // 855 obf: bootstrap._bi
            field_129: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_1107: {
                    method_478: (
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
    // 855 obf: bootstrap.wf.<init>
    constructor(
        arg0: {
            // 855 obf: bootstrap._cmw
            field_1583: { method_1150: (arg0: undefined) => { method_1336: () => { method_1022: unknown } } };
            // 855 obf: bootstrap._ol
            field_2318: { method_2010: (arg0: undefined) => { method_1336: () => { method_1022: unknown } } };
            // 855 obf: bootstrap._ckv
            sceneManager: { method_1323: () => unknown };

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1150: () => { method_1336: () => unknown } };
            // 855 obf: bootstrap._bwq
            field_1322: { method_2287: () => number };
            // 855 obf: bootstrap._bi
            field_129: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_1107: {
                    method_478: (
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
        arg9: { field_1638: number[] } | undefined,
        arg10: number
    ) {
        this.field_4041 = undefined;
        this.field_2062 = undefined;

        this.field_4043 = false;
        this.field_4046 = null;
        this.field_4047 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('951 ');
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
        )(this, Entity, arg1, arg2, arg3, EntityType.field_1629, arg4);
        this.field_3189 = arg0;
        this.field_598 = arg5;
        this.field_4044 = arg6;
        this.field_4045 = arg8;
        this.field_4041 = arg7;
        this.field_2062 = arg9;
        this.field_1644 = arg10;
    }

    // 855 obf: bootstrap.wf._exw
    method_3953(): number {
        return this.field_4044;
    }

    // 855 obf: bootstrap.wf._exy
    method_3954(): unknown {
        return this.field_4041;
    }

    // 855 obf: bootstrap.wf._rw
    method_124(): undefined {
        if (this.field_598 === HintArrowType.field_3666 || this.field_598 === HintArrowType.field_3668 || this.field_598 === HintArrowType.field_3667) {
            const var1 = this.method_1020();
            if (var1 === undefined || !(var1 as typeof var1 & { method_1901: () => unknown }).method_1901()) {
                if (this.field_598 === HintArrowType.field_3668) {
                    const var2 = (
                        this.field_3189.field_1583.method_1150 as ((arg0: unknown) => { method_1336: () => { method_1022: unknown } }) &
                            typeof this.field_3189.field_1583.method_1150
                    )(this.field_4041);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1336().method_2192();
                    }
                    (var2.method_1336().method_1022 as (arg0: unknown) => void)(this.method_1336());
                } else if (this.field_598 === HintArrowType.field_3666) {
                    const var3 = (
                        this.field_3189.field_2318.method_2010 as ((arg0: unknown) => { method_1336: () => { method_1022: unknown } }) &
                            typeof this.field_3189.field_2318.method_2010
                    )(this.field_4041);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.method_1336().method_2192();
                    }
                    (var3.method_1336().method_1022 as (arg0: unknown) => void)(this.method_1336());
                } else if (this.field_598 === HintArrowType.field_3667) {
                    if (this.world !== this.field_3189.sceneManager.method_1323()) {
                        this.world = this.field_3189.sceneManager.method_1323() as {
                            method_2376: () => { method_1022: (arg0: null) => void };
                            method_1324: () => unknown;
                            method_3938: () => number;
                        };
                        (this.world.method_2376().method_1022 as (arg0: unknown) => void)(this.method_1336());
                    }
                }
            }
        }
    }

    // 855 obf: bootstrap.wf._ja
    method_1736(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1831(arg0)) {
            if (this.method_1020() === undefined) {
                this.method_1833(false);
            } else if (!this.field_4043) {
                this.method_3955();
                this.method_1833(false);
            } else {
                this.method_1830();
                this.method_1833(true);
            }
        } else if (!this.method_1832()) {
            return;
        }

        if (ReflectionManager.method_910()) {
            this.method_1835(false);
            return;
        }
        if (this.world.method_1324()) {
            return;
        }
        const var1 = EffectManager.method_753();
        const var2 = var1!.method_379(EffectId.field_742);
        if (var2) {
            this.method_1835(false);
            return;
        }
        const var3 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1332 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var3 === null) {
            this.method_1835(false);
            return;
        }
        (this.field_4046 as
            | {
                  height: number;
                  width: number;
                  field_1323: {
                      method_491: () => SpriteAtlasManager;
                      method_204: () => unknown;
                  };
              }
            | { field_1323: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_4044];
        const var4 = this.method_1336().method_1335();
        vec3.set(var4, this.field_4047);
        if (this.field_598 === HintArrowType.field_3667) {
            const var5 = this.field_3189.method_1149().method_1150().method_1336();
            (var5 as { method_343: (arg0: Float32Array<ArrayBufferLike>) => void }).method_343(field_6796);
            const var6 = this.field_4047[0] - field_6796[0];
            const var7 = this.field_4047[2] - field_6796[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_1644 * MapConstants.field_1418;
            if (var8 > var9 * var9) {
                this.method_1835(false);
                return;
            }
        } else if (this.field_598 === HintArrowType.field_3666 || this.field_598 === HintArrowType.field_3668) {
            this.field_4047[1] += (this.method_1020() as { method_2191: () => { method_1845: () => number } }).method_2191().method_1845();
        }

        let var10 = true;
        if (this.field_598 === HintArrowType.field_3666) {
            const var11 = (GameShell.field_583 * 1e3) / this.field_4045 / 2;
            var10 = this.field_3189.field_1322.method_2287() % (var11 * 2) < var11;
        } else if (this.field_598 === HintArrowType.field_3667) {
            var10 = this.field_3189.field_1322.method_2287() % 20 < 10;
        } else if (this.field_598 === HintArrowType.field_3668) {
            var10 = true;
        }

        if (!var10) {
            this.method_1835(false);
            return;
        }
        (
            ScreenSpace.method_3662 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_3662>) &
                typeof ScreenSpace.method_3662
        )(this.field_4047, this.method_1814());
        if (!ScreenSpace.method_3663(this.field_4047)) {
            this.method_1835(false);
            return;
        }
        this.method_1835(true);
    }

    // 855 obf: bootstrap.wf._it
    method_561(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    method_561(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.field_817, method_5316);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_4048: HintArrow }).field_4048 = this;
        (var1 as { field_738: unknown }).field_738 = arg1;
        (var1 as { field_2879: unknown }).field_2879 = arg2;
        (var1 as { field_2880: unknown }).field_2880 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 855 obf: bootstrap.wf._iu
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 = 1 / this.world.method_3938();
        const var2 = this.field_3189.field_129.getCanvasWidth();
        const var3 = this.field_3189.field_129.getCanvasHeight();
        const var4 = ((this.field_4047[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_4047[1] + 1) * var3 * var1) / 2 - this.field_4046!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_4046!.width / 2;
        const var7 = this.field_4046!.field_1323.method_491();
        const var8 = var7.method_120(this.field_4046!.field_1323.method_204());
        this.field_3189.field_129.field_1107.method_478(
            var6,
            var5,
            var6 + this.field_4046!.width,
            var5 + this.field_4046!.height,
            0xffffffff,
            var8.field_144,
            var8.field_146,
            var8.field_145,
            var8.field_147,
            var7.method_114(),
            false
        );
    }

    // 855 obf: bootstrap.wf._jd
    method_93(): void {
        this.method_1336().method_2192();
    }

    // 855 obf: bootstrap.wf._eyc
    method_3955(): void {
        if (this.field_598 === HintArrowType.field_3667) {
            const var1 = (
                this.method_1814() as {
                    method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .method_1330()
                .method_1331(this.method_1838(), this.field_2062!.field_1638[0], this.field_2062!.field_1638[2], true);
            this.field_4047[0] = this.field_2062!.field_1638[0];
            this.field_4047[1] = 0;
            this.field_4047[2] = this.field_2062!.field_1638[2];
            if (var1 !== -1) {
                this.field_4047[1] = this.field_2062!.field_1638[1] + var1;
                this.field_4043 = true;
            }
            (
                this.node as ({
                    method_976: () => { getHeight: () => number };
                    method_1822: (arg0: unknown) => void;
                    method_343: (arg0: unknown) => void;
                    method_1335: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_2194: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_2194(this.field_4047);
        } else if (this.field_598 === HintArrowType.field_3666 || this.field_598 === HintArrowType.field_3668) {
            this.field_4043 = true;
        }
    }

    // 855 obf: bootstrap.wf._jc
    method_1830(): void {
        this.method_1829(DrawableSortFlags.field_1996);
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
// 855 obf: bootstrap.wf.d
class HintArrowDInstanceImpl {
    // 855 obf: bootstrap.wf.d._bqi
    shaderTypeID: number;
    // 855 obf: bootstrap.wf.d._eya
    field_4048: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 855 obf: bootstrap.wf.d._bqo
    field_738: undefined;
    // 855 obf: bootstrap.wf.d._cuq
    field_2879: undefined;
    // 855 obf: bootstrap.wf.d._cus
    field_2880: undefined;
    // 855 obf: bootstrap.wf.d._cut
    alphaMode: undefined;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth!: number;
    // 855 obf: bootstrap.ij._gaj
    field_811!: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812!: number;
    // 855 obf: bootstrap.ij._gak
    field_813!: boolean;

    // 855 obf: bootstrap.wf.d.<init>
    constructor() {
        (BrowserRuntime.method_16 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_98.id;
        this.field_4048 = undefined;
        this.field_738 = undefined;
        this.field_2879 = undefined;
        this.field_2880 = undefined;
        this.alphaMode = undefined;
    }

    // 855 obf: bootstrap.wf.d._bbz
    execute(): void {
        this.field_4048!.mainDraw(this.field_738, this.field_2879, this.field_2880, this.alphaMode);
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

// 855 obf: bootstrap.wf.b
const method_5316 = () => {
    return new HintArrowDInstanceImpl();
};
