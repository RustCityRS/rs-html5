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
import { class_26 } from '../../../unidentified/class_26';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bi = init
// Candidate method: _jc = destroy

// 789 obf: bootstrap.bcb.f
const field_4873 = true;
// 789 obf: bootstrap.bcb.o
const field_4874 = 500;
// 789 obf: bootstrap.bcb.k
const field_4875 = true;
// 789 obf: bootstrap.bcb.i
const field_4876 = false;

// 789 obf: bootstrap.bcb.s
let field_4878: typeof RT7Core | undefined;
// 789 obf: bootstrap.bcb.q
let field_4879 = false;

// 789 obf: bootstrap.bcb.a
let field_4880: Framebuffer | null | undefined = null;
// 789 obf: bootstrap.bcb.y
let field_4881: Framebuffer | undefined;
// 789 obf: bootstrap.bcb.B
let field_4882: ModelRT7 | undefined;
// 789 obf: bootstrap.bcb.g
let field_4883: ModelRT7 | undefined;
// 789 obf: bootstrap.bcb.m
let field_4884: FXAAEffect | undefined;
// 789 obf: bootstrap.bcb.t
let field_4885: BloomEffect | undefined;
// 789 obf: bootstrap.bcb.b
let field_4886: number;
// 789 obf: bootstrap.bcb.c
let field_4887: number;
// 789 obf: bootstrap.bcb.D
let field_4888: number;
// 789 obf: bootstrap.bcb.j
let field_4889: number;

// 789 obf: bootstrap.bcb.x
const method_4339 = (): number => field_4889;

// 789 obf: bootstrap.bcb.z
let field_4890: number;

// 789 obf: bootstrap.bcb.v
const method_4340 = (): number => {
    return field_4890;
};

// 789 obf: bootstrap.bcb.h
const field_4891 = Array<{ field_1099?: number; method_1041: () => boolean; name: string }>();

// 789 obf: bootstrap.bcb.u
// 789 obf: bootstrap.bcb
export class GraphicsAutoSetup {
    // 789 obf: bootstrap.bcb.e
    static #method_4341(): void {
        field_4879 = false;
        GraphicsAutoSetup.method_135();
    }

    // 789 obf: bootstrap.bcb.C
    static #method_4343(): boolean {
        return field_4878!.method_1036();
    }

    private constructor() {}

    // 789 obf: bootstrap.bcb._iob
    static readonly field_1094: number = 0;

    // 789 obf: bootstrap.bcb._ioc
    static readonly field_1095: number = 1;

    // 789 obf: bootstrap.bcb._ioe
    static readonly field_1096: number = 2;

    // 789 obf: bootstrap.bcb._lw
    static readonly FXAA: number = 3;

    // 789 obf: bootstrap.bcb._gwj
    static readonly field_544: number = 4;

    // 789 obf: bootstrap.bcb._iog
    static readonly field_1097: number = -1;

    // 789 obf: bootstrap.bcb._ioh
    static readonly field_1098: number = -2;

    // 789 obf: bootstrap.bcb._ioj
    static isAutoSetupRunning(): boolean {
        return field_4879;
    }

    // 789 obf: bootstrap.bcb._iok
    static readonly method_1037: () => number = method_4339;

    // 789 obf: bootstrap.bcb._iol
    static readonly method_1038: () => number = method_4340;

    // 789 obf: bootstrap.bcb._bi
    static method_27(arg0: typeof RT7Core): undefined {
        if (field_4878 !== undefined) {
            return;
        }
        field_4878 = arg0;

        field_4880 = field_4878.method_188(1024, 1024, true, true, false);
        field_4880.method_166();

        field_4881 = field_4878.method_188(1024, 1024, true, true, false);
        field_4881.method_166();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_26({
            field_934: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_934: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_4883 = new ModelRT7(undefined, var3.method_411(), field_4878);
        field_4883.method_166();
        field_4882 = new ModelRT7(undefined, var4.method_411(), field_4878);
        field_4882.method_166();
        field_4884 = new FXAAEffect({ field_259: field_4878 });
        field_4885 = new BloomEffect({ field_259: field_4878 });
    }

    // 789 obf: bootstrap.bcb._iom
    static method_1039(): void {
        field_4886 = 0;
        field_4887 = 0;
        field_4879 = true;
        field_4890 = GameShell.method_951();
        field_4889 = field_4878!.method_1035();
    }

    // 789 obf: bootstrap.bcb._ioo
    // 789 obf: bootstrap.bcb.r
    static method_1040(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1097) {
            return method_4340();
        }
        if (arg0 === GraphicsAutoSetup.field_1098) {
            return method_4339();
        }
        let var1 = field_4891[arg0].field_1099;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 789 obf: bootstrap.bcb._it
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_4887 === 1) {
            GameShell.method_963(var1);
            field_4888 = var1;
        } else if (field_4887 > 2 && var1 - field_4888 > field_4874) {
            GameShell.method_963(var1);
            const var2 = field_4891[field_4886];
            var2.field_1099 = GameShell.method_951();
            const var3 = field_4891[GraphicsAutoSetup.field_1094].field_1099;
            if (field_4886 === GraphicsAutoSetup.field_1094 || (var3 !== undefined && var2.field_1099 <= var3)) {
                field_4886++;
                field_4887 = 0;
                if (field_4886 === GraphicsAutoSetup.field_544 && GraphicsAutoSetup.#method_4343() === false) {
                    field_4891[field_4886].field_1099 = 0;
                    field_4886++;
                }
                if (field_4886 === field_4891.length) {
                    GraphicsAutoSetup.#method_4341();
                    return;
                }
            } else {
                field_4886 = 0;
                field_4887 = 0;
            }
        }

        {
            field_4878!.bindOnscreenFramebuffer(field_4880!);
        }
        field_4878!.method_248(0, 0, field_4878!.getCanvasWidth(), field_4878!.getCanvasHeight());
        field_4878!.method_193(0, 0, field_4878!.getCanvasWidth(), field_4878!.getCanvasHeight());
        const gl = field_4878!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_716(EffectManager.method_714()!);
        if (field_4891[field_4886].method_1041()) {
            field_4887++;
        }
        {
            field_4878!.bindOnscreenFramebuffer(null);
        }
        field_4878!.method_248(0, 0, field_4878!.getCanvasWidth(), field_4878!.getCanvasHeight());
        field_4878!.method_193(0, 0, field_4878!.getCanvasWidth(), field_4878!.getCanvasHeight());
        field_4878!.method_510();
    }

    // 789 obf: bootstrap.bcb._jc
    static method_135(): void {
        {
            field_4880!.method_167();
            field_4880 = undefined;
        }
        field_4881!.method_167();
        field_4881 = undefined;
        field_4878 = undefined;
        field_4883!.method_167();
        field_4883 = undefined;
        field_4882!.method_167();
        field_4882 = undefined;
        field_4884 = undefined;
        field_4885 = undefined;
    }
}

