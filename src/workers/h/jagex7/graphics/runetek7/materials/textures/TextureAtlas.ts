import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { console } from '../../../../../statement176';
import { ClientPlatform } from '../../../../constants/ClientPlatform';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { AlphaMode } from '../../constants/AlphaMode';
import { TextureAtlasSettings } from './TextureAtlasSettings';

// 855 obf: h.fcg
export interface TextureAtlas {
    // 855 obf: h.fcg._pnw
    getSlotCount: () => number;

    // 855 obf: h.fcg._pnx
    getAtlasTextureSize: () => number | undefined;

    // 855 obf: h.fcg._bjx
    getID: () => number;

    // 855 obf: h.fcg._kd
    isFloatTexture: () => boolean;

    // 855 obf: h.fcg._pny
    createSubTextureAtlas: (arg0?: { textureId: number }[]) => {
        id: number;
        floatTexels: boolean;
        slotMetaDatas: Int32Array;
        texturesReferences: unknown;
    };

    // 855 obf: h.fcg._pod
    serializeTextureReferences: (
        arg0: {
            // 855 obf: h._lhi
            p2: (arg0: number) => void;

            // 855 obf: h._lhh
            p1: (arg0: number) => void;

            // 855 obf: h._loi
            getPos: () => number;

            // 855 obf: h._loj
            setPos: (arg0: number) => void;

            // 855 obf: h._loz
            p4: (arg0: number) => void;
        },
        arg1?: { textureId: number }[]
    ) => void;

    // 855 obf: h.fcg._poe
    updateTextureInfoSlotIDs: (
        arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[],
        arg1: unknown
    ) => unknown;

    // 855 obf: h.fcg._pog
    getTextureSlotID: (arg0: number) => number;

    // 855 obf: h.fcg._cbt
    getTextureSize: (arg0: number) => number;

    // 855 obf: h.fcg._hdl
    useTextures: (arg0: { textureId: number }[]) => void;

    // 855 obf: h.fcg._poh
    unuseTextures: (arg0: { textureId: number }[]) => void;

    // 855 obf: h.fcg._poj
    isTexturesReady: (arg0: { textureId: number }[]) => boolean;

    // 855 obf: h.fcg._hdv
    texturesReady: (arg0: { textureId: number }[]) => boolean;

    // 855 obf: h.fcg._pol
    isTextureAtlasUsed: () => boolean;

    // 855 obf: h.fcg._pon
    addReferences: (arg0: { textureId: unknown; field_8706: unknown; method_6463: boolean; alphaMode: number }[]) => boolean;

    // 855 obf: h.fcg._qf
    service: () => void;

    // 855 obf: h.fcg._poo
    printEntries: (arg0: unknown) => void;

    // 855 obf: h.fcg._lij
    applyAnisotropicFilter: () => void;

    // 855 obf: h.fcg._gbs
    getTextureId: () => unknown;

    // 855 obf: h.fcg._kb
    destroy: () => void;
}

// 855 obf: h.fcg.m
type TextureAtlasMInstance = TextureAtlasMInstanceImpl;

// 855 obf: h.fcg.r
const field_9347 = 3;
// 855 obf: h.fcg.b
const field_9348 = 0;
// 855 obf: h.fcg.o
const field_9349 = 1;
// 855 obf: h.fcg.l
const field_9350 = 2;
// 855 obf: h.fcg.i
const field_9351 = -1;
// 855 obf: h.fcg.c
const field_9352 = -2;
// 855 obf: h.fcg.q
const field_9353 = new Array<unknown>(5);
// 855 obf: h.fcg.d
const field_9354 = new Array<unknown>(5);
// 855 obf: h.fcg.h
let field_9355: unknown;
// 855 obf: h.fcg.p
let field_9356: unknown;
// 855 obf: h.fcg.k
let field_9357: boolean | undefined = undefined;

// 855 obf: h.fcg.g
const method_7106 = () => {
    if (field_9357 === undefined) {
        field_9357 = ClientPlatform.isMacOS();
    }
    return field_9357;
};
// 855 obf: h.fcg.j
const field_9358 = new Array<Uint8Array | Float32Array>(5);
// 855 obf: h.fcg.n
const field_9359 = new Array<Uint8Array | Float32Array>(5);

