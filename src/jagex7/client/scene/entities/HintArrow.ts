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

// 858 obf: bootstrap.va.d
type HintArrowDInstance = HintArrowDInstanceImpl;

// 858 obf: bootstrap.va.c
const field_4227 = vec3.create();
// 858 obf: bootstrap.va
export class HintArrow {
    // 858 obf: bootstrap.va._hf
    field_1686: {
        playerList: { getPlayer: (arg0: undefined) => { getNode: () => { addChild: unknown } } };
        npcList: { getNPC: (arg0: undefined) => { getNode: () => { addChild: unknown } } };
        sceneManager: { getActiveWorld: () => unknown };
        getUserDetails: () => { getPlayer: () => { getNode: () => unknown } };
        field_1434: { method_1634: () => number };
        field_33: {
            getCanvasWidth: () => number;
            getCanvasHeight: () => number;
            field_930: {
                method_882: (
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
    // 858 obf: bootstrap.va._cin
    field_938: number;
    // 858 obf: bootstrap.va._eyb
    field_1839: number;
    // 858 obf: bootstrap.va._eyd
    field_1840: number;
    // 858 obf: bootstrap.va._cir
    field_1841: unknown;
    // 858 obf: bootstrap.va._cis
    field_852: { field_851: number[] } | undefined;
    // 858 obf: bootstrap.va._cit
    field_801: number;
    // 858 obf: bootstrap.va._cil
    field_1842: boolean;
    // 858 obf: bootstrap.va._exy
    field_1843: {
        height: number;
        width: number;
        field_923: {
            method_409: () => {
                method_321: (arg0: unknown) => { field_314: unknown; field_315: unknown; field_316: unknown; field_317: unknown };
                method_315: () => unknown;
            };
            method_394: () => unknown;
        };
    } | null;
    // 858 obf: bootstrap.va._exz
    field_1844: Float32Array;
    // 858 obf: bootstrap.va._clq
    world!: { getSceneRootNode: () => { addChild: (arg0: null) => void }; method_1421: () => unknown; method_2047: () => number };
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._fts
    getNode!: () => GraphNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._jf
    method_1122!: typeof Entity.prototype.method_1122;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.va.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._cod
            playerList: { getPlayer: (arg0: undefined) => { getNode: () => { addChild: unknown } } };
            // 858 obf: bootstrap._od
            npcList: { getNPC: (arg0: undefined) => { getNode: () => { addChild: unknown } } };
            // 858 obf: bootstrap._cmi
            sceneManager: { getActiveWorld: () => unknown };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getPlayer: () => { getNode: () => unknown } };
            // 858 obf: bootstrap._bxu
            field_1434: { method_1634: () => number };
            // 858 obf: bootstrap._bg
            field_33: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_930: {
                    method_882: (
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
    // 858 obf: bootstrap.va.<init>
    constructor(
        arg0: {
            // 858 obf: bootstrap._cod
            playerList: { getPlayer: (arg0: undefined) => { getNode: () => { addChild: unknown } } };
            // 858 obf: bootstrap._od
            npcList: { getNPC: (arg0: undefined) => { getNode: () => { addChild: unknown } } };
            // 858 obf: bootstrap._cmi
            sceneManager: { getActiveWorld: () => unknown };

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getPlayer: () => { getNode: () => unknown } };
            // 858 obf: bootstrap._bxu
            field_1434: { method_1634: () => number };
            // 858 obf: bootstrap._bg
            field_33: {
                getCanvasWidth: () => number;
                getCanvasHeight: () => number;
                field_930: {
                    method_882: (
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
        arg9: { field_851: number[] } | undefined,
        arg10: number
    ) {
        this.field_1841 = undefined;
        this.field_852 = undefined;

        this.field_1842 = false;
        this.field_1843 = null;
        this.field_1844 = vec3.create();
        if (arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined) {
            throw new Error('1024 ');
        }

        (
            BrowserRuntime.method_15 as (
                arg0: HintArrow,
                arg1_2: typeof Entity,
                arg2_2: typeof arg1,
                arg3_2: typeof arg2,
                arg4: typeof arg3,
                arg5: number,
                arg6: number
            ) => void
        )(this, Entity, arg1, arg2, arg3, EntityType.HINTARROW, arg4);
        this.field_1686 = arg0;
        this.field_938 = arg5;
        this.field_1839 = arg6;
        this.field_1840 = arg8;
        this.field_1841 = arg7;
        this.field_852 = arg9;
        this.field_801 = arg10;
    }

    // 858 obf: bootstrap.va._eyg
    method_2137(): number {
        return this.field_1839;
    }

    // 858 obf: bootstrap.va._eyh
    method_2138(): unknown {
        return this.field_1841;
    }

    // 858 obf: bootstrap.va._rv
    mainLogic(): undefined {
        if (this.field_938 === HintArrowType.TARGET_NPC || this.field_938 === HintArrowType.TARGET_PLAYER || this.field_938 === HintArrowType.TARGET_COORD) {
            const var1 = this.getParent();
            if (var1 === undefined || !(var1 as typeof var1 & { hasParent: () => unknown }).hasParent()) {
                if (this.field_938 === HintArrowType.TARGET_PLAYER) {
                    const var2 = (
                        this.field_1686.playerList.getPlayer as ((arg0: unknown) => { getNode: () => { addChild: unknown } }) &
                            typeof this.field_1686.playerList.getPlayer
                    )(this.field_1841);
                    if (var2 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.getNode().removeFromParent();
                    }
                    (var2.getNode().addChild as (arg0: unknown) => void)(this.getNode());
                } else if (this.field_938 === HintArrowType.TARGET_NPC) {
                    const var3 = (
                        this.field_1686.npcList.getNPC as ((arg0: unknown) => { getNode: () => { addChild: unknown } }) &
                            typeof this.field_1686.npcList.getNPC
                    )(this.field_1841);
                    if (var3 === undefined) {
                        return;
                    }
                    if (var1 !== undefined) {
                        this.getNode().removeFromParent();
                    }
                    (var3.getNode().addChild as (arg0: unknown) => void)(this.getNode());
                } else if (this.field_938 === HintArrowType.TARGET_COORD) {
                    if (this.world !== this.field_1686.sceneManager.getActiveWorld()) {
                        this.world = this.field_1686.sceneManager.getActiveWorld() as {
                            getSceneRootNode: () => { addChild: (arg0: null) => void };
                            method_1421: () => unknown;
                            method_2047: () => number;
                        };
                        (this.world.getSceneRootNode().addChild as (arg0: unknown) => void)(this.getNode());
                    }
                }
            }
        }
    }

    // 858 obf: bootstrap.va._ir
    method_806(arg0: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void | undefined {
        if (this.method_1108(arg0)) {
            if (this.getParent() === undefined) {
                this.method_1110(false);
            } else if (!this.field_1842) {
                this.method_2139();
                this.method_1110(false);
            } else {
                this.method_1107();
                this.method_1110(true);
            }
        } else if (!this.method_1109()) {
            return;
        }

        if (ReflectionManager.method_276()) {
            this.method_1112(false);
            return;
        }
        if (this.world.method_1421()) {
            return;
        }
        const var1 = EffectManager.getEffectState();
        const var2 = var1!.method_185(EffectId.SUNLIGHT_SHADOWS);
        if (var2) {
            this.method_1112(false);
            return;
        }
        const var3 = HardCodedSprites.method_1434(
            HardCodedSprites.field_1435.field_1443 as {
                field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
                groupId: number;
            }
        );
        if (var3 === null) {
            this.method_1112(false);
            return;
        }
        (this.field_1843 as
            | {
                  height: number;
                  width: number;
                  field_923: {
                      method_409: () => SpriteAtlasManager;
                      method_394: () => unknown;
                  };
              }
            | { field_923: unknown; width: unknown; height: unknown }
            | null) = var3[this.field_1839];
        const var4 = this.getNode().getWorldTranslation();
        vec3.set(var4, this.field_1844);
        if (this.field_938 === HintArrowType.TARGET_COORD) {
            const var5 = this.field_1686.getUserDetails().getPlayer().getNode();
            (var5 as { getTranslation: (arg0: Float32Array<ArrayBuffer>) => void }).getTranslation(field_4227);
            const var6 = this.field_1844[0] - field_4227[0];
            const var7 = this.field_1844[2] - field_4227[2];
            const var8 = var6 * var6 + var7 * var7;
            const var9 = this.field_801 * MapConstants.FINE_PER_TILE;
            if (var8 > var9 * var9) {
                this.method_1112(false);
                return;
            }
        } else if (this.field_938 === HintArrowType.TARGET_NPC || this.field_938 === HintArrowType.TARGET_PLAYER) {
            this.field_1844[1] += (this.getParent() as { getEntity: () => { getOverlayHeight: () => number } })
                .getEntity()
                .getOverlayHeight();
        }

        let var10 = true;
        if (this.field_938 === HintArrowType.TARGET_NPC) {
            const var11 = (GameShell.field_916 * 1e3) / this.field_1840 / 2;
            var10 = this.field_1686.field_1434.method_1634() % (var11 * 2) < var11;
        } else if (this.field_938 === HintArrowType.TARGET_COORD) {
            var10 = this.field_1686.field_1434.method_1634() % 20 < 10;
        } else if (this.field_938 === HintArrowType.TARGET_PLAYER) {
            var10 = true;
        }

        if (!var10) {
            this.method_1112(false);
            return;
        }
        (
            ScreenSpace.method_2032 as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: unknown
            ) => ReturnType<typeof ScreenSpace.method_2032>) &
                typeof ScreenSpace.method_2032
        )(this.field_1844, this.getWorld());
        if (!ScreenSpace.method_2033(this.field_1844)) {
            this.method_1112(false);
            return;
        }
        this.method_1112(true);
    }

    // 858 obf: bootstrap.va._ij
    gatherDrawCommands(arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void;
    gatherDrawCommands(this: HintArrow, arg0: DrawableQueueManager, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = DrawCommandPool.allocate(DrawCommandType.HINT_ARROW, method_3729);
        (var1 as { drawEyeDepth: number }).drawEyeDepth = arg0.drawEyeDepth;
        (var1 as { field_1845: HintArrow }).field_1845 = this;
        (var1 as { field_336: unknown }).field_336 = arg1;
        (var1 as { field_1363: unknown }).field_1363 = arg2;
        (var1 as { field_1364: unknown }).field_1364 = arg3;
        (var1 as { alphaMode: unknown }).alphaMode = arg4;
        arg0.append(var1);
    }

    // 858 obf: bootstrap.va._il
    mainDraw(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void {
        const var1 = 1 / this.world.method_2047();
        const var2 = this.field_1686.field_33.getCanvasWidth();
        const var3 = this.field_1686.field_33.getCanvasHeight();
        const var4 = ((this.field_1844[0] + 1) * var2 * var1) / 2;
        const var5 = ((this.field_1844[1] + 1) * var3 * var1) / 2 - this.field_1843!.height + var3 * (1 - var1);
        const var6 = var4 - this.field_1843!.width / 2;
        const var7 = this.field_1843!.field_923.method_409();
        const var8 = var7.method_321(this.field_1843!.field_923.method_394());
        this.field_1686.field_33.field_930.method_882(
            var6,
            var5,
            var6 + this.field_1843!.width,
            var5 + this.field_1843!.height,
            0xffffffff,
            var8.field_314,
            var8.field_315,
            var8.field_316,
            var8.field_317,
            var7.method_315(),
            false
        );
    }

    // 858 obf: bootstrap.va._iv
    destroy(): void {
        this.getNode().removeFromParent();
    }

    // 858 obf: bootstrap.va._eyk
    method_2139(): void {
        if (this.field_938 === HintArrowType.TARGET_COORD) {
            const var1 = (
                this.getWorld() as {
                    getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            )
                .getHeightMap()
                .method_1126(this.method_1115(), this.field_852!.field_851[0], this.field_852!.field_851[2], true);
            this.field_1844[0] = this.field_852!.field_851[0];
            this.field_1844[1] = 0;
            this.field_1844[2] = this.field_852!.field_851[2];
            if (var1 !== -1) {
                this.field_1844[1] = this.field_852!.field_851[1] + var1;
                this.field_1842 = true;
            }
            (
                this.node as ({
                    getAABB: () => { getHeight: () => number };
                    setAABB: (arg0: unknown) => void;
                    getTranslation: (arg0: unknown) => void;
                    getWorldTranslation: () => Float32Array<ArrayBufferLike>;
                } | null) & { method_1139: (arg0: Float32Array<ArrayBufferLike>) => void }
            ).method_1139(this.field_1844);
        } else if (this.field_938 === HintArrowType.TARGET_NPC || this.field_938 === HintArrowType.TARGET_PLAYER) {
            this.field_1842 = true;
        }
    }

    // 858 obf: bootstrap.va._it
    method_1107(): void {
        this.method_1106(DrawableSortFlags.FLAG_OPAQUE);
    }
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
// 858 obf: bootstrap.va.d
class HintArrowDInstanceImpl {
    // 858 obf: bootstrap.va.d._brb
    shaderTypeID: number;
    // 858 obf: bootstrap.va.d._eyi
    field_1845: { mainDraw: (arg0: undefined, arg1: undefined, arg2: undefined, arg3: undefined) => void } | undefined;
    // 858 obf: bootstrap.va.d._brh
    field_336: undefined;
    // 858 obf: bootstrap.va.d._cvl
    field_1363: undefined;
    // 858 obf: bootstrap.va.d._cvm
    field_1364: undefined;
    // 858 obf: bootstrap.va.d._cvo
    alphaMode: undefined;
    // 858 obf: bootstrap.mp._duv
    field_312: unknown;
    // 858 obf: bootstrap.mp._bsf
    drawEyeDepth!: number;
    // 858 obf: bootstrap.mp._fzp
    field_412!: boolean;
    // 858 obf: bootstrap.mp._ozu
    field_413!: number;
    // 858 obf: bootstrap.mp._fzr
    field_414!: boolean;

    // 858 obf: bootstrap.va.d.<init>
    constructor() {
        (BrowserRuntime.method_15 as (arg0: HintArrowDInstance, arg1: typeof DrawCommand) => void)(this, DrawCommand);
        this.shaderTypeID = ShaderType.field_295.id;
        this.field_1845 = undefined;
        this.field_336 = undefined;
        this.field_1363 = undefined;
        this.field_1364 = undefined;
        this.alphaMode = undefined;
    }

    // 858 obf: bootstrap.va.d._bcc
    execute(): void {
        this.field_1845!.mainDraw(this.field_336, this.field_1363, this.field_1364, this.alphaMode);
    }
    static {
        Object.setPrototypeOf(this.prototype, DrawCommand.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}

// 858 obf: bootstrap.va.b
const method_3729 = () => {
    return new HintArrowDInstanceImpl();
};
