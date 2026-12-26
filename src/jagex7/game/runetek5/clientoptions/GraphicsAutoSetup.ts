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
import { class_68 } from '../../../unidentified/class_68';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bg = init
// Candidate method: _je = destroy

// 831 obf: bootstrap.jw.e
const field_5362 = true;
// 831 obf: bootstrap.jw.r
const field_5363 = 500;
// 831 obf: bootstrap.jw.k
const field_5364 = true;
// 831 obf: bootstrap.jw.i
const field_5365 = false;

// 831 obf: bootstrap.jw.x
let field_5367: typeof RT7Core | undefined;
// 831 obf: bootstrap.jw.m
let field_5368 = false;

// 831 obf: bootstrap.jw.a
let field_5369: Framebuffer | null | undefined = null;
// 831 obf: bootstrap.jw.y
let field_5370: Framebuffer | undefined;
// 831 obf: bootstrap.jw.C
let field_5371: ModelRT7 | undefined;
// 831 obf: bootstrap.jw.g
let field_5372: ModelRT7 | undefined;
// 831 obf: bootstrap.jw.n
let field_5373: FXAAEffect | undefined;
// 831 obf: bootstrap.jw.B
let field_5374: BloomEffect | undefined;
// 831 obf: bootstrap.jw.b
let field_5375: number;
// 831 obf: bootstrap.jw.u
let field_5376: number;
// 831 obf: bootstrap.jw.E
let field_5377: number;
// 831 obf: bootstrap.jw.j
let field_5378: number;

// 831 obf: bootstrap.jw.t
const method_4567 = (): number => field_5378;

// 831 obf: bootstrap.jw.A
let field_5379: number;

// 831 obf: bootstrap.jw.s
const method_4568 = (): number => {
    return field_5379;
};

// 831 obf: bootstrap.jw.h
const field_5380 = Array<{ field_1864?: number; method_1420: () => boolean; name: string }>();

// 831 obf: bootstrap.jw.v
// 831 obf: bootstrap.jw
export class GraphicsAutoSetup {
    // 831 obf: bootstrap.jw.d
    static #method_4569(): void {
        field_5368 = false;
        GraphicsAutoSetup.method_420();
    }

    // 831 obf: bootstrap.jw.D
    static #method_4571(): boolean {
        return field_5367!.method_1101();
    }

    private constructor() {}

    // 831 obf: bootstrap.jw._iyw
    static readonly field_1859: number = 0;

    // 831 obf: bootstrap.jw._iyx
    static readonly field_1860: number = 1;

    // 831 obf: bootstrap.jw._iyy
    static readonly field_1861: number = 2;

    // 831 obf: bootstrap.jw._mf
    static readonly FXAA: number = 3;

    // 831 obf: bootstrap.jw._hcs
    static readonly field_648: number = 4;

    // 831 obf: bootstrap.jw._iyz
    static readonly field_1862: number = -1;

    // 831 obf: bootstrap.jw._iza
    static readonly field_1863: number = -2;

    // 831 obf: bootstrap.jw._izb
    static isAutoSetupRunning(): boolean {
        return field_5368;
    }

    // 831 obf: bootstrap.jw._izd
    static readonly method_1416: () => number = method_4567;

    // 831 obf: bootstrap.jw._ize
    static readonly method_1417: () => number = method_4568;

    // 831 obf: bootstrap.jw._bg
    static method_21(arg0: typeof RT7Core): undefined {
        if (field_5367 !== undefined) {
            return;
        }
        field_5367 = arg0;

        field_5369 = field_5367.method_450(1024, 1024, true, true, false);
        field_5369.method_417();

        field_5370 = field_5367.method_450(1024, 1024, true, true, false);
        field_5370.method_417();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_68({
            field_1821: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_1821: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_5372 = new ModelRT7(undefined, var3.method_1056(), field_5367);
        field_5372.method_417();
        field_5371 = new ModelRT7(undefined, var4.method_1056(), field_5367);
        field_5371.method_417();
        field_5373 = new FXAAEffect({ field_936: field_5367 });
        field_5374 = new BloomEffect({ field_936: field_5367 });
    }

    // 831 obf: bootstrap.jw._izg
    static method_1418(): void {
        field_5375 = 0;
        field_5376 = 0;
        field_5368 = true;
        field_5379 = GameShell.method_127();
        field_5378 = field_5367!.method_334();
    }

    // 831 obf: bootstrap.jw._izh
    // 831 obf: bootstrap.jw.o
    static method_1419(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1862) {
            return method_4568();
        }
        if (arg0 === GraphicsAutoSetup.field_1863) {
            return method_4567();
        }
        let var1 = field_5380[arg0].field_1864;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 831 obf: bootstrap.jw._iv
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_5376 === 1) {
            GameShell.method_139(var1);
            field_5377 = var1;
        } else if (field_5376 > 2 && var1 - field_5377 > field_5363) {
            GameShell.method_139(var1);
            const var2 = field_5380[field_5375];
            var2.field_1864 = GameShell.method_127();
            const var3 = field_5380[GraphicsAutoSetup.field_1859].field_1864;
            if (field_5375 === GraphicsAutoSetup.field_1859 || (var3 !== undefined && var2.field_1864 <= var3)) {
                field_5375++;
                field_5376 = 0;
                if (field_5375 === GraphicsAutoSetup.field_648 && GraphicsAutoSetup.#method_4571() === false) {
                    field_5380[field_5375].field_1864 = 0;
                    field_5375++;
                }
                if (field_5375 === field_5380.length) {
                    GraphicsAutoSetup.#method_4569();
                    return;
                }
            } else {
                field_5375 = 0;
                field_5376 = 0;
            }
        }

        {
            field_5367!.bindOnscreenFramebuffer(field_5369!);
        }
        field_5367!.method_452(0, 0, field_5367!.getCanvasWidth(), field_5367!.getCanvasHeight());
        field_5367!.method_766(0, 0, field_5367!.getCanvasWidth(), field_5367!.getCanvasHeight());
        const gl = field_5367!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_759(EffectManager.method_757()!);
        if (field_5380[field_5375].method_1420()) {
            field_5376++;
        }
        {
            field_5367!.bindOnscreenFramebuffer(null);
        }
        field_5367!.method_452(0, 0, field_5367!.getCanvasWidth(), field_5367!.getCanvasHeight());
        field_5367!.method_766(0, 0, field_5367!.getCanvasWidth(), field_5367!.getCanvasHeight());
        field_5367!.method_478();
    }

    // 831 obf: bootstrap.jw._je
    static method_420(): void {
        {
            field_5369!.method_418();
            field_5369 = undefined;
        }
        field_5370!.method_418();
        field_5370 = undefined;
        field_5367 = undefined;
        field_5372!.method_418();
        field_5372 = undefined;
        field_5371!.method_418();
        field_5371 = undefined;
        field_5373 = undefined;
        field_5374 = undefined;
    }
}

