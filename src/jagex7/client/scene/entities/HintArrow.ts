// 858 bootstrap.va (module 523)
import { vec3 } from '../../../glMatrix/vec3';
import { Entity } from '../../../game/runetek5/scene/Entity';
import { EntityType } from '../../../game/runetek5/scene/EntityType';
import { HintArrowType } from '../HintArrowType';
import { ReflectionManager } from '../../../graphics/runetek7/reflection/ReflectionManager';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { EffectId } from '../../../graphics/runetek7/effects/EffectId';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { MapConstants } from '../../../constants/MapConstants';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { ScreenSpace } from '../../../game/runetek5/scene/ScreenSpace';
import { DrawCommand } from '../../../graphics/runetek7/renderer/DrawCommand';
import { ShaderType } from '../../../graphics/runetek7/materials/shaders/ShaderType';
import { DrawCommandPool } from '../../../graphics/runetek7/renderer/DrawCommandPool';
import { DrawCommandType } from '../../../graphics/runetek7/renderer/DrawCommandType';
import { DrawableSortFlags } from '../../../graphics/runetek7/renderer/DrawableSortFlags';
const c = vec3.create();
export class HintArrow extends Entity {
    declare member8459: any;
    declare fine: any;
    declare member8460: boolean;
    declare member8461: any;
    declare member8462: any;
    declare client: any;
    declare member3672: any;
    declare member8457: any;
    declare member8458: any;
    declare member3270: any;
    declare world: any;
    constructor(client, node, parent, q, g, e, m, j, k, fine, n) {
        super();
        this.member8459 = undefined;
        this.fine = undefined;
        this.member8460 = false;
        this.member8461 = null;
        this.member8462 = vec3.create();
        if (node !== undefined && parent !== undefined && q !== undefined && g !== undefined) {
            this.initEntity(node, parent, q, EntityType.HINTARROW, g);
            this.client = client;
            this.member3672 = e;
            this.member8457 = m;
            this.member8458 = k;
            this.member8459 = j;
            this.fine = fine;
            this.member3270 = n;
        } else {
            throw new Error('1024 ');
        }
    }
    member8463() {
        return this.member8457;
    }
    member8464() {
        return this.member8459;
    }
    mainLogic() {
        if (
            this.member3672 === HintArrowType.TARGET_NPC ||
            this.member3672 === HintArrowType.TARGET_PLAYER ||
            this.member3672 === HintArrowType.TARGET_COORD
        ) {
            const e = this.getParent();
            if (e === undefined || !e.hasParent()) {
                if (this.member3672 === HintArrowType.TARGET_PLAYER) {
                    const player = this.client.playerList.getPlayer(this.member8459);
                    if (player === undefined) {
                        return;
                    }
                    if (e !== undefined) {
                        this.getNode().removeFromParent();
                    }
                    player.getNode().addChild(this.getNode());
                } else if (this.member3672 === HintArrowType.TARGET_NPC) {
                    const npc = this.client.npcList.getNPC(this.member8459);
                    if (npc === undefined) {
                        return;
                    }
                    if (e !== undefined) {
                        this.getNode().removeFromParent();
                    }
                    npc.getNode().addChild(this.getNode());
                } else if (this.member3672 === HintArrowType.TARGET_COORD) {
                    if (this.world !== this.client.sceneManager.getActiveWorld()) {
                        this.world = this.client.sceneManager.getActiveWorld();
                        this.world.getSceneRootNode().addChild(this.getNode());
                    }
                }
            }
        }
    }
    member3408(h, x, n, e, t) {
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
        if (this.world.member4719()) {
            return;
        }
        const effectState = EffectManager.getEffectState();
        const k = effectState.member522(EffectId.SUNLIGHT_SHADOWS);
        if (k) {
            this.member4078(false);
            return;
        }
        const s = HardCodedSprites.member6013(HardCodedSprites.member5998.member5995);
        if (s === null) {
            this.member4078(false);
            return;
        }
        this.member8461 = s[this.member8457];
        const worldTranslation = this.getNode().getWorldTranslation();
        vec3.set(worldTranslation, this.member8462);
        if (this.member3672 === HintArrowType.TARGET_COORD) {
            const node = this.client.getUserDetails().getPlayer().getNode();
            node.getTranslation(c);
            const q = this.member8462[0] - c[0];
            const o = this.member8462[2] - c[2];
            const m = q * q + o * o;
            const j = this.member3270 * MapConstants.FINE_PER_TILE;
            if (m > j * j) {
                this.member4078(false);
                return;
            }
        } else if (this.member3672 === HintArrowType.TARGET_NPC || this.member3672 === HintArrowType.TARGET_PLAYER) {
            this.member8462[1] += this.getParent().getEntity().getOverlayHeight();
        }
        let i = true;
        if (this.member3672 === HintArrowType.TARGET_NPC) {
            const u = (GameShell.member3542 * 1000) / this.member8458 / 2;
            i = this.client.gameStateManager.getGameCycle() % (u * 2) < u;
        } else if (this.member3672 === HintArrowType.TARGET_COORD) {
            i = this.client.gameStateManager.getGameCycle() % 20 < 10;
        } else if (this.member3672 === HintArrowType.TARGET_PLAYER) {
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
    gatherDrawCommands(k, j, i, h, g) {
        const e = DrawCommandPool.allocate(DrawCommandType.HINT_ARROW, b);
        e.drawEyeDepth = k.drawEyeDepth;
        e.member8466 = this;
        e.member441 = j;
        e.member4585 = i;
        e.member4586 = h;
        e.alphaMode = g;
        k.append(e);
    }
    mainDraw(k, s, r, q) {
        const h = 1 / this.world.member8239();
        const canvasWidth = this.client.rt7Core.getCanvasWidth();
        const canvasHeight = this.client.rt7Core.getCanvasHeight();
        const viewport = this.world.member4137();
        const width = this.member8461.width * ((canvasWidth * h) / viewport.width);
        const height = this.member8461.height * ((canvasHeight * h) / viewport.height);
        const m = ((this.member8462[0] + 1) * canvasWidth * h) / 2;
        const o = ((this.member8462[1] + 1) * canvasHeight * h) / 2 - height + canvasHeight * (1 - h);
        const j = m - width / 2;
        const g = this.member8461.member3577.member1539();
        const e = g.member1285(this.member8461.member3577.member1494());
        this.client.rt7Core.member3611.member3598(
            j,
            o,
            j + width,
            o + height,
            4294967295,
            e.member493,
            e.member494,
            e.member495,
            e.member496,
            g.member1277(),
            false
        );
    }
    destroy() {
        this.getNode().removeFromParent();
    }
    member8465() {
        if (this.member3672 === HintArrowType.TARGET_COORD) {
            const e = this.getWorld().getHeightMap().member4086(this.member4081(), this.fine.position[0], this.fine.position[2], true);
            this.member8462[0] = this.fine.position[0];
            this.member8462[1] = 0;
            this.member8462[2] = this.fine.position[2];
            if (e !== -1) {
                this.member8462[1] = this.fine.position[1] + e;
                this.member8460 = true;
            }
            this.node.setPosition(this.member8462);
        } else if (this.member3672 === HintArrowType.TARGET_NPC || this.member3672 === HintArrowType.TARGET_PLAYER) {
            this.member8460 = true;
        }
    }
    member4073() {
        this.member4072(DrawableSortFlags.FLAG_OPAQUE);
    }
}
class HintArrowDrawCommand extends DrawCommand {
    declare shaderTypeID: any;
    declare member8466: any;
    declare member441: any;
    declare member4585: any;
    declare member4586: any;
    declare alphaMode: any;
    constructor() {
        super();
        this.shaderTypeID = ShaderType.member393.id;
        this.member8466 = undefined;
        this.member441 = undefined;
        this.member4585 = undefined;
        this.member4586 = undefined;
        this.alphaMode = undefined;
    }
    execute() {
        this.member8466.mainDraw(this.member441, this.member4585, this.member4586, this.alphaMode);
    }
}
var b = function () {
    return new HintArrowDrawCommand();
};
