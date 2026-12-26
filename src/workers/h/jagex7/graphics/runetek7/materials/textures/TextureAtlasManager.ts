import type { TextureManager } from './TextureManager';
import type { Material } from '../Material';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 855 obf: h.fbl.a
let method_7176: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 855 obf: h.fbl.k
const field_9551 = new Float32Array(3);
// 855 obf: h.fbl.l
let field_9552: {
    // 855 obf: h._djc
    isTextureFloatSupported: () => unknown;

    // 855 obf: h.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 855 obf: h.gl
    gl: WebGLRenderingContext;
};
// 855 obf: h.fbl.b
let field_9553: typeof TextureManager;
// 855 obf: h.fbl.i
let method_7177: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 855 obf: h.fbl.d
const field_9554 = {};

// 855 obf: h.fbl.c
// 855 obf: h.fbl
export class TextureAtlasManager {
    // 855 obf: h.fbl.h
    static #field_9555 = false;

    // 855 obf: h.fbl.j
    static readonly #method_7178 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_7176(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_7176(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_7177 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_7177>) &
                    typeof method_7177
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 855 obf: h.fbl.g
    static #method_7179(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_6463();
        if (arg0.method_6446()) {
            if (arg0.isHdr() && field_9552.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 855 obf: h.fbl._swt
    static getTextureAtlases(): unknown {
        return field_9554;
    }

    // 855 obf: h.fbl._swv
    static method_6752(): boolean {
        return TextureAtlasManager.#field_9555;
    }

    // 855 obf: h.fbl._swx
    static method_6753(arg0: boolean): void {
        TextureAtlasManager.#field_9555 = arg0;
    }

    // 855 obf: h.fbl._bg
    static init(arg0: {
        // 855 obf: h._bi
        field_8698: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 855 obf: h._cee
        textureManager: typeof TextureManager;
        // 855 obf: h._lic
        buildTextureAtlas: unknown;
    }): void {
        field_9552 = arg0.field_8698;
        field_9553 = arg0.textureManager;
        method_7177 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 855 obf: h.fbl._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_7179(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_7178(var1, var2);
    }

    // 855 obf: h.fbl._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_8700, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_7179(var5, var1, var2);
        }
        return TextureAtlasManager.#method_7178(var1, var2);
    }

    // 855 obf: h.fbl._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_9554) {
            const var2: {
                // 855 obf: h._kd
                isFloatTexture: () => boolean;

                // 855 obf: h._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 855 obf: h._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_9554 as typeof field_9554 &
                    Array<{
                        // 855 obf: h._kd
                        isFloatTexture: () => boolean;

                        // 855 obf: h._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 855 obf: h._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 855 obf: h._kd
                    isFloatTexture: () => boolean;

                    // 855 obf: h._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 855 obf: h._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 855 obf: h._kd
                            isFloatTexture: () => boolean;

                            // 855 obf: h._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 855 obf: h._pon
                            addReferences: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var2.isFloatTexture()) {
                continue;
            }
            if (var2.isTexturesReady(arg0)) {
                return var2;
            }
        }
        for (var1 in field_9554) {
            const var3: {
                // 855 obf: h._kd
                isFloatTexture: () => boolean;

                // 855 obf: h._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 855 obf: h._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_9554 as typeof field_9554 &
                    Array<{
                        // 855 obf: h._kd
                        isFloatTexture: () => boolean;

                        // 855 obf: h._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 855 obf: h._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 855 obf: h._kd
                    isFloatTexture: () => boolean;

                    // 855 obf: h._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 855 obf: h._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 855 obf: h._kd
                            isFloatTexture: () => boolean;

                            // 855 obf: h._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 855 obf: h._pon
                            addReferences: (arg0: TextureInfo[]) => unknown;
                        }
                    >
            )[var1];
            if (arg1 !== var3.isFloatTexture()) {
                continue;
            }
            if (var3.addReferences(arg0)) {
                return var3;
            }
        }
        let var4 = 0;
        while ((field_9554 as typeof field_9554 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_8698: {
                    // 855 obf: h._djc
                    isTextureFloatSupported: () => unknown;

                    // 855 obf: h.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 855 obf: h.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_8698: field_9552,
            textureManager: field_9553,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2951 ' + (arg1 ? '2951 ' : '2951 ') + '2951 ');
        }
        (field_9554 as typeof field_9554 & unknown[])[var4] = var5;
        return var5;
    }

    // 855 obf: h.fbl._cet
    static getTextureAtlas(arg0: number): {
        printEntries: (arg0: number) => void;
        service: () => void;
        isTextureAtlasUsed: () => unknown;
        destroy: () => void;
        applyAnisotropicFilter: () => void;
        isFloatTexture: () => boolean;
        isTexturesReady: (arg0: unknown[]) => unknown;
        addReferences: (arg0: unknown[]) => unknown;
    } {
        return (
            field_9554 as typeof field_9554 &
                {
                    printEntries: (arg0: number) => void;
                    service: () => void;
                    isTextureAtlasUsed: () => unknown;
                    destroy: () => void;
                    applyAnisotropicFilter: () => void;
                    isFloatTexture: () => boolean;
                    isTexturesReady: (arg0: unknown[]) => unknown;
                    addReferences: (arg0: unknown[]) => unknown;
                }[]
        )[arg0];
    }

    // 855 obf: h.fbl._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 855 obf: h._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 855 obf: h._njk
            getEffectList: () => { isEnabled: (arg0: number) => boolean };
        }
    ): void {
        let var1:
            | {
                  // 855 obf: h._gbs
                  getTextureId: () => unknown;

                  // 855 obf: h._pnw
                  getSlotCount: () => number;

                  // 855 obf: h._pnx
                  getAtlasTextureSize: () => number;
              }
            | undefined = undefined;
        let var2:
            | {
                  // 855 obf: h._gbs
                  getTextureId: () => unknown;

                  // 855 obf: h._pnw
                  getSlotCount: () => number;

                  // 855 obf: h._pnx
                  getAtlasTextureSize: () => number;
              }
            | undefined = undefined;
        if (arg0 !== undefined && arg0 !== null) {
            var1 = arg0.getPrimaryTextureAtlas() as
                | {
                      // 855 obf: h._gbs
                      getTextureId: () => unknown;

                      // 855 obf: h._pnw
                      getSlotCount: () => number;

                      // 855 obf: h._pnx
                      getAtlasTextureSize: () => number;
                  }
                | undefined;
            var2 = arg0.getSecondaryTextureAtlas() as
                | {
                      // 855 obf: h._gbs
                      getTextureId: () => unknown;

                      // 855 obf: h._pnw
                      getSlotCount: () => number;

                      // 855 obf: h._pnx
                      getAtlasTextureSize: () => number;
                  }
                | undefined;
        }
        if (var1 !== undefined) {
            const var3: unknown = field_9552.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_9552.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_9551[0] = var1.getSlotCount();
            field_9551[1] = TextureAtlasSettings.field_8700;
            field_9551[2] = var1.getAtlasTextureSize();
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_9551);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_9552.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_9552.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_9551[0] = var2.getSlotCount();
            field_9551[1] = TextureAtlasSettings.field_8700;
            field_9551[2] = var2.getAtlasTextureSize();
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_9551);
        }
    }

    // 855 obf: h.fbl._bfc
    static mainLogic(): void {}

    // 855 obf: h.fbl._poo
    static printEntries(): void {
        for (const var1 in field_9554) {
            (field_9554 as typeof field_9554 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 855 obf: h.fbl._bfd
    static mainDraw(): void {
        for (const var1 in field_9554) {
            (field_9554 as typeof field_9554 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_9554 as typeof field_9554 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_9554 as typeof field_9554 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_9554 as typeof field_9554 & Record<string, unknown>)[var1];
            }
        }
    }

    // 855 obf: h.fbl._lij
    // 855 obf: h.fbl.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_9554) {
            (field_9554 as typeof field_9554 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 855 obf: h.fbl.a
method_7176 = TextureAtlasManager.createTextureAtlas;
