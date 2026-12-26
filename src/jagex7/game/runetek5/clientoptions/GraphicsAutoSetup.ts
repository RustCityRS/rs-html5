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
import { class_56 } from '../../../unidentified/class_56';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bg = init
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bwx.i
const field_5274 = true;
// 854 obf: bootstrap.bwx.t
const field_5275 = 500;
// 854 obf: bootstrap.bwx.o
const field_5276 = true;
// 854 obf: bootstrap.bwx.m
const field_5277 = false;

// 854 obf: bootstrap.bwx.v
let field_5279: typeof RT7Core | undefined;
// 854 obf: bootstrap.bwx.D
let field_5280 = false;

// 854 obf: bootstrap.bwx.b
let field_5281: Framebuffer | null | undefined = null;
// 854 obf: bootstrap.bwx.y
let field_5282: Framebuffer | undefined;
// 854 obf: bootstrap.bwx.A
let field_5283: ModelRT7 | undefined;
// 854 obf: bootstrap.bwx.j
let field_5284: ModelRT7 | undefined;
// 854 obf: bootstrap.bwx.r
let field_5285: FXAAEffect | undefined;
// 854 obf: bootstrap.bwx.u
let field_5286: BloomEffect | undefined;
// 854 obf: bootstrap.bwx.d
let field_5287: number;
// 854 obf: bootstrap.bwx.c
let field_5288: number;
// 854 obf: bootstrap.bwx.E
let field_5289: number;
// 854 obf: bootstrap.bwx.n
let field_5290: number;

// 854 obf: bootstrap.bwx.e
const method_4582 = (): number => field_5290;

// 854 obf: bootstrap.bwx.z
let field_5291: number;

// 854 obf: bootstrap.bwx.a
const method_4583 = (): number => {
    return field_5291;
};

// 854 obf: bootstrap.bwx.k
const field_5292 = Array<{ field_1403?: number; method_1352: () => boolean; name: string }>();

// 854 obf: bootstrap.bwx.x
// 854 obf: bootstrap.bwx
export class GraphicsAutoSetup {
    // 854 obf: bootstrap.bwx.h
    static #method_4584(): void {
        field_5280 = false;
        GraphicsAutoSetup.method_302();
    }

    // 854 obf: bootstrap.bwx.C
    static #method_4586(): boolean {
        return field_5279!.method_1237();
    }

    private constructor() {}

    // 854 obf: bootstrap.bwx._iwo
    static readonly field_1398: number = 0;

    // 854 obf: bootstrap.bwx._iwp
    static readonly field_1399: number = 1;

    // 854 obf: bootstrap.bwx._iwq
    static readonly field_1400: number = 2;

    // 854 obf: bootstrap.bwx._mc
    static readonly FXAA: number = 3;

    // 854 obf: bootstrap.bwx._han
    static readonly field_90: number = 4;

    // 854 obf: bootstrap.bwx._iws
    static readonly field_1401: number = -1;

    // 854 obf: bootstrap.bwx._iwu
    static readonly field_1402: number = -2;

    // 854 obf: bootstrap.bwx._iww
    static isAutoSetupRunning(): boolean {
        return field_5280;
    }

    // 854 obf: bootstrap.bwx._iwy
    static readonly method_1348: () => number = method_4582;

    // 854 obf: bootstrap.bwx._ixa
    static readonly method_1349: () => number = method_4583;

    // 854 obf: bootstrap.bwx._bg
    static method_1(arg0: typeof RT7Core): undefined {
        if (field_5279 !== undefined) {
            return;
        }
        field_5279 = arg0;

        field_5281 = field_5279.method_320(1024, 1024, true, true, false);
        field_5281.method_129();

        field_5282 = field_5279.method_320(1024, 1024, true, true, false);
        field_5282.method_129();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_56({
            field_1397: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_1397: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_5284 = new ModelRT7(undefined, var3.method_875(), field_5279);
        field_5284.method_129();
        field_5283 = new ModelRT7(undefined, var4.method_875(), field_5279);
        field_5283.method_129();
        field_5285 = new FXAAEffect({ field_261: field_5279 });
        field_5286 = new BloomEffect({ field_261: field_5279 });
    }

    // 854 obf: bootstrap.bwx._ixc
    static method_1350(): void {
        field_5287 = 0;
        field_5288 = 0;
        field_5280 = true;
        field_5291 = GameShell.method_1208();
        field_5290 = field_5279!.method_1286();
    }

    // 854 obf: bootstrap.bwx._ixe
    // 854 obf: bootstrap.bwx.B
    static method_1351(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1401) {
            return method_4583();
        }
        if (arg0 === GraphicsAutoSetup.field_1402) {
            return method_4582();
        }
        let var1 = field_5292[arg0].field_1403;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 854 obf: bootstrap.bwx._jg
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_5288 === 1) {
            GameShell.method_1220(var1);
            field_5289 = var1;
        } else if (field_5288 > 2 && var1 - field_5289 > field_5275) {
            GameShell.method_1220(var1);
            const var2 = field_5292[field_5287];
            var2.field_1403 = GameShell.method_1208();
            const var3 = field_5292[GraphicsAutoSetup.field_1398].field_1403;
            if (field_5287 === GraphicsAutoSetup.field_1398 || (var3 !== undefined && var2.field_1403 <= var3)) {
                field_5287++;
                field_5288 = 0;
                if (field_5287 === GraphicsAutoSetup.field_90 && GraphicsAutoSetup.#method_4586() === false) {
                    field_5292[field_5287].field_1403 = 0;
                    field_5287++;
                }
                if (field_5287 === field_5292.length) {
                    GraphicsAutoSetup.#method_4584();
                    return;
                }
            } else {
                field_5287 = 0;
                field_5288 = 0;
            }
        }

        {
            field_5279!.bindOnscreenFramebuffer(field_5281!);
        }
        field_5279!.method_323(0, 0, field_5279!.getCanvasWidth(), field_5279!.getCanvasHeight());
        field_5279!.method_432(0, 0, field_5279!.getCanvasWidth(), field_5279!.getCanvasHeight());
        const gl = field_5279!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_704(EffectManager.method_702()!);
        if (field_5292[field_5287].method_1352()) {
            field_5288++;
        }
        {
            field_5279!.bindOnscreenFramebuffer(null);
        }
        field_5279!.method_323(0, 0, field_5279!.getCanvasWidth(), field_5279!.getCanvasHeight());
        field_5279!.method_432(0, 0, field_5279!.getCanvasWidth(), field_5279!.getCanvasHeight());
        field_5279!.method_324();
    }

    // 854 obf: bootstrap.bwx._jl
    static method_302(): void {
        {
            field_5281!.method_128();
            field_5281 = undefined;
        }
        field_5282!.method_128();
        field_5282 = undefined;
        field_5279 = undefined;
        field_5284!.method_128();
        field_5284 = undefined;
        field_5283!.method_128();
        field_5283 = undefined;
        field_5285 = undefined;
        field_5286 = undefined;
    }
}

