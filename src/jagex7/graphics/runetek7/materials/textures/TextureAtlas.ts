import type { Packet } from '../../../../bytepacking/Packet';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { class_91 } from '../../../../unidentified/class_91';
import { AlphaMode } from '../../constants/AlphaMode';
import { TextureAtlasSettings } from './TextureAtlasSettings';

// 780 obf: bootstrap.buj
export interface TextureAtlas {
    // 780 obf: bootstrap.buj._jlj
    method_751: () => number;

    // 780 obf: bootstrap.buj._jll
    method_752: () => number | undefined;

    // 780 obf: bootstrap.buj._bfj
    getID: () => number;

    // 780 obf: bootstrap.buj._egc
    method_614: () => boolean;

    // 780 obf: bootstrap.buj._jlm
    createSubTextureAtlas: (arg0?: { textureId: number }[]) => {
        id: number;
        floatTexels: boolean;
        slotMetaDatas: Int32Array;
        texturesReferences: unknown;
    };

    // 780 obf: bootstrap.buj._jlq
    serializeTextureReferences: (
        arg0: {
            // 780 obf: bootstrap._gcf
            method_288: (arg0: number) => void;

            // 780 obf: bootstrap._gcd
            method_286: (arg0: number) => void;

            // 780 obf: bootstrap._isj
            getPos: () => number;

            // 780 obf: bootstrap._isi
            setPos: (arg0: number) => void;

            // 780 obf: bootstrap._isr
            method_290: (arg0: number) => void;
        },
        arg1?: { textureId: number }[]
    ) => void;

    // 780 obf: bootstrap.buj._jls
    method_753: (arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[], arg1: unknown) => unknown;

    // 780 obf: bootstrap.buj._jlt
    method_754: (arg0: number) => number;

    // 780 obf: bootstrap.buj._bpn
    method_755: (arg0: number) => number;

    // 780 obf: bootstrap.buj._jlv
    method_756: (arg0: { textureId: number }[]) => void;

    // 780 obf: bootstrap.buj._jlw
    method_757: (arg0: { textureId: number }[]) => void;

    // 780 obf: bootstrap.buj._jlx
    method_758: (arg0: { textureId: number }[]) => boolean;

    // 780 obf: bootstrap.buj._jlz
    method_759: (arg0: { textureId: number }[]) => boolean;

    // 780 obf: bootstrap.buj._jma
    isTextureAtlasUsed: () => boolean;

    // 780 obf: bootstrap.buj._jmc
    method_760: (arg0: { textureId: unknown; textureSize: unknown; method_761: boolean; alphaMode: number }[]) => boolean;

    // 780 obf: bootstrap.buj._oy
    method_452: () => void;

    // 780 obf: bootstrap.buj._jme
    method_762: (arg0: unknown) => void;

    // 780 obf: bootstrap.buj._jmg
    method_763: () => void;

    // 780 obf: bootstrap.buj._esu
    method_573: () => unknown;

    // 780 obf: bootstrap.buj._iq
    method_607: () => void;
}

// 780 obf: bootstrap.buj.m
type TextureAtlasMInstance = TextureAtlasMInstanceImpl;

// 780 obf: bootstrap.buj.r
const field_4625 = 3;
// 780 obf: bootstrap.buj.b
const field_4626 = 0;
// 780 obf: bootstrap.buj.o
const field_4627 = 1;
// 780 obf: bootstrap.buj.k
const field_4628 = 2;
// 780 obf: bootstrap.buj.h
const field_4629 = -1;
// 780 obf: bootstrap.buj.c
const field_4630 = -2;
// 780 obf: bootstrap.buj.q
const field_4631 = new Array<unknown>(5);
// 780 obf: bootstrap.buj.d
const field_4632 = new Array<unknown>(5);
// 780 obf: bootstrap.buj.g
let field_4633: Framebuffer | undefined;
// 780 obf: bootstrap.buj.p
let field_4634: Framebuffer | undefined;
// 780 obf: bootstrap.buj.j
let field_4635: boolean | undefined = undefined;

