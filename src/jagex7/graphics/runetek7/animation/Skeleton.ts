import type { RT7Core } from '../RT7Core';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { class_80 } from '../../../unidentified/class_80';
import { CreateCube } from '../../graphicutils/createprimitive/CreateCube';
import { ModelRT7 } from '../model/ModelRT7';
import { ModelRaw_ } from '../model/ModelRaw';
import { Joint } from './Joint';

// 854 obf: bootstrap.bto
export interface Skeleton {
    // 854 obf: bootstrap.bto._lwb
    method_777: (arg0: number) => { method_852: (arg0: undefined) => void };

    // 854 obf: bootstrap.bto._lwc
    method_775: () => number;

    // 854 obf: bootstrap.bto._lwe
    method_776: () => void;

    // 854 obf: bootstrap.bto._lwg
    method_937: (arg0?: typeof RT7Core) => ModelRT7;
}

// 854 obf: bootstrap.bto.b
const field_4807 = 1;

// 854 obf: bootstrap.bto.a
// 854 obf: bootstrap.bto
export const Skeleton = (arg0: {
    // 854 obf: bootstrap.data
    data: Packet;
}) => {
    let var1: unknown[];
    const var2: Record<number, { method_852: (arg0: undefined) => void }> = {};

    let var3 = 0;
    let var4 = 0;

    const method_7639 = (arg0: Packet, arg1?: Joint): void => {
        const var1_2 = mat4.method_22();
        arg0.method_174(var1_2, 0, 3);
        var1_2[3] = 0;
        arg0.method_174(var1_2, 4, 3);
        var1_2[7] = 0;
        arg0.method_174(var1_2, 8, 3);
        var1_2[11] = 0;
        var1_2[12] = arg0.method_163();
        var1_2[13] = arg0.method_163();
        var1_2[14] = arg0.method_163();
        var1_2[15] = 1;
        const var2_2 = (
            Joint as ((arg0: {
                field_879: number;
                field_880: number[] | Float32Array<ArrayBufferLike>;
                parent: Joint | undefined;
            }) => Joint) &
                typeof Joint
        )({
            field_879: var4++,
            field_880: var1_2,
            parent: arg1
        });
        if (arg1 === undefined) {
            var1[var3++] = var2_2;
        } else {
            arg1.method_854(var2_2);
        }
        var2[var2_2.method_727()] = var2_2;
        const var3_2 = arg0.g1();
        for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
            method_7639(arg0, var2_2);
        }
    };
    if (arg0.data !== undefined) {
        const var6 = arg0.data;
        const var7 = var6.g1();
        if (var7 !== field_4807) {
            throw new Error('1457 ' + var7);
        }
        const var8 = var6.g1();
        var1 = new Array<unknown>(var8);
        for (let var9 = 0; var9 < var8; var9++) {
            method_7639(var6, undefined);
        }
    } else {
        throw new Error('1458 ');
    }

    const var10: Skeleton = {
        // 854 obf: bootstrap.bto._lwb
        method_777(arg0: number) {
            return var2[arg0];
        },

        // 854 obf: bootstrap.bto._lwc
        method_775(): number {
            return var4;
        },

        // 854 obf: bootstrap.bto._lwe
        method_776(): void {
            for (const var1 in var2) {
                var2[var1].method_852(undefined);
            }
        },

        // 854 obf: bootstrap.bto._lwg
        method_937(arg0?: typeof RT7Core) {
            const var1_2 = new Array<{ method_875: () => { getDefinition: () => unknown } }>(0);
            for (let var2 = 0; var2 < var1.length; var2++) {
                method_7640(var1[var2] as Joint, var1_2);
            }
            const var3 = new Array<unknown>(var1_2.length);
            for (let var4 = 0; var4 < var1_2.length; var4++) {
                var3[var4] = var1_2[var4].method_875().getDefinition();
            }
            const var5 = (ModelRaw_ as ((arg0: { field_891: unknown[] }) => ModelRaw_) & typeof ModelRaw_)({
                field_891: var3
            });
            return new ModelRT7(undefined, var5, arg0);
        }
    };
    const method_7640 = (arg0: Joint, arg1: unknown[]): void => {
        const var1 = arg0.method_778();
        const var2 = arg0.method_779();
        const var3 = [var2[12], var2[13], var2[14]];
        let var4 = 0xff0000ff;
        if (var1 === undefined) {
            var4 = 65535;
        }
        const var5 = new CreateCube({
            position: var3,
            size: [20, 20, 20],
            materialRgba: var4,
            field_893: arg0.method_727()
        });
        arg1.push(var5);
        if (var1 !== undefined) {
            const var6 = var1.method_779();
            const var7 = [var6[12], var6[13], var6[14]];
            const var8 = new class_80({
                vertexA: [var3[0], var3[1] - 5, var3[2]],
                vertexB: [var3[0], var3[1] + 5, var3[2]],
                vertexC: [var7[0], var7[1] + 5, var7[2]],
                vertexD: [var7[0], var7[1] - 5, var7[2]],
                field_932: [arg0.method_727(), arg0.method_727(), var1.method_727(), var1.method_727()],
                materialRgba: 0xff00ff,
                field_933: true
            });
            arg1.push(var8);
        }
        const var9 = arg0.method_853();
        if (var9 !== undefined) {
            for (let var10 = 0; var10 < var9.length; var10++) {
                method_7640(var9[var10] as Joint, arg1);
            }
        }
    };
    return var10;
};
