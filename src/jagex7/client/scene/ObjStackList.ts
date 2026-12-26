import type { Entity } from '../../game/runetek5/scene/Entity';
import type { SceneManager } from '../../game/runetek5/scene/SceneManager';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { SceneRequestList } from './SceneRequestList';
import { ObjStackEntity } from './entities/ObjStackEntity';

// 855 obf: bootstrap.re.a
// 855 obf: bootstrap.re
export const ObjStackList = (arg0: {
    // 855 obf: bootstrap._ckv
    sceneManager: typeof SceneManager;
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_3189: {
                // 855 obf: bootstrap._ckv
                sceneManager: typeof SceneManager;
            };
            field_4136: false;
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({
        field_3189: arg0,
        field_4136: false
    }) as SceneRequestList & {
        method_3634: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        method_3635: (arg0: { method_1781: (arg0: unknown) => unknown }, arg1: unknown) => void;
        method_3636: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    const var2 = arg0;
    var1.method_3634 = (arg0: unknown, arg1: unknown, arg2: unknown): void => {
        let var1_2 = var1.method_3589(arg0 as { method_1781: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            const var2_2 = new GraphNode();
            const var3 = var2.sceneManager.method_1323();
            var1_2 = (
                ObjStackEntity as ((arg0: {
                    node: GraphNode;
                    parent: null;
                    world: unknown;
                    field_3189: {
                        // 855 obf: bootstrap._ckv
                        sceneManager: typeof SceneManager;
                    };
                    field_4171: unknown;
                }) => Entity) &
                    typeof ObjStackEntity
            )({
                node: var2_2,
                parent: null,
                world: var3,
                field_3189: var2,
                field_4171: arg0
            });
            var2_2.method_2190(var1_2);
            (var1.method_3979 as ((arg0: typeof var1_2) => void) & typeof var1.method_3979)(var1_2);
        }
        (var1_2 as typeof var1_2 & { method_3979: (arg0: unknown, arg1: unknown) => void }).method_3979(arg1, arg2);
    };

    var1.method_3635 = (arg0, arg1: unknown) => {
        for (let var1_2 = var1.getFirst(); var1_2 !== undefined; var1_2 = var1.getNext()) {
            if (arg0.method_1781((var1_2 as typeof var1_2 & { method_1356: () => unknown }).method_1356())) {
                (var1_2 as typeof var1_2 & { method_3980: (arg0: unknown) => void }).method_3980(arg1);
                if ((var1_2 as typeof var1_2 & { method_4007: () => unknown }).method_4007()) {
                    (var1_2 as typeof var1_2 & { method_93: () => void }).method_93();
                    var1.remove();
                }
                return;
            }
        }
    };

    var1.method_3636 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown): void => {
        const var1_2 = var1.method_3589(arg0 as { method_1781: (arg0: unknown) => unknown });
        if (var1_2 === null) {
            throw new Error('1493 ');
        }
        (var1_2 as typeof var1_2 & { method_3636: (arg0: unknown, arg1: unknown, arg2: unknown) => void }).method_3636(arg1, arg2, arg3);
    };
    return var1;
};
