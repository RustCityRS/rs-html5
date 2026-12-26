import type { TextureManager } from '../graphics/runetek7/materials/textures/TextureManager';
import type { Packet } from '../bytepacking/Packet';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import type { Framebuffer } from '../hal/render/rendertargets/Framebuffer';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import { RAWDecoder } from './RAWDecoder';

// Candidate method: _sg = mainLogic

// 831 obf: bootstrap.byn.a
const field_4865 = 1;
// 831 obf: bootstrap.byn.o
const field_4866 = 3e5;
// 831 obf: bootstrap.byn.z
let field_4867 = Date.now();
// 831 obf: bootstrap.byn.u
let field_4868: {
    // 831 obf: bootstrap._mko
    method_450: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;

    // 831 obf: bootstrap._mkr
    bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
    // 831 obf: bootstrap.gl
    gl: WebGLRenderingContext;

    // 831 obf: bootstrap._mji
    method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
};
// 831 obf: bootstrap.byn.D
let field_4869: typeof TextureManager;
// 831 obf: bootstrap.byn.r
let field_4870: {
    // 831 obf: bootstrap.getFile
    getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
};
// 831 obf: bootstrap.byn.C
let method_4367: (arg0: unknown, arg1: number) => unknown;
// 831 obf: bootstrap.byn.v
let field_4871 = 0;
// 831 obf: bootstrap.byn.i
let field_4872 = new Array<{
    // 831 obf: bootstrap._pvf
    method_789: (arg0: number) => boolean;

    // 831 obf: bootstrap._pvw
    method_794: () => unknown;

    // 831 obf: bootstrap._sg
    method_434: (arg0: number) => void;

    // 831 obf: bootstrap._pvi
    method_792: () => {
        field_1326: number;
        field_1254: number;
        field_1262: {
            field_1260: number;
            field_1261: number;
            field_1259: number;
            field_1258: number;
            field_1256: unknown;
            field_1255: unknown;
        };
        field_1263: { method_799: unknown }[];
    }[];

    // 831 obf: bootstrap._pva
    method_767: () => Texture2D;
}>(0);

// 831 obf: bootstrap.byn.j
const field_4873 = new Array<{ field_1254: number; field_1327: number }>(0);
// 831 obf: bootstrap.byn.m
const field_4874 = new Array<{ method_798: () => number; method_799: (arg0: null) => void }>(0);
// 831 obf: bootstrap.byn.q
let field_4875 = 0;
// 831 obf: bootstrap.byn.b
const field_4876 = new Array<unknown>(0);
// 831 obf: bootstrap.byn.d
const field_4877 = new Array<unknown>(0);
// 831 obf: bootstrap.byn.x
let field_4878 = false;
// 831 obf: bootstrap.byn.s
let field_4879 = false;

// 831 obf: bootstrap.byn.h
const method_4368 = (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap._tqd
        method_798: () => number;

        // 831 obf: bootstrap._tqg
        method_799: (arg0: null) => void;
    }
) => {
    field_4874.push(arg1);
    for (let var1 = 0; var1 < field_4873.length; var1++) {
        if (field_4873[var1].field_1254 === arg0) {
            field_4873[var1].field_1327++;
            return;
        }
    }
    field_4873.push({
        field_1254: arg0,
        field_1327: 1
    });
};

// 831 obf: bootstrap.byn.g
const method_4369 = (arg0: number) => {
    for (let var1 = 0; var1 < field_4872.length; var1++) {
        if (field_4872[var1].method_789(arg0)) {
            return field_4872[var1];
        }
    }
    return null;
};

