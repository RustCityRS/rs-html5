import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { console } from '../../../../../statement176';
import { ClientPlatform } from '../../../../constants/ClientPlatform';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { AlphaMode } from '../../constants/AlphaMode';
import { TextureAtlasSettings } from './TextureAtlasSettings';

// 858 obf: g.fcg
export interface TextureAtlas {
    // 858 obf: g.fcg._pnw
    getSlotCount: () => number;

    // 858 obf: g.fcg._pnx
    getAtlasTextureSize: () => number | undefined;

    // 858 obf: g.fcg._bjx
    getID: () => number;

    // 858 obf: g.fcg._kd
    isFloatTexture: () => boolean;

    // 858 obf: g.fcg._pny
    createSubTextureAtlas: (arg0?: { textureId: number }[]) => {
        id: number;
        floatTexels: boolean;
        slotMetaDatas: Int32Array;
        texturesReferences: unknown;
    };

    // 858 obf: g.fcg._pod
    serializeTextureReferences: (
        arg0: {
            // 858 obf: g._lhi
            p2: (arg0: number) => void;

            // 858 obf: g._lhh
            p1: (arg0: number) => void;

            // 858 obf: g._loi
            getPos: () => number;

            // 858 obf: g._loj
            setPos: (arg0: number) => void;

            // 858 obf: g._loz
            p4: (arg0: number) => void;
        },
        arg1?: { textureId: number }[]
    ) => void;

    // 858 obf: g.fcg._poe
    updateTextureInfoSlotIDs: (
        arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[],
        arg1: unknown
    ) => unknown;

    // 858 obf: g.fcg._pog
    getTextureSlotID: (arg0: number) => number;

    // 858 obf: g.fcg._cbt
    getTextureSize: (arg0: number) => number;

    // 858 obf: g.fcg._hdl
    useTextures: (arg0: { textureId: number }[]) => void;

    // 858 obf: g.fcg._poh
    unuseTextures: (arg0: { textureId: number }[]) => void;

    // 858 obf: g.fcg._poj
    isTexturesReady: (arg0: { textureId: number }[]) => boolean;

    // 858 obf: g.fcg._hdv
    texturesReady: (arg0: { textureId: number }[]) => boolean;

    // 858 obf: g.fcg._pol
    isTextureAtlasUsed: () => boolean;

    // 858 obf: g.fcg._pon
    addReferences: (arg0: { textureId: unknown; field_6990: unknown; method_5275: boolean; alphaMode: number }[]) => boolean;

    // 858 obf: g.fcg._qf
    service: () => void;

    // 858 obf: g.fcg._poo
    printEntries: (arg0: unknown) => void;

    // 858 obf: g.fcg._lij
    applyAnisotropicFilter: () => void;

    // 858 obf: g.fcg._gbs
    getTextureId: () => unknown;

    // 858 obf: g.fcg._kb
    destroy: () => void;
}

// 858 obf: g.fcg.m
type TextureAtlasMInstance = TextureAtlasMInstanceImpl;

// 858 obf: g.fcg.r
const field_7631 = 3;
// 858 obf: g.fcg.b
const field_7632 = 0;
// 858 obf: g.fcg.o
const field_7633 = 1;
// 858 obf: g.fcg.l
const field_7634 = 2;
// 858 obf: g.fcg.i
const field_7635 = -1;
// 858 obf: g.fcg.c
const field_7636 = -2;
// 858 obf: g.fcg.q
const field_7637 = new Array<unknown>(5);
// 858 obf: g.fcg.d
const field_7638 = new Array<unknown>(5);
// 858 obf: g.fcg.h
let field_7639: unknown;
// 858 obf: g.fcg.p
let field_7640: unknown;
// 858 obf: g.fcg.k
let field_7641: boolean | undefined = undefined;

// 858 obf: g.fcg.g
const method_5920 = () => {
    if (field_7641 === undefined) {
        field_7641 = ClientPlatform.isMacOS();
    }
    return field_7641;
};
// 858 obf: g.fcg.j
const field_7642 = new Array<Uint8Array | Float32Array>(5);
// 858 obf: g.fcg.n
const field_7643 = new Array<Uint8Array | Float32Array>(5);

