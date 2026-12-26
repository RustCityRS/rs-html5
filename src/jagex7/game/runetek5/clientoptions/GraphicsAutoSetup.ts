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
import { class_36 } from '../../../unidentified/class_36';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bg = init
// Candidate method: _jd = destroy

// 855 obf: bootstrap.rn.g
const field_5528 = true;
// 855 obf: bootstrap.rn.s
const field_5529 = 500;
// 855 obf: bootstrap.rn.o
const field_5530 = true;
// 855 obf: bootstrap.rn.k
const field_5531 = false;

// 855 obf: bootstrap.rn.t
let field_5533: typeof RT7Core | undefined;
// 855 obf: bootstrap.rn.a
let field_5534 = false;

// 855 obf: bootstrap.rn.b
let field_5535: Framebuffer | null | undefined = null;
// 855 obf: bootstrap.rn.v
let field_5536: Framebuffer | undefined;
// 855 obf: bootstrap.rn.z
let field_5537: ModelRT7 | undefined;
// 855 obf: bootstrap.rn.h
let field_5538: ModelRT7 | undefined;
// 855 obf: bootstrap.rn.q
let field_5539: FXAAEffect | undefined;
// 855 obf: bootstrap.rn.n
let field_5540: BloomEffect | undefined;
// 855 obf: bootstrap.rn.c
let field_5541: number;
// 855 obf: bootstrap.rn.j
let field_5542: number;
// 855 obf: bootstrap.rn.E
let field_5543: number;
// 855 obf: bootstrap.rn.m
let field_5544: number;

// 855 obf: bootstrap.rn.D
const method_4644 = (): number => field_5544;

// 855 obf: bootstrap.rn.x
let field_5545: number;

// 855 obf: bootstrap.rn.B
const method_4645 = (): number => {
    return field_5545;
};

// 855 obf: bootstrap.rn.i
const field_5546 = Array<{ field_1898?: number; method_1638: () => boolean; name: string }>();

// 855 obf: bootstrap.rn.u
// 855 obf: bootstrap.rn
export class GraphicsAutoSetup {
    // 855 obf: bootstrap.rn.e
    static #method_4646(): void {
        field_5534 = false;
        GraphicsAutoSetup.method_93();
    }

    // 855 obf: bootstrap.rn.C
    static #method_4648(): boolean {
        return field_5533!.method_1071();
    }

    private constructor() {}

    // 855 obf: bootstrap.rn._iwr
    static readonly field_1893: number = 0;

    // 855 obf: bootstrap.rn._iwt
    static readonly field_1894: number = 1;

    // 855 obf: bootstrap.rn._iwu
    static readonly field_1895: number = 2;

    // 855 obf: bootstrap.rn._mc
    static readonly FXAA: number = 3;

    // 855 obf: bootstrap.rn._haz
    static readonly field_744: number = 4;

    // 855 obf: bootstrap.rn._iwv
    static readonly field_1896: number = -1;

    // 855 obf: bootstrap.rn._iwx
    static readonly field_1897: number = -2;

    // 855 obf: bootstrap.rn._iwz
    static isAutoSetupRunning(): boolean {
        return field_5534;
    }

    // 855 obf: bootstrap.rn._ixb
    static readonly method_1634: () => number = method_4644;

    // 855 obf: bootstrap.rn._ixd
    static readonly method_1635: () => number = method_4645;

    // 855 obf: bootstrap.rn._bg
    static method_1(arg0: typeof RT7Core): undefined {
        if (field_5533 !== undefined) {
            return;
        }
        field_5533 = arg0;

        field_5535 = field_5533.method_180(1024, 1024, true, true, false);
        field_5535.method_90();

        field_5536 = field_5533.method_180(1024, 1024, true, true, false);
        field_5536.method_90();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_36({
            field_1887: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_1887: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_5538 = new ModelRT7(undefined, var3.method_751(), field_5533);
        field_5538.method_90();
        field_5537 = new ModelRT7(undefined, var4.method_751(), field_5533);
        field_5537.method_90();
        field_5539 = new FXAAEffect({ field_129: field_5533 });
        field_5540 = new BloomEffect({ field_129: field_5533 });
    }

    // 855 obf: bootstrap.rn._ixf
    static method_1636(): void {
        field_5541 = 0;
        field_5542 = 0;
        field_5534 = true;
        field_5545 = GameShell.method_296();
        field_5544 = field_5533!.method_1078();
    }

    // 855 obf: bootstrap.rn._ixh
    // 855 obf: bootstrap.rn.A
    static method_1637(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1896) {
            return method_4645();
        }
        if (arg0 === GraphicsAutoSetup.field_1897) {
            return method_4644();
        }
        let var1 = field_5546[arg0].field_1898;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 855 obf: bootstrap.rn._iu
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_5542 === 1) {
            GameShell.method_308(var1);
            field_5543 = var1;
        } else if (field_5542 > 2 && var1 - field_5543 > field_5529) {
            GameShell.method_308(var1);
            const var2 = field_5546[field_5541];
            var2.field_1898 = GameShell.method_296();
            const var3 = field_5546[GraphicsAutoSetup.field_1893].field_1898;
            if (field_5541 === GraphicsAutoSetup.field_1893 || (var3 !== undefined && var2.field_1898 <= var3)) {
                field_5541++;
                field_5542 = 0;
                if (field_5541 === GraphicsAutoSetup.field_744 && GraphicsAutoSetup.#method_4648() === false) {
                    field_5546[field_5541].field_1898 = 0;
                    field_5541++;
                }
                if (field_5541 === field_5546.length) {
                    GraphicsAutoSetup.#method_4646();
                    return;
                }
            } else {
                field_5541 = 0;
                field_5542 = 0;
            }
        }

        {
            field_5533!.bindOnscreenFramebuffer(field_5535!);
        }
        field_5533!.method_203(0, 0, field_5533!.getCanvasWidth(), field_5533!.getCanvasHeight());
        field_5533!.method_185(0, 0, field_5533!.getCanvasWidth(), field_5533!.getCanvasHeight());
        const gl = field_5533!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_754(EffectManager.method_752()!);
        if (field_5546[field_5541].method_1638()) {
            field_5542++;
        }
        {
            field_5533!.bindOnscreenFramebuffer(null);
        }
        field_5533!.method_203(0, 0, field_5533!.getCanvasWidth(), field_5533!.getCanvasHeight());
        field_5533!.method_185(0, 0, field_5533!.getCanvasWidth(), field_5533!.getCanvasHeight());
        field_5533!.method_429();
    }

    // 855 obf: bootstrap.rn._jd
    static method_93(): void {
        {
            field_5535!.method_91();
            field_5535 = undefined;
        }
        field_5536!.method_91();
        field_5536 = undefined;
        field_5533 = undefined;
        field_5538!.method_91();
        field_5538 = undefined;
        field_5537!.method_91();
        field_5537 = undefined;
        field_5539 = undefined;
        field_5540 = undefined;
    }
}