// 855 obf: h.fcg.e
const method_7107 = (arg0: number, arg1: unknown) => {
    const var1 = arg0 / TextureAtlasSettings.field_8700;
    if (!arg1) {
        if (field_9358[var1] !== undefined) {
            return field_9358[var1];
        } else {
            const var2: Uint8Array | Float32Array = new Uint8Array(arg0 * arg0 * 4);
            field_9358[var1] = var2;
            return var2;
        }
    } else if (field_9359[var1] !== undefined) {
        return field_9359[var1];
    } else {
        const var3: Uint8Array | Float32Array = new Float32Array(arg0 * arg0 * 4);
        field_9359[var1] = var3;
        return var3;
    }
};
// 855 obf: h.fcg.m
class TextureAtlasMInstanceImpl {
    // 855 obf: h.fcg.m._pnp
    readonly field_8705: number | undefined;
    // 855 obf: h.fcg.m._pnr
    readonly field_8704: number | undefined;
    // 855 obf: h.fcg.m._cbg
    readonly field_8706: number | undefined;
    // 855 obf: h.fcg.m._pns
    referencers: number;
    // 855 obf: h.fcg.m._pnu
    provisional: boolean;

    // 855 obf: h.fcg.m.<init>
    constructor(arg0: number | undefined, arg1: number | undefined, arg2: unknown, arg3?: AssetTransferBuffer) {
        if (arg3 !== undefined) {
            this.field_8705 = arg3.g2();
            this.field_8704 = arg3.g2();
            this.field_8706 = arg3.g2();
            this.referencers = 0;
            this.provisional = arg3.g1() === 1;
        } else {
            this.field_8705 = arg0;
            this.field_8704 = arg1;
            this.field_8706 = arg2 as number | undefined;
            this.referencers = 0;
            this.provisional = true;
        }
    }

    // 855 obf: h.fcg.m._dsf
    serializeToPacket(arg0: {
        // 855 obf: h._lhi
        p2: (arg0: number | undefined) => void;

        // 855 obf: h._lhh
        p1: (arg0: number) => void;
    }): void {
        arg0.p2(this.field_8705);
        arg0.p2(this.field_8704);
        arg0.p2(this.field_8706);
        arg0.p1(this.provisional ? 1 : 0);
    }

