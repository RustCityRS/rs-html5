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

// Candidate method: _bg = init
// Candidate method: _jk = destroy

// 822 obf: bootstrap.du.g
const field_4900 = true;
// 822 obf: bootstrap.du.u
const field_4901 = 500;
// 822 obf: bootstrap.du.q
const field_4902 = true;
// 822 obf: bootstrap.du.k
const field_4903 = false;

// 822 obf: bootstrap.du.v
let field_4905: typeof RT7Core | undefined;
// 822 obf: bootstrap.du.B
let field_4906 = false;

// 822 obf: bootstrap.du.a
let field_4907: Framebuffer | null | undefined = null;
// 822 obf: bootstrap.du.y
let field_4908: Framebuffer | undefined;
// 822 obf: bootstrap.du.A
let field_4909: ModelRT7 | undefined;
// 822 obf: bootstrap.du.h
let field_4910: ModelRT7 | undefined;
// 822 obf: bootstrap.du.s
let field_4911: FXAAEffect | undefined;
// 822 obf: bootstrap.du.C
let field_4912: BloomEffect | undefined;
// 822 obf: bootstrap.du.c
let field_4913: number;
// 822 obf: bootstrap.du.b
let field_4914: number;
// 822 obf: bootstrap.du.E
let field_4915: number;
// 822 obf: bootstrap.du.m
let field_4916: number;

// 822 obf: bootstrap.du.o
const method_4414 = (): number => field_4916;

// 822 obf: bootstrap.du.z
let field_4917: number;

// 822 obf: bootstrap.du.n
const method_4415 = (): number => {
    return field_4917;
};

// 822 obf: bootstrap.du.i
const field_4918 = Array<{ field_1012?: number; method_1021: () => boolean; name: string }>();

// 822 obf: bootstrap.du.x
// 822 obf: bootstrap.du
export class GraphicsAutoSetup {
    // 822 obf: bootstrap.du.e
    static #method_4416(): void {
        field_4906 = false;
        GraphicsAutoSetup.method_150();
    }

    // 822 obf: bootstrap.du.D
    static #method_4418(): boolean {
        return field_4905!.method_1016();
    }

    private constructor() {}

    // 822 obf: bootstrap.du._itc
    static readonly field_1007: number = 0;

    // 822 obf: bootstrap.du._ite
    static readonly field_1008: number = 1;

    // 822 obf: bootstrap.du._itf
    static readonly field_1009: number = 2;

    // 822 obf: bootstrap.du._lz
    static readonly FXAA: number = 3;

    // 822 obf: bootstrap.du._ham
    static readonly field_386: number = 4;

    // 822 obf: bootstrap.du._ith
    static readonly field_1010: number = -1;

    // 822 obf: bootstrap.du._iti
    static readonly field_1011: number = -2;

    // 822 obf: bootstrap.du._itj
    static isAutoSetupRunning(): boolean {
        return field_4906;
    }

    // 822 obf: bootstrap.du._itl
    static readonly method_1017: () => number = method_4414;

    // 822 obf: bootstrap.du._itm
    static readonly method_1018: () => number = method_4415;

    // 822 obf: bootstrap.du._bg
    static method_1(arg0: typeof RT7Core): undefined {
        if (field_4905 !== undefined) {
            return;
        }
        field_4905 = arg0;

        field_4907 = field_4905.method_173(1024, 1024, true, true, false);
        field_4907.method_155();

        field_4908 = field_4905.method_173(1024, 1024, true, true, false);
        field_4908.method_155();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_26({
            field_971: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_971: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_4910 = new ModelRT7(undefined, var3.method_916(), field_4905);
        field_4910.method_155();
        field_4909 = new ModelRT7(undefined, var4.method_916(), field_4905);
        field_4909.method_155();
        field_4911 = new FXAAEffect({ field_236: field_4905 });
        field_4912 = new BloomEffect({ field_236: field_4905 });
    }

    // 822 obf: bootstrap.du._ito
    static method_1019(): void {
        field_4913 = 0;
        field_4914 = 0;
        field_4906 = true;
        field_4917 = GameShell.method_1002();
        field_4916 = field_4905!.method_1015();
    }

    // 822 obf: bootstrap.du._itq
    // 822 obf: bootstrap.du.j
    static method_1020(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1010) {
            return method_4415();
        }
        if (arg0 === GraphicsAutoSetup.field_1011) {
            return method_4414();
        }
        let var1 = field_4918[arg0].field_1012;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 822 obf: bootstrap.du._jf
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_4914 === 1) {
            GameShell.method_1014(var1);
            field_4915 = var1;
        } else if (field_4914 > 2 && var1 - field_4915 > field_4901) {
            GameShell.method_1014(var1);
            const var2 = field_4918[field_4913];
            var2.field_1012 = GameShell.method_1002();
            const var3 = field_4918[GraphicsAutoSetup.field_1007].field_1012;
            if (field_4913 === GraphicsAutoSetup.field_1007 || (var3 !== undefined && var2.field_1012 <= var3)) {
                field_4913++;
                field_4914 = 0;
                if (field_4913 === GraphicsAutoSetup.field_386 && GraphicsAutoSetup.#method_4418() === false) {
                    field_4918[field_4913].field_1012 = 0;
                    field_4913++;
                }
                if (field_4913 === field_4918.length) {
                    GraphicsAutoSetup.#method_4416();
                    return;
                }
            } else {
                field_4913 = 0;
                field_4914 = 0;
            }
        }

        {
            field_4905!.bindOnscreenFramebuffer(field_4907!);
        }
        field_4905!.method_380(0, 0, field_4905!.getCanvasWidth(), field_4905!.getCanvasHeight());
        field_4905!.method_178(0, 0, field_4905!.getCanvasWidth(), field_4905!.getCanvasHeight());
        const gl = field_4905!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_542(EffectManager.method_541()!);
        if (field_4918[field_4913].method_1021()) {
            field_4914++;
        }
        {
            field_4905!.bindOnscreenFramebuffer(null);
        }
        field_4905!.method_380(0, 0, field_4905!.getCanvasWidth(), field_4905!.getCanvasHeight());
        field_4905!.method_178(0, 0, field_4905!.getCanvasWidth(), field_4905!.getCanvasHeight());
        field_4905!.method_381();
    }

    // 822 obf: bootstrap.du._jk
    static method_150(): void {
        {
            field_4907!.method_156();
            field_4907 = undefined;
        }
        field_4908!.method_156();
        field_4908 = undefined;
        field_4905 = undefined;
        field_4910!.method_156();
        field_4910 = undefined;
        field_4909!.method_156();
        field_4909 = undefined;
        field_4911 = undefined;
        field_4912 = undefined;
    }
}