field_5546[GraphicsAutoSetup.field_1893] = {
    // 855 obf: bootstrap.rn.name
    name: '',

    // 855 obf: bootstrap.rn._ixk
    method_1638(): boolean {
        return true;
    }
};
// 855 obf: bootstrap.rn.d
const field_5547 = false;
field_5546[GraphicsAutoSetup.field_1894] = {
    // 855 obf: bootstrap.rn.name
    name: '',

    // 855 obf: bootstrap.rn._ixk
    method_1638(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_5547 === false) {
            mat4.method_352(
                field_5533!.getCanvasWidth() / 2,
                field_5533!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_5533!.getCanvasWidth(),
                field_5533!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_353(
                field_5533!.getCanvasWidth() / 2,
                field_5533!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_5533!.getCanvasWidth(),
                field_5533!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.viewMatrix);
        var9.method_1512(var8.field_1886);
        const var10 = mat4.method_316();
        const var11 = mat4.create();
        const var12 = mat3_.method_316();
        field_5533!.field_1107.method_485();
        field_5533!.method_430();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_5537!.method_485(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_5538!.method_485(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_5533!.method_429();
        return true;
    }
};
field_5546[GraphicsAutoSetup.field_1895] = {
    // 855 obf: bootstrap.rn.name
    name: '',

    // 855 obf: bootstrap.rn._ixk
    method_1638(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_5533!.getCanvasWidth();
            const var3 = Math.random() * field_5533!.getCanvasHeight();
            const var4 = Math.random() * (field_5533!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_5533!.getCanvasHeight() - var3);
            MessageBox.method_1630(var4, var5, var2, var3);
        }
        field_5533!.field_1107.method_485();
        return true;
    }
};

// 855 obf: bootstrap.rn.r
const method_4649 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_5533!.bindOnscreenFramebuffer(field_5536!);
    const gl = field_5533!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_5533!.getCanvasWidth();
    const var2 = Math.random() * field_5533!.getCanvasHeight();
    const var3 = Math.random() * (field_5533!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_5533!.getCanvasHeight() - var2);
    MessageBox.method_1630(var3, var4, var1, var2);
    field_5533!.field_1107.method_485();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_442(field_5536!.method_428()!, field_5535!);
    }
    field_5533!.bindOnscreenFramebuffer(field_5535!);
};
field_5546[GraphicsAutoSetup.FXAA] = {
    // 855 obf: bootstrap.rn.name
    name: '',

    // 855 obf: bootstrap.rn._ixk
    method_1638(): boolean {
        method_4649(field_5539, 48);
        return true;
    }
};
field_5546[GraphicsAutoSetup.field_744] = {
    // 855 obf: bootstrap.rn.name
    name: '',

    // 855 obf: bootstrap.rn._ixk
    method_1638(): boolean {
        method_4649(field_5540, 16);
        return true;
    }
};
