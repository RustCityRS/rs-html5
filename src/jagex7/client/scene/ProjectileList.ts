// 858 bootstrap.bam (module 682)
import type { Client } from '../../../Client';
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation, type ProjectileRequest } from './entities/ProjectileAnimation';

export class ProjectileList {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(i: number, h: number) {
        let g = b.getFirst();
        while (g !== undefined) {
            g.destroy();
            g = b.getNext();
        }
        b.reset();
    }

    static mainLogic() {
        const gameCycle = client.gameStateManager.getGameCycle();
        let g = b.getFirst();
        while (g !== undefined) {
            if (g.member1999(gameCycle)) {
                g.destroy();
                b.remove();
            } else {
                g.member9792(gameCycle);
            }
            g = b.getNext();
        }
    }

    static mainDraw() {
        const gameCycle = client.gameStateManager.getGameCycle();
        let g = b.getFirst();
        while (g !== undefined) {
            g.build(gameCycle);
            g = b.getNext();
        }
    }

    static add(h: ProjectileRequest) {
        let sceneRootNode = null;
        const graphNode = new GraphNode();
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            sceneRootNode = activeWorld.getSceneRootNode();
            sceneRootNode.addChild(graphNode);
        }
        const i = new ProjectileAnimation({
            ...h,
            client,
            parent: sceneRootNode,
            world: activeWorld,
            node: graphNode,
            level: ZoneUpdate.member9788()
        });
        graphNode.setEntity(i);
        b.member2038(i);
    }
}
let client: typeof Client;
const b = new IndexedList<ProjectileAnimation>();
