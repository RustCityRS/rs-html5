// 858 bootstrap.uw (module 763)
import type { PathingEntity } from './entities/PathingEntity';
import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { Client } from '../../../Client';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';

export class HintArrowList {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(h: number, g: number) {
        for (let e = 0; e < arrows.length; e++) {
            if (arrows[e] !== undefined) {
                arrows[e].destroy();
                arrows[e] = undefined;
            }
            if (pointers[e] !== undefined) {
                pointers[e].destroy();
                pointers[e] = undefined;
            }
        }
    }

    static forEachHintArrow(g: (arrow: HintArrow) => void) {
        for (let e = 0; e < arrows.length; e++) {
            const h = arrows[e];
            if (h !== undefined) {
                g(h);
            }
        }
    }

    static member10044(h: PathingEntity) {
        for (let e = 0; e < arrows.length; e++) {
            const g = arrows[e];
            if (g !== undefined && g.getTargetId() === h.getSlotID()) {
                return true;
            }
        }
        return false;
    }

    static add(
        slot: number,
        targetType: number,
        spriteIndex: number,
        modelId: number,
        targetId: number | undefined,
        flashPeriod: number | undefined,
        fine: CoordFine | undefined,
        range: number | undefined
    ) {
        const localPlayer = client.getUserDetails().getPlayer();
        if (localPlayer === undefined) {
            return false;
        }
        const node = new GraphNode();
        const world = client.sceneManager.getActiveWorld();
        let parent: GraphNode | null | undefined;
        if (targetType === HintArrowType.TARGET_PLAYER) {
            const player = client.playerList.getPlayer(targetId);
            if (player === undefined) {
                return false;
            }
            parent = player.getNode();
        } else if (targetType === HintArrowType.TARGET_NPC) {
            const npc = client.npcList.getNPC(targetId);
            if (npc === undefined) {
                return false;
            }
            parent = npc.getNode();
        } else if (targetType === HintArrowType.TARGET_COORD) {
            if (world === null) {
                return false;
            }
            parent = world.getSceneRootNode();
        }
        parent.addChild(node);
        let level = localPlayer.getLevel();
        if (fine !== undefined) {
            level = fine.level;
        }
        const hintArrow = new HintArrow(client, node, parent, world, level, targetType, spriteIndex, targetId, flashPeriod, fine, range);
        node.setEntity(hintArrow);
        arrows[slot] = hintArrow;
        if (modelId !== -1) {
            if (pointers[slot] !== undefined) {
                pointers[slot].destroy();
            }
            const playerNode = localPlayer.getNode();
            const graphNode = new GraphNode();
            playerNode.addChild(graphNode);
            pointers[slot] = new HintArrowPointer(client, graphNode, playerNode, world, level, targetType, modelId, targetId, fine, range);
            graphNode.setEntity(pointers[slot]);
            pointers[slot].build();
        }
        return true;
    }

    static mainDraw() {
        for (let e = 0; e < arrows.length; e++) {
            if (pointers[e] !== undefined) {
                pointers[e].build();
            }
        }
    }

    static mainLogic() {
        for (let e = 0; e < arrows.length; e++) {
            if (arrows[e] !== undefined) {
                arrows[e].mainLogic();
            }
            if (pointers[e] !== undefined) {
                pointers[e].member9792();
            }
        }
    }

    static remove(e: number) {
        if (arrows[e] !== undefined) {
            arrows[e].destroy();
        }
        arrows[e] = undefined;
        if (pointers[e] !== undefined) {
            pointers[e].destroy();
        }
        pointers[e] = undefined;
    }

    static member8617(e: number) {
        return arrows[e] !== undefined;
    }
}
let client: typeof Client;
const arrows = new Array<HintArrow | undefined>(8);
const pointers = new Array<HintArrowPointer | undefined>(8);