// 831 obf: bootstrap.byn.k
const method_4370 = (
    arg0: {
        // 831 obf: bootstrap._bqn
        materialRgba: ArrayBuffer;
        // 831 obf: bootstrap._btg
        field_1255: number;
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap.height
        height: number;
    },
    arg1: number | boolean
) => {
    let var1: number;
    let var2: number;

    const var3 = new Uint32Array(arg0.materialRgba);
    const var4 = arg0.field_1255;
    const var5 = arg0.width;
    const var6 = arg0.height;
    const var7 = var5 + var4 + var4;
    const var8 = var6 + var4 + var4;
    const var9 = var5 * var6;
    const var10 = var7 * var8;
    arg0.materialRgba = new ArrayBuffer(var10 * 4);
    const var11 = new Uint32Array(arg0.materialRgba);
    arg0.width = var7;
    arg0.height = var8;
    for (var1 = var7 * var4 + var4, var2 = 0; var2 < var9; var1 += var7, var2 += var5) {
        for (let var12 = 0; var12 < var5; var12++) {
            var11[var1 + var12] = var3[var2 + var12];
        }
    }
    if (arg1) {
        return;
    }
    for (var1 = 0; var1 < var4; var1++) {
        for (let var13 = 0; var13 < var5; var13++) {
            var11[var4 + var7 * var1 + var13] = var3[var13];
            var11[var4 + (var4 + var6 + var1) * var7 + var13] = var3[(var6 - 1) * var5 + var13];
        }
        for (let var14 = 0; var14 < var6; var14++) {
            var11[(var4 + var14) * var7 + var1] = var3[var14 * var5];
            var11[var4 + var5 + (var4 + var14) * var7 + var1] = var3[(var14 + 1) * var5 - 1];
        }
    }
    const var15 = var3[0];
    const var16 = var3[var5 - 1];
    const var17 = var3[var5 * (var6 - 1)];
    const var18 = var3[var5 * var6 - 1];
    for (let var19 = 0; var19 < var4; var19++) {
        for (let var20 = 0; var20 < var4; var20++) {
            var11[var19 * var7 + var20] = var15;
            var11[(var19 + 1) * var7 - var4 + var20] = var16;
            var11[var7 * (var8 - var19 - 1) + var20] = var17;
            var11[var7 * (var8 - var19) - var4 + var20] = var18;
        }
    }
};

// 831 obf: bootstrap.byn.c
const method_4371 = (
    arg0: {
        // 831 obf: bootstrap._bqn
        materialRgba: unknown;
        // 831 obf: bootstrap.height
        height: number;
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap._btg
        field_1255: number;
    },
    arg1: number
): void => {
    method_4370(
        arg0 as {
            // 831 obf: bootstrap._bqn
            materialRgba: ArrayBuffer;
            // 831 obf: bootstrap._btg
            field_1255: number;
            // 831 obf: bootstrap.width
            width: number;
            // 831 obf: bootstrap.height
            height: number;
        },
        1
    );
    let var1 = 0;
    const var2 = new Uint8Array(arg0.materialRgba as Iterable<number>);
    const var3 = new Uint8Array(var2);

    const var4 = arg1 >>> 24;
    const var5 = (arg1 >>> 16) & 255;
    const var6 = (arg1 >>> 8) & 255;
    const var7 = arg1 & 255;
    for (let var8 = 0; var8 < arg0.height; var8++) {
        for (let var9 = 0; var9 < arg0.width; var9++) {
            let var10: boolean = false;
            if (var3[var1 + 3] === 0) {
                if (var9 > 0 && var3[var1 - 1] !== 0) {
                    var10 = true;
                } else if (var8 > 0 && var3[var1 - arg0.width * 4 + 3] !== 0) {
                    var10 = true;
                } else if (var9 < arg0.width - 1 && var3[var1 + 7] !== 0) {
                    var10 = true;
                } else if (var8 < arg0.height - 1 && var3[var1 + arg0.width * 4 + 3] !== 0) {
                    var10 = true;
                }
            }
            if (var10) {
                var2[var1++] = var4;
                var2[var1++] = var5;
                var2[var1++] = var6;
                var2[var1++] = var7;
            } else {
                var1 += 4;
            }
        }
    }
};

// 831 obf: bootstrap.byn.y
const method_4372 = (
    arg0: {
        // 831 obf: bootstrap._bqn
        materialRgba: unknown;
        // 831 obf: bootstrap.height
        height: number;
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap._btg
        field_1255: number;
    },
    arg1: number
): void => {
    method_4370(
        arg0 as {
            // 831 obf: bootstrap._bqn
            materialRgba: ArrayBuffer;
            // 831 obf: bootstrap._btg
            field_1255: number;
            // 831 obf: bootstrap.width
            width: number;
            // 831 obf: bootstrap.height
            height: number;
        },
        1
    );
    const var1 = new Uint8Array(arg0.materialRgba as Iterable<number>);
    const var2 = (arg1 >>> 16) & 255;
    const var3 = (arg1 >>> 8) & 255;
    const var4 = arg1 & 255;
    const var5 = 255;

    for (let var6 = arg0.height - 1; var6 > 0; var6--) {
        for (let var7 = arg0.width - 1; var7 > 0; var7--) {
            const var8 = (var7 + var6 * arg0.width) * 4;
            if (var1[var8 + 3] === 0 && var1[var8 - 4 - 4 * arg0.width + 3] !== 0) {
                var1[var8] = var2;
                var1[var8 + 1] = var3;
                var1[var8 + 2] = var4;
                var1[var8 + 3] = var5;
            }
        }
    }
};

