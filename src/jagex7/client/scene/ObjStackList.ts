import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 780 obf: bootstrap.on.a
// 780 obf: bootstrap.on
export const ObjStackList = (arg0: {
    // 780 obf: bootstrap._ckk
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1457: {
                // 780 obf: bootstrap._ckk
                sceneManager: typeof SceneManager;
            };
            field_3744: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_1457: arg0,
        field_3744: false
    }) as SceneRequestList & {
        method_1515: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_1516: (arg0: { method_779: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_1517: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_1515 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_3400(arg0 as { method_779: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_1518();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_1457: {
                        // 780 obf: bootstrap._ckk
                        sceneManager: typeof SceneManager;
                    };
                    field_3740: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_1457: var2,
                field_3740: arg0
            });
            var2_2.method_1537(var1_2);
            (var1.method_3397 as ((arg0: typeof var1_2) => void) & typeof var1.method_3397)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_3397: (arg0: unknown, arg1: unknown) => void }).method_3397(arg1, arg2);
    };

    var1.method_1516 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.method_382(); var1_2 !== undefined; var1_2 = var1.method_383()) {
            if (arg0.method_779((var1_2 as typeof var1_2 & { method_3396: () => unknown }).method_3396())) {
                (var1_2 as typeof var1_2 & { method_3398: (arg0: unknown) => void }).method_3398(arg1);
                if ((var1_2 as typeof var1_2 & { method_3399: () => unknown }).method_3399()) {
                    (var1_2 as typeof var1_2 & { method_607: () => void }).method_607();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_1517 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_3400(arg0 as { method_779: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1300 ');
        }
        (var1_2 as typeof var1_2 & { method_1517: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_1517(arg1, arg2, arg3);
    };
    return var1;
};
