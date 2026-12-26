import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 831 obf: bootstrap.or.a
// 831 obf: bootstrap.or
export const ObjStackList = (arg0: {
    // 831 obf: bootstrap._clu
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_2118: {
                // 831 obf: bootstrap._clu
                sceneManager: typeof SceneManager;
            };
            field_3147: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_2118: arg0,
        field_3147: false
    }) as SceneRequestList & {
        method_2773: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_2774: (arg0: { method_336: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_2480: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_2773 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_1913(arg0 as { method_336: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_1811();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_2118: {
                        // 831 obf: bootstrap._clu
                        sceneManager: typeof SceneManager;
                    };
                    field_2939: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_2118: var2,
                field_2939: arg0
            });
            var2_2.method_1886(var1_2);
            (var1.method_2478 as ((arg0: typeof var1_2) => void) & typeof var1.method_2478)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_2478: (arg0: unknown, arg1: unknown) => void }).method_2478(arg1, arg2);
    };

    var1.method_2774 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.getFirst(); var1_2 !== undefined; var1_2 = var1.getNext()) {
            if (arg0.method_336((var1_2 as typeof var1_2 & { method_2475: () => unknown }).method_2475())) {
                (var1_2 as typeof var1_2 & { method_2479: (arg0: unknown) => void }).method_2479(arg1);
                if ((var1_2 as typeof var1_2 & { method_2485: () => unknown }).method_2485()) {
                    (var1_2 as typeof var1_2 & { method_420: () => void }).method_420();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_2480 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_1913(arg0 as { method_336: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('697 ');
        }
        (var1_2 as typeof var1_2 & { method_2480: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2480(arg1, arg2, arg3);
    };
    return var1;
};
