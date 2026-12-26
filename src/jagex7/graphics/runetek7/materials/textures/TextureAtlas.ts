import type { Packet } from '../../../../bytepacking/Packet';
import type { Framebuffer } from '../../../../hal/render/rendertargets/Framebuffer';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { class_90 } from '../../../../unidentified/class_90';
import { AlphaMode } from '../../constants/AlphaMode';
import { TextureAtlasSettings } from './TextureAtlasSettings';

// 783 obf: bootstrap.ep
export interface TextureAtlas {
    // 783 obf: bootstrap.ep._jlq
    method_810: () => number;

    // 783 obf: bootstrap.ep._jls
    method_811: () => number | undefined;

    // 783 obf: bootstrap.ep._bev
    getID: () => number;

    // 783 obf: bootstrap.ep._efq
    method_181: () => boolean;

    // 783 obf: bootstrap.ep._jlt
    createSubTextureAtlas: (arg0?: { textureId: number }[]) => {
        id: number;
        floatTexels: boolean;
        slotMetaDatas: Int32Array;
        texturesReferences: unknown;
    };

    // 783 obf: bootstrap.ep._jly
    serializeTextureReferences: (
        arg0: {
            // 783 obf: bootstrap._gbz
            method_456: (arg0: number) => void;

            // 783 obf: bootstrap._gby
            method_454: (arg0: number) => void;

            // 783 obf: bootstrap._isc
            getPos: () => number;

            // 783 obf: bootstrap._isb
            setPos: (arg0: number) => void;

            // 783 obf: bootstrap._isk
            method_458: (arg0: number) => void;
        },
        arg1?: { textureId: number }[]
    ) => void;

    // 783 obf: bootstrap.ep._jlz
    method_812: (arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[], arg1: unknown) => unknown;

    // 783 obf: bootstrap.ep._jma
    method_813: (arg0: number) => number;

    // 783 obf: bootstrap.ep._bpk
    method_814: (arg0: number) => number;

    // 783 obf: bootstrap.ep._jmb
    method_815: (arg0: { textureId: number }[]) => void;

    // 783 obf: bootstrap.ep._jmd
    method_816: (arg0: { textureId: number }[]) => void;

    // 783 obf: bootstrap.ep._jme
    method_817: (arg0: { textureId: number }[]) => boolean;

    // 783 obf: bootstrap.ep._jmg
    method_818: (arg0: { textureId: number }[]) => boolean;

    // 783 obf: bootstrap.ep._jmh
    isTextureAtlasUsed: () => boolean;

    // 783 obf: bootstrap.ep._jmi
    method_819: (arg0: { textureId: unknown; textureSize: unknown; method_797: boolean; alphaMode: number }[]) => boolean;

    // 783 obf: bootstrap.ep._pf
    method_46: () => void;

    // 783 obf: bootstrap.ep._jmj
    method_820: (arg0: unknown) => void;

    // 783 obf: bootstrap.ep._jmk
    method_821: () => void;

    // 783 obf: bootstrap.ep._esf
    method_180: () => unknown;

    // 783 obf: bootstrap.ep._it
    method_68: () => void;
}

// 783 obf: bootstrap.ep.m
type TextureAtlasMInstance = TextureAtlasMInstanceImpl;

// 783 obf: bootstrap.ep.s
const field_4584 = 3;
// 783 obf: bootstrap.ep.b
const field_4585 = 0;
// 783 obf: bootstrap.ep.o
const field_4586 = 1;
// 783 obf: bootstrap.ep.k
const field_4587 = 2;
// 783 obf: bootstrap.ep.h
const field_4588 = -1;
// 783 obf: bootstrap.ep.c
const field_4589 = -2;
// 783 obf: bootstrap.ep.r
const field_4590 = new Array<unknown>(5);
// 783 obf: bootstrap.ep.d
const field_4591 = new Array<unknown>(5);
// 783 obf: bootstrap.ep.g
let field_4592: Framebuffer | undefined;
// 783 obf: bootstrap.ep.q
let field_4593: Framebuffer | undefined;
// 783 obf: bootstrap.ep.j
let field_4594: boolean | undefined = undefined;

