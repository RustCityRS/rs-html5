// 858 bootstrap.bek (module 759)
import type { Client } from '../../../Client';
import type { Packet } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { HintTrail } from './entities/HintTrail';

export class HintTrailList {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(h: number, g: number) {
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

    static add(packet: Packet, u: number, i: number) {
        const player = client.getUserDetails().getPlayer();
        if (player === undefined) {
            return true;
        }
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return true;
        }
        const v = u;
        const q = i;
        const o = packet.gSmart1or2s();
        const g = new Array<number>(o);
        const x = new Array<number>(o);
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
            const hintTrail = new HintTrail(client, node, parent, activeWorld, player.getLevel());
            node.setEntity(hintTrail);
            b[v] = hintTrail;
        }
        b[v].member10281(q, o, g, x);
        b[v].build();
        return false;
    }

    static remove(e: number) {
        b[e].destroy();
        b[e] = undefined;
    }

    static member8617(e: number) {
        return b[e] !== undefined;
    }
}
let client: typeof Client;
const b = new Array<HintTrail | undefined>(8);
