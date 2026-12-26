import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { Framebuffer } from '../../../hal/render/rendertargets/Framebuffer';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { mat3_ } from '../../../glMatrix/mat3';
import { mat4 } from '../../../glMatrix/mat4';
import { vec3 } from '../../../glMatrix/vec3';
import { CreateCylinder } from '../../../graphics/graphicutils/createprimitive/CreateCylinder';
import { CreateSphere } from '../../../graphics/graphicutils/createprimitive/CreateSphere';
import { BloomEffect } from '../../../graphics/postprocess/effects/BloomEffect';
import { FXAAEffect } from '../../../graphics/postprocess/effects/FXAAEffect';
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { ViewCamera } from '../../../graphics/view/ViewCamera';
import { ViewTransforms } from '../../../graphics/view/ViewTransforms';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bf = init

// 858 obf: bootstrap.je.h
const field_3282 = true;
// 858 obf: bootstrap.je.t
const field_3283 = 500;
// 858 obf: bootstrap.je.n
const field_3284 = true;
// 858 obf: bootstrap.je.k
const field_3285 = false;

// 858 obf: bootstrap.je.x
let field_3287: typeof RT7Core | undefined;
// 858 obf: bootstrap.je.o
let field_3288 = false;

// 858 obf: bootstrap.je.a
let field_3289: Framebuffer | null | undefined = null;
// 858 obf: bootstrap.je.y
let field_3290: Framebuffer | undefined;
// 858 obf: bootstrap.je.A
let field_3291: ModelRT7 | undefined;
// 858 obf: bootstrap.je.i
let field_3292: ModelRT7 | undefined;
// 858 obf: bootstrap.je.q
let field_3293: FXAAEffect | undefined;
// 858 obf: bootstrap.je.u
let field_3294: BloomEffect | undefined;
// 858 obf: bootstrap.je.b
let field_3295: number;
// 858 obf: bootstrap.je.r
let field_3296: number;
// 858 obf: bootstrap.je.E
let field_3297: number;
// 858 obf: bootstrap.je.m
let field_3298: number;

// 858 obf: bootstrap.je.e
const method_3265 = (): number => field_3298;

// 858 obf: bootstrap.je.z
let field_3299: number;

// 858 obf: bootstrap.je.c
const method_3266 = (): number => {
    return field_3299;
};

// 858 obf: bootstrap.je.j
const field_3300 = Array<{ field_956?: number; method_972: () => boolean; name: string }>();

// 858 obf: bootstrap.je.v
// 858 obf: bootstrap.je
export class GraphicsAutoSetup {
    // 858 obf: bootstrap.je.g
    static #method_3267(): void {
        field_3288 = false;
        GraphicsAutoSetup.destroy();
    }

    // 858 obf: bootstrap.je.C
    static #method_3269(): boolean {
        return field_3287!.isColourBufferFloatSupported();
    }

    private constructor() {}

    // 858 obf: bootstrap.je._iwm
    static readonly field_951: number = 0;

    // 858 obf: bootstrap.je._iwn
    static readonly field_952: number = 1;

    // 858 obf: bootstrap.je._iwp
    static readonly field_953: number = 2;

    // 858 obf: bootstrap.je._lw
    static readonly FXAA: number = 3;

    // 858 obf: bootstrap.je._gzp
    static readonly field_345: number = 4;

    // 858 obf: bootstrap.je._iwr
    static readonly field_954: number = -1;

    // 858 obf: bootstrap.je._iwt
    static readonly field_955: number = -2;

    // 858 obf: bootstrap.je._iwv
    static isAutoSetupRunning(): boolean {
        return field_3288;
    }

    // 858 obf: bootstrap.je._iwx
    static readonly method_968: () => number = method_3265;

    // 858 obf: bootstrap.je._iwy
    static readonly method_969: () => number = method_3266;

    // 858 obf: bootstrap.je._bf
    static method_7(arg0: typeof RT7Core): undefined {
        if (field_3287 !== undefined) {
            return;
        }
        field_3287 = arg0;

        field_3289 = field_3287.method_193(1024, 1024, true, true, false);
        field_3289.incRefCount();

        field_3290 = field_3287.method_193(1024, 1024, true, true, false);
        field_3290.incRefCount();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new CreateSphere({
            field_950: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_950: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_3292 = new ModelRT7(undefined, var3.method_567(), field_3287);
        field_3292.incRefCount();
        field_3291 = new ModelRT7(undefined, var4.method_567(), field_3287);
        field_3291.incRefCount();
        field_3293 = new FXAAEffect({ field_33: field_3287 });
        field_3294 = new BloomEffect({ field_33: field_3287 });
    }

    // 858 obf: bootstrap.je._iwz
    static method_970(): void {
        field_3295 = 0;
        field_3296 = 0;
        field_3288 = true;
        field_3299 = GameShell.getFPS();
        field_3298 = field_3287!.getMaxTextureSize();
    }

    // 858 obf: bootstrap.je._ixb
    // 858 obf: bootstrap.je.D
    static method_971(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_954) {
            return method_3266();
        }
        if (arg0 === GraphicsAutoSetup.field_955) {
            return method_3265();
        }
        let var1 = field_3300[arg0].field_956;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 858 obf: bootstrap.je._il
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_3296 === 1) {
            GameShell.method_875(var1);
            field_3297 = var1;
        } else if (field_3296 > 2 && var1 - field_3297 > field_3283) {
            GameShell.method_875(var1);
            const var2 = field_3300[field_3295];
            var2.field_956 = GameShell.getFPS();
            const var3 = field_3300[GraphicsAutoSetup.field_951].field_956;
            if (field_3295 === GraphicsAutoSetup.field_951 || (var3 !== undefined && var2.field_956 <= var3)) {
                field_3295++;
                field_3296 = 0;
                if (field_3295 === GraphicsAutoSetup.field_345 && GraphicsAutoSetup.#method_3269() === false) {
                    field_3300[field_3295].field_956 = 0;
                    field_3295++;
                }
                if (field_3295 === field_3300.length) {
                    GraphicsAutoSetup.#method_3267();
                    return;
                }
            } else {
                field_3295 = 0;
                field_3296 = 0;
            }
        }

        {
            field_3287!.bindOnscreenFramebuffer(field_3289!);
        }
        field_3287!.setViewport(0, 0, field_3287!.getCanvasWidth(), field_3287!.getCanvasHeight());
        field_3287!.setClipping(0, 0, field_3287!.getCanvasWidth(), field_3287!.getCanvasHeight());
        const gl = field_3287!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_449(EffectManager.method_448()!);
        if (field_3300[field_3295].method_972()) {
            field_3296++;
        }
        {
            field_3287!.bindOnscreenFramebuffer(null);
        }
        field_3287!.setViewport(0, 0, field_3287!.getCanvasWidth(), field_3287!.getCanvasHeight());
        field_3287!.setClipping(0, 0, field_3287!.getCanvasWidth(), field_3287!.getCanvasHeight());
        field_3287!.enableDepth();
    }

    // 858 obf: bootstrap.je._iv
    static destroy(): void {
        {
            field_3289!.decRefCount();
            field_3289 = undefined;
        }
        field_3290!.decRefCount();
        field_3290 = undefined;
        field_3287 = undefined;
        field_3292!.decRefCount();
        field_3292 = undefined;
        field_3291!.decRefCount();
        field_3291 = undefined;
        field_3293 = undefined;
        field_3294 = undefined;
    }
}

