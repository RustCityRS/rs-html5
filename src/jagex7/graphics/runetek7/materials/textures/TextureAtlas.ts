import type { Packet } from '../../../../bytepacking/Packet';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import { ClientPlatform } from '../../../../constants/ClientPlatform';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { AlphaMode } from '../../constants/AlphaMode';
import { TextureAtlasSettings } from './TextureAtlasSettings';

// 822 obf: bootstrap.bxb
export interface TextureAtlas {
    // 822 obf: bootstrap.bxb._jsq
    method_181: () => number;

    // 822 obf: bootstrap.bxb._jsr
    method_182: () => number | undefined;

    // 822 obf: bootstrap.bxb._bfm
    getID: () => number;

    // 822 obf: bootstrap.bxb._eks
    method_166: () => boolean;

    // 822 obf: bootstrap.bxb._jst
    createSubTextureAtlas: (arg0?: { textureId: number }[]) => {
        id: number;
        floatTexels: boolean;
        slotMetaDatas: Int32Array;
        texturesReferences: unknown;
    };

    // 822 obf: bootstrap.bxb._jsx
    serializeTextureReferences: (
        arg0: {
            // 822 obf: bootstrap._giy
            method_118: (arg0: number) => void;

            // 822 obf: bootstrap._giw
            method_119: (arg0: number) => void;

            // 822 obf: bootstrap._izp
            getPos: () => number;

            // 822 obf: bootstrap._izn
            setPos: (arg0: number) => void;

            // 822 obf: bootstrap._izy
            method_120: (arg0: number) => void;
        },
        arg1?: { textureId: number }[]
    ) => void;

    // 822 obf: bootstrap.bxb._jsy
    method_183: (arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[], arg1: unknown) => unknown;

    // 822 obf: bootstrap.bxb._jta
    method_184: (arg0: number) => number;

    // 822 obf: bootstrap.bxb._bpp
    method_185: (arg0: number) => number;

    // 822 obf: bootstrap.bxb._jtc
    method_186: (arg0: { textureId: number }[]) => void;

    // 822 obf: bootstrap.bxb._jte
    method_187: (arg0: { textureId: number }[]) => void;

    // 822 obf: bootstrap.bxb._jtg
    method_188: (arg0: { textureId: number }[]) => boolean;

    // 822 obf: bootstrap.bxb._jti
    method_189: (arg0: { textureId: number }[]) => boolean;

    // 822 obf: bootstrap.bxb._jtj
    isTextureAtlasUsed: () => boolean;

    // 822 obf: bootstrap.bxb._jtk
    method_190: (arg0: { textureId: unknown; textureSize: unknown; method_112: boolean; alphaMode: number }[]) => boolean;

    // 822 obf: bootstrap.bxb._pj
    service: () => void;

    // 822 obf: bootstrap.bxb._jtm
    method_191: (arg0: unknown) => void;

    // 822 obf: bootstrap.bxb._jto
    method_192: () => void;

    // 822 obf: bootstrap.bxb._exr
    method_165: () => unknown;

    // 822 obf: bootstrap.bxb._jk
    method_150: () => void;
}

// 822 obf: bootstrap.bxb.n
type TextureAtlasNInstance = TextureAtlasNInstanceImpl;

// 822 obf: bootstrap.bxb.t
const field_4393 = 3;
// 822 obf: bootstrap.bxb.b
const field_4394 = 0;
// 822 obf: bootstrap.bxb.q
const field_4395 = 1;
// 822 obf: bootstrap.bxb.m
const field_4396 = 2;
// 822 obf: bootstrap.bxb.i
const field_4397 = -1;
// 822 obf: bootstrap.bxb.c
const field_4398 = -2;
// 822 obf: bootstrap.bxb.s
const field_4399 = new Array<unknown>(5);
// 822 obf: bootstrap.bxb.d
const field_4400 = new Array<unknown>(5);
// 822 obf: bootstrap.bxb.h
let field_4401: Framebuffer | undefined;
// 822 obf: bootstrap.bxb.r
let field_4402: Framebuffer | undefined;
// 822 obf: bootstrap.bxb.k
let field_4403: boolean | undefined = undefined;

// 822 obf: bootstrap.bxb.g
const method_4065 = () => {
    if (field_4403 === undefined) {
        field_4403 = ClientPlatform.method_39();
    }
    return field_4403;
};
// 822 obf: bootstrap.bxb.j
const field_4404 = new Array<Uint8Array | Float32Array>(5);
// 822 obf: bootstrap.bxb.o
const field_4405 = new Array<Uint8Array | Float32Array>(5);