field_4918[GraphicsAutoSetup.field_1007] = {
    // 822 obf: bootstrap.du.name
    name: '',

    // 822 obf: bootstrap.du._itt
    method_1021(): boolean {
        return true;
    }
};
// 822 obf: bootstrap.du.d
const field_4919 = false;
field_4918[GraphicsAutoSetup.field_1008] = {
    // 822 obf: bootstrap.du.name
    name: '',

    // 822 obf: bootstrap.du._itt
    method_1021(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_4919 === false) {
            mat4.method_260(
                field_4905!.getCanvasWidth() / 2,
                field_4905!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_4905!.getCanvasWidth(),
                field_4905!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_261(
                field_4905!.getCanvasWidth() / 2,
                field_4905!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_4905!.getCanvasWidth(),
                field_4905!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.viewMatrix);
        var9.method_697(var8.field_962);
        const var10 = mat4.method_225();
        const var11 = mat4.create();
        const var12 = mat3_.method_225();
        field_4905!.field_844.method_601();
        field_4905!.method_382();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_4909!.method_601(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_4910!.method_601(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_4905!.method_381();
        return true;
    }
};
field_4918[GraphicsAutoSetup.field_1009] = {
    // 822 obf: bootstrap.du.name
    name: '',

    // 822 obf: bootstrap.du._itt
    method_1021(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_4905!.getCanvasWidth();
            const var3 = Math.random() * field_4905!.getCanvasHeight();
            const var4 = Math.random() * (field_4905!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_4905!.getCanvasHeight() - var3);
            MessageBox.method_792(var4, var5, var2, var3);
        }
        field_4905!.field_844.method_601();
        return true;
    }
};

// 822 obf: bootstrap.du.t
const method_4419 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_4905!.bindOnscreenFramebuffer(field_4908!);
    const gl = field_4905!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_4905!.getCanvasWidth();
    const var2 = Math.random() * field_4905!.getCanvasHeight();
    const var3 = Math.random() * (field_4905!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_4905!.getCanvasHeight() - var2);
    MessageBox.method_792(var3, var4, var1, var2);
    field_4905!.field_844.method_601();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_330(field_4908!.method_379()!, field_4907!);
    }
    field_4905!.bindOnscreenFramebuffer(field_4907!);
};
field_4918[GraphicsAutoSetup.FXAA] = {
    // 822 obf: bootstrap.du.name
    name: '',

    // 822 obf: bootstrap.du._itt
    method_1021(): boolean {
        method_4419(field_4911, 48);
        return true;
    }
};
field_4918[GraphicsAutoSetup.field_386] = {
    // 822 obf: bootstrap.du.name
    name: '',

    // 822 obf: bootstrap.du._itt
    method_1021(): boolean {
        method_4419(field_4912, 16);
        return true;
    }
};
