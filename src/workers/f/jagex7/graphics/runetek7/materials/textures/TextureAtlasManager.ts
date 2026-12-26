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

// 858 obf: f.ebn.a
let method_5134: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 858 obf: f.ebn.k
const field_6486 = new Float32Array(3);
// 858 obf: f.ebn.l
let field_6487: {
    // 858 obf: f._djc
    isTextureFloatSupported: () => unknown;

    // 858 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 858 obf: f.gl
    gl: WebGLRenderingContext;
};
// 858 obf: f.ebn.b
let field_6488: typeof TextureManager;
// 858 obf: f.ebn.i
let method_5135: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 858 obf: f.ebn.d
const field_6489 = {};

// 858 obf: f.ebn.c
// 858 obf: f.ebn
export class TextureAtlasManager {
    // 858 obf: f.ebn.h
    static #field_6490 = false;

    // 858 obf: f.ebn.j
    static readonly #method_5136 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_5134(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_5134(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_5135 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_5135>) &
                    typeof method_5135
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 858 obf: f.ebn.g
    static #method_5137(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_4547();
        if (arg0.method_4571()) {
            if (arg0.isHdr() && field_6487.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 858 obf: f.ebn._swt
    static getTextureAtlases(): unknown {
        return field_6489;
    }

    // 858 obf: f.ebn._swv
    static method_4606(): boolean {
        return TextureAtlasManager.#field_6490;
    }

    // 858 obf: f.ebn._swx
    static method_4607(arg0: boolean): void {
        TextureAtlasManager.#field_6490 = arg0;
    }

    // 858 obf: f.ebn._bg
    static init(arg0: {
        // 858 obf: f._bi
        field_5656: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 858 obf: f._cee
        textureManager: typeof TextureManager;
        // 858 obf: f._lic
        buildTextureAtlas: unknown;
    }): void {
        field_6487 = arg0.field_5656;
        field_6488 = arg0.textureManager;
        method_5135 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 858 obf: f.ebn._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_5137(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_5136(var1, var2);
    }

    // 858 obf: f.ebn._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_5820, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_5137(var5, var1, var2);
        }
        return TextureAtlasManager.#method_5136(var1, var2);
    }

    // 858 obf: f.ebn._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_6489) {
            const var2: {
                // 858 obf: f._kd
                isFloatTexture: () => boolean;

                // 858 obf: f._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 858 obf: f._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_6489 as typeof field_6489 &
                    Array<{
                        // 858 obf: f._kd
                        isFloatTexture: () => boolean;

                        // 858 obf: f._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 858 obf: f._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 858 obf: f._kd
                    isFloatTexture: () => boolean;

                    // 858 obf: f._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 858 obf: f._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 858 obf: f._kd
                            isFloatTexture: () => boolean;

                            // 858 obf: f._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 858 obf: f._pon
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
        for (var1 in field_6489) {
            const var3: {
                // 858 obf: f._kd
                isFloatTexture: () => boolean;

                // 858 obf: f._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 858 obf: f._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_6489 as typeof field_6489 &
                    Array<{
                        // 858 obf: f._kd
                        isFloatTexture: () => boolean;

                        // 858 obf: f._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 858 obf: f._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 858 obf: f._kd
                    isFloatTexture: () => boolean;

                    // 858 obf: f._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 858 obf: f._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 858 obf: f._kd
                            isFloatTexture: () => boolean;

                            // 858 obf: f._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 858 obf: f._pon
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
        while ((field_6489 as typeof field_6489 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_5656: {
                    // 858 obf: f._djc
                    isTextureFloatSupported: () => unknown;

                    // 858 obf: f.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 858 obf: f.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_5656: field_6487,
            textureManager: field_6488,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2227 ' + (arg1 ? '2227 ' : '2227 ') + '2227 ');
        }
        (field_6489 as typeof field_6489 & unknown[])[var4] = var5;
        return var5;
    }

    // 858 obf: f.ebn._cet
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
            field_6489 as typeof field_6489 &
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

    // 858 obf: f.ebn._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 858 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 858 obf: f._njk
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
            const var3: unknown = field_6487.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_6487.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_6486[0] = var1.getSlotCount();
            field_6486[1] = TextureAtlasSettings.field_5820;
            field_6486[2] = var1.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_6486);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_6487.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_6487.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_6486[0] = var2.getSlotCount();
            field_6486[1] = TextureAtlasSettings.field_5820;
            field_6486[2] = var2.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_6486);
        }
    }

    // 858 obf: f.ebn._bfc
    static mainLogic(): void {}

    // 858 obf: f.ebn._poo
    static printEntries(): void {
        for (const var1 in field_6489) {
            (field_6489 as typeof field_6489 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 858 obf: f.ebn._bfd
    static mainDraw(): void {
        for (const var1 in field_6489) {
            (field_6489 as typeof field_6489 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_6489 as typeof field_6489 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_6489 as typeof field_6489 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_6489 as typeof field_6489 & Record<string, unknown>)[var1];
            }
        }
    }

    // 858 obf: f.ebn._lij
    // 858 obf: f.ebn.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_6489) {
            (field_6489 as typeof field_6489 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 858 obf: f.ebn.a
method_5134 = TextureAtlasManager.createTextureAtlas;