// 822 obf: bootstrap.bxb.e
const method_4066 = (arg0: number, arg1: unknown) => {
    const var1 = arg0 / TextureAtlasSettings.field_208;
    if (!arg1) {
        if (field_4404[var1] !== undefined) {
            return field_4404[var1];
        } else {
            const var2: Uint8Array | Float32Array = new Uint8Array(arg0 * arg0 * 4);
            field_4404[var1] = var2;
            return var2;
        }
    } else if (field_4405[var1] !== undefined) {
        return field_4405[var1];
    } else {
        const var3: Uint8Array | Float32Array = new Float32Array(arg0 * arg0 * 4);
        field_4405[var1] = var3;
        return var3;
    }
};
// 822 obf: bootstrap.bxb.n
class TextureAtlasNInstanceImpl {
    // 822 obf: bootstrap.bxb.n._jsk
    readonly atlasX: number | undefined;
    // 822 obf: bootstrap.bxb.n._jsm
    readonly atlasY: number | undefined;
    // 822 obf: bootstrap.bxb.n._box
    textureSize: unknown;
    // 822 obf: bootstrap.bxb.n._jsn
    referencers: number;
    // 822 obf: bootstrap.bxb.n._jso
    provisional: boolean;

    // 822 obf: bootstrap.bxb.n.<init>
    constructor(arg0: number | undefined, arg1: number | undefined, arg2: unknown, arg3?: Packet) {
        if (arg3 !== undefined) {
            this.atlasX = arg3.method_116();
            this.atlasY = arg3.method_116();
            this.textureSize = arg3.method_116();
            this.referencers = 0;
            this.provisional = arg3.g1() === 1;
        } else {
            this.atlasX = arg0;
            this.atlasY = arg1;
            this.textureSize = arg2;
            this.referencers = 0;
            this.provisional = true;
        }
    }

    // 822 obf: bootstrap.bxb.n._gay
    method_117(arg0: {
        // 822 obf: bootstrap._giy
        method_118: (arg0: number | undefined) => void;

        // 822 obf: bootstrap._giw
        method_119: (arg0: number) => void;
    }): void {
        arg0.method_118(this.atlasX);
        arg0.method_118(this.atlasY);
        arg0.method_118(this.textureSize as number | undefined);
        arg0.method_119(this.provisional ? 1 : 0);
    }

