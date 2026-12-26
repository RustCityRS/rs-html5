import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CreateCylinder } from '../../../graphics/graphicutils/createprimitive/CreateCylinder';
import { BloomEffect } from '../../../graphics/postprocess/effects/BloomEffect';
import { FXAAEffect } from '../../../graphics/postprocess/effects/FXAAEffect';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { ViewCamera } from '../../../graphics/view/ViewCamera';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { class_109 } from '../../../unidentified/class_109';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bg = init
// Candidate method: _it = destroy

// 783 obf: bootstrap.bxp.g
const field_4879 = true;
// 783 obf: bootstrap.bxp.r
const field_4880 = 500;
// 783 obf: bootstrap.bxp.n
const field_4881 = true;
// 783 obf: bootstrap.bxp.j
const field_4882 = false;

// 783 obf: bootstrap.bxp.t
let field_4884: typeof RT7Core | undefined;
// 783 obf: bootstrap.bxp.y
let field_4885 = false;

// 783 obf: bootstrap.bxp.c
let field_4886: Framebuffer | null | undefined = null;
// 783 obf: bootstrap.bxp.u
let field_4887: Framebuffer | undefined;
// 783 obf: bootstrap.bxp.x
let field_4888: ModelRT7 | undefined;
// 783 obf: bootstrap.bxp.h
let field_4889: ModelRT7 | undefined;
// 783 obf: bootstrap.bxp.o
let field_4890: FXAAEffect | undefined;
// 783 obf: bootstrap.bxp.z
let field_4891: BloomEffect | undefined;
// 783 obf: bootstrap.bxp.d
let field_4892: number;
// 783 obf: bootstrap.bxp.k
let field_4893: number;
// 783 obf: bootstrap.bxp.D
let field_4894: number;
// 783 obf: bootstrap.bxp.m
let field_4895: number;

// 783 obf: bootstrap.bxp.b
const method_4291 = (): number => field_4895;

// 783 obf: bootstrap.bxp.v
let field_4896: number;

// 783 obf: bootstrap.bxp.a
const method_4292 = (): number => {
    return field_4896;
};

// 783 obf: bootstrap.bxp.i
const field_4897 = Array<{ field_1415?: number; method_1323: () => boolean; name: string }>();

// 783 obf: bootstrap.bxp.s
// 783 obf: bootstrap.bxp
export class GraphicsAutoSetup {
    // 783 obf: bootstrap.bxp.f
    static #method_4293(): void {
        field_4885 = false;
        GraphicsAutoSetup.method_68();
    }

    // 783 obf: bootstrap.bxp.C
    static #method_4295(): boolean {
        return field_4884!.method_1318();
    }

    private constructor() {}

    // 783 obf: bootstrap.bxp._ily
    static readonly field_1410: number = 0;

    // 783 obf: bootstrap.bxp._ima
    static readonly field_1411: number = 1;

    // 783 obf: bootstrap.bxp._imc
    static readonly field_1412: number = 2;

    // 783 obf: bootstrap.bxp._ly
    static readonly FXAA: number = 3;

    // 783 obf: bootstrap.bxp._gud
    static readonly field_372: number = 4;

    // 783 obf: bootstrap.bxp._imd
    static readonly field_1413: number = -1;

    // 783 obf: bootstrap.bxp._ime
    static readonly field_1414: number = -2;

    // 783 obf: bootstrap.bxp._imi
    static isAutoSetupRunning(): boolean {
        return field_4885;
    }

    // 783 obf: bootstrap.bxp._imk
    static readonly method_1319: () => number = method_4291;

    // 783 obf: bootstrap.bxp._iml
    static readonly method_1320: () => number = method_4292;

    // 783 obf: bootstrap.bxp._bg
    static method_1(arg0: typeof RT7Core): undefined {
        if (field_4884 !== undefined) {
            return;
        }
        field_4884 = arg0;

        field_4886 = field_4884.method_709(1024, 1024, true, true, false);
        field_4886.method_65();

        field_4887 = field_4884.method_709(1024, 1024, true, true, false);
        field_4887.method_65();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_109({
            field_1265: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_1265: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_4889 = new ModelRT7(undefined, var3.method_1138(), field_4884);
        field_4889.method_65();
        field_4888 = new ModelRT7(undefined, var4.method_1138(), field_4884);
        field_4888.method_65();
        field_4890 = new FXAAEffect({ field_159: field_4884 });
        field_4891 = new BloomEffect({ field_159: field_4884 });
    }

    // 783 obf: bootstrap.bxp._imm
    static method_1321(): void {
        field_4892 = 0;
        field_4893 = 0;
        field_4885 = true;
        field_4896 = GameShell.method_371();
        field_4895 = field_4884!.method_1317();
    }

    // 783 obf: bootstrap.bxp._imo
    // 783 obf: bootstrap.bxp.B
    static method_1322(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1413) {
            return method_4292();
        }
        if (arg0 === GraphicsAutoSetup.field_1414) {
            return method_4291();
        }
        let var1 = field_4897[arg0].field_1415;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 783 obf: bootstrap.bxp._io
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_4893 === 1) {
            GameShell.method_383(var1);
            field_4894 = var1;
        } else if (field_4893 > 2 && var1 - field_4894 > field_4880) {
            GameShell.method_383(var1);
            const var2 = field_4897[field_4892];
            var2.field_1415 = GameShell.method_371();
            const var3 = field_4897[GraphicsAutoSetup.field_1410].field_1415;
            if (field_4892 === GraphicsAutoSetup.field_1410 || (var3 !== undefined && var2.field_1415 <= var3)) {
                field_4892++;
                field_4893 = 0;
                if (field_4892 === GraphicsAutoSetup.field_372 && GraphicsAutoSetup.#method_4295() === false) {
                    field_4897[field_4892].field_1415 = 0;
                    field_4892++;
                }
                if (field_4892 === field_4897.length) {
                    GraphicsAutoSetup.#method_4293();
                    return;
                }
            } else {
                field_4892 = 0;
                field_4893 = 0;
            }
        }

        {
            field_4884!.bindOnscreenFramebuffer(field_4886!);
        }
        field_4884!.method_710(0, 0, field_4884!.getCanvasWidth(), field_4884!.getCanvasHeight());
        field_4884!.method_808(0, 0, field_4884!.getCanvasWidth(), field_4884!.getCanvasHeight());
        const gl = field_4884!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_1056(EffectManager.method_1054()!);
        if (field_4897[field_4892].method_1323()) {
            field_4893++;
        }
        {
            field_4884!.bindOnscreenFramebuffer(null);
        }
        field_4884!.method_710(0, 0, field_4884!.getCanvasWidth(), field_4884!.getCanvasHeight());
        field_4884!.method_808(0, 0, field_4884!.getCanvasWidth(), field_4884!.getCanvasHeight());
        field_4884!.method_711();
    }

    // 783 obf: bootstrap.bxp._it
    static method_68(): void {
        {
            field_4886!.method_66();
            field_4886 = undefined;
        }
        field_4887!.method_66();
        field_4887 = undefined;
        field_4884 = undefined;
        field_4889!.method_66();
        field_4889 = undefined;
        field_4888!.method_66();
        field_4888 = undefined;
        field_4890 = undefined;
        field_4891 = undefined;
    }
}

