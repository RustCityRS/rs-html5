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
import { class_83 } from '../../../unidentified/class_83';
import { MessageBox } from '../load/MessageBox';

// Candidate method: _bi = init
// Candidate method: _iq = destroy

// 780 obf: bootstrap.bdb.f
const field_5003 = true;
// 780 obf: bootstrap.bdb.r
const field_5004 = 500;
// 780 obf: bootstrap.bdb.o
const field_5005 = true;
// 780 obf: bootstrap.bdb.k
const field_5006 = false;

// 780 obf: bootstrap.bdb.s
let field_5008: typeof RT7Core | undefined;
// 780 obf: bootstrap.bdb.m
let field_5009 = false;

// 780 obf: bootstrap.bdb.b
let field_5010: Framebuffer | null | undefined = null;
// 780 obf: bootstrap.bdb.v
let field_5011: Framebuffer | undefined;
// 780 obf: bootstrap.bdb.y
let field_5012: ModelRT7 | undefined;
// 780 obf: bootstrap.bdb.g
let field_5013: ModelRT7 | undefined;
// 780 obf: bootstrap.bdb.p
let field_5014: FXAAEffect | undefined;
// 780 obf: bootstrap.bdb.i
let field_5015: BloomEffect | undefined;
// 780 obf: bootstrap.bdb.c
let field_5016: number;
// 780 obf: bootstrap.bdb.j
let field_5017: number;
// 780 obf: bootstrap.bdb.C
let field_5018: number;
// 780 obf: bootstrap.bdb.n
let field_5019: number;

// 780 obf: bootstrap.bdb.A
const method_4366 = (): number => field_5019;

// 780 obf: bootstrap.bdb.x
let field_5020: number;

// 780 obf: bootstrap.bdb.z
const method_4367 = (): number => {
    return field_5020;
};

// 780 obf: bootstrap.bdb.h
const field_5021 = Array<{ field_1296?: number; method_1316: () => boolean; name: string }>();