// 783 obf: bootstrap.ep.f
const method_4211 = () => {
    if (field_4594 === undefined) {
        field_4594 = class_90.method_801();
    }
    return field_4594;
};
// 783 obf: bootstrap.ep.i
const field_4595 = new Array<Uint8Array | Float32Array>(5);
// 783 obf: bootstrap.ep.n
const field_4596 = new Array<Uint8Array | Float32Array>(5);

// 783 obf: bootstrap.ep.e
const method_4212 = (arg0: number, arg1: unknown) => {
    const var1 = arg0 / TextureAtlasSettings.field_1029;
    if (!arg1) {
        if (field_4595[var1] !== undefined) {
            return field_4595[var1];
        } else {
            const var2: Uint8Array | Float32Array = new Uint8Array(arg0 * arg0 * 4);
            field_4595[var1] = var2;
            return var2;
        }
    } else if (field_4596[var1] !== undefined) {
        return field_4596[var1];
    } else {
        const var3: Uint8Array | Float32Array = new Float32Array(arg0 * arg0 * 4);
        field_4596[var1] = var3;
        return var3;
    }
};
// 783 obf: bootstrap.ep.m
class TextureAtlasMInstanceImpl {
    // 783 obf: bootstrap.ep.m._jlk
    readonly atlasX: number | undefined;
    // 783 obf: bootstrap.ep.m._jll
    readonly atlasY: number | undefined;
    // 783 obf: bootstrap.ep.m._boq
    textureSize: unknown;
    // 783 obf: bootstrap.ep.m._jlm
    referencers: number;
    // 783 obf: bootstrap.ep.m._jlo
    provisional: boolean;

