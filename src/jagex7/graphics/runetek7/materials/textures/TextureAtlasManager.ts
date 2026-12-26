import type { TextureManager } from './TextureManager';
import type { TextureAtlasesInfo } from './TextureAtlasesInfo';
import type { RT7Core } from '../../RT7Core';
import type { Material } from '../Material';
import { AlphaMode } from '../../constants/AlphaMode';
import { EffectType } from '../../effects/EffectType';
import { MaterialManager } from '../MaterialManager';
import { ShaderElement } from '../shaders/ShaderElement';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasSettings } from './TextureAtlasSettings';
import { TextureInfo } from './TextureInfo';
import { TextureUnits } from './TextureUnits';

// 858 obf: bootstrap.bss.c
let method_3055: (arg0: TextureInfo[], arg1: boolean) => unknown;

// Candidate method: _bf = init

// 858 obf: bootstrap.bss.m
const field_2874 = new Float32Array(3);
// 858 obf: bootstrap.bss.a
let field_2875: {
    // 858 obf: bootstrap._mfm
    isTextureFloatSupported: () => boolean;

    // 858 obf: bootstrap.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
    // 858 obf: bootstrap.gl
    gl: WebGLRenderingContext;
};
// 858 obf: bootstrap.bss.g
let field_2876: typeof TextureManager;
// 858 obf: bootstrap.bss.b
let method_3056: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 858 obf: bootstrap.bss.e
const field_2877 = {};
// 858 obf: bootstrap.bss.d
// 858 obf: bootstrap.bss
export class TextureAtlasManager {
    // 858 obf: bootstrap.bss.j
    static #field_2878 = false;

