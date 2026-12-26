import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { CreateCube } from '../../graphicutils/createprimitive/CreateCube';
import { CreateQuad } from '../../graphicutils/createprimitive/CreateQuad';
import { ModelRT7 } from '../model/ModelRT7';
import { ModelRaw } from '../model/ModelRaw';
import { Joint } from './Joint';

// 789 obf: e.eeb
export interface Skeleton {
    // 789 obf: e.eeb._sel
    method_5794: (arg0: number) => { _internal_fdf: (arg0: undefined) => void };

    // 789 obf: e.eeb._sem
    method_5792: () => number;

    // 789 obf: e.eeb._seo
    method_5793: () => void;

    // 789 obf: e.eeb._sep
    method_5879: (arg0: unknown) => ModelRT7;
}

// 789 obf: e.eeb.b
const field_8192 = 1;

// 789 obf: e.eeb.a
// 789 obf: e.eeb
export const Skeleton = (arg0: {
    // 789 obf: e.data
    data: Packet;
}) => {
    let var1: unknown[];
    const var2: Record<number, { _internal_fdf: (arg0: undefined) => void }> = {};

    let var3 = 0;
    let var4 = 0;

    const method_7970 = (arg0: Packet, arg1?: Joint): void => {
        const var1_2 = mat4_.identity();
        arg0.gFloatArray(var1_2, 0, 3);
        var1_2[3] = 0;
        arg0.gFloatArray(var1_2, 4, 3);
        var1_2[7] = 0;
        arg0.gFloatArray(var1_2, 8, 3);
        var1_2[11] = 0;
        var1_2[12] = arg0.g2s();
        var1_2[13] = arg0.g2s();
        var1_2[14] = arg0.g2s();
        var1_2[15] = 1;
        const var2_2 = (
            Joint as ((arg0: {
                field_7524: number;
                field_7525: number[] | Float32Array<ArrayBufferLike>;
                parent: Joint | undefined;
            }) => Joint) &
                typeof Joint
        )({
            field_7524: var4++,
            field_7525: var1_2,
            parent: arg1
        });
        if (arg1 === undefined) {
            var1[var3++] = var2_2;
        } else {
            arg1.addChild(var2_2);
        }
        var2[var2_2.method_5688()] = var2_2;
        const var3_2 = arg0.g1();
        for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
            method_7970(arg0, var2_2);
        }
    };
    if (arg0.data !== undefined) {
        const var6 = arg0.data;
        const var7 = var6.g1();
        if (var7 !== field_8192) {
            throw new Error('2203 ' + var7);
        }
        const var8 = var6.g1();
        var1 = new Array<unknown>(var8);
        for (let var9 = 0; var9 < var8; var9++) {
            method_7970(var6, undefined);
        }
    } else {
        throw new Error('2204 ');
    }

    const var10: Skeleton = {
        // 789 obf: e.eeb._sel
        method_5794(arg0: number) {
            return var2[arg0];
        },

        // 789 obf: e.eeb._sem
        method_5792(): number {
            return var4;
        },

        // 789 obf: e.eeb._seo
        method_5793(): void {
            for (const var1 in var2) {
                var2[var1]._internal_fdf(undefined);
            }
        },

        // 789 obf: e.eeb._sep
        method_5879(arg0: unknown) {
            const var1_2 = new Array<{ method_5812: () => { getDefinition: () => unknown } }>(0);
            for (let var2 = 0; var2 < var1.length; var2++) {
                method_7971(var1[var2] as Joint, var1_2);
            }
            const var3 = new Array<unknown>(var1_2.length);
            for (let var4 = 0; var4 < var1_2.length; var4++) {
                var3[var4] = var1_2[var4].method_5812().getDefinition();
            }
            const var5 = (ModelRaw as ((arg0: { field_7462: unknown[] }) => ModelRaw) & typeof ModelRaw)({
                field_7462: var3
            });
            return new ModelRT7(undefined, var5, arg0);
        }
    };
    const method_7971 = (arg0: Joint, arg1: unknown[]): void => {
        const var1 = arg0.getParent();
        const var2 = arg0._internal_fdn();
        const var3 = [var2[12], var2[13], var2[14]];
        let var4 = 0xff0000ff;
        if (var1 === undefined) {
            var4 = 65535;
        }
        const var5 = new CreateCube({
            position: var3,
            size: [20, 20, 20],
            materialRgba: var4,
            field_7523: arg0.method_5688()
        });
        arg1.push(var5);
        if (var1 !== undefined) {
            const var6 = var1._internal_fdn();
            const var7 = [var6[12], var6[13], var6[14]];
            const var8 = new CreateQuad({
                vertexA: [var3[0], var3[1] - 5, var3[2]],
                vertexB: [var3[0], var3[1] + 5, var3[2]],
                vertexC: [var7[0], var7[1] + 5, var7[2]],
                vertexD: [var7[0], var7[1] - 5, var7[2]],
                field_7560: [arg0.method_5688(), arg0.method_5688(), var1.method_5688(), var1.method_5688()],
                materialRgba: 0xff00ff,
                field_7561: true
            });
            arg1.push(var8);
        }
        const var9 = arg0.getChildren();
        if (var9 !== undefined) {
            for (let var10 = 0; var10 < var9.length; var10++) {
                method_7971(var9[var10] as Joint, arg1);
            }
        }
    };
    return var10;
};