// 780 obf: bootstrap.buj.f
const method_4199 = () => {
    if (field_4635 === undefined) {
        field_4635 = class_91.method_745();
    }
    return field_4635;
};
// 780 obf: bootstrap.buj.i
const field_4636 = new Array<Uint8Array | Float32Array>(5);
// 780 obf: bootstrap.buj.n
const field_4637 = new Array<Uint8Array | Float32Array>(5);

// 780 obf: bootstrap.buj.e
const method_4200 = (arg0: number, arg1: unknown) => {
    const var1 = arg0 / TextureAtlasSettings.field_920;
    if (!arg1) {
        if (field_4636[var1] !== undefined) {
            return field_4636[var1];
        } else {
            const var2: Uint8Array | Float32Array = new Uint8Array(arg0 * arg0 * 4);
            field_4636[var1] = var2;
            return var2;
        }
    } else if (field_4637[var1] !== undefined) {
        return field_4637[var1];
    } else {
        const var3: Uint8Array | Float32Array = new Float32Array(arg0 * arg0 * 4);
        field_4637[var1] = var3;
        return var3;
    }
};
// 780 obf: bootstrap.buj.m
class TextureAtlasMInstanceImpl {
    // 780 obf: bootstrap.buj.m._jlf
    readonly atlasX: number | undefined;
    // 780 obf: bootstrap.buj.m._jlg
    readonly atlasY: number | undefined;
    // 780 obf: bootstrap.buj.m._boy
    textureSize: unknown;
    // 780 obf: bootstrap.buj.m._jlh
    referencers: number;
    // 780 obf: bootstrap.buj.m._jli
    provisional: boolean;