field_4897[GraphicsAutoSetup.field_1410] = {
    // 783 obf: bootstrap.bxp.name
    name: '',

    // 783 obf: bootstrap.bxp._imq
    method_1323(): boolean {
        return true;
    }
};
// 783 obf: bootstrap.bxp.e
const field_4898 = false;
field_4897[GraphicsAutoSetup.field_1411] = {
    // 783 obf: bootstrap.bxp.name
    name: '',

    // 783 obf: bootstrap.bxp._imq
    method_1323(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_4898 === false) {
            mat4.method_624(
                field_4884!.getCanvasWidth() / 2,
                field_4884!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_4884!.getCanvasWidth(),
                field_4884!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_625(
                field_4884!.getCanvasWidth() / 2,
                field_4884!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_4884!.getCanvasWidth(),
                field_4884!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.field_1357);
        var9.method_741(var8.field_1358);
        const var10 = mat4.method_590();
        const var11 = mat4.create();
        const var12 = mat3_.method_590();
        field_4884!.field_215.method_1120();
        field_4884!.method_712();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_4888!.method_1120(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_4889!.method_1120(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_4884!.method_711();
        return true;
    }
};
field_4897[GraphicsAutoSetup.field_1412] = {
    // 783 obf: bootstrap.bxp.name
    name: '',

    // 783 obf: bootstrap.bxp._imq
    method_1323(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_4884!.getCanvasWidth();
            const var3 = Math.random() * field_4884!.getCanvasHeight();
            const var4 = Math.random() * (field_4884!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_4884!.getCanvasHeight() - var3);
            MessageBox.method_1153(var4, var5, var2, var3);
        }
        field_4884!.field_215.method_1120();
        return true;
    }
};

// 783 obf: bootstrap.bxp.q
const method_4296 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_4884!.bindOnscreenFramebuffer(field_4887!);
    const gl = field_4884!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_4884!.getCanvasWidth();
    const var2 = Math.random() * field_4884!.getCanvasHeight();
    const var3 = Math.random() * (field_4884!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_4884!.getCanvasHeight() - var2);
    MessageBox.method_1153(var3, var4, var1, var2);
    field_4884!.field_215.method_1120();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_393(field_4887!.method_718()!, field_4886!);
    }
    field_4884!.bindOnscreenFramebuffer(field_4886!);
};
field_4897[GraphicsAutoSetup.FXAA] = {
    // 783 obf: bootstrap.bxp.name
    name: '',

    // 783 obf: bootstrap.bxp._imq
    method_1323(): boolean {
        method_4296(field_4890, 48);
        return true;
    }
};
field_4897[GraphicsAutoSetup.field_372] = {
    // 783 obf: bootstrap.bxp.name
    name: '',

    // 783 obf: bootstrap.bxp._imq
    method_1323(): boolean {
        method_4296(field_4891, 16);
        return true;
    }
};