    // 858 obf: bootstrap.bss.k
    static readonly #method_3057 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_3055(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_3055(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_3056 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_3056>) &
                    typeof method_3056
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 858 obf: bootstrap.bss.h
    static #method_3058(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_255();
        if (arg0.method_125()) {
            if (arg0.isHdr() && field_2875.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.bss._xza
    static getTextureAtlases(): unknown {
        return field_2877;
    }

    // 858 obf: bootstrap.bss._xzb
    static method_366(): boolean {
        return TextureAtlasManager.#field_2878;
    }

    // 858 obf: bootstrap.bss._xzc
    static method_367(arg0: boolean): void {
        TextureAtlasManager.#field_2878 = arg0;
    }

    // 858 obf: bootstrap.bss._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            isTextureFloatSupported: () => boolean;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => number;
            gl: WebGLRenderingContext;
        };
        // 858 obf: bootstrap._bst
        textureManager: typeof TextureManager;
        // 858 obf: bootstrap._uao
        buildTextureAtlas: unknown;
    }): void {
        field_2875 = arg0.field_33;
        field_2876 = arg0.textureManager;
        method_3056 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 858 obf: bootstrap.bss._xze
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_3058(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_3057(var1, var2);
    }

    // 858 obf: bootstrap.bss._xzf
    static createTextureAtlasesInfoFromMaterialIDList(arg0: ArrayLike<number>): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_354, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_3058(var5, var1, var2);
        }
        return TextureAtlasManager.#method_3057(var1, var2);
    }

    // 858 obf: bootstrap.bss._xzh
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_2877) {
            const var2: {
                // 858 obf: bootstrap._eid
                isFloatTexture: () => boolean;

                // 858 obf: bootstrap._jxg
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 858 obf: bootstrap._jxk
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_2877 as typeof field_2877 &
                    Array<{
                        // 858 obf: bootstrap._eid
                        isFloatTexture: () => boolean;

                        // 858 obf: bootstrap._jxg
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 858 obf: bootstrap._jxk
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 858 obf: bootstrap._eid
                    isFloatTexture: () => boolean;

                    // 858 obf: bootstrap._jxg
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 858 obf: bootstrap._jxk
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 858 obf: bootstrap._eid
                            isFloatTexture: () => boolean;

                            // 858 obf: bootstrap._jxg
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 858 obf: bootstrap._jxk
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
        for (var1 in field_2877) {
            const var3: {
                // 858 obf: bootstrap._eid
                isFloatTexture: () => boolean;

                // 858 obf: bootstrap._jxg
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 858 obf: bootstrap._jxk
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_2877 as typeof field_2877 &
                    Array<{
                        // 858 obf: bootstrap._eid
                        isFloatTexture: () => boolean;

                        // 858 obf: bootstrap._jxg
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 858 obf: bootstrap._jxk
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 858 obf: bootstrap._eid
                    isFloatTexture: () => boolean;

                    // 858 obf: bootstrap._jxg
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 858 obf: bootstrap._jxk
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 858 obf: bootstrap._eid
                            isFloatTexture: () => boolean;

                            // 858 obf: bootstrap._jxg
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 858 obf: bootstrap._jxk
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
        while ((field_2877 as typeof field_2877 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_33: {
                    // 858 obf: bootstrap._mfm
                    isTextureFloatSupported: () => unknown;

                    // 858 obf: bootstrap.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 858 obf: bootstrap.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_33: field_2875,
            textureManager: field_2876,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('1825 ' + (arg1 ? '1825 ' : '1825 ') + '1825 ');
        }
        (field_2877 as typeof field_2877 & unknown[])[var4] = var5;
        return var5;
    }

    // 858 obf: bootstrap.bss._btl
    static getTextureAtlas: (arg0: number) => {
        printEntries: (arg0: number) => void;
        service: () => void;
        isTextureAtlasUsed: () => unknown;
        destroy: () => void;
        applyAnisotropicFilter: () => void;
        isFloatTexture: () => boolean;
        isTexturesReady: (arg0: unknown[]) => unknown;
        addReferences: (arg0: unknown[]) => unknown;
    };

    // 858 obf: bootstrap.bss._xzj
    static bindTextureAtlases: (
        arg0: TextureAtlasesInfo,
        arg1: {
            // 858 obf: bootstrap._urm
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 858 obf: bootstrap._uqi
            getEffectList: () => { isEnabled: (arg0: number) => boolean };
        }
    ) => void;

    // 858 obf: bootstrap.bss._rv
    static mainLogic: () => void;

    // 858 obf: bootstrap.bss._jxm
    static printEntries: () => void;

    // 858 obf: bootstrap.bss._il
    static mainDraw: () => void;

    // 858 obf: bootstrap.bss._jxn
    static applyAnisotropicFilter: () => void;
}
// 858 obf: bootstrap.bss.c
method_3055 = TextureAtlasManager.createTextureAtlas;

// 858 obf: bootstrap.bss._btl
TextureAtlasManager.getTextureAtlas = (arg0: number) => {
    return (
        field_2877 as typeof field_2877 &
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
};

// 858 obf: bootstrap.bss._xzj
TextureAtlasManager.bindTextureAtlases = (
    arg0: TextureAtlasesInfo,
    arg1: {
        // 858 obf: bootstrap._urm
        setUniform: (arg0: unknown, arg1: unknown) => void;

        // 858 obf: bootstrap._uqi
        getEffectList: () => { isEnabled: (arg0: number) => boolean };
    }
): void => {
    let var1: TextureAtlas | undefined = undefined;
    let var2: TextureAtlas | undefined = undefined;
    if (arg0 !== undefined && arg0 !== null) {
        var1 = arg0.getPrimaryTextureAtlas() as TextureAtlas | undefined;
        var2 = arg0.getSecondaryTextureAtlas() as TextureAtlas | undefined;
    }
    if (var1 !== undefined) {
        const var3: unknown = field_2875.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_2875.gl.TEXTURE_2D);
        arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
        field_2874[0] = var1.getSlotCount();
        field_2874[1] = TextureAtlasSettings.field_354;
        field_2874[2] = var1.getAtlasTextureSize() as number;
        arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_2874);
    }
    if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
        const var4: unknown = field_2875.bindTexture(TextureUnits.SECONDARY_TEXTURE_ATLAS, var2.getTextureId(), field_2875.gl.TEXTURE_2D);
        arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
        field_2874[0] = var2.getSlotCount();
        field_2874[1] = TextureAtlasSettings.field_354;
        field_2874[2] = var2.getAtlasTextureSize() as number;
        arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_2874);
    }
};

// 858 obf: bootstrap.bss._rv
TextureAtlasManager.mainLogic = (): void => {};

// 858 obf: bootstrap.bss._jxm
TextureAtlasManager.printEntries = (): void => {
    for (const var1 in field_2877) {
        (field_2877 as typeof field_2877 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
    }
};

// 858 obf: bootstrap.bss._il
TextureAtlasManager.mainDraw = (): void => {
    for (const var1 in field_2877) {
        (field_2877 as typeof field_2877 & Record<string, { service: () => void }>)[var1].service();
        if (!(field_2877 as typeof field_2877 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
            (field_2877 as typeof field_2877 & Record<string, { destroy: () => void }>)[var1].destroy();
            delete (field_2877 as typeof field_2877 & Record<string, unknown>)[var1];
        }
    }
};

// 858 obf: bootstrap.bss.i
const method_3059 = (): void => {
    for (const var1 in field_2877) {
        (field_2877 as typeof field_2877 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
    }
};
// 858 obf: bootstrap.bss._jxn
TextureAtlasManager.applyAnisotropicFilter = method_3059;
