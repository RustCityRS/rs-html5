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

// 855 obf: f.ebn.a
let method_6322: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 855 obf: f.ebn.k
const field_8202 = new Float32Array(3);
// 855 obf: f.ebn.l
let field_8203: {
    // 855 obf: f._djc
    isTextureFloatSupported: () => unknown;

    // 855 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 855 obf: f.gl
    gl: WebGLRenderingContext;
};
// 855 obf: f.ebn.b
let field_8204: typeof TextureManager;
// 855 obf: f.ebn.i
let method_6323: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 855 obf: f.ebn.d
const field_8205 = {};

// 855 obf: f.ebn.c
// 855 obf: f.ebn
export class TextureAtlasManager {
    // 855 obf: f.ebn.h
    static #field_8206 = false;

    // 855 obf: f.ebn.j
    static readonly #method_6324 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_6322(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_6322(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_6323 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_6323>) &
                    typeof method_6323
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 855 obf: f.ebn.g
    static #method_6325(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_5745();
        if (arg0.method_5769()) {
            if (arg0.isHdr() && field_8203.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 855 obf: f.ebn._swt
    static getTextureAtlases(): unknown {
        return field_8205;
    }

    // 855 obf: f.ebn._swv
    static method_5804(): boolean {
        return TextureAtlasManager.#field_8206;
    }

    // 855 obf: f.ebn._swx
    static method_5805(arg0: boolean): void {
        TextureAtlasManager.#field_8206 = arg0;
    }

    // 855 obf: f.ebn._bg
    static init(arg0: {
        // 855 obf: f._bi
        field_7374: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 855 obf: f._cee
        textureManager: typeof TextureManager;
        // 855 obf: f._lic
        buildTextureAtlas: unknown;
    }): void {
        field_8203 = arg0.field_7374;
        field_8204 = arg0.textureManager;
        method_6323 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 855 obf: f.ebn._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6325(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_6324(var1, var2);
    }

    // 855 obf: f.ebn._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_7538, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6325(var5, var1, var2);
        }
        return TextureAtlasManager.#method_6324(var1, var2);
    }

    // 855 obf: f.ebn._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_8205) {
            const var2: {
                // 855 obf: f._kd
                isFloatTexture: () => boolean;

                // 855 obf: f._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 855 obf: f._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_8205 as typeof field_8205 &
                    Array<{
                        // 855 obf: f._kd
                        isFloatTexture: () => boolean;

                        // 855 obf: f._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 855 obf: f._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 855 obf: f._kd
                    isFloatTexture: () => boolean;

                    // 855 obf: f._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 855 obf: f._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 855 obf: f._kd
                            isFloatTexture: () => boolean;

                            // 855 obf: f._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 855 obf: f._pon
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
        for (var1 in field_8205) {
            const var3: {
                // 855 obf: f._kd
                isFloatTexture: () => boolean;

                // 855 obf: f._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 855 obf: f._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_8205 as typeof field_8205 &
                    Array<{
                        // 855 obf: f._kd
                        isFloatTexture: () => boolean;

                        // 855 obf: f._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 855 obf: f._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 855 obf: f._kd
                    isFloatTexture: () => boolean;

                    // 855 obf: f._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 855 obf: f._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 855 obf: f._kd
                            isFloatTexture: () => boolean;

                            // 855 obf: f._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 855 obf: f._pon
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
        while ((field_8205 as typeof field_8205 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_7374: {
                    // 855 obf: f._djc
                    isTextureFloatSupported: () => unknown;

                    // 855 obf: f.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 855 obf: f.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_7374: field_8203,
            textureManager: field_8204,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2227 ' + (arg1 ? '2227 ' : '2227 ') + '2227 ');
        }
        (field_8205 as typeof field_8205 & unknown[])[var4] = var5;
        return var5;
    }

    // 855 obf: f.ebn._cet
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
            field_8205 as typeof field_8205 &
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

    // 855 obf: f.ebn._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 855 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 855 obf: f._njk
            getEffectList: () => { isEnabled: (arg0: number) => boolean };
        }
    ): void {
        let var1: TextureAtlas | undefined = undefined;
        let var2: TextureAtlas | undefined = undefined;
        if (arg0 !== undefined && arg0 !== null) {
            var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas | undefined;
            var2 = arg0.getSecondaryTextureAtlas() as TextureAtlas | undefined;
        }
        if (var1 !== undefined) {
            const var3: unknown = field_8203.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_8203.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_8202[0] = var1.getSlotCount();
            field_8202[1] = TextureAtlasSettings.field_7538;
            field_8202[2] = var1.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_8202);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_8203.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_8203.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_8202[0] = var2.getSlotCount();
            field_8202[1] = TextureAtlasSettings.field_7538;
            field_8202[2] = var2.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_8202);
        }
    }

    // 855 obf: f.ebn._bfc
    static mainLogic(): void {}

    // 855 obf: f.ebn._poo
    static printEntries(): void {
        for (const var1 in field_8205) {
            (field_8205 as typeof field_8205 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 855 obf: f.ebn._bfd
    static mainDraw(): void {
        for (const var1 in field_8205) {
            (field_8205 as typeof field_8205 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_8205 as typeof field_8205 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_8205 as typeof field_8205 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_8205 as typeof field_8205 & Record<string, unknown>)[var1];
            }
        }
    }

    // 855 obf: f.ebn._lij
    // 855 obf: f.ebn.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_8205) {
            (field_8205 as typeof field_8205 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 855 obf: f.ebn.a
method_6322 = TextureAtlasManager.createTextureAtlas;