    // 780 obf: bootstrap.buj.m.<init>
    constructor(arg0: number | undefined, arg1: number | undefined, arg2: unknown, arg3?: Packet) {
        if (arg3 !== undefined) {
            this.atlasX = arg3.method_69();
            this.atlasY = arg3.method_69();
            this.textureSize = arg3.method_69();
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

    // 780 obf: bootstrap.buj.m._fvq
    method_764(arg0: {
        // 780 obf: bootstrap._gcf
        method_288: (arg0: number | undefined) => void;

        // 780 obf: bootstrap._gcd
        method_286: (arg0: number) => void;
    }): void {
        arg0.method_288(this.atlasX);
        arg0.method_288(this.atlasY);
        arg0.method_288(this.textureSize as number | undefined);
        arg0.method_286(this.provisional ? 1 : 0);
    }

    // 780 obf: bootstrap.buj.m._jib
    clone(): {
        atlasX: number | undefined;
        atlasY: number | undefined;
        textureSize: unknown;
        provisional: boolean;
    } {
        return {
            atlasX: this.atlasX,
            atlasY: this.atlasY,
            textureSize: this.textureSize,
            provisional: this.provisional
        };
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.buj.a
// 780 obf: bootstrap.buj
export const TextureAtlas = (arg0: {
    // 780 obf: bootstrap._bk
    field_266: {
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { method_746: (arg0: Texture2D) => void } | null) => void;
        method_747: (
            arg0: Texture2D,
            arg1: { method_746: (arg0: Texture2D) => void },
            arg2: boolean,
            arg3: number,
            arg4: undefined,
            arg5: undefined
        ) => void;
        method_748: () => void;
        method_749: () => void;
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        enableScissorTest: () => void;
        gl: WebGLRenderingContext;
        method_652: () => void;
        method_608: () => boolean;
    };
    // 780 obf: bootstrap._brw
    field_926: { method_242: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number } };
    // 780 obf: bootstrap.id
    id?: number;
    // 780 obf: bootstrap._efz
    floatTexels?: boolean;
    // 780 obf: bootstrap._pkp
    subTextureAtlas: { id: number; floatTexels: boolean; slotMetaDatas: Int32Array; texturesReferences: unknown };
    // 780 obf: bootstrap._pkr
    serialisedAtlas?: Packet;
}) => {
    let method_7428: (arg0: unknown, arg1: unknown) => { atlasX: number; atlasY: number } | null;
    let method_7429: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._jlg
            atlasY: number;
            // 780 obf: bootstrap._jlf
            atlasX: number;
        } | null
    ) => void;
    let method_7435: (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 780 obf: bootstrap._jlg
            atlasY: number;
            // 780 obf: bootstrap._jlf
            atlasX: number;
        } | null
    ) => void;

    let var4: {
        // 780 obf: bootstrap._luh
        method_568: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => Framebuffer;

        // 780 obf: bootstrap._lum
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

        // 780 obf: bootstrap._luk
        method_747: (arg0: Texture2D, arg1: Framebuffer, arg2: boolean, arg3: number, arg4: undefined, arg5: undefined) => void;

        // 780 obf: bootstrap._ltl
        method_748: () => void;

        // 780 obf: bootstrap._ltn
        method_749: () => void;

        // 780 obf: bootstrap._lti
        method_750: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 780 obf: bootstrap.enableScissorTest
        enableScissorTest: () => void;
        // 780 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 780 obf: bootstrap._ltp
        method_652: () => void;

        // 780 obf: bootstrap._lqt
        method_608: () => unknown;
    };
    let var5: {
        // 780 obf: bootstrap._oyw
        method_242: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number };
    };
    let var6: number;

    let var7: number;
    let var8!: number;

    let var9: number;

    let var10 = false;

    let var11: Int32Array | undefined;
    let var12: Record<number, TextureAtlasMInstance> = {};
    const var13: Record<number, boolean> = {};
    let var14 = false;
    let var15: Texture2D;
    let var16: Texture2D;
    let var17 = 0;
    const var18: number[] = [];
    let var19 = false;
    let var20 = 0;

    const method_7426 = (arg0: number) => {
        const var1 = var12[arg0];
        if (var1 === undefined) {
            return 0;
        } else {
            return (var1.atlasY! + 1) * var6 + var1.atlasX! + 1;
        }
    };

    method_7428 = (arg0: unknown, arg1: unknown) => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.field_919) / TextureAtlasSettings.field_920 + 2;
        for (let var2 = 0; var2 < var6; var2++) {
            slotFind: for (let var3 = 0; var3 < var6; var3++) {
                if (var11![(var2 * var6 + var3) * field_4625 + field_4626] === field_4630) {
                    if (var3 + var1 > var6) {
                        continue slotFind;
                    }
                    if (var2 + var1 > var6) {
                        continue slotFind;
                    }
                    for (let var4 = var2; var4 < var2 + var1; var4++) {
                        for (let var5 = var3; var5 < var3 + var1; var5++) {
                            if (var11![(var4 * var6 + var5) * field_4625 + field_4626] !== field_4630) {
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

    method_7429 = (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._jlg
            atlasY: number;
            // 780 obf: bootstrap._jlf
            atlasX: number;
        } | null
    ): void => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.field_919) / TextureAtlasSettings.field_920 + 2;
        for (let var2 = arg2!.atlasY; var2 < arg2!.atlasY + var1; var2++) {
            for (let var3 = arg2!.atlasX; var3 < arg2!.atlasX + var1; var3++) {
                const var4 = (var2 * var6 + var3) * field_4625;
                var11![var4 + field_4626] = arg0 as number;
                var11![var4 + field_4627] = arg1 as number;
                var11![var4 + field_4628] = 1;
            }
        }
        var12[arg0 as number] = new TextureAtlasMInstanceImpl(arg2!.atlasX, arg2!.atlasY, arg1);
    };

    const method_7430 = () => {
        let var1: Framebuffer;
        if (var10) {
            if (field_4634 === undefined) {
                field_4634 = var4.method_568(var8, var8, false, false, true, true);
            }
            var1 = field_4634;
        } else {
            if (field_4633 === undefined) {
                field_4633 = var4.method_568(var8, var8, false, false, false, true);
            }
            var1 = field_4633;
        }
        return var1;
    };

    const method_7431 = () => {
        if (!method_4199() || var20 === 0) {
            return;
        }
        const var1 = method_7430();
        if (!var19) {
            var4.bindOnscreenFramebuffer(var1);
        }
        var1.method_746(var15);
        if (!var19) {
            var4.bindOnscreenFramebuffer(null);
        }
        var4.method_747(var16, var1, false, 1, undefined, undefined);
        var4.bindOnscreenFramebuffer(null);
        var20 = 0;
    };

    const method_7432 = (): void => {
        if (!var19) {
            const var1 = method_7430();
            var4.bindOnscreenFramebuffer(var1);
            var1.method_746(var16);
            var4.method_748();
            var19 = true;
        }
    };

    const method_7433 = (): void => {
        if (var19) {
            var4.bindOnscreenFramebuffer(null);
            var4.method_749();
            var19 = false;
        }
    };

    const method_7434 = (
        arg0: number | undefined,
        arg1: number | undefined,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void => {
        var4.method_750(arg0! * TextureAtlasSettings.field_920, var8 - arg1! * TextureAtlasSettings.field_920 - arg2, arg2, arg2);
        var4.enableScissorTest();
        var4.gl.clearColor(arg3, arg4, arg5, arg6);
        var4.gl.clear(var4.gl.COLOR_BUFFER_BIT);
        var4.method_652();
    };

    method_7435 = (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 780 obf: bootstrap._jlg
            atlasY: number;
            // 780 obf: bootstrap._jlf
            atlasX: number;
        } | null
    ): void => {
        const var1 = (arg1 as number) * TextureAtlasSettings.field_919;
        const var2 = var1 / TextureAtlasSettings.field_920 + 2;
        const var3 = var1 + TextureAtlasSettings.field_920 * 2;
        for (let var4 = arg4!.atlasY; var4 < arg4!.atlasY + var2; var4++) {
            for (let var5_2 = arg4!.atlasX; var5_2 < arg4!.atlasX + var2; var5_2++) {
                var11![(var4 * var6 + var5_2) * field_4625 + field_4628] = 0;
            }
        }
        var12[arg0 as number].provisional = false;
        const var6_2 = var5.method_242(arg0, arg1, var10);
        if (var6_2 !== null) {
            let var7 = method_7438(var6_2.getData(), arg1, arg1, var10);
            var7 = method_7439(var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var1, var1, var10);
            method_7437(
                arg4!.atlasX * TextureAtlasSettings.field_920,
                arg4!.atlasY * TextureAtlasSettings.field_920,
                var3,
                var3,
                false,
                var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
            );
        } else {
            if (arg2 && arg3 !== AlphaMode.field_923) {
                method_7432();
                method_7434(arg4!.atlasX, arg4!.atlasY, var3, 1, 1, 1, 0);
                method_7433();
            }
            var13[arg0 as number] = true;
            var14 = true;
        }
    };

    const method_7436 = (arg0: number): void => {
        const var1 = var12[arg0];
        const var2 = (var1.textureSize as number) * TextureAtlasSettings.field_919 + TextureAtlasSettings.field_920 * 2;
        method_7434(var1.atlasX, var1.atlasY, var2, 1, 1, 1, 1);
        delete var12[arg0];
        const var3 = ((var1.textureSize as number) * TextureAtlasSettings.field_919) / TextureAtlasSettings.field_920 + 2;
        for (let var4 = var1.atlasY; var4! < var1.atlasY! + var3; var4!++) {
            for (let var5 = var1.atlasX; var5! < var1.atlasX! + var3; var5!++) {
                const var6_2 = (var4! * var6 + var5!) * field_4625;
                var11![var6_2 + field_4626] = field_4630;
                var11![var6_2 + field_4628] = 0;
            }
        }
        delete var13[arg0];
    };

    const method_7437 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: Float32Array | Uint8Array): void => {
        var20++;
        var16.method_618(arg0, arg1, arg2, arg3, arg4, arg5);
    };

    const method_7438 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: unknown, arg2: unknown, arg3: boolean) => {
        if (TextureAtlasSettings.field_919 === 1) {
            return arg0;
        }
        const var1 = (arg1 as number) * TextureAtlasSettings.field_919;
        const var2 = (arg2 as number) * TextureAtlasSettings.field_919;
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

    const method_7439 = (arg0: Float32Array | Uint8Array, arg1: number, arg2: number, arg3: boolean) => {
        const var1 = TextureAtlasSettings.field_920;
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

    const method_7440 = (): void => {};

    const var21: TextureAtlas = {
        // 780 obf: bootstrap.buj._jlj
        method_751(): number {
            return var6;
        },

        // 780 obf: bootstrap.buj._jll
        method_752(): number | undefined {
            return var8;
        },

        // 780 obf: bootstrap.buj._bfj
        getID(): number {
            return var9;
        },

        // 780 obf: bootstrap.buj._egc
        method_614(): boolean {
            return var10;
        },

        // 780 obf: bootstrap.buj._jlm
        createSubTextureAtlas(arg0?: { textureId: number }[]) {
            const var1 = {
                id: var9,
                floatTexels: var10
            } as {
                // 780 obf: bootstrap.id
                id: number;
                // 780 obf: bootstrap._efz
                floatTexels: boolean;
                // 780 obf: bootstrap._jln
                slotMetaDatas: Int32Array;
                // 780 obf: bootstrap._jlo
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

        // 780 obf: bootstrap.buj._jlq
        serializeTextureReferences(arg0, arg1?: { textureId: number }[]): void {
            arg0.method_288(var9);
            arg0.method_286(var10 ? 1 : 0);
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 8);
            let var2 = 0;
            let var3 = 0;
            if (arg1 === undefined) {
                for (let var4 = 0; var4 < var7; var4++) {
                    const var5 = var4 * field_4625;
                    if (var11![var5 + field_4626] !== field_4630) {
                        arg0.method_290(var4);
                        arg0.method_290(var11![var5 + field_4626]);
                        arg0.method_288(var11![var5 + field_4627]);
                        arg0.method_286(var11![var5 + field_4628]);
                        var2++;
                    }
                }
                for (const var6 in var12) {
                    (arg0.method_290 as ((arg0: string) => void) & typeof arg0.method_290)(var6);
                    (var12[var6].method_764 as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
            } else {
                for (let var7_2 = 0; var7_2 < arg1.length; var7_2++) {
                    arg0.method_290(arg1[var7_2].textureId);
                    (var12[arg1[var7_2].textureId].method_764 as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
                arg0.method_290(-1);
                (var12[-1].method_764 as (arg0_2: typeof arg0) => void)(arg0);
                var3++;
            }
            const var8 = arg0.getPos();
            arg0.setPos(var1);
            arg0.method_290(var2);
            arg0.method_290(var3);
            arg0.setPos(var8);
        },

        // 780 obf: bootstrap.buj._jls
        method_753(arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[], arg1: unknown) {
            if (arg1) {
                const var1: Record<number, number> = {};
                for (let var2 = 0; var2 < arg0.length; var2++) {
                    const var3 = method_7426(arg0[var2].textureId);
                    var1[arg0[var2].atlasSlotID] = var3;
                    arg0[var2].setAtlasSlotID(var3);
                }
                return var1;
            } else {
                for (let var4 = 0; var4 < arg0.length; var4++) {
                    arg0[var4].setAtlasSlotID(method_7426(arg0[var4].textureId));
                }
            }
        },
        method_754: method_7426,

        // 780 obf: bootstrap.buj._bpn
        method_755(arg0: number) {
            const var1 = var12[arg0];
            if (var1 === undefined) {
                return 64;
            } else {
                return (var1.textureSize as number) * TextureAtlasSettings.field_919;
            }
        },

        // 780 obf: bootstrap.buj._jlv
        method_756(arg0: { textureId: number }[]): void {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                const var2 = arg0[var1].textureId;
                if (var2 !== -1) {
                    if (var12[var2] === undefined) {
                    }
                    var12[var2].referencers++;
                }
            }
        },

        // 780 obf: bootstrap.buj._jlw
        method_757(arg0: { textureId: number }[]): void {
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

        // 780 obf: bootstrap.buj._jlx
        method_758(arg0: { textureId: number }[]): boolean {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (var12[arg0[var1].textureId] === undefined) {
                    return false;
                }
            }
            return true;
        },

        // 780 obf: bootstrap.buj._jlz
        method_759(arg0: { textureId: number }[]): boolean {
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

        // 780 obf: bootstrap.buj._jma
        isTextureAtlasUsed(): boolean {
            for (let var1 = 0; var1 < var7; var1++) {
                const var2 = var11![var1 * field_4625 + field_4626];
                if (var2 !== field_4630 && var12[var2].referencers > 0) {
                    return true;
                }
            }
            return false;
        },

        method_760(arg0: { textureId: unknown; textureSize: unknown; method_761: boolean; alphaMode: number }[]): boolean {
            const var1_2 = new Array<{ atlasY: number; atlasX: number } | null>(arg0.length);
            for (let var2_2 = 0; var2_2 < arg0.length; var2_2++) {
                let var3_2: unknown = arg0[var2_2].textureId;
                const var4 = arg0[var2_2].textureSize;
                if (var12[var3_2 as number] === undefined) {
                    var1_2[var2_2] = method_7428(var3_2, var4);
                    if (var1_2[var2_2] === null) {
                        for (let var5 = 0; var5 < var6; var5++) {
                            for (let var6_2 = 0; var6_2 < var6; var6_2++) {
                                const var7 = (var5 * var6 + var6_2) * field_4625;
                                if (var11![var7 + field_4626] !== field_4630 && var11![var7 + field_4628] === 1) {
                                    var11![var7 + field_4626] = field_4630;
                                    var11![var7 + field_4628] = 0;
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
                        method_7429(var3_2, var4, var1_2[var2_2]);
                    }
                }
            }
            for (let var8 = 0; var8 < arg0.length; var8++) {
                const var9: unknown = arg0[var8].textureId;
                if (var12[var9 as number].provisional) {
                    method_7435(var9, arg0[var8].textureSize, arg0[var8].method_761, arg0[var8].alphaMode, var1_2[var8]);
                }
            }
            return true;
        },

        method_452(): void {
            if (var14) {
                let var1 = true;
                for (const var2 in var13) {
                    const var3 = parseInt(var2);
                    const var4 = var5.method_242(var3, var12[var3].textureSize, var10);
                    if (var4 !== null) {
                        const var5_2 = var12[var3];
                        const var6 = (var5_2.textureSize as number) * TextureAtlasSettings.field_919;
                        const var7 = var6 + TextureAtlasSettings.field_920 * 2;
                        let var8 = method_7438(var4.getData(), var5_2.textureSize, var5_2.textureSize, var10);
                        var8 = method_7439(var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var6, var6, var10);
                        method_7437(
                            var5_2.atlasX! * TextureAtlasSettings.field_920,
                            var5_2.atlasY! * TextureAtlasSettings.field_920,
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
            if (var15.method_615() && var17 < Date.now() - 1e3) {
                var15.method_619();
                var17 = Date.now();
            }
            if (var18.length > 0) {
                for (let var9 = 0; var9 < var18.length; var9++) {
                    const var10_2 = var18[var9];
                    if (var12[var10_2] === undefined || var12[var10_2].referencers > 0) {
                        continue;
                    }
                    method_7432();
                    method_7436(var10_2);
                }
                method_7433();
                var18.length = 0;
            }
            method_7431();
        },

        method_762(arg0: unknown): void {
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
                        (var2.textureSize as number) * TextureAtlasSettings.field_919 +
                        ' (source ' +
                        var2.textureSize +
                        '), referencers ' +
                        var2.referencers +
                        ', provisional ' +
                        var2.provisional
                );
            }
        },

        method_763(): void {
            var16.method_620(true);
        },

        method_573: () => var15.method_573(),

        method_607(): void {
            var15.method_582();
        }
    };

    const method_7445 = (): void => {
        if (var10) {
            var6 = TextureAtlasSettings.field_922;
        } else {
            var6 = TextureAtlasSettings.field_921;
        }
        var7 = var6 * var6;
        var8 = var6 * TextureAtlasSettings.field_920;
        const var1 = Math.ceil(Math.log(var8) / Math.log(2));
        var8 = Math.pow(2, var1);
        if (var11 === undefined) {
            var11 = new Int32Array(var7 * field_4625);
            for (let var2 = 0; var2 < var7; var2++) {
                var11[var2 * field_4625 + field_4626] = field_4630;
            }
        }
        for (let var3 = 0; var3 < 3; var3++) {
            for (let var4 = 0; var4 < 3; var4++) {
                const var5 = (var3 * var6 + var4) * field_4625;
                var11[var5 + field_4626] = field_4629;
                var11[var5 + field_4627] = TextureAtlasSettings.field_920;
                var11[var5 + field_4628] = 0;
            }
        }
        var12[-1] = new TextureAtlasMInstanceImpl(1, 1, TextureAtlasSettings.field_920);
        var12[-1].provisional = false;
    };
    if (arg0.field_266 !== undefined && arg0.field_926 !== undefined && arg0.id !== undefined) {
        var4 = arg0.field_266;
        var5 = arg0.field_926;
        var9 = arg0.id;
        if (arg0.floatTexels !== undefined) {
            var10 = arg0.floatTexels;
        }
        if (var10 && !var4.method_608()) {
            throw new Error('941 ');
        }
        method_7445();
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
        var15.method_574();
        var15.method_617();
        if (method_4199()) {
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
            var16.method_574();
            var16.method_617();
        } else {
            var16 = var15;
            var16.method_574();
        }
    } else if (arg0.subTextureAtlas !== undefined) {
        var9 = arg0.subTextureAtlas.id;
        var10 = arg0.subTextureAtlas.floatTexels;
        if (arg0.subTextureAtlas.slotMetaDatas !== undefined) {
            var11 = arg0.subTextureAtlas.slotMetaDatas;
        }
        var12 = arg0.subTextureAtlas.texturesReferences as Record<number, TextureAtlasMInstance>;
        method_7445();
    } else if (arg0.serialisedAtlas !== undefined) {
        var9 = arg0.serialisedAtlas.method_69();
        var10 = arg0.serialisedAtlas.g1() === 1;
        method_7445();
        const var43 = arg0.serialisedAtlas.g4();
        const var44 = arg0.serialisedAtlas.g4();
        for (let index = 0; index < var43; index++) {
            const var45 = arg0.serialisedAtlas.g4();
            var11![var45 * field_4625 + field_4626] = arg0.serialisedAtlas.g4s();
            var11![var45 * field_4625 + field_4627] = arg0.serialisedAtlas.method_69();
            var11![var45 * field_4625 + field_4628] = arg0.serialisedAtlas.g1();
        }
        for (let var46 = 0; var46 < var44; var46++) {
            const var47 = arg0.serialisedAtlas.g4s();
            var12[var47] = new TextureAtlasMInstanceImpl(undefined, undefined, undefined, arg0.serialisedAtlas);
        }
    } else {
        throw new Error('942 ');
    }

    return var21;
};
