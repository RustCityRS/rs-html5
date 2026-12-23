// 858 bootstrap.va (module 523)
import type { DrawableQueueManager } from '../../../graphics/runetek7/renderer/DrawableQueueManager';
import type { World } from '../../../game/runetek5/scene/World';
import type { CoordFine } from '../../../game/shared/movement/CoordFine';
import type { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import type { Client } from '../../../../Client';
import { vec3 } from '../../../glMatrix/vec3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import type { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { HintArrowType } from '../HintArrowType';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { HardCodedSprites, type HeadIconSprite } from '../../draw/HardCodedSprites';
import { MapConstants } from '../../../constants/MapConstants';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { DrawCommand } from '../../../graphics/runetek7/renderer/DrawCommand';
import { ShaderType } from '../../../graphics/runetek7/materials/shaders/ShaderType';
import { DrawCommandPool } from '../../../graphics/runetek7/renderer/DrawCommandPool';
import { DrawCommandType } from '../../../graphics/runetek7/renderer/DrawCommandType';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';

const c = vec3.create();

export class HintArrow extends Entity<GraphNode> {
    readonly targetId: number | undefined;
    readonly fine: CoordFine | undefined;

    member8460: boolean = false;
    member8461: HeadIconSprite | null = null;

    readonly member8462: Float32Array;
    readonly client: typeof Client;
    readonly targetType: number;
    readonly spriteIndex: number;
    readonly flashPeriod: number | undefined;
    readonly range: number | undefined;

    constructor(
        client: typeof Client,
        node: GraphNode,
        parent: GraphNode,
        world: World,
        level: number,
        targetType: number,
        spriteIndex: number,
        targetId: number | undefined,
        flashPeriod: number | undefined,
        fine: CoordFine | undefined,
        range: number | undefined
    ) {
        super();
        this.member8462 = vec3.create();
        this.initEntity(node, parent, world, EntityType.HINTARROW, level);
        this.client = client;
        this.targetType = targetType;
        this.spriteIndex = spriteIndex;
        this.flashPeriod = flashPeriod;
        this.targetId = targetId;
        this.fine = fine;
        this.range = range;
    }

    getSpriteIndex() {
        return this.spriteIndex;
    }

    getTargetId() {
        return this.targetId;
    }

    mainLogic() {
        if (
            this.targetType === HintArrowType.TARGET_NPC ||
            this.targetType === HintArrowType.TARGET_PLAYER ||
            this.targetType === HintArrowType.TARGET_COORD
        ) {
            const e = this.getParent();
            if (e === undefined || !e.hasParent()) {
                if (this.targetType === HintArrowType.TARGET_PLAYER) {
                    const player = this.client.playerList.getPlayer(this.targetId);
                    if (player === undefined) {
                        return;
                    }
                    if (e !== undefined) {
                        this.getNode().removeFromParent();
                    }
                    player.getNode().addChild(this.getNode());
                } else if (this.targetType === HintArrowType.TARGET_NPC) {
                    const npc = this.client.npcList.getNPC(this.targetId);
                    if (npc === undefined) {
                        return;
                    }
                    if (e !== undefined) {
                        this.getNode().removeFromParent();
                    }
                    npc.getNode().addChild(this.getNode());
                } else if (this.targetType === HintArrowType.TARGET_COORD) {
                    if (this.world !== this.client.sceneManager.getActiveWorld()) {
                        this.world = this.client.sceneManager.getActiveWorld();
                        this.world.getSceneRootNode().addChild(this.getNode());
                    }
                }
            }
        }
    }

    member3408(h: number, x: Float32Array, n: Float32Array, e: Float32Array, t: number) {
        if (this.member4074(h)) {
            if (this.getParent() === undefined) {
                this.member4076(false);
            } else if (!this.member8460) {
                this.member8465();
                this.member4076(false);
            } else {
                this.member4073();
                this.member4076(true);
            }
        } else if (!this.member4075()) {
            return;
        }
        if (ReflectionManager.member1194()) {
            this.member4078(false);
            return;
        }
        if (this.world.isWorldMap3DView()) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const k = effectState.isActive(EffectId.SUNLIGHT_SHADOWS);
        if (k) {
            this.member4078(false);
            return;
        }
        const s = HardCodedSprites.member6013(HardCodedSprites.member5998.member5995);
        if (s === null) {
            this.member4078(false);
            return;
        }
        this.member8461 = s[this.spriteIndex];
        const worldTranslation = this.getNode().getWorldTranslation();
        vec3.set(worldTranslation, this.member8462);
        if (this.targetType === HintArrowType.TARGET_COORD) {
            const node = this.client.getUserDetails().getPlayer().getNode();
            node.getTranslation(c);
            const q = this.member8462[0] - c[0];
            const o = this.member8462[2] - c[2];
            const m = q * q + o * o;
            const j = this.range * MapConstants.FINE_PER_TILE;
            if (m > j * j) {
                this.member4078(false);
                return;
            }
        } else if (this.targetType === HintArrowType.TARGET_NPC || this.targetType === HintArrowType.TARGET_PLAYER) {
            this.member8462[1] += this.getParent().getEntity().getOverlayHeight();
        }
        let i = true;
        if (this.targetType === HintArrowType.TARGET_NPC) {
            const u = (GameShell.member3542 * 1000) / this.flashPeriod / 2;
            i = this.client.gameStateManager.getGameCycle() % (u * 2) < u;
        } else if (this.targetType === HintArrowType.TARGET_COORD) {
            i = this.client.gameStateManager.getGameCycle() % 20 < 10;
        } else if (this.targetType === HintArrowType.TARGET_PLAYER) {
            i = true;
        }
        if (!i) {
            this.member4078(false);
            return;
        }
        ScreenSpace.member8220(this.member8462, this.getWorld());
        if (!ScreenSpace.member8223(this.member8462)) {
            this.member4078(false);
            return;
        }
        this.member4078(true);
    }

    gatherDrawCommands(k: DrawableQueueManager, j: ViewTransforms, i: Float32Array, h: number, g: number) {
        const e = DrawCommandPool.allocate(DrawCommandType.HINT_ARROW, b);
        e.drawEyeDepth = k.drawEyeDepth;
        e.member8466 = this;
        e.member441 = j;
        e.member4585 = i;
        e.member4586 = h;
        e.alphaMode = g;
        k.append(e);
    }

    mainDraw(k: ViewTransforms, s: Float32Array, r: number, q: number) {
        const h = 1 / this.world.getRenderScale();
        const canvasWidth = this.client.rt7Core.getCanvasWidth();
        const canvasHeight = this.client.rt7Core.getCanvasHeight();
        const viewport = this.world.getViewportSize();
        const width = this.member8461.width * ((canvasWidth * h) / viewport.width);
        const height = this.member8461.height * ((canvasHeight * h) / viewport.height);
        const m = ((this.member8462[0] + 1) * canvasWidth * h) / 2;
        const o = ((this.member8462[1] + 1) * canvasHeight * h) / 2 - height + canvasHeight * (1 - h);
        const j = m - width / 2;
        const g = this.member8461.member3577.member1539();
        const e = g.member1285(this.member8461.member3577.member1494());
        this.client.rt7Core.guiManager.member3598(
            j,
            o,
            j + width,
            o + height,
            4294967295,
            e.member493,
            e.member494,
            e.member495,
            e.member496,
            g.getTexture2D(),
            false
        );
    }

    destroy() {
        this.getNode().removeFromParent();
    }

    member8465() {
        if (this.targetType === HintArrowType.TARGET_COORD) {
            const e = this.getWorld().getHeightMap().member4086(this.member4081(), this.fine.position[0], this.fine.position[2], true);
            this.member8462[0] = this.fine.position[0];
            this.member8462[1] = 0;
            this.member8462[2] = this.fine.position[2];
            if (e !== -1) {
                this.member8462[1] = this.fine.position[1] + e;
                this.member8460 = true;
            }
            this.node.setPosition(this.member8462);
        } else if (this.targetType === HintArrowType.TARGET_NPC || this.targetType === HintArrowType.TARGET_PLAYER) {
            this.member8460 = true;
        }
    }

    member4073() {
        this.member4072(DrawableSortFlags.FLAG_OPAQUE);
    }
}

class HintArrowDrawCommand extends DrawCommand {
    member8466: HintArrow | undefined;
    member441: ViewTransforms | undefined;
    member4585: Float32Array | undefined;
    member4586: number | undefined;
    alphaMode: number | undefined;

    constructor() {
        super();
        this.shaderTypeID = ShaderType.member393.id;
    }

    execute() {
        this.member8466.mainDraw(this.member441, this.member4585, this.member4586, this.alphaMode);
    }
}
function b() {
    return new HintArrowDrawCommand();
}
