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

// 789 obf: e.ebn.a
let method_6178: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 789 obf: e.ebn.k
const field_8003 = new Float32Array(3);
// 789 obf: e.ebn.l
let field_8004: {
    // 789 obf: e._djc
    isTextureFloatSupported: () => unknown;

    // 789 obf: e.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 789 obf: e.gl
    gl: WebGLRenderingContext;
};
// 789 obf: e.ebn.b
let field_8005: typeof TextureManager;
// 789 obf: e.ebn.i
let method_6179: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 789 obf: e.ebn.d
const field_8006 = {};

// 789 obf: e.ebn.c
// 789 obf: e.ebn
export class TextureAtlasManager {
    // 789 obf: e.ebn.h
    static #field_8007 = false;

    // 789 obf: e.ebn.j
    static readonly #method_6180 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_6178(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_6178(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_6179 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_6179>) &
                    typeof method_6179
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 789 obf: e.ebn.g
    static #method_6181(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_5598();
        if (arg0.method_5621()) {
            if (arg0.isHdr() && field_8004.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 789 obf: e.ebn._swt
    static getTextureAtlases(): unknown {
        return field_8006;
    }

    // 789 obf: e.ebn._swv
    static method_5656(): boolean {
        return TextureAtlasManager.#field_8007;
    }

    // 789 obf: e.ebn._swx
    static method_5657(arg0: boolean): void {
        TextureAtlasManager.#field_8007 = arg0;
    }

    // 789 obf: e.ebn._bg
    static init(arg0: {
        // 789 obf: e._bi
        field_7184: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 789 obf: e._cee
        textureManager: typeof TextureManager;
        // 789 obf: e._lic
        buildTextureAtlas: unknown;
    }): void {
        field_8004 = arg0.field_7184;
        field_8005 = arg0.textureManager;
        method_6179 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 789 obf: e.ebn._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6181(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_6180(var1, var2);
    }

    // 789 obf: e.ebn._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_7344, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6181(var5, var1, var2);
        }
        return TextureAtlasManager.#method_6180(var1, var2);
    }

    // 789 obf: e.ebn._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_8006) {
            const var2: {
                // 789 obf: e._kd
                isFloatTexture: () => boolean;

                // 789 obf: e._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 789 obf: e._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_8006 as typeof field_8006 &
                    Array<{
                        // 789 obf: e._kd
                        isFloatTexture: () => boolean;

                        // 789 obf: e._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 789 obf: e._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 789 obf: e._kd
                    isFloatTexture: () => boolean;

                    // 789 obf: e._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 789 obf: e._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 789 obf: e._kd
                            isFloatTexture: () => boolean;

                            // 789 obf: e._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 789 obf: e._pon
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
        for (var1 in field_8006) {
            const var3: {
                // 789 obf: e._kd
                isFloatTexture: () => boolean;

                // 789 obf: e._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 789 obf: e._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_8006 as typeof field_8006 &
                    Array<{
                        // 789 obf: e._kd
                        isFloatTexture: () => boolean;

                        // 789 obf: e._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 789 obf: e._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 789 obf: e._kd
                    isFloatTexture: () => boolean;

                    // 789 obf: e._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 789 obf: e._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 789 obf: e._kd
                            isFloatTexture: () => boolean;

                            // 789 obf: e._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 789 obf: e._pon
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
        while ((field_8006 as typeof field_8006 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_7184: {
                    // 789 obf: e._djc
                    isTextureFloatSupported: () => unknown;

                    // 789 obf: e.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 789 obf: e.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_7184: field_8004,
            textureManager: field_8005,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2227 ' + (arg1 ? '2227 ' : '2227 ') + '2227 ');
        }
        (field_8006 as typeof field_8006 & unknown[])[var4] = var5;
        return var5;
    }

    // 789 obf: e.ebn._cet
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
            field_8006 as typeof field_8006 &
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

    // 789 obf: e.ebn._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 789 obf: e._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 789 obf: e._njk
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
            const var3: unknown = field_8004.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_8004.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_8003[0] = var1.getSlotCount();
            field_8003[1] = TextureAtlasSettings.field_7344;
            field_8003[2] = var1.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_8003);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_8004.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_8004.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_8003[0] = var2.getSlotCount();
            field_8003[1] = TextureAtlasSettings.field_7344;
            field_8003[2] = var2.getAtlasTextureSize() as number;
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_8003);
        }
    }

    // 789 obf: e.ebn._bfc
    static mainLogic(): void {}

    // 789 obf: e.ebn._poo
    static printEntries(): void {
        for (const var1 in field_8006) {
            (field_8006 as typeof field_8006 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 789 obf: e.ebn._bfd
    static mainDraw(): void {
        for (const var1 in field_8006) {
            (field_8006 as typeof field_8006 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_8006 as typeof field_8006 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_8006 as typeof field_8006 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_8006 as typeof field_8006 & Record<string, unknown>)[var1];
            }
        }
    }

    // 789 obf: e.ebn._lij
    // 789 obf: e.ebn.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_8006) {
            (field_8006 as typeof field_8006 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 789 obf: e.ebn.a
method_6178 = TextureAtlasManager.createTextureAtlas;