field_5292[GraphicsAutoSetup.field_1398] = {
    // 854 obf: bootstrap.bwx.name
    name: '',

    // 854 obf: bootstrap.bwx._ixi
    method_1352(): boolean {
        return true;
    }
};
// 854 obf: bootstrap.bwx.g
const field_5293 = false;
field_5292[GraphicsAutoSetup.field_1399] = {
    // 854 obf: bootstrap.bwx.name
    name: '',

    // 854 obf: bootstrap.bwx._ixi
    method_1352(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_5293 === false) {
            mat4.method_57(
                field_5279!.getCanvasWidth() / 2,
                field_5279!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_5279!.getCanvasWidth(),
                field_5279!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_58(
                field_5279!.getCanvasWidth() / 2,
                field_5279!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_5279!.getCanvasWidth(),
                field_5279!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.viewMatrix);
        var9.method_1238(var8.field_1396);
        const var10 = mat4.method_22();
        const var11 = mat4.create();
        const var12 = mat3_.method_22();
        field_5279!.field_1369.method_755();
        field_5279!.method_325();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_5283!.method_755(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_5284!.method_755(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_5279!.method_324();
        return true;
    }
};
field_5292[GraphicsAutoSetup.field_1400] = {
    // 854 obf: bootstrap.bwx.name
    name: '',

    // 854 obf: bootstrap.bwx._ixi
    method_1352(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_5279!.getCanvasWidth();
            const var3 = Math.random() * field_5279!.getCanvasHeight();
            const var4 = Math.random() * (field_5279!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_5279!.getCanvasHeight() - var3);
            MessageBox.method_1341(var4, var5, var2, var3);
        }
        field_5279!.field_1369.method_755();
        return true;
    }
};

// 854 obf: bootstrap.bwx.s
const method_4587 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_5279!.bindOnscreenFramebuffer(field_5282!);
    const gl = field_5279!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_5279!.getCanvasWidth();
    const var2 = Math.random() * field_5279!.getCanvasHeight();
    const var3 = Math.random() * (field_5279!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_5279!.getCanvasHeight() - var2);
    MessageBox.method_1341(var3, var4, var1, var2);
    field_5279!.field_1369.method_755();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_512(field_5282!.method_322()!, field_5281!);
    }
    field_5279!.bindOnscreenFramebuffer(field_5281!);
};
field_5292[GraphicsAutoSetup.FXAA] = {
    // 854 obf: bootstrap.bwx.name
    name: '',

    // 854 obf: bootstrap.bwx._ixi
    method_1352(): boolean {
        method_4587(field_5285, 48);
        return true;
    }
};
field_5292[GraphicsAutoSetup.field_90] = {
    // 854 obf: bootstrap.bwx.name
    name: '',

    // 854 obf: bootstrap.bwx._ixi
    method_1352(): boolean {
        method_4587(field_5286, 16);
        return true;
    }
};