// 831 obf: bootstrap.byn.n
const method_4373 = (arg0: number) => {
    const var1 = arg0 & 65535;
    const var2 = field_4870.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (var2 === null) {
        return null;
    }
    const var3 = RAWDecoder.loadSprite(var2 as Packet);
    const var4 = {
        width: var3.getWidth(),
        height: var3.getHeight(),
        materialRgba: var3.getRGBA(),
        field_1256: var3.method_162(),
        field_1255: field_4865
    };
    (method_4370 as ((arg0: typeof var4, arg1: boolean) => void) & typeof method_4370)(var4, false);
    const var5 = (arg0 >> 17) & 3;
    if (var5 > 0) {
        method_4371(var4, 255);
        if (var5 === 2) {
            method_4371(var4, 0xffffffff);
        }
    }
    const var6 = Math.floor(arg0 / Math.pow(2, 19));
    if (var6 > 0) {
        method_4372(var4, var6);
    }
    return method_4374(var4, arg0);
};

// 831 obf: bootstrap.byn.B
const method_4374 = (
    arg0: {
        // 831 obf: bootstrap.width
        width: number;
        // 831 obf: bootstrap.height
        height: number;
    },
    arg1: number
) => {
    let var1: unknown = null;
    let var2: SpriteAtlasManager | undefined;
    for (let var3 = 0; var3 < field_4872.length && var1 === null; var3++) {
        (var2 as
            | typeof var2
            | {
                  // 831 obf: bootstrap._pvf
                  method_789: (arg0: number) => unknown;

                  // 831 obf: bootstrap._pvw
                  method_794: () => unknown;

                  // 831 obf: bootstrap._sg
                  method_434: (arg0: number) => void;

                  // 831 obf: bootstrap._pvi
                  method_792: () => {
                      field_1326: number;
                      field_1254: number;
                      field_1262: {
                          field_1260: number;
                          field_1261: number;
                          field_1259: number;
                          field_1258: number;
                          field_1256: unknown;
                          field_1255: unknown;
                      };
                      field_1263: { method_799: unknown }[];
                  }[];

                  // 831 obf: bootstrap._pva
                  method_767: () => Texture2D;
              }) = field_4872[var3];
        var1 = var2!.method_790(arg0.width, arg0.height);
    }
    if (var1 === null) {
        const var4 = field_4871++;
        var2 = new SpriteAtlasManager({
            field_936: field_4868,
            field_1252: field_4869,
            id: var4
        });
        (field_4872.push as ((arg0: typeof var2) => number) & typeof field_4872.push)(var2);
        var1 = var2.method_790(arg0.width, arg0.height);
        if (var1 === null) {
            throw new Error('34 ' + arg0.width + '34 ' + arg0.height + '34 ');
        }
    }
    (
        var2!.method_793 as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) &
            ((
                arg0: { x: number; y: number; w: number; field_1253: number; id: number },
                arg1: number,
                arg2: { materialRgba: unknown; field_1255: number; field_1256: unknown }
            ) => void)
    )(var1, arg1, arg0);
    return var2;
};

