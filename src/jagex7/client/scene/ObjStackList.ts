import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 822 obf: bootstrap.brc.a
// 822 obf: bootstrap.brc
export const ObjStackList = (arg0: {
    // 822 obf: bootstrap._cla
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1611: {
                // 822 obf: bootstrap._cla
                sceneManager: typeof SceneManager;
            };
            field_2871: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_1611: arg0,
        field_2871: false
    }) as SceneRequestList & {
        method_2495: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_2496: (arg0: { method_1124: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_2497: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_2495 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_2348(arg0 as { method_1124: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_1810();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_1611: {
                        // 822 obf: bootstrap._cla
                        sceneManager: typeof SceneManager;
                    };
                    field_4060: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_1611: var2,
                field_4060: arg0
            });
            var2_2.method_1872(var1_2);
            (var1.method_2347 as ((arg0: typeof var1_2) => void) & typeof var1.method_2347)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_2347: (arg0: unknown, arg1: unknown) => void }).method_2347(arg1, arg2);
    };

    var1.method_2496 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.method_474(); var1_2 !== undefined; var1_2 = var1.method_475()) {
            if (arg0.method_1124((var1_2 as typeof var1_2 & { method_2344: () => unknown }).method_2344())) {
                (var1_2 as typeof var1_2 & { method_2349: (arg0: unknown) => void }).method_2349(arg1);
                if ((var1_2 as typeof var1_2 & { method_3853: () => unknown }).method_3853()) {
                    (var1_2 as typeof var1_2 & { method_150: () => void }).method_150();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_2497 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_2348(arg0 as { method_1124: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1434 ');
        }
        (var1_2 as typeof var1_2 & { method_2497: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_2497(arg1, arg2, arg3);
    };
    return var1;
};
