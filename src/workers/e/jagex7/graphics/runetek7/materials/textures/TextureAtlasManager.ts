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

// 822 obf: e.ebn.a
let method_6333: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 822 obf: e.ebn.k
const field_8230 = new Float32Array(3);
// 822 obf: e.ebn.l
let field_8231: {
    // 822 obf: e._djc
    isTextureFloatSupported: () => unknown;

    // 822 obf: e.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 822 obf: e.gl
    gl: WebGLRenderingContext;
};
// 822 obf: e.ebn.b
let field_8232: typeof TextureManager;
// 822 obf: e.ebn.i
let method_6334: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 822 obf: e.ebn.d
const field_8233 = {};

// 822 obf: e.ebn.c
// 822 obf: e.ebn
export class TextureAtlasManager {
    // 822 obf: e.ebn.h
    static #field_8234 = false;

    // 822 obf: e.ebn.j
    static readonly #method_6335 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_6333(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_6333(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_6334 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_6334>) &
                    typeof method_6334
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 822 obf: e.ebn.g
    static #method_6336(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_5748();
        if (arg0.method_5772()) {
            if (arg0.isHdr() && field_8231.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 822 obf: e.ebn._swt
    static getTextureAtlases(): unknown {
        return field_8233;
    }

    // 822 obf: e.ebn._swv
    static method_5807(): boolean {
        return TextureAtlasManager.#field_8234;
    }

    // 822 obf: e.ebn._swx
    static method_5808(arg0: boolean): void {
        TextureAtlasManager.#field_8234 = arg0;
    }

    // 822 obf: e.ebn._bg
    static init(arg0: {
        // 822 obf: e._bi
        field_7407: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 822 obf: e._cee
        textureManager: typeof TextureManager;
        // 822 obf: e._lic
        buildTextureAtlas: unknown;
    }): void {
        field_8231 = arg0.field_7407;
        field_8232 = arg0.textureManager;
        method_6334 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 822 obf: e.ebn._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6336(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_6335(var1, var2);
    }

    // 822 obf: e.ebn._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_7566, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6336(var5, var1, var2);
        }
        return TextureAtlasManager.#method_6335(var1, var2);
    }

    // 822 obf: e.ebn._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_8233) {
            const var2: {
                // 822 obf: e._kd
                isFloatTexture: () => boolean;

                // 822 obf: e._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 822 obf: e._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_8233 as typeof field_8233 &
                    Array<{
                        // 822 obf: e._kd
                        isFloatTexture: () => boolean;

                        // 822 obf: e._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 822 obf: e._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 822 obf: e._kd
                    isFloatTexture: () => boolean;

                    // 822 obf: e._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 822 obf: e._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 822 obf: e._kd
                            isFloatTexture: () => boolean;

                            // 822 obf: e._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 822 obf: e._pon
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
        for (var1 in field_8233) {
            const var3: {
                // 822 obf: e._kd
                isFloatTexture: () => boolean;

                // 822 obf: e._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 822 obf: e._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_8233 as typeof field_8233 &
                    Array<{
                        // 822 obf: e._kd
                        isFloatTexture: () => boolean;

                        // 822 obf: e._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 822 obf: e._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 822 obf: e._kd
                    isFloatTexture: () => boolean;

                    // 822 obf: e._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 822 obf: e._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 822 obf: e._kd
                            isFloatTexture: () => boolean;

                            // 822 obf: e._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 822 obf: e._pon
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
        while ((field_8233 as typeof field_8233 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_7407: {
                    // 822 obf: e._djc
                    isTextureFloatSupported: () => unknown;

                    // 822 obf: e.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 822 obf: e.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_7407: field_8231,
            textureManager: field_8232,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2227 ' + (arg1 ? '2227 ' : '2227 ') + '2227 ');
        }
        (field_8233 as typeof field_8233 & unknown[])[var4] = var5;
        return var5;
    }

    // 822 obf: e.ebn._cet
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
            field_8233 as typeof field_8233 &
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

    // 822 obf: e.ebn._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 822 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 822 obf: e._njk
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
            const var3: unknown = field_8231.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_8231.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_8230[0] = var1.getSlotCount();
            field_8230[1] = TextureAtlasSettings.field_7566;
            field_8230[2] = var1.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_8230);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_8231.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_8231.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_8230[0] = var2.getSlotCount();
            field_8230[1] = TextureAtlasSettings.field_7566;
            field_8230[2] = var2.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_8230);
        }
    }

    // 822 obf: e.ebn._bfc
    static mainLogic(): void {}

    // 822 obf: e.ebn._poo
    static printEntries(): void {
        for (const var1 in field_8233) {
            (field_8233 as typeof field_8233 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 822 obf: e.ebn._bfd
    static mainDraw(): void {
        for (const var1 in field_8233) {
            (field_8233 as typeof field_8233 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_8233 as typeof field_8233 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_8233 as typeof field_8233 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_8233 as typeof field_8233 & Record<string, unknown>)[var1];
            }
        }
    }

    // 822 obf: e.ebn._lij
    // 822 obf: e.ebn.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_8233) {
            (field_8233 as typeof field_8233 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 822 obf: e.ebn.a
method_6333 = TextureAtlasManager.createTextureAtlas;