// 858 obf: g.fcg.e
const method_5921 = (arg0: number, arg1: unknown) => {
    const var1 = arg0 / TextureAtlasSettings.field_6984;
    if (!arg1) {
        if (field_7642[var1] !== undefined) {
            return field_7642[var1];
        } else {
            const var2: Uint8Array | Float32Array = new Uint8Array(arg0 * arg0 * 4);
            field_7642[var1] = var2;
            return var2;
        }
    } else if (field_7643[var1] !== undefined) {
        return field_7643[var1];
    } else {
        const var3: Uint8Array | Float32Array = new Float32Array(arg0 * arg0 * 4);
        field_7643[var1] = var3;
        return var3;
    }
};
// 858 obf: g.fcg.m
class TextureAtlasMInstanceImpl {
    // 858 obf: g.fcg.m._pnp
    readonly field_6989: number | undefined;
    // 858 obf: g.fcg.m._pnr
    readonly field_6988: number | undefined;
    // 858 obf: g.fcg.m._cbg
    readonly field_6990: number | undefined;
    // 858 obf: g.fcg.m._pns
    referencers: number;
    // 858 obf: g.fcg.m._pnu
    provisional: boolean;

    // 858 obf: g.fcg.m.<init>
    constructor(arg0: number | undefined, arg1: number | undefined, arg2: unknown, arg3?: AssetTransferBuffer) {
        if (arg3 !== undefined) {
            this.field_6989 = arg3.g2();
            this.field_6988 = arg3.g2();
            this.field_6990 = arg3.g2();
            this.referencers = 0;
            this.provisional = arg3.g1() === 1;
        } else {
            this.field_6989 = arg0;
            this.field_6988 = arg1;
            this.field_6990 = arg2 as number | undefined;
            this.referencers = 0;
            this.provisional = true;
        }
    }

    // 858 obf: g.fcg.m._dsf
    serializeToPacket(arg0: {
        // 858 obf: g._lhi
        p2: (arg0: number | undefined) => void;

        // 858 obf: g._lhh
        p1: (arg0: number) => void;
    }): void {
        arg0.p2(this.field_6989);
        arg0.p2(this.field_6988);
        arg0.p2(this.field_6990);
        arg0.p1(this.provisional ? 1 : 0);
    }

