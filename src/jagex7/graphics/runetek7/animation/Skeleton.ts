import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { class_135 } from '../../../unidentified/class_135';
import { CreateCube } from '../../graphicutils/createprimitive/CreateCube';
import { ModelRT7 } from '../model/ModelRT7';
import { ModelRaw_ } from '../model/ModelRaw';
import { Joint } from './Joint';

// 780 obf: bootstrap.bir
export interface Skeleton {
    // 780 obf: bootstrap.bir._lie
    method_1095: (arg0: number) => { method_1089: (arg0: undefined) => void };

    // 780 obf: bootstrap.bir._lig
    method_1096: () => number;

    // 780 obf: bootstrap.bir._lii
    method_1097: () => void;

    // 780 obf: bootstrap.bir._lik
    method_1098: (arg0?: typeof RT7Core) => ModelRT7;
}

// 780 obf: bootstrap.bir.b
const field_4849 = 1;

// 780 obf: bootstrap.bir.a
// 780 obf: bootstrap.bir
export const Skeleton = (arg0: {
    // 780 obf: bootstrap.data
    data: Packet;
}) => {
    let var1: unknown[];
    const var2: Record<number, { method_1089: (arg0: undefined) => void }> = {};

    let var3 = 0;
    let var4 = 0;

    const method_7452 = (arg0: Packet, arg1?: Joint): void => {
        const var1_2 = mat4.method_22();
        arg0.method_314(var1_2, 0, 3);
        var1_2[3] = 0;
        arg0.method_314(var1_2, 4, 3);
        var1_2[7] = 0;
        arg0.method_314(var1_2, 8, 3);
        var1_2[11] = 0;
        var1_2[12] = arg0.method_302();
        var1_2[13] = arg0.method_302();
        var1_2[14] = arg0.method_302();
        var1_2[15] = 1;
        const var2_2 = (
            Joint as ((arg0: {
                field_1046: number;
                field_1153: number[] | Float32Array<ArrayBufferLike>;
                parent: Joint | undefined;
            }) => Joint) &
                typeof Joint
        )({
            field_1046: var4++,
            field_1153: var1_2,
            parent: arg1
        });
        if (arg1 === undefined) {
            var1[var3++] = var2_2;
        } else {
            arg1.method_1092(var2_2);
        }
        var2[var2_2.method_870()] = var2_2;
        const var3_2 = arg0.g1();
        for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
            method_7452(arg0, var2_2);
        }
    };
    if (arg0.data !== undefined) {
        const var6 = arg0.data;
        const var7 = var6.g1();
        if (var7 !== field_4849) {
            throw new Error('1071 ' + var7);
        }
        const var8 = var6.g1();
        var1 = new Array<unknown>(var8);
        for (let var9 = 0; var9 < var8; var9++) {
            method_7452(var6, undefined);
        }
    } else {
        throw new Error('1072 ');
    }

    const var10: Skeleton = {
        // 780 obf: bootstrap.bir._lie
        method_1095(arg0: number) {
            return var2[arg0];
        },

        // 780 obf: bootstrap.bir._lig
        method_1096(): number {
            return var4;
        },

        // 780 obf: bootstrap.bir._lii
        method_1097(): void {
            for (const var1 in var2) {
                var2[var1].method_1089(undefined);
            }
        },

        // 780 obf: bootstrap.bir._lik
        method_1098(arg0?: typeof RT7Core) {
            const var1_2 = new Array<{ method_887: () => { getDefinition: () => unknown } }>(0);
            for (let var2 = 0; var2 < var1.length; var2++) {
                method_7453(var1[var2] as Joint, var1_2);
            }
            const var3 = new Array<unknown>(var1_2.length);
            for (let var4 = 0; var4 < var1_2.length; var4++) {
                var3[var4] = var1_2[var4].method_887().getDefinition();
            }
            const var5 = (ModelRaw_ as ((arg0: { field_1031: unknown[] }) => ModelRaw_) & typeof ModelRaw_)({
                field_1031: var3
            });
            return new ModelRT7(undefined, var5, arg0);
        }
    };
    const method_7453 = (arg0: Joint, arg1: unknown[]): void => {
        const var1 = arg0.method_1090();
        const var2 = arg0.method_1094();
        const var3 = [var2[12], var2[13], var2[14]];
        let var4 = 0xff0000ff;
        if (var1 === undefined) {
            var4 = 65535;
        }
        const var5 = new CreateCube({
            position: var3,
            size: [20, 20, 20],
            materialRgba: var4,
            field_1034: arg0.method_870()
        });
        arg1.push(var5);
        if (var1 !== undefined) {
            const var6 = var1.method_1094();
            const var7 = [var6[12], var6[13], var6[14]];
            const var8 = new class_135({
                vertexA: [var3[0], var3[1] - 5, var3[2]],
                vertexB: [var3[0], var3[1] + 5, var3[2]],
                vertexC: [var7[0], var7[1] + 5, var7[2]],
                vertexD: [var7[0], var7[1] - 5, var7[2]],
                field_1035: [arg0.method_870(), arg0.method_870(), var1.method_870(), var1.method_870()],
                materialRgba: 0xff00ff,
                field_1036: true
            });
            arg1.push(var8);
        }
        const var9 = arg0.method_1091();
        if (var9 !== undefined) {
            for (let var10 = 0; var10 < var9.length; var10++) {
                method_7453(var9[var10] as Joint, arg1);
            }
        }
    };
    return var10;
};
