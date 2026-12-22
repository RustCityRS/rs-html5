// 858 bootstrap.bek (module 759)
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';
export class HintTrailList {
    static init(e) {
        a = e;
    }
    static changeMainState(h, g) {
        for (let e = 0; e < b.length; e++) {
            if (b[e] !== undefined) {
                b[e].destroy();
                b[e] = undefined;
            }
        }
    }
    static mainDraw() {
        for (let e = 0; e < b.length; e++) {
            if (b[e] !== undefined) {
                b[e].build();
            }
        }
    }
    static add(packet, u, i) {
        const player = a.getUserDetails().getPlayer();
        if (player === undefined) {
            return true;
        }
        const activeWorld = a.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return true;
        }
        const v = u;
        const q = i;
        const o = packet.gSmart1or2s();
        const g = new Array(o);
        const x = new Array(o);
        const m = packet.g2();
        const h = packet.g2();
        for (let s = 0; s < o; s++) {
            g[s] = m + packet.g1s();
            x[s] = h + packet.g1s();
        }
        if (b[v] === undefined || !b[v].getNode().hasParent()) {
            const node = new GraphNode();
            const parent = activeWorld.getSceneRootNode();
            parent.addChild(node);
            const hintTrail = new HintTrail(a, node, parent, activeWorld, player.getLevel());
            node.setEntity(hintTrail);
            b[v] = hintTrail;
        }
        b[v].member10281(q, o, g, x);
        b[v].build();
        return false;
    }
    static remove(e) {
        b[e].destroy();
        b[e] = undefined;
    }
    static member8617(e) {
        return b[e] !== undefined;
    }
}
var a;
var b = new Array(8);
const d = HintTrailList.add;
