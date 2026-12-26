import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 854 obf: bootstrap.xw.a
// 854 obf: bootstrap.xw
export const ObjStackList = (arg0: {
    // 854 obf: bootstrap._clo
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_2833: {
                // 854 obf: bootstrap._clo
                sceneManager: typeof SceneManager;
            };
            field_3734: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_2833: arg0,
        field_3734: false
    }) as SceneRequestList & {
        method_2305: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_2306: (arg0: { method_1494: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_2307: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_2305 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_3186(arg0 as { method_1494: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_2308();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_2833: {
                        // 854 obf: bootstrap._clo
                        sceneManager: typeof SceneManager;
                    };
                    field_4143: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_2833: var2,
                field_4143: arg0
            });
            var2_2.method_1761(var1_2);
            (var1.method_3441 as ((arg0: typeof var1_2) => void) & typeof var1.method_3441)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_3441: (arg0: unknown, arg1: unknown) => void }).method_3441(arg1, arg2);
    };

    var1.method_2306 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.method_517(); var1_2 !== undefined; var1_2 = var1.method_518()) {
            if (arg0.method_1494((var1_2 as typeof var1_2 & { method_3440: () => unknown }).method_3440())) {
                (var1_2 as typeof var1_2 & { method_3442: (arg0: unknown) => void }).method_3442(arg1);
                if ((var1_2 as typeof var1_2 & { method_3982: () => unknown }).method_3982()) {
                    (var1_2 as typeof var1_2 & { method_302: () => void }).method_302();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_2307 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_3186(arg0 as { method_1494: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1702 ');
        }
        (var1_2 as typeof var1_2 & { method_2307: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2307(arg1, arg2, arg3);
    };
    return var1;
};
