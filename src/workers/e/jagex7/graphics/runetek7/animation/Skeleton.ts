import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { CreateCube } from '../../graphicutils/createprimitive/CreateCube';
import { CreateQuad } from '../../graphicutils/createprimitive/CreateQuad';
import { ModelRT7 } from '../model/ModelRT7';
import { ModelRaw } from '../model/ModelRaw';
import { Joint } from './Joint';

// 783 obf: e.eeb
export interface Skeleton {
    // 783 obf: e.eeb._sel
    method_5710: (arg0: number) => { method_5731: (arg0: undefined) => void };

    // 783 obf: e.eeb._sem
    method_5708: () => number;

    // 783 obf: e.eeb._seo
    method_5709: () => void;

    // 783 obf: e.eeb._sep
    method_5795: (arg0: unknown) => ModelRT7;
}

// 783 obf: e.eeb.b
const field_8083 = 1;

// 783 obf: e.eeb.a
// 783 obf: e.eeb
export const Skeleton = (arg0: {
    // 783 obf: e.data
    data: Packet;
}) => {
    let var1: unknown[];
    const var2: Record<number, { method_5731: (arg0: undefined) => void }> = {};

    let var3 = 0;
    let var4 = 0;

    const method_7870 = (arg0: Packet, arg1?: Joint): void => {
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
                field_7416: number;
                field_7417: number[] | Float32Array<ArrayBufferLike>;
                parent: Joint | undefined;
            }) => Joint) &
                typeof Joint
        )({
            field_7416: var4++,
            field_7417: var1_2,
            parent: arg1
        });
        if (arg1 === undefined) {
            var1[var3++] = var2_2;
        } else {
            arg1.addChild(var2_2);
        }
        var2[var2_2.method_5604()] = var2_2;
        const var3_2 = arg0.g1();
        for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
            method_7870(arg0, var2_2);
        }
    };
    if (arg0.data !== undefined) {
        const var6 = arg0.data;
        const var7 = var6.g1();
        if (var7 !== field_8083) {
            throw new Error('2203 ' + var7);
        }
        const var8 = var6.g1();
        var1 = new Array<unknown>(var8);
        for (let var9 = 0; var9 < var8; var9++) {
            method_7870(var6, undefined);
        }
    } else {
        throw new Error('2204 ');
    }

    const var10: Skeleton = {
        // 783 obf: e.eeb._sel
        method_5710(arg0: number) {
            return var2[arg0];
        },

        // 783 obf: e.eeb._sem
        method_5708(): number {
            return var4;
        },

        // 783 obf: e.eeb._seo
        method_5709(): void {
            for (const var1 in var2) {
                var2[var1].method_5731(undefined);
            }
        },

        // 783 obf: e.eeb._sep
        method_5795(arg0: unknown) {
            const var1_2 = new Array<{ method_5730: () => { getDefinition: () => unknown } }>(0);
            for (let var2 = 0; var2 < var1.length; var2++) {
                method_7871(var1[var2] as Joint, var1_2);
            }
            const var3 = new Array<unknown>(var1_2.length);
            for (let var4 = 0; var4 < var1_2.length; var4++) {
                var3[var4] = var1_2[var4].method_5730().getDefinition();
            }
            const var5 = (ModelRaw as ((arg0: { _internal_bco: unknown[] }) => ModelRaw) & typeof ModelRaw)({
                _internal_bco: var3
            });
            return new ModelRT7(undefined, var5, arg0);
        }
    };
    const method_7871 = (arg0: Joint, arg1: unknown[]): void => {
        const var1 = arg0.getParent();
        const var2 = arg0.method_5711();
        const var3 = [var2[12], var2[13], var2[14]];
        let var4 = 0xff0000ff;
        if (var1 === undefined) {
            var4 = 65535;
        }
        const var5 = new CreateCube({
            position: var3,
            size: [20, 20, 20],
            materialRgba: var4,
            field_7415: arg0.method_5604()
        });
        arg1.push(var5);
        if (var1 !== undefined) {
            const var6 = var1.method_5711();
            const var7 = [var6[12], var6[13], var6[14]];
            const var8 = new CreateQuad({
                vertexA: [var3[0], var3[1] - 5, var3[2]],
                vertexB: [var3[0], var3[1] + 5, var3[2]],
                vertexC: [var7[0], var7[1] + 5, var7[2]],
                vertexD: [var7[0], var7[1] - 5, var7[2]],
                field_7448: [arg0.method_5604(), arg0.method_5604(), var1.method_5604(), var1.method_5604()],
                materialRgba: 0xff00ff,
                field_7449: true
            });
            arg1.push(var8);
        }
        const var9 = arg0.getChildren();
        if (var9 !== undefined) {
            for (let var10 = 0; var10 < var9.length; var10++) {
                method_7871(var9[var10] as Joint, arg1);
            }
        }
    };
    return var10;
};