field_3300[GraphicsAutoSetup.field_951] = {
    // 858 obf: bootstrap.je.name
    name: '',

    // 858 obf: bootstrap.je._ixf
    method_972(): boolean {
        return true;
    }
};
// 858 obf: bootstrap.je.d
const field_3301 = false;
field_3300[GraphicsAutoSetup.field_952] = {
    // 858 obf: bootstrap.je.name
    name: '',

    // 858 obf: bootstrap.je._ixf
    method_972(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_3301 === false) {
            mat4.method_149(
                field_3287!.getCanvasWidth() / 2,
                field_3287!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_3287!.getCanvasWidth(),
                field_3287!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_150(
                field_3287!.getCanvasWidth() / 2,
                field_3287!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_3287!.getCanvasWidth(),
                field_3287!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.viewMatrix);
        var9.method_915(var8.field_856);
        const var10 = mat4.identity();
        const var11 = mat4.create();
        const var12 = mat3_.identity();
        field_3287!.field_930.method_486();
        field_3287!.disableDepth();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_3291!.method_486(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_3292!.method_486(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_3287!.enableDepth();
        return true;
    }
};
field_3300[GraphicsAutoSetup.field_953] = {
    // 858 obf: bootstrap.je.name
    name: '',

    // 858 obf: bootstrap.je._ixf
    method_972(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_3287!.getCanvasWidth();
            const var3 = Math.random() * field_3287!.getCanvasHeight();
            const var4 = Math.random() * (field_3287!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_3287!.getCanvasHeight() - var3);
            MessageBox.method_911(var4, var5, var2, var3);
        }
        field_3287!.field_930.method_486();
        return true;
    }
};

// 858 obf: bootstrap.je.s
const method_3270 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_3287!.bindOnscreenFramebuffer(field_3290!);
    const gl = field_3287!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_3287!.getCanvasWidth();
    const var2 = Math.random() * field_3287!.getCanvasHeight();
    const var3 = Math.random() * (field_3287!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_3287!.getCanvasHeight() - var2);
    MessageBox.method_911(var3, var4, var1, var2);
    field_3287!.field_930.method_486();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.perform(field_3290!.getColorTexture()!, field_3289!);
    }
    field_3287!.bindOnscreenFramebuffer(field_3289!);
};
field_3300[GraphicsAutoSetup.FXAA] = {
    // 858 obf: bootstrap.je.name
    name: '',

    // 858 obf: bootstrap.je._ixf
    method_972(): boolean {
        method_3270(field_3293, 48);
        return true;
    }
};
field_3300[GraphicsAutoSetup.field_345] = {
    // 858 obf: bootstrap.je.name
    name: '',

    // 858 obf: bootstrap.je._ixf
    method_972(): boolean {
        method_3270(field_3294, 16);
        return true;
    }
};