field_4891[GraphicsAutoSetup.field_1094] = {
    // 789 obf: bootstrap.bcb.name
    name: '',

    // 789 obf: bootstrap.bcb._ior
    method_1041(): boolean {
        return true;
    }
};
// 789 obf: bootstrap.bcb.d
const field_4892 = false;
field_4891[GraphicsAutoSetup.field_1095] = {
    // 789 obf: bootstrap.bcb.name
    name: '',

    // 789 obf: bootstrap.bcb._ior
    method_1041(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_4892 === false) {
            mat4.method_431(
                field_4878!.getCanvasWidth() / 2,
                field_4878!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_4878!.getCanvasWidth(),
                field_4878!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_432(
                field_4878!.getCanvasWidth() / 2,
                field_4878!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_4878!.getCanvasWidth(),
                field_4878!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.field_943);
        var9.method_563(var8.field_944);
        const var10 = mat4.method_369();
        const var11 = mat4.create();
        const var12 = mat3_.method_369();
        field_4878!.field_928.method_870();
        field_4878!.method_512();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_4882!.method_870(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_4883!.method_870(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_4878!.method_510();
        return true;
    }
};
field_4891[GraphicsAutoSetup.field_1096] = {
    // 789 obf: bootstrap.bcb.name
    name: '',

    // 789 obf: bootstrap.bcb._ior
    method_1041(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_4878!.getCanvasWidth();
            const var3 = Math.random() * field_4878!.getCanvasHeight();
            const var4 = Math.random() * (field_4878!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_4878!.getCanvasHeight() - var3);
            MessageBox.method_933(var4, var5, var2, var3);
        }
        field_4878!.field_928.method_870();
        return true;
    }
};

// 789 obf: bootstrap.bcb.n
const method_4344 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_4878!.bindOnscreenFramebuffer(field_4881!);
    const gl = field_4878!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_4878!.getCanvasWidth();
    const var2 = Math.random() * field_4878!.getCanvasHeight();
    const var3 = Math.random() * (field_4878!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_4878!.getCanvasHeight() - var2);
    MessageBox.method_933(var3, var4, var1, var2);
    field_4878!.field_928.method_870();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_516(field_4881!.method_518()!, field_4880!);
    }
    field_4878!.bindOnscreenFramebuffer(field_4880!);
};
field_4891[GraphicsAutoSetup.FXAA] = {
    // 789 obf: bootstrap.bcb.name
    name: '',

    // 789 obf: bootstrap.bcb._ior
    method_1041(): boolean {
        method_4344(field_4884, 48);
        return true;
    }
};
field_4891[GraphicsAutoSetup.field_544] = {
    // 789 obf: bootstrap.bcb.name
    name: '',

    // 789 obf: bootstrap.bcb._ior
    method_1041(): boolean {
        method_4344(field_4885, 16);
        return true;
    }
};