field_5380[GraphicsAutoSetup.field_1859] = {
    // 831 obf: bootstrap.jw.name
    name: '',

    // 831 obf: bootstrap.jw._izl
    method_1420(): boolean {
        return true;
    }
};
// 831 obf: bootstrap.jw.c
const field_5381 = false;
field_5380[GraphicsAutoSetup.field_1860] = {
    // 831 obf: bootstrap.jw.name
    name: '',

    // 831 obf: bootstrap.jw._izl
    method_1420(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_5381 === false) {
            mat4.method_384(
                field_5367!.getCanvasWidth() / 2,
                field_5367!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_5367!.getCanvasWidth(),
                field_5367!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_385(
                field_5367!.getCanvasWidth() / 2,
                field_5367!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_5367!.getCanvasWidth(),
                field_5367!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.field_1500);
        var9.method_1277(var8.field_1857);
        const var10 = mat4.method_168();
        const var11 = mat4.create();
        const var12 = mat3_.method_168();
        field_5367!.field_1543.method_844();
        field_5367!.method_479();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_5371!.method_844(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_5372!.method_844(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_5367!.method_478();
        return true;
    }
};
field_5380[GraphicsAutoSetup.field_1861] = {
    // 831 obf: bootstrap.jw.name
    name: '',

    // 831 obf: bootstrap.jw._izl
    method_1420(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_5367!.getCanvasWidth();
            const var3 = Math.random() * field_5367!.getCanvasHeight();
            const var4 = Math.random() * (field_5367!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_5367!.getCanvasHeight() - var3);
            MessageBox.method_1411(var4, var5, var2, var3);
        }
        field_5367!.field_1543.method_844();
        return true;
    }
};

// 831 obf: bootstrap.jw.q
const method_4572 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_5367!.bindOnscreenFramebuffer(field_5370!);
    const gl = field_5367!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_5367!.getCanvasWidth();
    const var2 = Math.random() * field_5367!.getCanvasHeight();
    const var3 = Math.random() * (field_5367!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_5367!.getCanvasHeight() - var2);
    MessageBox.method_1411(var3, var4, var1, var2);
    field_5367!.field_1543.method_844();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_481(field_5370!.method_451()!, field_5369!);
    }
    field_5367!.bindOnscreenFramebuffer(field_5369!);
};
field_5380[GraphicsAutoSetup.FXAA] = {
    // 831 obf: bootstrap.jw.name
    name: '',

    // 831 obf: bootstrap.jw._izl
    method_1420(): boolean {
        method_4572(field_5373, 48);
        return true;
    }
};
field_5380[GraphicsAutoSetup.field_648] = {
    // 831 obf: bootstrap.jw.name
    name: '',

    // 831 obf: bootstrap.jw._izl
    method_1420(): boolean {
        method_4572(field_5374, 16);
        return true;
    }
};
