import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 858 obf: bootstrap.tf.a
// 858 obf: bootstrap.tf
export const ObjStackList = (arg0: {
    // 858 obf: bootstrap._cmi
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1686: {
                // 858 obf: bootstrap._cmi
                sceneManager: typeof SceneManager;
            };
            field_1812: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_1686: arg0,
        field_1812: false
    }) as SceneRequestList & {
        method_2679: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_2680: (arg0: { equals: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_2681: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_2679 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_2115(arg0 as { equals: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.getActiveWorld();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_1686: {
                        // 858 obf: bootstrap._cmi
                        sceneManager: typeof SceneManager;
                    };
                    field_2431: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_1686: var2,
                field_2431: arg0
            });
            var2_2.setEntity(var1_2);
            (var1.method_2114 as ((arg0: typeof var1_2) => void) & typeof var1.method_2114)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_2114: (arg0: unknown, arg1: unknown) => void }).method_2114(arg1, arg2);
    };

    var1.method_2680 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.getFirst(); var1_2 !== undefined; var1_2 = var1.getNext()) {
            if (arg0.equals((var1_2 as typeof var1_2 & { method_2111: () => unknown }).method_2111())) {
                (var1_2 as typeof var1_2 & { method_2116: (arg0: unknown) => void }).method_2116(arg1);
                if ((var1_2 as typeof var1_2 & { method_2807: () => unknown }).method_2807()) {
                    (var1_2 as typeof var1_2 & { destroy: () => void }).destroy();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_2681 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_2115(arg0 as { equals: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1566 ');
        }
        (var1_2 as typeof var1_2 & { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2681(arg1, arg2, arg3);
    };
    return var1;
};