    // 822 obf: bootstrap.bxb.n._jou
    clone(): {
        atlasX: number | undefined;
        atlasY: number | undefined;
        textureSize: unknown;
        referencers: number;
        provisional: boolean;
    } {
        return {
            atlasX: this.atlasX,
            atlasY: this.atlasY,
            textureSize: this.textureSize,
            referencers: this.referencers,
            provisional: this.provisional
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bxb.a
// 822 obf: bootstrap.bxb
export const TextureAtlas = (arg0: {
    // 822 obf: bootstrap._bi
    field_236: {
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { method_174: (arg0: Texture2D) => void } | null) => void;
        method_175: (
            arg0: Texture2D,
            arg1: { method_174: (arg0: Texture2D) => void },
            arg2: boolean,
            arg3: number,
            arg4: undefined,
            arg5: undefined
        ) => void;
        method_176: () => void;
        method_177: () => void;
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        enableScissorTest: () => void;
        gl: WebGLRenderingContext;
        method_179: () => void;
        method_158: () => boolean;
    };
    // 822 obf: bootstrap._bsb
    field_241: { method_180: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number } };
    // 822 obf: bootstrap.id
    id?: number;
    // 822 obf: bootstrap._ekm
    floatTexels?: boolean;
    // 822 obf: bootstrap._qak
    subTextureAtlas: { id: number; floatTexels: boolean; slotMetaDatas: Int32Array; texturesReferences: unknown };
    // 822 obf: bootstrap._qam
    serialisedAtlas?: Packet;
}) => {
    let method_7577: (arg0: unknown, arg1: unknown) => { atlasX: number; atlasY: number } | null;
    let method_7578: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._jsm
            atlasY: number;
            // 822 obf: bootstrap._jsk
            atlasX: number;
        } | null
    ) => void;
    let method_7584: (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 822 obf: bootstrap._jsm
            atlasY: number;
            // 822 obf: bootstrap._jsk
            atlasX: number;
        } | null
    ) => void;

    let var4: {
        // 822 obf: bootstrap._mei
        method_173: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => Framebuffer;

        // 822 obf: bootstrap._meo
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

        // 822 obf: bootstrap._mek
        method_175: (arg0: Texture2D, arg1: Framebuffer, arg2: boolean, arg3: number, arg4: undefined, arg5: undefined) => void;

        // 822 obf: bootstrap._mdp
        method_176: () => void;

        // 822 obf: bootstrap._mdr
        method_177: () => void;

        // 822 obf: bootstrap._mdk
        method_178: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 822 obf: bootstrap.enableScissorTest
        enableScissorTest: () => void;
        // 822 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 822 obf: bootstrap._mds
        method_179: () => void;

        // 822 obf: bootstrap._mao
        method_158: () => unknown;
    };
    let var5: {
        // 822 obf: bootstrap._pnt
        method_180: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number };
    };
    let var6: number;

    let var7: number;
    let var8!: number;

    let var9: number;

    let var10 = false;

    let var11: Int32Array | undefined;
    let var12: Record<number, TextureAtlasNInstance> = {};
    const var13: Record<number, boolean> = {};
    let var14 = false;
    let var15: Texture2D;
    let var16: Texture2D;
    let var17 = 0;
    const var18: number[] = [];
    let var19 = false;
    let var20 = 0;

    const method_7575 = (arg0: number) => {
        const var1 = var12[arg0];
        if (var1 === undefined) {
            return 0;
        } else {
            return (var1.atlasY! + 1) * var6 + var1.atlasX! + 1;
        }
    };

    method_7577 = (arg0: unknown, arg1: unknown) => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.field_207) / TextureAtlasSettings.field_208 + 2;
        for (let var2 = 0; var2 < var6; var2++) {
            slotFind: for (let var3 = 0; var3 < var6; var3++) {
                if (var11![(var2 * var6 + var3) * field_4393 + field_4394] === field_4398) {
                    if (var3 + var1 > var6) {
                        continue slotFind;
                    }
                    if (var2 + var1 > var6) {
                        continue slotFind;
                    }
                    for (let var4 = var2; var4 < var2 + var1; var4++) {
                        for (let var5 = var3; var5 < var3 + var1; var5++) {
                            if (var11![(var4 * var6 + var5) * field_4393 + field_4394] !== field_4398) {
                                continue slotFind;
                            }
                        }
                    }
                    return {
                        atlasX: var3,
                        atlasY: var2
                    };
                }
            }
        }
        return null;
    };

    method_7578 = (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._jsm
            atlasY: number;
            // 822 obf: bootstrap._jsk
            atlasX: number;
        } | null
    ): void => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.field_207) / TextureAtlasSettings.field_208 + 2;
        for (let var2 = arg2!.atlasY; var2 < arg2!.atlasY + var1; var2++) {
            for (let var3 = arg2!.atlasX; var3 < arg2!.atlasX + var1; var3++) {
                const var4 = (var2 * var6 + var3) * field_4393;
                var11![var4 + field_4394] = arg0 as number;
                var11![var4 + field_4395] = arg1 as number;
                var11![var4 + field_4396] = 1;
            }
        }
        var12[arg0 as number] = new TextureAtlasNInstanceImpl(arg2!.atlasX, arg2!.atlasY, arg1);
    };

    const method_7579 = () => {
        let var1: Framebuffer;
        if (var10) {
            if (field_4402 === undefined) {
                field_4402 = var4.method_173(var8, var8, false, false, true, true);
            }
            var1 = field_4402;
        } else {
            if (field_4401 === undefined) {
                field_4401 = var4.method_173(var8, var8, false, false, false, true);
            }
            var1 = field_4401;
        }
        return var1;
    };

    const method_7580 = () => {
        if (!method_4065() || var20 === 0) {
            return;
        }
        const var1 = method_7579();
        if (!var19) {
            var4.bindOnscreenFramebuffer(var1);
        }
        var1.method_174(var15);
        if (!var19) {
            var4.bindOnscreenFramebuffer(null);
        }
        var4.method_175(var16, var1, false, 1, undefined, undefined);
        var4.bindOnscreenFramebuffer(null);
        var20 = 0;
    };

    const method_7581 = (): void => {
        if (!var19) {
            const var1 = method_7579();
            var4.bindOnscreenFramebuffer(var1);
            var1.method_174(var16);
            var4.method_176();
            var19 = true;
        }
    };

    const method_7582 = (): void => {
        if (var19) {
            var4.bindOnscreenFramebuffer(null);
            var4.method_177();
            var19 = false;
        }
    };

    const method_7583 = (
        arg0: number | undefined,
        arg1: number | undefined,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void => {
        var4.method_178(arg0! * TextureAtlasSettings.field_208, var8 - arg1! * TextureAtlasSettings.field_208 - arg2, arg2, arg2);
        var4.enableScissorTest();
        var4.gl.clearColor(arg3, arg4, arg5, arg6);
        var4.gl.clear(var4.gl.COLOR_BUFFER_BIT);
        var4.method_179();
    };

    method_7584 = (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 822 obf: bootstrap._jsm
            atlasY: number;
            // 822 obf: bootstrap._jsk
            atlasX: number;
        } | null
    ): void => {
        const var1 = (arg1 as number) * TextureAtlasSettings.field_207;
        const var2 = var1 / TextureAtlasSettings.field_208 + 2;
        const var3 = var1 + TextureAtlasSettings.field_208 * 2;
        for (let var4 = arg4!.atlasY; var4 < arg4!.atlasY + var2; var4++) {
            for (let var5_2 = arg4!.atlasX; var5_2 < arg4!.atlasX + var2; var5_2++) {
                var11![(var4 * var6 + var5_2) * field_4393 + field_4396] = 0;
            }
        }
        var12[arg0 as number].provisional = false;
        const var6_2 = var5.method_180(arg0, arg1, var10);
        if (var6_2 !== null) {
            let var7 = method_7587(var6_2.getData(), arg1, arg1, var10);
            var7 = method_7588(var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var1, var1, var10);
            method_7586(
                arg4!.atlasX * TextureAtlasSettings.field_208,
                arg4!.atlasY * TextureAtlasSettings.field_208,
                var3,
                var3,
                false,
                var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
            );
        } else {
            if (arg2 && arg3 !== AlphaMode.field_57) {
                method_7581();
                method_7583(arg4!.atlasX, arg4!.atlasY, var3, 1, 1, 1, 0);
                method_7582();
            }
            var13[arg0 as number] = true;
            var14 = true;
        }
    };

    const method_7585 = (arg0: number): void => {
        const var1 = var12[arg0];
        const var2 = (var1.textureSize as number) * TextureAtlasSettings.field_207 + TextureAtlasSettings.field_208 * 2;
        method_7583(var1.atlasX, var1.atlasY, var2, 1, 1, 1, 1);
        delete var12[arg0];
        const var3 = ((var1.textureSize as number) * TextureAtlasSettings.field_207) / TextureAtlasSettings.field_208 + 2;
        for (let var4 = var1.atlasY; var4! < var1.atlasY! + var3; var4!++) {
            for (let var5 = var1.atlasX; var5! < var1.atlasX! + var3; var5!++) {
                const var6_2 = (var4! * var6 + var5!) * field_4393;
                var11![var6_2 + field_4394] = field_4398;
                var11![var6_2 + field_4396] = 0;
            }
        }
        delete var13[arg0];
    };

    const method_7586 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: Float32Array | Uint8Array): void => {
        var20++;
        var16.method_170(arg0, arg1, arg2, arg3, arg4, arg5);
    };

    const method_7587 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: unknown, arg2: unknown, arg3: boolean) => {
        if (TextureAtlasSettings.field_207 === 1) {
            return arg0;
        }
        const var1 = (arg1 as number) * TextureAtlasSettings.field_207;
        const var2 = (arg2 as number) * TextureAtlasSettings.field_207;
        let var3: Float32Array | Uint8Array;
        let var4: Float32Array | Uint8Array;
        if (arg3) {
            var4 = new (Float32Array as (new (arg0_2: typeof arg0) => Float32Array<ArrayBuffer>) & typeof Float32Array)(arg0);
            var3 = new Float32Array(var1 * var2 * 4);
        } else {
            var4 = new (Uint8Array as (new (arg0_2: typeof arg0) => Uint8Array<ArrayBuffer>) & typeof Uint8Array)(arg0);
            var3 = new Uint8Array(var1 * var2 * 4);
        }
        for (let var5 = 0; var5 < var2; var5++) {
            for (let var6 = 0; var6 < var1; var6++) {
                const var7 = (var5 / (var2 - 1)) * ((arg2 as number) - 1);
                const var8 = (var6 / (var1 - 1)) * ((arg1 as number) - 1);
                const var9 = (Math.floor(var7) * (arg1 as number) + Math.floor(var8)) * 4;
                const var10 = (var5 * var1 + var6) * 4;
                for (let var11 = 0; var11 < 4; var11++) {
                    var3[var10 + var11] = var4[var9 + var11];
                }
            }
        }
        return var3;
    };

    const method_7588 = (arg0: Float32Array | Uint8Array, arg1: number, arg2: number, arg3: boolean) => {
        const var1 = TextureAtlasSettings.field_208;
        const var2 = arg1 + var1 * 2;
        const var3 = arg2 + var1 * 2;
        let var4: Float32Array | Uint8Array;
        let var5: Float32Array | Uint8Array;
        if (arg3) {
            var4 = new Float32Array(arg0);
            var5 = new Float32Array(var2 * var3 * 4);
        } else {
            var4 = new Uint8Array(arg0);
            var5 = new Uint8Array(var2 * var3 * 4);
        }
        for (let var6 = 0; var6 < arg2; var6++) {
            for (let var7 = 0; var7 < arg1; var7++) {
                const var8 = var6 * arg1 + var7;
                const var9 = (var6 + var1) * var2 + (var7 + var1);
                for (let var10 = 0; var10 < 4; var10++) {
                    var5[var9 * 4 + var10] = var4[var8 * 4 + var10];
                }
            }
        }
        const var11 = var2 * var1 + var1;
        const var12 = var11 + (arg2 - 1) * var2;
        const var13 = var11;
        const var14 = var11 + arg1 - 1;
        for (let var15 = 0; var15 < var1; var15++) {
            for (let var16 = 0; var16 < arg1; var16++) {
                const var17 = var11 - (var15 + 1) * var2 + var16;
                const var18 = var12 - var15 * var2 + var16;
                for (let var19 = 0; var19 < 4; var19++) {
                    var5[var17 * 4 + var19] = var5[var18 * 4 + var19];
                }
                const var20 = var12 + (var15 + 1) * var2 + var16;
                const var21 = var11 + var15 * var2 + var16;
                for (let var22 = 0; var22 < 4; var22++) {
                    var5[var20 * 4 + var22] = var5[var21 * 4 + var22];
                }
            }
            for (let var23 = 0; var23 < arg2; var23++) {
                const var24 = var13 - (var15 + 1) + var23 * var2;
                const var25 = var14 - var15 + var23 * var2;
                for (let var26 = 0; var26 < 4; var26++) {
                    var5[var24 * 4 + var26] = var5[var25 * 4 + var26];
                }
                const var27 = var14 + (var15 + 1) + var23 * var2;
                const var28 = var13 + var15 + var23 * var2;
                for (let var29 = 0; var29 < 4; var29++) {
                    var5[var27 * 4 + var29] = var5[var28 * 4 + var29];
                }
            }
        }
        const var30 = var11;
        const var31 = var30 + arg2 - (var1 + 1);
        const var32 = var30 + (arg2 - var1) * var2;
        const var33 = var32 + arg2 - (var1 + 1);
        for (let var34 = 0; var34 < var1; var34++) {
            for (let var35 = 0; var35 < var1; var35++) {
                for (let var36 = 0; var36 < 4; var36++) {
                    var5[(var34 * var2 + var35) * 4 + var36] = var5[(var33 + var34 * var2 + var35) * 4 + var36];
                    var5[((var34 + 1) * var2 - var1 + var35) * 4 + var36] = var5[(var32 + var34 * var2 + var35) * 4 + var36];
                    var5[(var2 * (var3 - var1 + var34) + var35) * 4 + var36] = var5[(var31 + var34 * var2 + var35) * 4 + var36];
                    var5[(var2 * (var3 - var1 + var34 + 1) - var1 + var35) * 4 + var36] = var5[(var30 + var34 * var2 + var35) * 4 + var36];
                }
            }
        }
        return var5;
    };

    const method_7589 = (): void => {};

    const var21: TextureAtlas = {
        // 822 obf: bootstrap.bxb._jsq
        method_181(): number {
            return var6;
        },

        // 822 obf: bootstrap.bxb._jsr
        method_182(): number | undefined {
            return var8;
        },

        // 822 obf: bootstrap.bxb._bfm
        getID(): number {
            return var9;
        },

        // 822 obf: bootstrap.bxb._eks
        method_166(): boolean {
            return var10;
        },

        // 822 obf: bootstrap.bxb._jst
        createSubTextureAtlas(arg0?: { textureId: number }[]) {
            const var1 = {
                id: var9,
                floatTexels: var10
            } as {
                // 822 obf: bootstrap.id
                id: number;
                // 822 obf: bootstrap._ekm
                floatTexels: boolean;
                // 822 obf: bootstrap._jsu
                slotMetaDatas: Int32Array;
                // 822 obf: bootstrap._jsv
                texturesReferences: unknown;
            };
            if (arg0 === undefined) {
                var1.slotMetaDatas = var11!;
                var1.texturesReferences = var12;
            } else {
                const var2: Record<number, unknown> = {};
                for (let var3 = 0; var3 < arg0.length; var3++) {
                    const var4 = var12[arg0[var3].textureId];
                    var2[arg0[var3].textureId] = var4.clone();
                }
                if (var12[-1] !== undefined) {
                    var2[-1] = var12[-1].clone();
                }
                var1.texturesReferences = var2;
            }
            return var1;
        },

        // 822 obf: bootstrap.bxb._jsx
        serializeTextureReferences(arg0, arg1?: { textureId: number }[]): void {
            arg0.method_118(var9);
            arg0.method_119(var10 ? 1 : 0);
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 8);
            let var2 = 0;
            let var3 = 0;
            if (arg1 === undefined) {
                for (let var4 = 0; var4 < var7; var4++) {
                    const var5 = var4 * field_4393;
                    if (var11![var5 + field_4394] !== field_4398) {
                        arg0.method_120(var4);
                        arg0.method_120(var11![var5 + field_4394]);
                        arg0.method_118(var11![var5 + field_4395]);
                        arg0.method_119(var11![var5 + field_4396]);
                        var2++;
                    }
                }
                for (const var6 in var12) {
                    (arg0.method_120 as ((arg0: string) => void) & typeof arg0.method_120)(var6);
                    (var12[var6].method_117 as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
            } else {
                for (let var7_2 = 0; var7_2 < arg1.length; var7_2++) {
                    arg0.method_120(arg1[var7_2].textureId);
                    (var12[arg1[var7_2].textureId].method_117 as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
                arg0.method_120(-1);
                (var12[-1].method_117 as (arg0_2: typeof arg0) => void)(arg0);
                var3++;
            }
            const var8 = arg0.getPos();
            arg0.setPos(var1);
            arg0.method_120(var2);
            arg0.method_120(var3);
            arg0.setPos(var8);
        },

        // 822 obf: bootstrap.bxb._jsy
        method_183(arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[], arg1: unknown) {
            if (arg1) {
                const var1: Record<number, number> = {};
                for (let var2 = 0; var2 < arg0.length; var2++) {
                    const var3 = method_7575(arg0[var2].textureId);
                    var1[arg0[var2].atlasSlotID] = var3;
                    arg0[var2].setAtlasSlotID(var3);
                }
                return var1;
            } else {
                for (let var4 = 0; var4 < arg0.length; var4++) {
                    arg0[var4].setAtlasSlotID(method_7575(arg0[var4].textureId));
                }
            }
        },
        method_184: method_7575,

        // 822 obf: bootstrap.bxb._bpp
        method_185(arg0: number) {
            const var1 = var12[arg0];
            if (var1 === undefined) {
                return 64;
            } else {
                return (var1.textureSize as number) * TextureAtlasSettings.field_207;
            }
        },

        // 822 obf: bootstrap.bxb._jtc
        method_186(arg0: { textureId: number }[]): void {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                const var2 = arg0[var1].textureId;
                if (var2 !== -1) {
                    if (var12[var2] === undefined) {
                    }
                    var12[var2].referencers++;
                }
            }
        },

        // 822 obf: bootstrap.bxb._jte
        method_187(arg0: { textureId: number }[]): void {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                const var2 = arg0[var1].textureId;
                if (var2 !== -1) {
                    const var3 = var12[var2];
                    var3.referencers--;
                    if (var3.referencers < 1) {
                        var18.push(var2);
                    }
                }
            }
        },

        // 822 obf: bootstrap.bxb._jtg
        method_188(arg0: { textureId: number }[]): boolean {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (var12[arg0[var1].textureId] === undefined) {
                    return false;
                }
            }
            return true;
        },

        // 822 obf: bootstrap.bxb._jti
        method_189(arg0: { textureId: number }[]): boolean {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (var12[arg0[var1].textureId] === undefined) {
                    return false;
                }
                if (var13[arg0[var1].textureId] === true) {
                    return false;
                }
            }
            return true;
        },

        // 822 obf: bootstrap.bxb._jtj
        isTextureAtlasUsed(): boolean {
            for (let var1 = 0; var1 < var7; var1++) {
                const var2 = var11![var1 * field_4393 + field_4394];
                if (var2 !== field_4398 && var12[var2].referencers > 0) {
                    return true;
                }
            }
            return false;
        },

        method_190(arg0: { textureId: unknown; textureSize: unknown; method_112: boolean; alphaMode: number }[]): boolean {
            const var1_2 = new Array<{ atlasY: number; atlasX: number } | null>(arg0.length);
            for (let var2_2 = 0; var2_2 < arg0.length; var2_2++) {
                let var3_2: unknown = arg0[var2_2].textureId;
                const var4 = arg0[var2_2].textureSize;
                if (var12[var3_2 as number] === undefined) {
                    var1_2[var2_2] = method_7577(var3_2, var4);
                    if (var1_2[var2_2] === null) {
                        for (let var5 = 0; var5 < var6; var5++) {
                            for (let var6_2 = 0; var6_2 < var6; var6_2++) {
                                const var7 = (var5 * var6 + var6_2) * field_4393;
                                if (var11![var7 + field_4394] !== field_4398 && var11![var7 + field_4396] === 1) {
                                    var11![var7 + field_4394] = field_4398;
                                    var11![var7 + field_4396] = 0;
                                }
                            }
                        }
                        for (var3_2 in var12) {
                            if (var12[var3_2].provisional) {
                                delete var12[var3_2];
                            }
                        }
                        return false;
                    } else {
                        method_7578(var3_2, var4, var1_2[var2_2]);
                    }
                }
            }
            for (let var8 = 0; var8 < arg0.length; var8++) {
                const var9: unknown = arg0[var8].textureId;
                if (var12[var9 as number].provisional) {
                    method_7584(var9, arg0[var8].textureSize, arg0[var8].method_112, arg0[var8].alphaMode, var1_2[var8]);
                }
            }
            return true;
        },

        service(): void {
            if (var14) {
                let var1 = true;
                for (const var2 in var13) {
                    const var3 = parseInt(var2);
                    const var4 = var5.method_180(var3, var12[var3].textureSize, var10);
                    if (var4 !== null) {
                        const var5_2 = var12[var3];
                        const var6 = (var5_2.textureSize as number) * TextureAtlasSettings.field_207;
                        const var7 = var6 + TextureAtlasSettings.field_208 * 2;
                        let var8 = method_7587(var4.getData(), var5_2.textureSize, var5_2.textureSize, var10);
                        var8 = method_7588(var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var6, var6, var10);
                        method_7586(
                            var5_2.atlasX! * TextureAtlasSettings.field_208,
                            var5_2.atlasY! * TextureAtlasSettings.field_208,
                            var7,
                            var7,
                            false,
                            var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
                        );
                        delete var13[var3];
                    } else {
                        var1 = false;
                    }
                }
                if (var1) {
                    var14 = false;
                }
            }
            if (var15.method_167() && var17 < Date.now() - 1e3) {
                var15.method_171();
                var17 = Date.now();
            }
            if (var18.length > 0) {
                for (let var9 = 0; var9 < var18.length; var9++) {
                    const var10_2 = var18[var9];
                    if (var12[var10_2] === undefined || var12[var10_2].referencers > 0) {
                        continue;
                    }
                    method_7581();
                    method_7585(var10_2);
                }
                method_7582();
                var18.length = 0;
            }
            method_7580();
        },

        method_191(arg0: unknown): void {
            console.log('Texture atlas entries for atlas ' + arg0 + ':');
            for (const var1 in var12) {
                const var2 = var12[var1];
                console.log(
                    var1 +
                        ' === x ' +
                        var2.atlasX +
                        ', y ' +
                        var2.atlasY +
                        ', size ' +
                        (var2.textureSize as number) * TextureAtlasSettings.field_207 +
                        ' (source ' +
                        var2.textureSize +
                        '), referencers ' +
                        var2.referencers +
                        ', provisional ' +
                        var2.provisional
                );
            }
        },

        method_192(): void {
            var16.method_172(true);
        },

        method_165: () => var15.method_165(),

        method_150(): void {
            var15.method_156();
        }
    };

    const method_7594 = (): void => {
        if (var10) {
            var6 = TextureAtlasSettings.field_210;
        } else {
            var6 = TextureAtlasSettings.field_209;
        }
        var7 = var6 * var6;
        var8 = var6 * TextureAtlasSettings.field_208;
        const var1 = Math.ceil(Math.log(var8) / Math.log(2));
        var8 = Math.pow(2, var1);
        if (var11 === undefined) {
            var11 = new Int32Array(var7 * field_4393);
            for (let var2 = 0; var2 < var7; var2++) {
                var11[var2 * field_4393 + field_4394] = field_4398;
            }
        }
        for (let var3 = 0; var3 < 3; var3++) {
            for (let var4 = 0; var4 < 3; var4++) {
                const var5 = (var3 * var6 + var4) * field_4393;
                var11[var5 + field_4394] = field_4397;
                var11[var5 + field_4395] = TextureAtlasSettings.field_208;
                var11[var5 + field_4396] = 0;
            }
        }
        var12[-1] = new TextureAtlasNInstanceImpl(1, 1, TextureAtlasSettings.field_208);
        var12[-1].provisional = false;
    };
    if (arg0.field_236 !== undefined && arg0.field_241 !== undefined && arg0.id !== undefined) {
        var4 = arg0.field_236;
        var5 = arg0.field_241;
        var9 = arg0.id;
        if (arg0.floatTexels !== undefined) {
            var10 = arg0.floatTexels;
        }
        if (var10 && !var4.method_158()) {
            throw new Error('1064 ');
        }
        method_7594();
        let var39: Float32Array | Uint32Array;
        if (var10) {
            var39 = new Float32Array(var8 * var8 * 4);
        } else {
            var39 = new Uint32Array(var8 * var8);
        }
        const var40 = var8 * var8;
        if (var10) {
            for (let var41 = 0; var41 < var40; var41++) {
                var39[var41 * 4 + 0] = 1;
                var39[var41 * 4 + 1] = 1;
                var39[var41 * 4 + 2] = 1;
                var39[var41 * 4 + 3] = 1;
            }
        } else {
            for (let var42 = 0; var42 < var40; var42++) {
                var39[var42] = 0xffffffff;
            }
        }
        var15 = new (
            Texture2D as (new (
                arg0: typeof var4,
                arg1: typeof var8,
                arg2: typeof var8,
                arg3: ArrayBufferLike,
                arg4: boolean,
                arg5: boolean,
                arg6: boolean,
                arg7: boolean
            ) => Texture2D) &
                typeof Texture2D
        )(var4, var8, var8, var39.buffer, true, true, false, var10);
        var15.method_155();
        var15.method_169();
        if (method_4065()) {
            var16 = new (
                Texture2D as (new (
                    arg0: typeof var4,
                    arg1: typeof var8,
                    arg2: typeof var8,
                    arg3: ArrayBufferLike,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: boolean,
                    arg7: boolean
                ) => Texture2D) &
                    typeof Texture2D
            )(var4, var8, var8, var39.buffer, true, true, false, var10);
            var16.method_155();
            var16.method_169();
        } else {
            var16 = var15;
            var16.method_155();
        }
    } else if (arg0.subTextureAtlas !== undefined) {
        var9 = arg0.subTextureAtlas.id;
        var10 = arg0.subTextureAtlas.floatTexels;
        if (arg0.subTextureAtlas.slotMetaDatas !== undefined) {
            var11 = arg0.subTextureAtlas.slotMetaDatas;
        }
        var12 = arg0.subTextureAtlas.texturesReferences as Record<number, TextureAtlasNInstance>;
        method_7594();
    } else if (arg0.serialisedAtlas !== undefined) {
        var9 = arg0.serialisedAtlas.method_116();
        var10 = arg0.serialisedAtlas.g1() === 1;
        method_7594();
        const var43 = arg0.serialisedAtlas.g4();
        const var44 = arg0.serialisedAtlas.g4();
        for (let index = 0; index < var43; index++) {
            const var45 = arg0.serialisedAtlas.g4();
            var11![var45 * field_4393 + field_4394] = arg0.serialisedAtlas.g4s();
            var11![var45 * field_4393 + field_4395] = arg0.serialisedAtlas.method_116();
            var11![var45 * field_4393 + field_4396] = arg0.serialisedAtlas.g1();
        }
        for (let var46 = 0; var46 < var44; var46++) {
            const var47 = arg0.serialisedAtlas.g4s();
            var12[var47] = new TextureAtlasNInstanceImpl(undefined, undefined, undefined, arg0.serialisedAtlas);
        }
    } else {
        throw new Error('1065 ');
    }

    return var21;
};
