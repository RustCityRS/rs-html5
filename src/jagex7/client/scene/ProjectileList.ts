// 858 bootstrap.bam (module 682)
import { IndexedList } from '../../datastructure/IndexedList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ZoneUpdate } from '../network/packethandlers/ZoneUpdate';
import { ProjectileAnimation } from './entities/ProjectileAnimation';
export class ProjectileList {
    static init(_client) {
        client = _client;
    }
    static changeMainState(i, h) {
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
    static add(h) {
        if (
            h.member6315 === undefined ||
            h.member873 === undefined ||
            h.member875 === undefined ||
            h.member6316 === undefined ||
            h.member6317 === undefined ||
            h.member6318 === undefined ||
            h.member6319 === undefined ||
            h.member6320 === undefined ||
            h.member6321 === undefined ||
            h.member6322 === undefined ||
            h.member6323 === undefined ||
            h.member6324 === undefined ||
            h.member6325 === undefined ||
            h.member6326 === undefined ||
            h.member1788 === undefined
        ) {
            throw new Error('1513 ');
        }
        let sceneRootNode = null;
        const graphNode = new GraphNode();
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            sceneRootNode = activeWorld.getSceneRootNode();
            sceneRootNode.addChild(graphNode);
        }
        h.client = client;
        h.parent = sceneRootNode;
        h.world = activeWorld;
        h.node = graphNode;
        h.level = ZoneUpdate.member9788();
        const i = ProjectileAnimation(h);
        graphNode.setEntity(i);
        b.member2038(i);
    }
}
var client;
var b = new IndexedList();
const e = ProjectileList.init;
const c = ProjectileList.changeMainState;