    // 783 obf: bootstrap.ep.m.<init>
    constructor(arg0: number | undefined, arg1: number | undefined, arg2: unknown, arg3?: Packet) {
        if (arg3 !== undefined) {
            this.atlasX = arg3.method_171();
            this.atlasY = arg3.method_171();
            this.textureSize = arg3.method_171();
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

    // 783 obf: bootstrap.ep.m._fve
    method_798(arg0: {
        // 783 obf: bootstrap._gbz
        method_456: (arg0: number | undefined) => void;

        // 783 obf: bootstrap._gby
        method_454: (arg0: number) => void;
    }): void {
        arg0.method_456(this.atlasX);
        arg0.method_456(this.atlasY);
        arg0.method_456(this.textureSize as number | undefined);
        arg0.method_454(this.provisional ? 1 : 0);
    }

    // 783 obf: bootstrap.ep.m._jhq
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

// 783 obf: bootstrap.ep.a
// 783 obf: bootstrap.ep
export const TextureAtlas = (arg0: {
    // 783 obf: bootstrap._bh
    field_159: {
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => Framebuffer;
        bindOnscreenFramebuffer: (arg0: { method_804: (arg0: Texture2D) => void } | null) => void;
        method_805: (
            arg0: Texture2D,
            arg1: { method_804: (arg0: Texture2D) => void },
            arg2: boolean,
            arg3: number,
            arg4: undefined,
            arg5: undefined
        ) => void;
        method_806: () => void;
        method_807: () => void;
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        enableScissorTest: () => void;
        gl: WebGLRenderingContext;
        method_809: () => void;
        method_173: () => boolean;
    };
    // 783 obf: bootstrap._brn
    field_938: { method_749: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number } };
    // 783 obf: bootstrap.id
    id?: number;
    // 783 obf: bootstrap._efk
    floatTexels?: boolean;
    // 783 obf: bootstrap._pkp
    subTextureAtlas: { id: number; floatTexels: boolean; slotMetaDatas: Int32Array; texturesReferences: unknown };
    // 783 obf: bootstrap._pkr
    serialisedAtlas?: Packet;
}) => {
    let method_7444: (arg0: unknown, arg1: unknown) => { atlasX: number; atlasY: number } | null;
    let method_7445: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._jll
            atlasY: number;
            // 783 obf: bootstrap._jlk
            atlasX: number;
        } | null
    ) => void;
    let method_7451: (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 783 obf: bootstrap._jll
            atlasY: number;
            // 783 obf: bootstrap._jlk
            atlasX: number;
        } | null
    ) => void;

    let var4: {
        // 783 obf: bootstrap._ltw
        method_709: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => Framebuffer;

        // 783 obf: bootstrap._lty
        bindOnscreenFramebuffer: (arg0: Framebuffer | null) => void;

        // 783 obf: bootstrap._ltx
        method_805: (arg0: Texture2D, arg1: Framebuffer, arg2: boolean, arg3: number, arg4: undefined, arg5: undefined) => void;

        // 783 obf: bootstrap._lta
        method_806: () => void;

        // 783 obf: bootstrap._ltb
        method_807: () => void;

        // 783 obf: bootstrap._lsu
        method_808: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 783 obf: bootstrap.enableScissorTest
        enableScissorTest: () => void;
        // 783 obf: bootstrap.gl
        gl: WebGLRenderingContext;

        // 783 obf: bootstrap._ltc
        method_809: () => void;

        // 783 obf: bootstrap._lqd
        method_173: () => unknown;
    };
    let var5: {
        // 783 obf: bootstrap._oye
        method_749: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number };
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

    const method_7442 = (arg0: number) => {
        const var1 = var12[arg0];
        if (var1 === undefined) {
            return 0;
        } else {
            return (var1.atlasY! + 1) * var6 + var1.atlasX! + 1;
        }
    };

    method_7444 = (arg0: unknown, arg1: unknown) => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.field_1028) / TextureAtlasSettings.field_1029 + 2;
        for (let var2 = 0; var2 < var6; var2++) {
            slotFind: for (let var3 = 0; var3 < var6; var3++) {
                if (var11![(var2 * var6 + var3) * field_4584 + field_4585] === field_4589) {
                    if (var3 + var1 > var6) {
                        continue slotFind;
                    }
                    if (var2 + var1 > var6) {
                        continue slotFind;
                    }
                    for (let var4 = var2; var4 < var2 + var1; var4++) {
                        for (let var5 = var3; var5 < var3 + var1; var5++) {
                            if (var11![(var4 * var6 + var5) * field_4584 + field_4585] !== field_4589) {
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

    method_7445 = (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._jll
            atlasY: number;
            // 783 obf: bootstrap._jlk
            atlasX: number;
        } | null
    ): void => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.field_1028) / TextureAtlasSettings.field_1029 + 2;
        for (let var2 = arg2!.atlasY; var2 < arg2!.atlasY + var1; var2++) {
            for (let var3 = arg2!.atlasX; var3 < arg2!.atlasX + var1; var3++) {
                const var4 = (var2 * var6 + var3) * field_4584;
                var11![var4 + field_4585] = arg0 as number;
                var11![var4 + field_4586] = arg1 as number;
                var11![var4 + field_4587] = 1;
            }
        }
        var12[arg0 as number] = new TextureAtlasMInstanceImpl(arg2!.atlasX, arg2!.atlasY, arg1);
    };

    const method_7446 = () => {
        let var1: Framebuffer;
        if (var10) {
            if (field_4593 === undefined) {
                field_4593 = var4.method_709(var8, var8, false, false, true, true);
            }
            var1 = field_4593;
        } else {
            if (field_4592 === undefined) {
                field_4592 = var4.method_709(var8, var8, false, false, false, true);
            }
            var1 = field_4592;
        }
        return var1;
    };

    const method_7447 = () => {
        if (!method_4211() || var20 === 0) {
            return;
        }
        const var1 = method_7446();
        if (!var19) {
            var4.bindOnscreenFramebuffer(var1);
        }
        var1.method_804(var15);
        if (!var19) {
            var4.bindOnscreenFramebuffer(null);
        }
        var4.method_805(var16, var1, false, 1, undefined, undefined);
        var4.bindOnscreenFramebuffer(null);
        var20 = 0;
    };

    const method_7448 = (): void => {
        if (!var19) {
            const var1 = method_7446();
            var4.bindOnscreenFramebuffer(var1);
            var1.method_804(var16);
            var4.method_806();
            var19 = true;
        }
    };

    const method_7449 = (): void => {
        if (var19) {
            var4.bindOnscreenFramebuffer(null);
            var4.method_807();
            var19 = false;
        }
    };

    const method_7450 = (
        arg0: number | undefined,
        arg1: number | undefined,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void => {
        var4.method_808(arg0! * TextureAtlasSettings.field_1029, var8 - arg1! * TextureAtlasSettings.field_1029 - arg2, arg2, arg2);
        var4.enableScissorTest();
        var4.gl.clearColor(arg3, arg4, arg5, arg6);
        var4.gl.clear(var4.gl.COLOR_BUFFER_BIT);
        var4.method_809();
    };

    method_7451 = (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 783 obf: bootstrap._jll
            atlasY: number;
            // 783 obf: bootstrap._jlk
            atlasX: number;
        } | null
    ): void => {
        const var1 = (arg1 as number) * TextureAtlasSettings.field_1028;
        const var2 = var1 / TextureAtlasSettings.field_1029 + 2;
        const var3 = var1 + TextureAtlasSettings.field_1029 * 2;
        for (let var4 = arg4!.atlasY; var4 < arg4!.atlasY + var2; var4++) {
            for (let var5_2 = arg4!.atlasX; var5_2 < arg4!.atlasX + var2; var5_2++) {
                var11![(var4 * var6 + var5_2) * field_4584 + field_4587] = 0;
            }
        }
        var12[arg0 as number].provisional = false;
        const var6_2 = var5.method_749(arg0, arg1, var10);
        if (var6_2 !== null) {
            let var7 = method_7454(var6_2.getData(), arg1, arg1, var10);
            var7 = method_7455(var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var1, var1, var10);
            method_7453(
                arg4!.atlasX * TextureAtlasSettings.field_1029,
                arg4!.atlasY * TextureAtlasSettings.field_1029,
                var3,
                var3,
                false,
                var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
            );
        } else {
            if (arg2 && arg3 !== AlphaMode.field_935) {
                method_7448();
                method_7450(arg4!.atlasX, arg4!.atlasY, var3, 1, 1, 1, 0);
                method_7449();
            }
            var13[arg0 as number] = true;
            var14 = true;
        }
    };

    const method_7452 = (arg0: number): void => {
        const var1 = var12[arg0];
        const var2 = (var1.textureSize as number) * TextureAtlasSettings.field_1028 + TextureAtlasSettings.field_1029 * 2;
        method_7450(var1.atlasX, var1.atlasY, var2, 1, 1, 1, 1);
        delete var12[arg0];
        const var3 = ((var1.textureSize as number) * TextureAtlasSettings.field_1028) / TextureAtlasSettings.field_1029 + 2;
        for (let var4 = var1.atlasY; var4! < var1.atlasY! + var3; var4!++) {
            for (let var5 = var1.atlasX; var5! < var1.atlasX! + var3; var5!++) {
                const var6_2 = (var4! * var6 + var5!) * field_4584;
                var11![var6_2 + field_4585] = field_4589;
                var11![var6_2 + field_4587] = 0;
            }
        }
        delete var13[arg0];
    };

    const method_7453 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: Float32Array | Uint8Array): void => {
        var20++;
        var16.method_185(arg0, arg1, arg2, arg3, arg4, arg5);
    };

    const method_7454 = (arg0: ArrayBuffer | ArrayLike<number> | number, arg1: unknown, arg2: unknown, arg3: boolean) => {
        if (TextureAtlasSettings.field_1028 === 1) {
            return arg0;
        }
        const var1 = (arg1 as number) * TextureAtlasSettings.field_1028;
        const var2 = (arg2 as number) * TextureAtlasSettings.field_1028;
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

    const method_7455 = (arg0: Float32Array | Uint8Array, arg1: number, arg2: number, arg3: boolean) => {
        const var1 = TextureAtlasSettings.field_1029;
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

    const method_7456 = (): void => {};

    const var21: TextureAtlas = {
        // 783 obf: bootstrap.ep._jlq
        method_810(): number {
            return var6;
        },

        // 783 obf: bootstrap.ep._jls
        method_811(): number | undefined {
            return var8;
        },

        // 783 obf: bootstrap.ep._bev
        getID(): number {
            return var9;
        },

        // 783 obf: bootstrap.ep._efq
        method_181(): boolean {
            return var10;
        },

        // 783 obf: bootstrap.ep._jlt
        createSubTextureAtlas(arg0?: { textureId: number }[]) {
            const var1 = {
                id: var9,
                floatTexels: var10
            } as {
                // 783 obf: bootstrap.id
                id: number;
                // 783 obf: bootstrap._efk
                floatTexels: boolean;
                // 783 obf: bootstrap._jlv
                slotMetaDatas: Int32Array;
                // 783 obf: bootstrap._jlw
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

        // 783 obf: bootstrap.ep._jly
        serializeTextureReferences(arg0, arg1?: { textureId: number }[]): void {
            arg0.method_456(var9);
            arg0.method_454(var10 ? 1 : 0);
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 8);
            let var2 = 0;
            let var3 = 0;
            if (arg1 === undefined) {
                for (let var4 = 0; var4 < var7; var4++) {
                    const var5 = var4 * field_4584;
                    if (var11![var5 + field_4585] !== field_4589) {
                        arg0.method_458(var4);
                        arg0.method_458(var11![var5 + field_4585]);
                        arg0.method_456(var11![var5 + field_4586]);
                        arg0.method_454(var11![var5 + field_4587]);
                        var2++;
                    }
                }
                for (const var6 in var12) {
                    (arg0.method_458 as ((arg0: string) => void) & typeof arg0.method_458)(var6);
                    (var12[var6].method_798 as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
            } else {
                for (let var7_2 = 0; var7_2 < arg1.length; var7_2++) {
                    arg0.method_458(arg1[var7_2].textureId);
                    (var12[arg1[var7_2].textureId].method_798 as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
                arg0.method_458(-1);
                (var12[-1].method_798 as (arg0_2: typeof arg0) => void)(arg0);
                var3++;
            }
            const var8 = arg0.getPos();
            arg0.setPos(var1);
            arg0.method_458(var2);
            arg0.method_458(var3);
            arg0.setPos(var8);
        },

        // 783 obf: bootstrap.ep._jlz
        method_812(arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[], arg1: unknown) {
            if (arg1) {
                const var1: Record<number, number> = {};
                for (let var2 = 0; var2 < arg0.length; var2++) {
                    const var3 = method_7442(arg0[var2].textureId);
                    var1[arg0[var2].atlasSlotID] = var3;
                    arg0[var2].setAtlasSlotID(var3);
                }
                return var1;
            } else {
                for (let var4 = 0; var4 < arg0.length; var4++) {
                    arg0[var4].setAtlasSlotID(method_7442(arg0[var4].textureId));
                }
            }
        },
        method_813: method_7442,

        // 783 obf: bootstrap.ep._bpk
        method_814(arg0: number) {
            const var1 = var12[arg0];
            if (var1 === undefined) {
                return 64;
            } else {
                return (var1.textureSize as number) * TextureAtlasSettings.field_1028;
            }
        },

        // 783 obf: bootstrap.ep._jmb
        method_815(arg0: { textureId: number }[]): void {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                const var2 = arg0[var1].textureId;
                if (var2 !== -1) {
                    if (var12[var2] === undefined) {
                    }
                    var12[var2].referencers++;
                }
            }
        },

        // 783 obf: bootstrap.ep._jmd
        method_816(arg0: { textureId: number }[]): void {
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

        // 783 obf: bootstrap.ep._jme
        method_817(arg0: { textureId: number }[]): boolean {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (var12[arg0[var1].textureId] === undefined) {
                    return false;
                }
            }
            return true;
        },

        // 783 obf: bootstrap.ep._jmg
        method_818(arg0: { textureId: number }[]): boolean {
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

        // 783 obf: bootstrap.ep._jmh
        isTextureAtlasUsed(): boolean {
            for (let var1 = 0; var1 < var7; var1++) {
                const var2 = var11![var1 * field_4584 + field_4585];
                if (var2 !== field_4589 && var12[var2].referencers > 0) {
                    return true;
                }
            }
            return false;
        },

        method_819(arg0: { textureId: unknown; textureSize: unknown; method_797: boolean; alphaMode: number }[]): boolean {
            const var1_2 = new Array<{ atlasY: number; atlasX: number } | null>(arg0.length);
            for (let var2_2 = 0; var2_2 < arg0.length; var2_2++) {
                let var3_2: unknown = arg0[var2_2].textureId;
                const var4 = arg0[var2_2].textureSize;
                if (var12[var3_2 as number] === undefined) {
                    var1_2[var2_2] = method_7444(var3_2, var4);
                    if (var1_2[var2_2] === null) {
                        for (let var5 = 0; var5 < var6; var5++) {
                            for (let var6_2 = 0; var6_2 < var6; var6_2++) {
                                const var7 = (var5 * var6 + var6_2) * field_4584;
                                if (var11![var7 + field_4585] !== field_4589 && var11![var7 + field_4587] === 1) {
                                    var11![var7 + field_4585] = field_4589;
                                    var11![var7 + field_4587] = 0;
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
                        method_7445(var3_2, var4, var1_2[var2_2]);
                    }
                }
            }
            for (let var8 = 0; var8 < arg0.length; var8++) {
                const var9: unknown = arg0[var8].textureId;
                if (var12[var9 as number].provisional) {
                    method_7451(var9, arg0[var8].textureSize, arg0[var8].method_797, arg0[var8].alphaMode, var1_2[var8]);
                }
            }
            return true;
        },

        method_46(): void {
            if (var14) {
                let var1 = true;
                for (const var2 in var13) {
                    const var3 = parseInt(var2);
                    const var4 = var5.method_749(var3, var12[var3].textureSize, var10);
                    if (var4 !== null) {
                        const var5_2 = var12[var3];
                        const var6 = (var5_2.textureSize as number) * TextureAtlasSettings.field_1028;
                        const var7 = var6 + TextureAtlasSettings.field_1029 * 2;
                        let var8 = method_7454(var4.getData(), var5_2.textureSize, var5_2.textureSize, var10);
                        var8 = method_7455(var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var6, var6, var10);
                        method_7453(
                            var5_2.atlasX! * TextureAtlasSettings.field_1029,
                            var5_2.atlasY! * TextureAtlasSettings.field_1029,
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
            if (var15.method_182() && var17 < Date.now() - 1e3) {
                var15.method_186();
                var17 = Date.now();
            }
            if (var18.length > 0) {
                for (let var9 = 0; var9 < var18.length; var9++) {
                    const var10_2 = var18[var9];
                    if (var12[var10_2] === undefined || var12[var10_2].referencers > 0) {
                        continue;
                    }
                    method_7448();
                    method_7452(var10_2);
                }
                method_7449();
                var18.length = 0;
            }
            method_7447();
        },

        method_820(arg0: unknown): void {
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
                        (var2.textureSize as number) * TextureAtlasSettings.field_1028 +
                        ' (source ' +
                        var2.textureSize +
                        '), referencers ' +
                        var2.referencers +
                        ', provisional ' +
                        var2.provisional
                );
            }
        },

        method_821(): void {
            var16.method_187(true);
        },

        method_180: () => var15.method_180(),

        method_68(): void {
            var15.method_66();
        }
    };

    const method_7461 = (): void => {
        if (var10) {
            var6 = TextureAtlasSettings.field_1031;
        } else {
            var6 = TextureAtlasSettings.field_1030;
        }
        var7 = var6 * var6;
        var8 = var6 * TextureAtlasSettings.field_1029;
        const var1 = Math.ceil(Math.log(var8) / Math.log(2));
        var8 = Math.pow(2, var1);
        if (var11 === undefined) {
            var11 = new Int32Array(var7 * field_4584);
            for (let var2 = 0; var2 < var7; var2++) {
                var11[var2 * field_4584 + field_4585] = field_4589;
            }
        }
        for (let var3 = 0; var3 < 3; var3++) {
            for (let var4 = 0; var4 < 3; var4++) {
                const var5 = (var3 * var6 + var4) * field_4584;
                var11[var5 + field_4585] = field_4588;
                var11[var5 + field_4586] = TextureAtlasSettings.field_1029;
                var11[var5 + field_4587] = 0;
            }
        }
        var12[-1] = new TextureAtlasMInstanceImpl(1, 1, TextureAtlasSettings.field_1029);
        var12[-1].provisional = false;
    };
    if (arg0.field_159 !== undefined && arg0.field_938 !== undefined && arg0.id !== undefined) {
        var4 = arg0.field_159;
        var5 = arg0.field_938;
        var9 = arg0.id;
        if (arg0.floatTexels !== undefined) {
            var10 = arg0.floatTexels;
        }
        if (var10 && !var4.method_173()) {
            throw new Error('1218 ');
        }
        method_7461();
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
        var15.method_65();
        var15.method_184();
        if (method_4211()) {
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
            var16.method_65();
            var16.method_184();
        } else {
            var16 = var15;
            var16.method_65();
        }
    } else if (arg0.subTextureAtlas !== undefined) {
        var9 = arg0.subTextureAtlas.id;
        var10 = arg0.subTextureAtlas.floatTexels;
        if (arg0.subTextureAtlas.slotMetaDatas !== undefined) {
            var11 = arg0.subTextureAtlas.slotMetaDatas;
        }
        var12 = arg0.subTextureAtlas.texturesReferences as Record<number, TextureAtlasMInstance>;
        method_7461();
    } else if (arg0.serialisedAtlas !== undefined) {
        var9 = arg0.serialisedAtlas.method_171();
        var10 = arg0.serialisedAtlas.g1() === 1;
        method_7461();
        const var43 = arg0.serialisedAtlas.g4();
        const var44 = arg0.serialisedAtlas.g4();
        for (let index = 0; index < var43; index++) {
            const var45 = arg0.serialisedAtlas.g4();
            var11![var45 * field_4584 + field_4585] = arg0.serialisedAtlas.g4s();
            var11![var45 * field_4584 + field_4586] = arg0.serialisedAtlas.method_171();
            var11![var45 * field_4584 + field_4587] = arg0.serialisedAtlas.g1();
        }
        for (let var46 = 0; var46 < var44; var46++) {
            const var47 = arg0.serialisedAtlas.g4s();
            var12[var47] = new TextureAtlasMInstanceImpl(undefined, undefined, undefined, arg0.serialisedAtlas);
        }
    } else {
        throw new Error('1219 ');
    }

    return var21;
};
