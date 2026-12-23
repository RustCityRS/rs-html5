// 858 bootstrap.tf (module 786)
import type { Client } from '../../../Client';
import { SceneRequestList } from './SceneRequestList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ObjStackEntity } from './entities/ObjStackEntity';
import type { CoordFine } from '../../game/shared/movement/CoordFine';

export class ObjStackList extends SceneRequestList<ObjStackEntity> {
    constructor(private readonly gameClient: typeof Client) {
        super({ client: gameClient, member8383: false });
    }

    member9789(j: CoordFine, i: number, g: number) {
        let e = this.member8378(j);
        if (e === null) {
            const graphNode = new GraphNode();
            const activeWorld = this.gameClient.sceneManager.getActiveWorld();
            e = new ObjStackEntity({
                node: graphNode,
                parent: null,
                world: activeWorld,
                client: this.gameClient,
                member10295: j
            });
            graphNode.setEntity(e);
            this.member8377(e);
        }
        e.member8377(i, g);
    }

    member9790(h: CoordFine, g: number) {
        for (let e = this.getFirst(); e !== undefined; e = this.getNext()) {
            if (h.equals(e.getServerLocationFine())) {
                e.member8379(g);
                if (e.member10297()) {
                    e.destroy();
                    this.remove();
                }
                return;
            }
        }
    }

    member9791(j: CoordFine, h: number, g: number, i: number) {
        const e = this.member8378(j);
        if (e === null) {
            throw new Error('1566 ');
        }
        e.member9791(h, g, i);
    }
}
