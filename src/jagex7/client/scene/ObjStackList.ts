// 858 bootstrap.tf (module 786)
import { SceneRequestList } from './SceneRequestList';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { ObjStackEntity } from './entities/ObjStackEntity';
import type { CoordFine } from '../../game/shared/movement/CoordFine';
export function ObjStackList(c) {
    const d = SceneRequestList({
        client: c,
        member8383: false
    });
    const b = c;
    const member9789 = function (j: CoordFine, i: number, g: number) {
        let e = d.member8378(j);
        if (e === null) {
            const graphNode = new GraphNode();
            const activeWorld = b.sceneManager.getActiveWorld();
            e = ObjStackEntity({
                node: graphNode,
                parent: null,
                world: activeWorld,
                client: b,
                member10295: j
            });
            graphNode.setEntity(e);
            d.member8377(e);
        }
        e.member8377(i, g);
    };
    const member9790 = function (h: CoordFine, g: number) {
        for (let e = d.getFirst(); e !== undefined; e = d.getNext()) {
            if (h.equals(e.member8376())) {
                e.member8379(g);
                if (e.member10297()) {
                    e.destroy();
                    d.remove();
                }
                return;
            }
        }
    };
    const member9791 = function (j: CoordFine, h: number, g: number, i: number) {
        const e = d.member8378(j);
        if (e === null) {
            throw new Error('1566 ');
        }
        e.member9791(h, g, i);
    };
    return Object.assign(d, { member9789, member9790, member9791 });
}