// 780 obf: bootstrap.bdb.t
// 780 obf: bootstrap.bdb
export class GraphicsAutoSetup {
    // 780 obf: bootstrap.bdb.e
    static #method_4368(): void {
        field_5009 = false;
        GraphicsAutoSetup.method_607();
    }

    // 780 obf: bootstrap.bdb.B
    static #method_4370(): boolean {
        return field_5008!.method_1268();
    }

    private constructor() {}

    // 780 obf: bootstrap.bdb._imj
    static readonly field_1291: number = 0;

    // 780 obf: bootstrap.bdb._imk
    static readonly field_1292: number = 1;

    // 780 obf: bootstrap.bdb._imm
    static readonly field_1293: number = 2;

    // 780 obf: bootstrap.bdb._lu
    static readonly FXAA: number = 3;

    // 780 obf: bootstrap.bdb._gul
    static readonly field_388: number = 4;

    // 780 obf: bootstrap.bdb._imo
    static readonly field_1294: number = -1;

    // 780 obf: bootstrap.bdb._imq
    static readonly field_1295: number = -2;

    // 780 obf: bootstrap.bdb._imr
    static isAutoSetupRunning(): boolean {
        return field_5009;
    }

    // 780 obf: bootstrap.bdb._imt
    static readonly method_1312: () => number = method_4366;

    // 780 obf: bootstrap.bdb._imu
    static readonly method_1313: () => number = method_4367;

    // 780 obf: bootstrap.bdb._bi
    static method_7(arg0: typeof RT7Core): undefined {
        if (field_5008 !== undefined) {
            return;
        }
        field_5008 = arg0;

        field_5010 = field_5008.method_568(1024, 1024, true, true, false);
        field_5010.method_574();

        field_5011 = field_5008.method_568(1024, 1024, true, true, false);
        field_5011.method_574();
        const var1 = 64e3;
        let var2 = 0.5 * (Math.sqrt(2 * var1 + 1) + 1);
        const var3 = new class_83({
            field_1182: Math.ceil(var2),
            materialRgba: 0xff0000ff
        });
        var2 = (var1 - 1) / 2;
        const var4 = new CreateCylinder({
            field_1182: Math.ceil(var2),
            materialRgba: 0xff00ff
        });
        field_5013 = new ModelRT7(undefined, var3.method_887(), field_5008);
        field_5013.method_574();
        field_5012 = new ModelRT7(undefined, var4.method_887(), field_5008);
        field_5012.method_574();
        field_5014 = new FXAAEffect({ field_266: field_5008 });
        field_5015 = new BloomEffect({ field_266: field_5008 });
    }

    // 780 obf: bootstrap.bdb._imw
    static method_1314(): void {
        field_5016 = 0;
        field_5017 = 0;
        field_5009 = true;
        field_5020 = GameShell.method_459();
        field_5019 = field_5008!.method_1103();
    }

    // 780 obf: bootstrap.bdb._imy
    // 780 obf: bootstrap.bdb.u
    static method_1315(arg0: number): number {
        if (arg0 === GraphicsAutoSetup.field_1294) {
            return method_4367();
        }
        if (arg0 === GraphicsAutoSetup.field_1295) {
            return method_4366();
        }
        let var1 = field_5021[arg0].field_1296;
        if (var1 === undefined) {
            var1 = 0;
        }
        return var1;
    }

    // 780 obf: bootstrap.bdb._ij
    static mainDraw(): void {
        const var1 = Date.now();
        if (field_5017 === 1) {
            GameShell.method_471(var1);
            field_5018 = var1;
        } else if (field_5017 > 2 && var1 - field_5018 > field_5004) {
            GameShell.method_471(var1);
            const var2 = field_5021[field_5016];
            var2.field_1296 = GameShell.method_459();
            const var3 = field_5021[GraphicsAutoSetup.field_1291].field_1296;
            if (field_5016 === GraphicsAutoSetup.field_1291 || (var3 !== undefined && var2.field_1296 <= var3)) {
                field_5016++;
                field_5017 = 0;
                if (field_5016 === GraphicsAutoSetup.field_388 && GraphicsAutoSetup.#method_4370() === false) {
                    field_5021[field_5016].field_1296 = 0;
                    field_5016++;
                }
                if (field_5016 === field_5021.length) {
                    GraphicsAutoSetup.#method_4368();
                    return;
                }
            } else {
                field_5016 = 0;
                field_5017 = 0;
            }
        }

        {
            field_5008!.bindOnscreenFramebuffer(field_5010!);
        }
        field_5008!.method_572(0, 0, field_5008!.getCanvasWidth(), field_5008!.getCanvasHeight());
        field_5008!.method_750(0, 0, field_5008!.getCanvasWidth(), field_5008!.getCanvasHeight());
        const gl = field_5008!.gl!;
        gl.clearColor(1, 0, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        EffectManager.method_890(EffectManager.method_888()!);
        if (field_5021[field_5016].method_1316()) {
            field_5017++;
        }
        {
            field_5008!.bindOnscreenFramebuffer(null);
        }
        field_5008!.method_572(0, 0, field_5008!.getCanvasWidth(), field_5008!.getCanvasHeight());
        field_5008!.method_750(0, 0, field_5008!.getCanvasWidth(), field_5008!.getCanvasHeight());
        field_5008!.method_569();
    }

    // 780 obf: bootstrap.bdb._iq
    static method_607(): void {
        {
            field_5010!.method_582();
            field_5010 = undefined;
        }
        field_5011!.method_582();
        field_5011 = undefined;
        field_5008 = undefined;
        field_5013!.method_582();
        field_5013 = undefined;
        field_5012!.method_582();
        field_5012 = undefined;
        field_5014 = undefined;
        field_5015 = undefined;
    }
}