    // 855 obf: h.fcg.m._pla
    clone(): {
        field_8705: number | undefined;
        field_8704: number | undefined;
        field_8706: number | undefined;
        referencers: number;
        provisional: boolean;
    } {
        return {
            field_8705: this.field_8705,
            field_8704: this.field_8704,
            field_8706: this.field_8706,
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

// 855 obf: h.fcg.a
// 855 obf: h.fcg
export const TextureAtlas = (arg0: {
    // 855 obf: h._bi
    field_8698: {
        method_6462: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { setColorRenderbufferTexture: (arg0: Texture2D) => void } | null) => void;
        blitTextureToFramebuffer: (
            arg0: Texture2D,
            arg1: {
                // 855 obf: h._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            },
            arg2: boolean,
            arg3: number,
            arg4: undefined,
            arg5: undefined
        ) => void;
        pushClipping: () => void;
        popClipping: () => void;
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
        enableScissorTest: () => void;
        gl: WebGLRenderingContext;
        disableScissorTest: () => void;
        isTextureFloatSupported: () => unknown;
    };
    // 855 obf: h._cee
    textureManager: {
        getTexture: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number };
    };
    // 855 obf: h.id
    id?: number;
    // 855 obf: h._jq
    floatTexels?: boolean;
    // 855 obf: h._hcw
    field_8703: { id: number; floatTexels: boolean; slotMetaDatas: Int32Array; texturesReferences: unknown };
    // 855 obf: h._hcx
    serialisedAtlas?: AssetTransferBuffer;
}) => {
    let method_8152: (arg0: unknown, arg1: unknown) => { field_8705: number; field_8704: number } | null;
    let method_8153: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: h._pnr
            field_8704: number;
            // 855 obf: h._pnp
            field_8705: number;
        } | null
    ) => void;
    let method_8159: (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 855 obf: h._pnr
            field_8704: number;
            // 855 obf: h._pnp
            field_8705: number;
        } | null
    ) => void;

    let var4: {
        // 855 obf: h._dkz
        method_6462: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => unknown;

        // 855 obf: h._dld
        bindOnscreenFramebuffer: (arg0: { setColorRenderbufferTexture: (arg0: Texture2D) => void } | null) => void;

        // 855 obf: h._dlc
        blitTextureToFramebuffer: (
            arg0: Texture2D,
            arg1: {
                // 855 obf: h._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            },
            arg2: boolean,
            arg3: number,
            arg4: undefined,
            arg5: undefined
        ) => void;

        // 855 obf: h._dij
        pushClipping: () => void;

        // 855 obf: h._dil
        popClipping: () => void;

        // 855 obf: h._dif
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 855 obf: h.enableScissorTest
        enableScissorTest: () => void;
        // 855 obf: h.gl
        gl: WebGLRenderingContext;

        // 855 obf: h._dkq
        disableScissorTest: () => void;

        // 855 obf: h._djc
        isTextureFloatSupported: () => unknown;
    };
    let var5: {
        // 855 obf: h._lie
        getTexture: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number };
    };
    let var6: number;

    let var7: number;
    let var8: number | undefined;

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

    const method_8150 = (arg0: number) => {
        const var1 = var12[arg0];
        if (var1 === undefined) {
            return 0;
        } else {
            return (var1.field_8704! + 1) * var6 + var1.field_8705! + 1;
        }
    };

    method_8152 = (arg0: unknown, arg1: unknown) => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.field_8700 + 2;
        for (let var2 = 0; var2 < var6; var2++) {
            slotFind: for (let var3 = 0; var3 < var6; var3++) {
                if (var11![(var2 * var6 + var3) * field_9347 + field_9348] === field_9352) {
                    if (var3 + var1 > var6) {
                        continue slotFind;
                    }
                    if (var2 + var1 > var6) {
                        continue slotFind;
                    }
                    for (let var4 = var2; var4 < var2 + var1; var4++) {
                        for (let var5 = var3; var5 < var3 + var1; var5++) {
                            if (var11![(var4 * var6 + var5) * field_9347 + field_9348] !== field_9352) {
                                continue slotFind;
                            }
                        }
                    }
                    return {
                        field_8705: var3,
                        field_8704: var2
                    };
                }
            }
        }
        return null;
    };

    method_8153 = (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: h._pnr
            field_8704: number;
            // 855 obf: h._pnp
            field_8705: number;
        } | null
    ): void => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.field_8700 + 2;
        for (let var2 = arg2!.field_8704; var2 < arg2!.field_8704 + var1; var2++) {
            for (let var3 = arg2!.field_8705; var3 < arg2!.field_8705 + var1; var3++) {
                const var4 = (var2 * var6 + var3) * field_9347;
                var11![var4 + field_9348] = arg0 as number;
                var11![var4 + field_9349] = arg1 as number;
                var11![var4 + field_9350] = 1;
            }
        }
        var12[arg0 as number] = new TextureAtlasMInstanceImpl(arg2!.field_8705, arg2!.field_8704, arg1);
    };

    const method_8154 = () => {
        let var1: {
            // 855 obf: h._fpw
            setColorRenderbufferTexture: (arg0: Texture2D) => void;
        };
        if (var10) {
            if (field_9356 === undefined) {
                field_9356 = (
                    var4.method_6462 as ((
                        arg0: typeof var8,
                        arg1: typeof var8,
                        arg2: boolean,
                        arg3: boolean,
                        arg4: boolean,
                        arg5: boolean
                    ) => ReturnType<typeof var4.method_6462>) &
                        typeof var4.method_6462
                )(var8, var8, false, false, true, true);
            }
            var1 = field_9356 as {
                // 855 obf: h._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            };
        } else {
            if (field_9355 === undefined) {
                field_9355 = (
                    var4.method_6462 as ((
                        arg0: typeof var8,
                        arg1: typeof var8,
                        arg2: boolean,
                        arg3: boolean,
                        arg4: boolean,
                        arg5: boolean
                    ) => ReturnType<typeof var4.method_6462>) &
                        typeof var4.method_6462
                )(var8, var8, false, false, false, true);
            }
            var1 = field_9355 as {
                // 855 obf: h._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            };
        }
        return var1;
    };

    const method_8155 = () => {
        if (!method_7106() || var20 === 0) {
            return;
        }
        const var1 = method_8154();
        if (!var19) {
            var4.bindOnscreenFramebuffer(var1);
        }
        var1.setColorRenderbufferTexture(var15);
        if (!var19) {
            var4.bindOnscreenFramebuffer(null);
        }
        var4.blitTextureToFramebuffer(var16, var1, false, 1, undefined, undefined);
        var4.bindOnscreenFramebuffer(null);
        var20 = 0;
    };

    const method_8156 = (): void => {
        if (!var19) {
            const var1 = method_8154();
            var4.bindOnscreenFramebuffer(var1);
            var1.setColorRenderbufferTexture(var16);
            var4.pushClipping();
            var19 = true;
        }
    };

    const method_8157 = (): void => {
        if (var19) {
            var4.bindOnscreenFramebuffer(null);
            var4.popClipping();
            var19 = false;
        }
    };

    const method_8158 = (
        arg0: number | undefined,
        arg1: number | undefined,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void => {
        var4.setClipping(arg0! * TextureAtlasSettings.field_8700, var8! - arg1! * TextureAtlasSettings.field_8700 - arg2, arg2, arg2);
        var4.enableScissorTest();
        var4.gl.clearColor(arg3, arg4, arg5, arg6);
        var4.gl.clear(var4.gl.COLOR_BUFFER_BIT);
        var4.disableScissorTest();
    };

    method_8159 = (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 855 obf: h._pnr
            field_8704: number;
            // 855 obf: h._pnp
            field_8705: number;
        } | null
    ): void => {
        const var1 = (arg1 as number) * TextureAtlasSettings.atlasTextureScale;
        const var2 = var1 / TextureAtlasSettings.field_8700 + 2;
        const var3 = var1 + TextureAtlasSettings.field_8700 * 2;
        for (let var4 = arg4!.field_8704; var4 < arg4!.field_8704 + var2; var4++) {
            for (let var5_2 = arg4!.field_8705; var5_2 < arg4!.field_8705 + var2; var5_2++) {
                var11![(var4 * var6 + var5_2) * field_9347 + field_9350] = 0;
            }
        }
        var12[arg0 as number].provisional = false;
        const var6_2 = var5.getTexture(arg0, arg1, var10);
        if (var6_2 === null) {
            if (arg2 && arg3 !== AlphaMode.OPAQUE) {
                method_8156();
                method_8158(arg4!.field_8705, arg4!.field_8704, var3, 1, 1, 1, 0);
                method_8157();
            }
            var13[arg0 as number] = true;
            var14 = true;
        } else if (var6_2 !== undefined) {
            let var7 = (
                method_8162 as ((
                    arg0: number | ArrayBuffer | ArrayLike<number>,
                    arg1_2: number | undefined,
                    arg2: typeof arg1,
                    arg3: boolean
                ) => number | ArrayBuffer | ArrayLike<number>) &
                    typeof method_8162
            )(var6_2.getData(), arg1 as number | undefined, arg1, var10);
            var7 = method_8163(var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var1, var1, var10);
            method_8161(
                arg4!.field_8705 * TextureAtlasSettings.field_8700,
                arg4!.field_8704 * TextureAtlasSettings.field_8700,
                var3,
                var3,
                false,
                var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
            );
        }
    };

    const method_8160 = (arg0: number): void => {
        const var1 = var12[arg0];
        const var2 = var1.field_8706! * TextureAtlasSettings.atlasTextureScale + TextureAtlasSettings.field_8700 * 2;
        method_8158(var1.field_8705, var1.field_8704, var2, 1, 1, 1, 1);
        delete var12[arg0];
        const var3 = (var1.field_8706! * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.field_8700 + 2;
        for (let var4 = var1.field_8704; var4! < var1.field_8704! + var3; var4!++) {
            for (let var5 = var1.field_8705; var5! < var1.field_8705! + var3; var5!++) {
                const var6_2 = (var4! * var6 + var5!) * field_9347;
                var11![var6_2 + field_9348] = field_9352;
                var11![var6_2 + field_9350] = 0;
            }
        }
        delete var13[arg0];
    };

    const method_8161 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: Float32Array | Uint8Array): void => {
        var20++;
        var16.updateRegion(arg0, arg1, arg2, arg3, arg4, arg5);
    };

    const method_8162 = (
        arg0: ArrayBuffer | ArrayLike<number> | number,
        arg1: number | undefined,
        arg2: number | undefined,
        arg3: boolean
    ) => {
        if (TextureAtlasSettings.atlasTextureScale === 1) {
            return arg0;
        }
        const var1 = arg1! * TextureAtlasSettings.atlasTextureScale;
        const var2 = arg2! * TextureAtlasSettings.atlasTextureScale;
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
                const var7 = (var5 / (var2 - 1)) * (arg2! - 1);
                const var8 = (var6 / (var1 - 1)) * (arg1! - 1);
                const var9 = (Math.floor(var7) * arg1! + Math.floor(var8)) * 4;
                const var10 = (var5 * var1 + var6) * 4;
                for (let var11 = 0; var11 < 4; var11++) {
                    var3[var10 + var11] = var4[var9 + var11];
                }
            }
        }
        return var3;
    };

    const method_8163 = (arg0: Float32Array | Uint8Array, arg1: number, arg2: number, arg3: boolean) => {
        const var1 = TextureAtlasSettings.field_8700;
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

    const method_8164 = (): void => {};

    const var21: TextureAtlas = {
        // 855 obf: h.fcg._pnw
        getSlotCount(): number {
            return var6;
        },

        // 855 obf: h.fcg._pnx
        getAtlasTextureSize(): number | undefined {
            return var8;
        },

        // 855 obf: h.fcg._bjx
        getID(): number {
            return var9;
        },

        // 855 obf: h.fcg._kd
        isFloatTexture(): boolean {
            return var10;
        },

        // 855 obf: h.fcg._pny
        createSubTextureAtlas(arg0?: { textureId: number }[]) {
            const var1 = {
                id: var9,
                floatTexels: var10
            } as {
                // 855 obf: h.id
                id: number;
                // 855 obf: h._jq
                floatTexels: boolean;
                // 855 obf: h._poa
                slotMetaDatas: Int32Array;
                // 855 obf: h._pob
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

        // 855 obf: h.fcg._pod
        serializeTextureReferences(arg0, arg1?: { textureId: number }[]): void {
            arg0.p2(var9);
            arg0.p1(var10 ? 1 : 0);
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 8);
            let var2 = 0;
            let var3 = 0;
            if (arg1 === undefined) {
                for (let var4 = 0; var4 < var7; var4++) {
                    const var5 = var4 * field_9347;
                    if (var11![var5 + field_9348] !== field_9352) {
                        arg0.p4(var4);
                        arg0.p4(var11![var5 + field_9348]);
                        arg0.p2(var11![var5 + field_9349]);
                        arg0.p1(var11![var5 + field_9350]);
                        var2++;
                    }
                }
                for (const var6 in var12) {
                    (arg0.p4 as ((arg0: string) => void) & typeof arg0.p4)(var6);
                    (var12[var6].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
            } else {
                for (let var7_2 = 0; var7_2 < arg1.length; var7_2++) {
                    arg0.p4(arg1[var7_2].textureId);
                    (var12[arg1[var7_2].textureId].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
                    var3++;
                }
                arg0.p4(-1);
                (var12[-1].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
                var3++;
            }
            const var8 = arg0.getPos();
            arg0.setPos(var1);
            arg0.p4(var2);
            arg0.p4(var3);
            arg0.setPos(var8);
        },

        // 855 obf: h.fcg._poe
        updateTextureInfoSlotIDs(
            arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[],
            arg1: unknown
        ) {
            if (arg1) {
                const var1: Record<number, number> = {};
                for (let var2 = 0; var2 < arg0.length; var2++) {
                    const var3 = method_8150(arg0[var2].textureId);
                    var1[arg0[var2].atlasSlotID] = var3;
                    arg0[var2].setAtlasSlotID(var3);
                }
                return var1;
            } else {
                for (let var4 = 0; var4 < arg0.length; var4++) {
                    arg0[var4].setAtlasSlotID(method_8150(arg0[var4].textureId));
                }
            }
        },
        getTextureSlotID: method_8150,

        // 855 obf: h.fcg._cbt
        getTextureSize(arg0: number) {
            const var1 = var12[arg0];
            if (var1 === undefined) {
                return 64;
            } else {
                return var1.field_8706! * TextureAtlasSettings.atlasTextureScale;
            }
        },

        // 855 obf: h.fcg._hdl
        useTextures(arg0: { textureId: number }[]): void {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                const var2 = arg0[var1].textureId;
                if (var2 !== -1) {
                    if (var12[var2] === undefined) {
                    }
                    var12[var2].referencers++;
                }
            }
        },

        // 855 obf: h.fcg._poh
        unuseTextures(arg0: { textureId: number }[]): void {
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

        // 855 obf: h.fcg._poj
        isTexturesReady(arg0: { textureId: number }[]): boolean {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (var12[arg0[var1].textureId] === undefined) {
                    return false;
                }
            }
            return true;
        },

        // 855 obf: h.fcg._hdv
        texturesReady(arg0: { textureId: number }[]): boolean {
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

        // 855 obf: h.fcg._pol
        isTextureAtlasUsed(): boolean {
            for (let var1 = 0; var1 < var7; var1++) {
                const var2 = var11![var1 * field_9347 + field_9348];
                if (var2 !== field_9352 && var12[var2].referencers > 0) {
                    return true;
                }
            }
            return false;
        },

        addReferences(arg0: { textureId: unknown; field_8706: unknown; method_6463: boolean; alphaMode: number }[]): boolean {
            const var1_2 = new Array<{ field_8704: number; field_8705: number } | null>(arg0.length);
            for (let var2_2 = 0; var2_2 < arg0.length; var2_2++) {
                let var3_2: unknown = arg0[var2_2].textureId;
                const var4 = arg0[var2_2].field_8706;
                if (var12[var3_2 as number] === undefined) {
                    var1_2[var2_2] = method_8152(var3_2, var4);
                    if (var1_2[var2_2] === null) {
                        for (let var5 = 0; var5 < var6; var5++) {
                            for (let var6_2 = 0; var6_2 < var6; var6_2++) {
                                const var7 = (var5 * var6 + var6_2) * field_9347;
                                if (var11![var7 + field_9348] !== field_9352 && var11![var7 + field_9350] === 1) {
                                    var11![var7 + field_9348] = field_9352;
                                    var11![var7 + field_9350] = 0;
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
                        method_8153(var3_2, var4, var1_2[var2_2]);
                    }
                }
            }
            for (let var8 = 0; var8 < arg0.length; var8++) {
                const var9: unknown = arg0[var8].textureId;
                if (var12[var9 as number].provisional) {
                    method_8159(var9, arg0[var8].field_8706, arg0[var8].method_6463, arg0[var8].alphaMode, var1_2[var8]);
                }
            }
            return true;
        },

        service(): void {
            if (var14) {
                let var1 = true;
                for (const var2 in var13) {
                    const var3 = parseInt(var2);
                    const var4 = var5.getTexture(var3, var12[var3].field_8706, var10);
                    if (var4 === null) {
                        var1 = false;
                    } else if (var4 !== undefined) {
                        const var5_2 = var12[var3];
                        const var6 = var5_2.field_8706! * TextureAtlasSettings.atlasTextureScale;
                        const var7 = var6 + TextureAtlasSettings.field_8700 * 2;
                        let var8 = method_8162(var4.getData(), var5_2.field_8706, var5_2.field_8706, var10);
                        var8 = method_8163(var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var6, var6, var10);
                        method_8161(
                            var5_2.field_8705! * TextureAtlasSettings.field_8700,
                            var5_2.field_8704! * TextureAtlasSettings.field_8700,
                            var7,
                            var7,
                            false,
                            var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
                        );
                        delete var13[var3];
                    }
                }
                if (var1) {
                    var14 = false;
                }
            }
            if (var15.isMipmapsDirty() && var17 < Date.now() - 1e3) {
                var15.generateMipmaps();
                var17 = Date.now();
            }
            if (var18.length > 0) {
                for (let var9 = 0; var9 < var18.length; var9++) {
                    const var10_2 = var18[var9];
                    if (var12[var10_2] === undefined || var12[var10_2].referencers > 0) {
                        continue;
                    }
                    method_8156();
                    method_8160(var10_2);
                }
                method_8157();
                var18.length = 0;
            }
            method_8155();
        },

        printEntries(arg0: unknown): void {
            (console as typeof console & { log: (arg0: string) => void }).log('Texture atlas entries for atlas ' + arg0 + ':');
            for (const var1 in var12) {
                const var2 = var12[var1];
                (console as typeof console & { log: (arg0: string) => void }).log(
                    var1 +
                        ' === x ' +
                        var2.field_8705 +
                        ', y ' +
                        var2.field_8704 +
                        ', size ' +
                        var2.field_8706! * TextureAtlasSettings.atlasTextureScale +
                        ' (source ' +
                        var2.field_8706 +
                        '), referencers ' +
                        var2.referencers +
                        ', provisional ' +
                        var2.provisional
                );
            }
        },

        applyAnisotropicFilter(): void {
            var16.setFilterAnistropic(true);
        },

        getTextureId: () => var15.getTextureId(),

        destroy(): void {
            var15.decRefCount();
        }
    };

    const method_8169 = (): void => {
        if (var10) {
            var6 = TextureAtlasSettings.field_8702;
        } else {
            var6 = TextureAtlasSettings.field_8701;
        }
        var7 = var6 * var6;
        var8 = var6 * TextureAtlasSettings.field_8700;
        const var1 = Math.ceil(Math.log(var8) / Math.log(2));
        var8 = Math.pow(2, var1);
        if (var11 === undefined) {
            var11 = new Int32Array(var7 * field_9347);
            for (let var2 = 0; var2 < var7; var2++) {
                var11[var2 * field_9347 + field_9348] = field_9352;
            }
        }
        for (let var3 = 0; var3 < 3; var3++) {
            for (let var4 = 0; var4 < 3; var4++) {
                const var5 = (var3 * var6 + var4) * field_9347;
                var11[var5 + field_9348] = field_9351;
                var11[var5 + field_9349] = TextureAtlasSettings.field_8700;
                var11[var5 + field_9350] = 0;
            }
        }
        var12[-1] = new TextureAtlasMInstanceImpl(1, 1, TextureAtlasSettings.field_8700);
        var12[-1].provisional = false;
    };
    if (arg0.field_8698 !== undefined && arg0.textureManager !== undefined && arg0.id !== undefined) {
        var4 = arg0.field_8698;
        var5 = arg0.textureManager;
        var9 = arg0.id;
        if (arg0.floatTexels !== undefined) {
            var10 = arg0.floatTexels;
        }
        if (var10 && !var4.isTextureFloatSupported()) {
            throw new Error('2767 ');
        }
        method_8169();
        let var39: Float32Array | Uint32Array;
        if (var10) {
            var39 = new Float32Array(var8! * var8! * 4);
        } else {
            var39 = new Uint32Array(var8! * var8!);
        }
        const var40 = var8! * var8!;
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
        var15.incRefCount();
        var15.uploadState();
        if (method_7106()) {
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
            var16.incRefCount();
            var16.uploadState();
        } else {
            var16 = var15;
            var16.incRefCount();
        }
    } else if (arg0.field_8703 !== undefined) {
        var9 = arg0.field_8703.id;
        var10 = arg0.field_8703.floatTexels;
        if (arg0.field_8703.slotMetaDatas !== undefined) {
            var11 = arg0.field_8703.slotMetaDatas;
        }
        var12 = arg0.field_8703.texturesReferences as Record<number, TextureAtlasMInstance>;
        method_8169();
    } else if (arg0.serialisedAtlas !== undefined) {
        var9 = arg0.serialisedAtlas.g2();
        var10 = arg0.serialisedAtlas.g1() === 1;
        method_8169();
        const var43 = arg0.serialisedAtlas.g4();
        const var44 = arg0.serialisedAtlas.g4();
        for (let index = 0; index < var43; index++) {
            const var45 = arg0.serialisedAtlas.g4();
            var11![var45 * field_9347 + field_9348] = arg0.serialisedAtlas.g4s();
            var11![var45 * field_9347 + field_9349] = arg0.serialisedAtlas.g2();
            var11![var45 * field_9347 + field_9350] = arg0.serialisedAtlas.g1();
        }
        for (let var46 = 0; var46 < var44; var46++) {
            const var47 = arg0.serialisedAtlas.g4s();
            var12[var47] = new TextureAtlasMInstanceImpl(undefined, undefined, undefined, arg0.serialisedAtlas);
        }
    } else {
        throw new Error('2768 ');
    }

    return var21;
};