    // 858 obf: g.fcg.m._pla
    clone(): {
        field_6989: number | undefined;
        field_6988: number | undefined;
        field_6990: number | undefined;
        referencers: number;
        provisional: boolean;
    } {
        return {
            field_6989: this.field_6989,
            field_6988: this.field_6988,
            field_6990: this.field_6990,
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

// 858 obf: g.fcg.a
// 858 obf: g.fcg
export const TextureAtlas = (arg0: {
    // 858 obf: g._bi
    field_6982: {
        method_5274: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => unknown;
        bindOnscreenFramebuffer: (arg0: { setColorRenderbufferTexture: (arg0: Texture2D) => void } | null) => void;
        blitTextureToFramebuffer: (
            arg0: Texture2D,
            arg1: {
                // 858 obf: g._fpw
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
    // 858 obf: g._cee
    textureManager: {
        getTexture: (arg0: unknown, arg1: unknown, arg2: boolean) => { getData: () => ArrayBuffer | ArrayLike<number> | number };
    };
    // 858 obf: g.id
    id?: number;
    // 858 obf: g._jq
    floatTexels?: boolean;
    // 858 obf: g._hcw
    field_6987: { id: number; floatTexels: boolean; slotMetaDatas: Int32Array; texturesReferences: unknown };
    // 858 obf: g._hcx
    serialisedAtlas?: AssetTransferBuffer;
}) => {
    let method_6863: (arg0: unknown, arg1: unknown) => { field_6989: number; field_6988: number } | null;
    let method_6864: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: g._pnr
            field_6988: number;
            // 858 obf: g._pnp
            field_6989: number;
        } | null
    ) => void;
    let method_6870: (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 858 obf: g._pnr
            field_6988: number;
            // 858 obf: g._pnp
            field_6989: number;
        } | null
    ) => void;

    let var4: {
        // 858 obf: g._dkz
        method_5274: (arg0: number, arg1: number, arg2: boolean, arg3: boolean, arg4: boolean, arg5: boolean) => unknown;

        // 858 obf: g._dld
        bindOnscreenFramebuffer: (arg0: { setColorRenderbufferTexture: (arg0: Texture2D) => void } | null) => void;

        // 858 obf: g._dlc
        blitTextureToFramebuffer: (
            arg0: Texture2D,
            arg1: {
                // 858 obf: g._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            },
            arg2: boolean,
            arg3: number,
            arg4: undefined,
            arg5: undefined
        ) => void;

        // 858 obf: g._dij
        pushClipping: () => void;

        // 858 obf: g._dil
        popClipping: () => void;

        // 858 obf: g._dif
        setClipping: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

        // 858 obf: g.enableScissorTest
        enableScissorTest: () => void;
        // 858 obf: g.gl
        gl: WebGLRenderingContext;

        // 858 obf: g._dkq
        disableScissorTest: () => void;

        // 858 obf: g._djc
        isTextureFloatSupported: () => unknown;
    };
    let var5: {
        // 858 obf: g._lie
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

    const method_6861 = (arg0: number) => {
        const var1 = var12[arg0];
        if (var1 === undefined) {
            return 0;
        } else {
            return (var1.field_6988! + 1) * var6 + var1.field_6989! + 1;
        }
    };

    method_6863 = (arg0: unknown, arg1: unknown) => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.field_6984 + 2;
        for (let var2 = 0; var2 < var6; var2++) {
            slotFind: for (let var3 = 0; var3 < var6; var3++) {
                if (var11![(var2 * var6 + var3) * field_7631 + field_7632] === field_7636) {
                    if (var3 + var1 > var6) {
                        continue slotFind;
                    }
                    if (var2 + var1 > var6) {
                        continue slotFind;
                    }
                    for (let var4 = var2; var4 < var2 + var1; var4++) {
                        for (let var5 = var3; var5 < var3 + var1; var5++) {
                            if (var11![(var4 * var6 + var5) * field_7631 + field_7632] !== field_7636) {
                                continue slotFind;
                            }
                        }
                    }
                    return {
                        field_6989: var3,
                        field_6988: var2
                    };
                }
            }
        }
        return null;
    };

    method_6864 = (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: g._pnr
            field_6988: number;
            // 858 obf: g._pnp
            field_6989: number;
        } | null
    ): void => {
        const var1 = ((arg1 as number) * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.field_6984 + 2;
        for (let var2 = arg2!.field_6988; var2 < arg2!.field_6988 + var1; var2++) {
            for (let var3 = arg2!.field_6989; var3 < arg2!.field_6989 + var1; var3++) {
                const var4 = (var2 * var6 + var3) * field_7631;
                var11![var4 + field_7632] = arg0 as number;
                var11![var4 + field_7633] = arg1 as number;
                var11![var4 + field_7634] = 1;
            }
        }
        var12[arg0 as number] = new TextureAtlasMInstanceImpl(arg2!.field_6989, arg2!.field_6988, arg1);
    };

    const method_6865 = () => {
        let var1: {
            // 858 obf: g._fpw
            setColorRenderbufferTexture: (arg0: Texture2D) => void;
        };
        if (var10) {
            if (field_7640 === undefined) {
                field_7640 = (
                    var4.method_5274 as ((
                        arg0: typeof var8,
                        arg1: typeof var8,
                        arg2: boolean,
                        arg3: boolean,
                        arg4: boolean,
                        arg5: boolean
                    ) => ReturnType<typeof var4.method_5274>) &
                        typeof var4.method_5274
                )(var8, var8, false, false, true, true);
            }
            var1 = field_7640 as {
                // 858 obf: g._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            };
        } else {
            if (field_7639 === undefined) {
                field_7639 = (
                    var4.method_5274 as ((
                        arg0: typeof var8,
                        arg1: typeof var8,
                        arg2: boolean,
                        arg3: boolean,
                        arg4: boolean,
                        arg5: boolean
                    ) => ReturnType<typeof var4.method_5274>) &
                        typeof var4.method_5274
                )(var8, var8, false, false, false, true);
            }
            var1 = field_7639 as {
                // 858 obf: g._fpw
                setColorRenderbufferTexture: (arg0: Texture2D) => void;
            };
        }
        return var1;
    };

    const method_6866 = () => {
        if (!method_5920() || var20 === 0) {
            return;
        }
        const var1 = method_6865();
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

    const method_6867 = (): void => {
        if (!var19) {
            const var1 = method_6865();
            var4.bindOnscreenFramebuffer(var1);
            var1.setColorRenderbufferTexture(var16);
            var4.pushClipping();
            var19 = true;
        }
    };

    const method_6868 = (): void => {
        if (var19) {
            var4.bindOnscreenFramebuffer(null);
            var4.popClipping();
            var19 = false;
        }
    };

    const method_6869 = (
        arg0: number | undefined,
        arg1: number | undefined,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number
    ): void => {
        var4.setClipping(arg0! * TextureAtlasSettings.field_6984, var8! - arg1! * TextureAtlasSettings.field_6984 - arg2, arg2, arg2);
        var4.enableScissorTest();
        var4.gl.clearColor(arg3, arg4, arg5, arg6);
        var4.gl.clear(var4.gl.COLOR_BUFFER_BIT);
        var4.disableScissorTest();
    };

    method_6870 = (
        arg0: unknown,
        arg1: unknown,
        arg2: boolean,
        arg3: number,
        arg4: {
            // 858 obf: g._pnr
            field_6988: number;
            // 858 obf: g._pnp
            field_6989: number;
        } | null
    ): void => {
        const var1 = (arg1 as number) * TextureAtlasSettings.atlasTextureScale;
        const var2 = var1 / TextureAtlasSettings.field_6984 + 2;
        const var3 = var1 + TextureAtlasSettings.field_6984 * 2;
        for (let var4 = arg4!.field_6988; var4 < arg4!.field_6988 + var2; var4++) {
            for (let var5_2 = arg4!.field_6989; var5_2 < arg4!.field_6989 + var2; var5_2++) {
                var11![(var4 * var6 + var5_2) * field_7631 + field_7634] = 0;
            }
        }
        var12[arg0 as number].provisional = false;
        const var6_2 = var5.getTexture(arg0, arg1, var10);
        if (var6_2 === null) {
            if (arg2 && arg3 !== AlphaMode.OPAQUE) {
                method_6867();
                method_6869(arg4!.field_6989, arg4!.field_6988, var3, 1, 1, 1, 0);
                method_6868();
            }
            var13[arg0 as number] = true;
            var14 = true;
        } else if (var6_2 !== undefined) {
            let var7 = (
                method_6873 as ((
                    arg0: number | ArrayBuffer | ArrayLike<number>,
                    arg1_2: number | undefined,
                    arg2: typeof arg1,
                    arg3: boolean
                ) => number | ArrayBuffer | ArrayLike<number>) &
                    typeof method_6873
            )(var6_2.getData(), arg1 as number | undefined, arg1, var10);
            var7 = method_6874(var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var1, var1, var10);
            method_6872(
                arg4!.field_6989 * TextureAtlasSettings.field_6984,
                arg4!.field_6988 * TextureAtlasSettings.field_6984,
                var3,
                var3,
                false,
                var7 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>
            );
        }
    };

    const method_6871 = (arg0: number): void => {
        const var1 = var12[arg0];
        const var2 = var1.field_6990! * TextureAtlasSettings.atlasTextureScale + TextureAtlasSettings.field_6984 * 2;
        method_6869(var1.field_6989, var1.field_6988, var2, 1, 1, 1, 1);
        delete var12[arg0];
        const var3 = (var1.field_6990! * TextureAtlasSettings.atlasTextureScale) / TextureAtlasSettings.field_6984 + 2;
        for (let var4 = var1.field_6988; var4! < var1.field_6988! + var3; var4!++) {
            for (let var5 = var1.field_6989; var5! < var1.field_6989! + var3; var5!++) {
                const var6_2 = (var4! * var6 + var5!) * field_7631;
                var11![var6_2 + field_7632] = field_7636;
                var11![var6_2 + field_7634] = 0;
            }
        }
        delete var13[arg0];
    };

    const method_6872 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: boolean, arg5: Float32Array | Uint8Array): void => {
        var20++;
        var16.updateRegion(arg0, arg1, arg2, arg3, arg4, arg5);
    };

    const method_6873 = (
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

    const method_6874 = (arg0: Float32Array | Uint8Array, arg1: number, arg2: number, arg3: boolean) => {
        const var1 = TextureAtlasSettings.field_6984;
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

    const method_6875 = (): void => {};

    const var21: TextureAtlas = {
        // 858 obf: g.fcg._pnw
        getSlotCount(): number {
            return var6;
        },

        // 858 obf: g.fcg._pnx
        getAtlasTextureSize(): number | undefined {
            return var8;
        },

        // 858 obf: g.fcg._bjx
        getID(): number {
            return var9;
        },

        // 858 obf: g.fcg._kd
        isFloatTexture(): boolean {
            return var10;
        },

        // 858 obf: g.fcg._pny
        createSubTextureAtlas(arg0?: { textureId: number }[]) {
            const var1 = {
                id: var9,
                floatTexels: var10
            } as {
                // 858 obf: g.id
                id: number;
                // 858 obf: g._jq
                floatTexels: boolean;
                // 858 obf: g._poa
                slotMetaDatas: Int32Array;
                // 858 obf: g._pob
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

        // 858 obf: g.fcg._pod
        serializeTextureReferences(arg0, arg1?: { textureId: number }[]): void {
            arg0.p2(var9);
            arg0.p1(var10 ? 1 : 0);
            const var1 = arg0.getPos();
            arg0.setPos(var1 + 8);
            let var2 = 0;
            let var3 = 0;
            if (arg1 === undefined) {
                for (let var4 = 0; var4 < var7; var4++) {
                    const var5 = var4 * field_7631;
                    if (var11![var5 + field_7632] !== field_7636) {
                        arg0.p4(var4);
                        arg0.p4(var11![var5 + field_7632]);
                        arg0.p2(var11![var5 + field_7633]);
                        arg0.p1(var11![var5 + field_7634]);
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

        // 858 obf: g.fcg._poe
        updateTextureInfoSlotIDs(
            arg0: { textureId: number; atlasSlotID: number; setAtlasSlotID: (arg0: number) => void }[],
            arg1: unknown
        ) {
            if (arg1) {
                const var1: Record<number, number> = {};
                for (let var2 = 0; var2 < arg0.length; var2++) {
                    const var3 = method_6861(arg0[var2].textureId);
                    var1[arg0[var2].atlasSlotID] = var3;
                    arg0[var2].setAtlasSlotID(var3);
                }
                return var1;
            } else {
                for (let var4 = 0; var4 < arg0.length; var4++) {
                    arg0[var4].setAtlasSlotID(method_6861(arg0[var4].textureId));
                }
            }
        },
        getTextureSlotID: method_6861,

        // 858 obf: g.fcg._cbt
        getTextureSize(arg0: number) {
            const var1 = var12[arg0];
            if (var1 === undefined) {
                return 64;
            } else {
                return var1.field_6990! * TextureAtlasSettings.atlasTextureScale;
            }
        },

        // 858 obf: g.fcg._hdl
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

        // 858 obf: g.fcg._poh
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

        // 858 obf: g.fcg._poj
        isTexturesReady(arg0: { textureId: number }[]): boolean {
            for (let var1 = 0; var1 < arg0.length; var1++) {
                if (var12[arg0[var1].textureId] === undefined) {
                    return false;
                }
            }
            return true;
        },

        // 858 obf: g.fcg._hdv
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

        // 858 obf: g.fcg._pol
        isTextureAtlasUsed(): boolean {
            for (let var1 = 0; var1 < var7; var1++) {
                const var2 = var11![var1 * field_7631 + field_7632];
                if (var2 !== field_7636 && var12[var2].referencers > 0) {
                    return true;
                }
            }
            return false;
        },

        addReferences(arg0: { textureId: unknown; field_6990: unknown; method_5275: boolean; alphaMode: number }[]): boolean {
            const var1_2 = new Array<{ field_6988: number; field_6989: number } | null>(arg0.length);
            for (let var2_2 = 0; var2_2 < arg0.length; var2_2++) {
                let var3_2: unknown = arg0[var2_2].textureId;
                const var4 = arg0[var2_2].field_6990;
                if (var12[var3_2 as number] === undefined) {
                    var1_2[var2_2] = method_6863(var3_2, var4);
                    if (var1_2[var2_2] === null) {
                        for (let var5 = 0; var5 < var6; var5++) {
                            for (let var6_2 = 0; var6_2 < var6; var6_2++) {
                                const var7 = (var5 * var6 + var6_2) * field_7631;
                                if (var11![var7 + field_7632] !== field_7636 && var11![var7 + field_7634] === 1) {
                                    var11![var7 + field_7632] = field_7636;
                                    var11![var7 + field_7634] = 0;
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
                        method_6864(var3_2, var4, var1_2[var2_2]);
                    }
                }
            }
            for (let var8 = 0; var8 < arg0.length; var8++) {
                const var9: unknown = arg0[var8].textureId;
                if (var12[var9 as number].provisional) {
                    method_6870(var9, arg0[var8].field_6990, arg0[var8].method_5275, arg0[var8].alphaMode, var1_2[var8]);
                }
            }
            return true;
        },

        service(): void {
            if (var14) {
                let var1 = true;
                for (const var2 in var13) {
                    const var3 = parseInt(var2);
                    const var4 = var5.getTexture(var3, var12[var3].field_6990, var10);
                    if (var4 === null) {
                        var1 = false;
                    } else if (var4 !== undefined) {
                        const var5_2 = var12[var3];
                        const var6 = var5_2.field_6990! * TextureAtlasSettings.atlasTextureScale;
                        const var7 = var6 + TextureAtlasSettings.field_6984 * 2;
                        let var8 = method_6873(var4.getData(), var5_2.field_6990, var5_2.field_6990, var10);
                        var8 = method_6874(var8 as Uint8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike>, var6, var6, var10);
                        method_6872(
                            var5_2.field_6989! * TextureAtlasSettings.field_6984,
                            var5_2.field_6988! * TextureAtlasSettings.field_6984,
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
                    method_6867();
                    method_6871(var10_2);
                }
                method_6868();
                var18.length = 0;
            }
            method_6866();
        },

        printEntries(arg0: unknown): void {
            (console as typeof console & { log: (arg0: string) => void }).log('Texture atlas entries for atlas ' + arg0 + ':');
            for (const var1 in var12) {
                const var2 = var12[var1];
                (console as typeof console & { log: (arg0: string) => void }).log(
                    var1 +
                        ' === x ' +
                        var2.field_6989 +
                        ', y ' +
                        var2.field_6988 +
                        ', size ' +
                        var2.field_6990! * TextureAtlasSettings.atlasTextureScale +
                        ' (source ' +
                        var2.field_6990 +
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

    const method_6880 = (): void => {
        if (var10) {
            var6 = TextureAtlasSettings.field_6986;
        } else {
            var6 = TextureAtlasSettings.field_6985;
        }
        var7 = var6 * var6;
        var8 = var6 * TextureAtlasSettings.field_6984;
        const var1 = Math.ceil(Math.log(var8) / Math.log(2));
        var8 = Math.pow(2, var1);
        if (var11 === undefined) {
            var11 = new Int32Array(var7 * field_7631);
            for (let var2 = 0; var2 < var7; var2++) {
                var11[var2 * field_7631 + field_7632] = field_7636;
            }
        }
        for (let var3 = 0; var3 < 3; var3++) {
            for (let var4 = 0; var4 < 3; var4++) {
                const var5 = (var3 * var6 + var4) * field_7631;
                var11[var5 + field_7632] = field_7635;
                var11[var5 + field_7633] = TextureAtlasSettings.field_6984;
                var11[var5 + field_7634] = 0;
            }
        }
        var12[-1] = new TextureAtlasMInstanceImpl(1, 1, TextureAtlasSettings.field_6984);
        var12[-1].provisional = false;
    };
    if (arg0.field_6982 !== undefined && arg0.textureManager !== undefined && arg0.id !== undefined) {
        var4 = arg0.field_6982;
        var5 = arg0.textureManager;
        var9 = arg0.id;
        if (arg0.floatTexels !== undefined) {
            var10 = arg0.floatTexels;
        }
        if (var10 && !var4.isTextureFloatSupported()) {
            throw new Error('2767 ');
        }
        method_6880();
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
        if (method_5920()) {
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
    } else if (arg0.field_6987 !== undefined) {
        var9 = arg0.field_6987.id;
        var10 = arg0.field_6987.floatTexels;
        if (arg0.field_6987.slotMetaDatas !== undefined) {
            var11 = arg0.field_6987.slotMetaDatas;
        }
        var12 = arg0.field_6987.texturesReferences as Record<number, TextureAtlasMInstance>;
        method_6880();
    } else if (arg0.serialisedAtlas !== undefined) {
        var9 = arg0.serialisedAtlas.g2();
        var10 = arg0.serialisedAtlas.g1() === 1;
        method_6880();
        const var43 = arg0.serialisedAtlas.g4();
        const var44 = arg0.serialisedAtlas.g4();
        for (let index = 0; index < var43; index++) {
            const var45 = arg0.serialisedAtlas.g4();
            var11![var45 * field_7631 + field_7632] = arg0.serialisedAtlas.g4s();
            var11![var45 * field_7631 + field_7633] = arg0.serialisedAtlas.g2();
            var11![var45 * field_7631 + field_7634] = arg0.serialisedAtlas.g1();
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
