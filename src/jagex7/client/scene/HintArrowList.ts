// 858 bootstrap.uw (module 763)
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintArrowType } from './HintArrowType';
import { HintArrow } from './entities/HintArrow';
import { HintArrowPointer } from './entities/HintArrowPointer';
export class HintArrowList {
    static init(e) {
        client = e;
    }
    static changeMainState(h, g) {
        for (let e = 0; e < b.length; e++) {
            if (b[e] !== undefined) {
                b[e].destroy();
                b[e] = undefined;
            }
            if (d[e] !== undefined) {
                d[e].destroy();
                d[e] = undefined;
            }
        }
    }
    static forEachHintArrow(g) {
        for (let e = 0; e < b.length; e++) {
            const h = b[e];
            if (h !== undefined) {
                g(h);
            }
        }
    }
    static member10044(h) {
        for (let e = 0; e < b.length; e++) {
            const g = b[e];
            if (g !== undefined && g.member8464() === h.getSlotID()) {
                return true;
            }
        }
        return false;
    }
    static add(u, type, y, n, m, v, i, h) {
        if (u === undefined || type === undefined || y === undefined || n === undefined) {
            throw new Error('1814 ');
        }
        const s = client.getUserDetails().getPlayer();
        if (s === undefined) {
            return false;
        }
        const node = new GraphNode();
        const world = client.sceneManager.getActiveWorld();
        let parent;
        if (type === HintArrowType.TARGET_PLAYER) {
            const player = client.playerList.getPlayer(m);
            if (player === undefined) {
                return false;
            }
            parent = player.getNode();
        } else if (type === HintArrowType.TARGET_NPC) {
            const npc = client.npcList.getNPC(m);
            if (npc === undefined) {
                return false;
            }
            parent = npc.getNode();
        } else if (type === HintArrowType.TARGET_COORD) {
            if (world === null) {
                return false;
            }
            parent = world.getSceneRootNode();
        }
        parent.addChild(node);
        let level = s.getLevel();
        if (i !== undefined) {
            level = i.level;
        }
        const hintArrow = new HintArrow(client, node, parent, world, level, type, y, m, v, i, h);
        node.setEntity(hintArrow);
        b[u] = hintArrow;
        if (n !== -1) {
            if (d[u] !== undefined) {
                d[u].destroy();
            }
            const r = s.getNode();
            const graphNode = new GraphNode();
            r.addChild(graphNode);
            d[u] = new HintArrowPointer(client, graphNode, r, world, level, type, n, m, i, h);
            graphNode.setEntity(d[u]);
            d[u].build();
        }
        return true;
    }
    static mainDraw() {
        for (let e = 0; e < b.length; e++) {
            if (d[e] !== undefined) {
                d[e].build();
            }
        }
    }
    static mainLogic() {
        for (let e = 0; e < b.length; e++) {
            if (b[e] !== undefined) {
                b[e].mainLogic();
            }
            if (d[e] !== undefined) {
                d[e].member9792();
            }
        }
    }
    static remove(e) {
        if (b[e] !== undefined) {
            b[e].destroy();
        }
        b[e] = undefined;
        if (d[e] !== undefined) {
            d[e].destroy();
        }
        d[e] = undefined;
    }
    static member8617(e) {
        return b[e] !== undefined;
    }
}
var client;
var b = new Array(8);
var d = new Array(8);