field_5021[GraphicsAutoSetup.field_1291] = {
    // 780 obf: bootstrap.bdb.name
    name: '',

    // 780 obf: bootstrap.bdb._inb
    method_1316(): boolean {
        return true;
    }
};
// 780 obf: bootstrap.bdb.d
const field_5022 = false;
field_5021[GraphicsAutoSetup.field_1292] = {
    // 780 obf: bootstrap.bdb.name
    name: '',

    // 780 obf: bootstrap.bdb._inb
    method_1316(): boolean {
        let var1: number | boolean | undefined;

        const var2 = 10;
        const var3 = 10;
        const var4 = 10;
        const var5 = 512;
        const var6 = 1;
        const var7 = 2e3;
        const var8 = new ViewTransforms(mat4.create(), mat4.create(), vec3.create(), vec3.create());
        if (field_5022 === false) {
            mat4.method_55(
                field_5008!.getCanvasWidth() / 2,
                field_5008!.getCanvasHeight() / 2,
                var5,
                var5,
                var6,
                var7,
                field_5008!.getCanvasWidth(),
                field_5008!.getCanvasHeight(),
                var8.projectionMatrix
            );
        } else {
            mat4.method_56(
                field_5008!.getCanvasWidth() / 2,
                field_5008!.getCanvasHeight() / 2,
                var5 / var4,
                var5 / var4,
                var6,
                var7,
                field_5008!.getCanvasWidth(),
                field_5008!.getCanvasHeight(),
                1,
                var8.projectionMatrix
            );
        }
        const var9 = new ViewCamera();
        var9.getViewMatrix(var8.field_1135);
        var9.method_1307(var8.field_1289);
        const var10 = mat4.method_22();
        const var11 = mat4.create();
        const var12 = mat3_.method_22();
        field_5008!.field_927.method_768();
        field_5008!.method_570();
        const var13 = vec3.create();
        for (let var14 = 0; var14 < 256; var14++) {
            var13[0] = var2 / 2 - Math.random() * var2;
            var13[1] = var3 / 2 - Math.random() * var3;
            var13[2] = var4;
            mat4.translate(var10, var13, var11);

            if (var14 % 2) {
                var1 = field_5012!.method_768(0, var8, var11, var12, undefined, true);
            } else {
                var1 = field_5013!.method_768(0, var8, var11, var12, undefined, true);
            }
            if (!var1) {
                return false;
            }
        }
        field_5008!.method_569();
        return true;
    }
};
field_5021[GraphicsAutoSetup.field_1293] = {
    // 780 obf: bootstrap.bdb.name
    name: '',

    // 780 obf: bootstrap.bdb._inb
    method_1316(): boolean {
        for (let var1 = 0; var1 < 128; var1++) {
            const var2 = Math.random() * field_5008!.getCanvasWidth();
            const var3 = Math.random() * field_5008!.getCanvasHeight();
            const var4 = Math.random() * (field_5008!.getCanvasWidth() - var2);
            const var5 = Math.random() * (field_5008!.getCanvasHeight() - var3);
            MessageBox.method_775(var4, var5, var2, var3);
        }
        field_5008!.field_927.method_768();
        return true;
    }
};

// 780 obf: bootstrap.bdb.q
const method_4371 = (arg0: FXAAEffect | BloomEffect | undefined, arg1: number): void => {
    field_5008!.bindOnscreenFramebuffer(field_5011!);
    const gl = field_5008!.gl!;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const var1 = Math.random() * field_5008!.getCanvasWidth();
    const var2 = Math.random() * field_5008!.getCanvasHeight();
    const var3 = Math.random() * (field_5008!.getCanvasWidth() - var1);
    const var4 = Math.random() * (field_5008!.getCanvasHeight() - var2);
    MessageBox.method_775(var3, var4, var1, var2);
    field_5008!.field_927.method_768();
    for (let var5 = 0; var5 != arg1; ++var5) {
        arg0!.method_505(field_5011!.method_575()!, field_5010!);
    }
    field_5008!.bindOnscreenFramebuffer(field_5010!);
};
field_5021[GraphicsAutoSetup.FXAA] = {
    // 780 obf: bootstrap.bdb.name
    name: '',

    // 780 obf: bootstrap.bdb._inb
    method_1316(): boolean {
        method_4371(field_5014, 48);
        return true;
    }
};
field_5021[GraphicsAutoSetup.field_388] = {
    // 780 obf: bootstrap.bdb.name
    name: '',

    // 780 obf: bootstrap.bdb._inb
    method_1316(): boolean {
        method_4371(field_5015, 16);
        return true;
    }
};