// 831 obf: bootstrap.byn.t
// 831 obf: bootstrap.byn
export class RGBAImage {
    // 831 obf: bootstrap.byn.e
    static #method_4375(arg0?: {
        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown;
    }): void {
        for (let var1 = 0; var1 < field_4873.length; var1++) {
            const var2 = field_4873[var1].field_1254;
            let var3 = method_4369(var2);
            if (var3 === null) {
                (var3 as SpriteAtlasManager | ReturnType<typeof method_4373> | null) = method_4373(var2);
            }
            if (var3 !== null) {
                for (let var4 = 0; var4 < field_4874.length; var4++) {
                    if (field_4874[var4].method_798() === var2) {
                        (field_4874[var4].method_799 as (arg0: typeof var3) => void)(var3);
                        field_4874.splice(var4, 1);
                        var4--;
                    }
                }
                field_4873.splice(var1, 1);
                var1--;
            }
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.byn._bsp
    static method_800(): number {
        return field_4872.length;
    }

    // 831 obf: bootstrap.byn._bsq
    static method_801(): boolean {
        return field_4878;
    }

    // 831 obf: bootstrap.byn._bsr
    static method_802(arg0: boolean): void {
        field_4878 = arg0;
    }

    // 831 obf: bootstrap.byn._bss
    static method_803(): boolean {
        return field_4879;
    }

    // 831 obf: bootstrap.byn._bst
    static method_804(arg0: boolean): void {
        field_4879 = arg0;
    }

    // 831 obf: bootstrap.byn._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            method_450: (arg0: unknown, arg1: unknown, arg2: boolean, arg3: boolean, arg4: boolean) => Framebuffer;
            bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;
            gl: WebGLRenderingContext;
            method_452: (arg0: number, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 831 obf: bootstrap._bsv
        field_1252: typeof TextureManager;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: number) => unknown };
        // 831 obf: bootstrap._bsx
        field_1325: unknown;
    }): void {
        field_4868 = arg0.field_936;
        field_4869 = arg0.field_1252;
        field_4870 = arg0.js5ResourceProvider;
        method_4367 = arg0.field_1325 as (arg0: unknown, arg1: number) => unknown;
    }

    // 831 obf: bootstrap.byn._bsz
    static method_805(arg0: number): unknown {
        let var1 = method_4369(arg0);
        if (var1 === null) {
            (var1 as SpriteAtlasManager | ReturnType<typeof method_4373> | null) = method_4373(arg0);
        }
        const var2 = method_4367(var1, arg0);
        if (var1 === null) {
            method_4368(
                arg0,
                var2 as {
                    // 831 obf: bootstrap._tqd
                    method_798: () => number;

                    // 831 obf: bootstrap._tqg
                    method_799: (arg0: null) => void;
                }
            );
        }
        return var2;
    }

    // 831 obf: bootstrap.byn._btd
    static method_806(arg0: {
        // 831 obf: bootstrap._tqd
        method_798: () => number;
    }): undefined {
        const var1 = arg0.method_798();
        const var2 = field_4874.indexOf(arg0 as { method_798: () => number; method_799: (arg0: null) => void });
        field_4874.splice(var2, 1);
        for (let var3 = 0; var3 < field_4873.length; var3++) {
            if (field_4873[var3].field_1254 === var1) {
                if (--field_4873[var3].field_1327 === 0) {
                    field_4873.splice(var3, 1);
                }
                return;
            }
        }
    }

    // 831 obf: bootstrap.byn._bti
    static method_807(arg0: ArrayBuffer, arg1: number, arg2: number, arg3: number): unknown {
        const var1 = {
            width: arg1,
            height: arg2,
            materialRgba: arg0,
            field_1256: {
                left: 0,
                field_856: 0,
                top: 0,
                field_857: 0
            },
            field_1255: arg3
        };
        const var2 = -++field_4875;
        const var3 = method_4374(var1, var2);
        return method_4367(var3, var2);
    }

    // 831 obf: bootstrap.byn._btl
    static method_808(arg0: number): {
        method_789: (arg0: number) => boolean;
        method_794: () => unknown;
        method_434: (arg0: number) => void;
        method_792: () => unknown[];
        method_767: () => Texture2D;
    } {
        return field_4872[arg0];
    }

    // 831 obf: bootstrap.byn._btm
    static method_809(arg0: number): unknown {
        return field_4872[arg0].method_794();
    }

    // 831 obf: bootstrap.byn._sg
    static method_434(): void {
        const var1 = Date.now();
        for (let var2 = 0; var2 < field_4872.length; var2++) {
            field_4872[var2].method_434(var1);
        }
        if (var1 - field_4867 > field_4866) {
            field_4867 = var1;
            RGBAImage.#method_4376();
        }
    }

    // 831 obf: bootstrap.byn._iv
    static mainDraw(): void {
        RGBAImage.#method_4375(field_4870);
    }

    // 831 obf: bootstrap.byn._bto
    static method_810(): void {
        field_4867 = Date.now();
        RGBAImage.#method_4376();
    }

    // 831 obf: bootstrap.byn._btp
    static method_811(arg0: unknown): void {
        field_4876.push(arg0);
    }

    // 831 obf: bootstrap.byn._btr
    static method_812(arg0: unknown): void {
        field_4877.push(arg0);
    }

    // 831 obf: bootstrap.byn.A
    static readonly #method_4376 = () => {
        const var1 = true;
        for (let var2 = 0; var2 < field_4877.length; var2++) {
            if ((field_4877[var2] as () => boolean)() === false) {
                return;
            }
        }
        for (let var3 = 0; var3 < field_4876.length; var3++) {
            (field_4876[var3] as () => void)();
        }
        const var4 = field_4872;
        const var5 = new Array<{ materialRgba: Uint8Array; width: number; height: unknown }>(0);
        const var6 = new Array<{
            field_1254: number;
            field_1326: number;
            field_1262: {
                field_1260: number;
                field_1261: number;
                field_1259: number;
                field_1258: number;
                field_1256: unknown;
                field_1255: unknown;
            };
            field_1263: { method_799: (arg0: unknown, arg1: boolean) => void }[];
        }>(0);
        for (let var7 = 0; var7 < var4.length; var7++) {
            const var8 = var4[var7].method_792();
            const var9 = var4[var7].method_767();
            const var10 = field_4868.method_450(var9.getWidth(), var9.getHeight(), false, false, false);
            var10.method_417();
            field_4868.bindOnscreenFramebuffer(var10);
            var10.method_622(var4[var7].method_767());
            field_4868.bindOnscreenFramebuffer(null);
            field_4868.gl.bindFramebuffer(field_4868.gl.FRAMEBUFFER, var10.method_619()!);
            field_4868.gl.framebufferTexture2D(
                field_4868.gl.FRAMEBUFFER,
                field_4868.gl.COLOR_ATTACHMENT0,
                field_4868.gl.TEXTURE_2D,
                var4[var7].method_767().method_442(),
                0
            );
            field_4868.method_452(0, 0, var9.getWidth(), var9.getHeight());
            const var11: Uint8Array = new Uint8Array(var9.getWidth() * var9.getHeight() * 4);
            field_4868.gl.readPixels(0, 0, var9.getWidth(), var9.getHeight(), field_4868.gl.RGBA, field_4868.gl.UNSIGNED_BYTE, var11);
            field_4868.gl.bindFramebuffer(field_4868.gl.FRAMEBUFFER, null);
            var5.push({
                materialRgba: var11,
                width: var9.getWidth(),
                height: var9.getHeight()
            });
            var10.method_418();
            for (let var12 = 0; var12 < var8.length; var12++) {
                var8[var12].field_1326 = var7;
                var6.push(
                    var8[var12] as {
                        field_1254: number;
                        field_1326: number;
                        field_1262: {
                            field_1260: number;
                            field_1261: number;
                            field_1259: number;
                            field_1258: number;
                            field_1256: unknown;
                            field_1255: unknown;
                        };
                        field_1263: { method_799: (arg0: unknown, arg1: boolean) => void }[];
                    }
                );
            }
        }
        var6.sort(
            (
                arg0: {
                    // 831 obf: bootstrap._pvj
                    field_1262: { field_1260: number; field_1261: number };
                },
                arg1: {
                    // 831 obf: bootstrap._pvj
                    field_1262: { field_1260: number; field_1261: number };
                }
            ): number => {
                return (
                    Math.max(arg1.field_1262.field_1260, arg1.field_1262.field_1261) -
                    Math.max(arg0.field_1262.field_1260, arg0.field_1262.field_1261)
                );
            }
        );
        field_4872 = new Array<{
            // 831 obf: bootstrap._pvf
            method_789: (arg0: number) => boolean;

            // 831 obf: bootstrap._pvw
            method_794: () => unknown;

            // 831 obf: bootstrap._sg
            method_434: (arg0: number) => void;

            // 831 obf: bootstrap._pvi
            method_792: () => {
                field_1326: number;
                field_1254: number;
                field_1262: {
                    field_1260: number;
                    field_1261: number;
                    field_1259: number;
                    field_1258: number;
                    field_1256: unknown;
                    field_1255: unknown;
                };
                field_1263: { method_799: unknown }[];
            }[];

            // 831 obf: bootstrap._pva
            method_767: () => Texture2D;
        }>(0);
        field_4871 = 0;
        for (let var13 = 0; var13 < var6.length; var13++) {
            const var14 = var6[var13].field_1254;
            const var15 = var6[var13].field_1326;
            const var16 = var6[var13].field_1262;
            const var17 = var5[var15].materialRgba;
            const var18 = var5[var15].width;
            const var19: Uint8Array = new Uint8Array(var16.field_1260 * var16.field_1261 * 4);
            let var20 = 0;
            for (let var21 = var16.field_1259 + var16.field_1261 - 1; var21 >= var16.field_1259; var21--) {
                for (let var22 = var16.field_1258; var22 < var16.field_1258 + var16.field_1260; var22++) {
                    const var23 = (var21 * var18 + var22) * 4;
                    var19[var20++] = var17[var23];
                    var19[var20++] = var17[var23 + 1];
                    var19[var20++] = var17[var23 + 2];
                    var19[var20++] = var17[var23 + 3];
                }
            }
            const var24 = {
                width: var16.field_1260,
                height: var16.field_1261,
                materialRgba: var19.buffer,
                field_1256: var16.field_1256,
                field_1255: var16.field_1255
            };
            const var25 = method_4374(var24, var14);
            if (var6[var13].field_1263 !== undefined) {
                for (let var26 = 0; var26 < var6[var13].field_1263.length; var26++) {
                    var6[var13].field_1263[var26].method_799(var25, true);
                }
            }
        }
    };
}
