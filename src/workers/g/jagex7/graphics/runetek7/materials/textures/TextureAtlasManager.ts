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

// 780 obf: g.fbl.a
let method_6923: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 780 obf: g.fbl.k
const field_9209 = new Float32Array(3);
// 780 obf: g.fbl.l
let field_9210: {
    // 780 obf: g._djc
    isTextureFloatSupported: () => unknown;

    // 780 obf: g.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 780 obf: g.gl
    gl: WebGLRenderingContext;
};
// 780 obf: g.fbl.b
let field_9211: typeof TextureManager;
// 780 obf: g.fbl.i
let method_6924: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 780 obf: g.fbl.d
const field_9212 = {};

// 780 obf: g.fbl.c
// 780 obf: g.fbl
export class TextureAtlasManager {
    // 780 obf: g.fbl.h
    static #field_9213 = false;

    // 780 obf: g.fbl.j
    static readonly #method_6925 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_6923(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_6923(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_6924 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_6924>) &
                    typeof method_6924
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 780 obf: g.fbl.g
    static #method_6926(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_6208();
        if (arg0.method_6191()) {
            if (arg0.isHdr() && field_9210.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 780 obf: g.fbl._swt
    static getTextureAtlases(): unknown {
        return field_9212;
    }

    // 780 obf: g.fbl._swv
    static method_6497(): boolean {
        return TextureAtlasManager.#field_9213;
    }

    // 780 obf: g.fbl._swx
    static method_6498(arg0: boolean): void {
        TextureAtlasManager.#field_9213 = arg0;
    }

    // 780 obf: g.fbl._bg
    static init(arg0: {
        // 780 obf: g._bi
        field_8362: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 780 obf: g._cee
        textureManager: typeof TextureManager;
        // 780 obf: g._lic
        buildTextureAtlas: unknown;
    }): void {
        field_9210 = arg0.field_8362;
        field_9211 = arg0.textureManager;
        method_6924 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 780 obf: g.fbl._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6926(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_6925(var1, var2);
    }

    // 780 obf: g.fbl._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_8364, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_6926(var5, var1, var2);
        }
        return TextureAtlasManager.#method_6925(var1, var2);
    }

    // 780 obf: g.fbl._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_9212) {
            const var2: {
                // 780 obf: g._kd
                isFloatTexture: () => boolean;

                // 780 obf: g._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 780 obf: g._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_9212 as typeof field_9212 &
                    Array<{
                        // 780 obf: g._kd
                        isFloatTexture: () => boolean;

                        // 780 obf: g._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 780 obf: g._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 780 obf: g._kd
                    isFloatTexture: () => boolean;

                    // 780 obf: g._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 780 obf: g._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 780 obf: g._kd
                            isFloatTexture: () => boolean;

                            // 780 obf: g._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 780 obf: g._pon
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
        for (var1 in field_9212) {
            const var3: {
                // 780 obf: g._kd
                isFloatTexture: () => boolean;

                // 780 obf: g._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 780 obf: g._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_9212 as typeof field_9212 &
                    Array<{
                        // 780 obf: g._kd
                        isFloatTexture: () => boolean;

                        // 780 obf: g._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 780 obf: g._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 780 obf: g._kd
                    isFloatTexture: () => boolean;

                    // 780 obf: g._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 780 obf: g._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 780 obf: g._kd
                            isFloatTexture: () => boolean;

                            // 780 obf: g._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 780 obf: g._pon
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
        while ((field_9212 as typeof field_9212 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_8362: {
                    // 780 obf: g._djc
                    isTextureFloatSupported: () => unknown;

                    // 780 obf: g.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 780 obf: g.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_8362: field_9210,
            textureManager: field_9211,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2951 ' + (arg1 ? '2951 ' : '2951 ') + '2951 ');
        }
        (field_9212 as typeof field_9212 & unknown[])[var4] = var5;
        return var5;
    }

    // 780 obf: g.fbl._cet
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
            field_9212 as typeof field_9212 &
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

    // 780 obf: g.fbl._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 780 obf: g._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 780 obf: g._njk
            getEffectList: () => { isEnabled: (arg0: number) => boolean };
        }
    ): void {
        let var1:
            | {
                  // 780 obf: g._gbs
                  getTextureId: () => unknown;

                  // 780 obf: g._pnw
                  getSlotCount: () => number;

                  // 780 obf: g._pnx
                  getAtlasTextureSize: () => number;
              }
            | undefined = undefined;
        let var2:
            | {
                  // 780 obf: g._gbs
                  getTextureId: () => unknown;

                  // 780 obf: g._pnw
                  getSlotCount: () => number;

                  // 780 obf: g._pnx
                  getAtlasTextureSize: () => number;
              }
            | undefined = undefined;
        if (arg0 !== undefined && arg0 !== null) {
            var1 = arg0.getPrimaryTextureAtlas() as
                | {
                      // 780 obf: g._gbs
                      getTextureId: () => unknown;

                      // 780 obf: g._pnw
                      getSlotCount: () => number;

                      // 780 obf: g._pnx
                      getAtlasTextureSize: () => number;
                  }
                | undefined;
            var2 = arg0.getSecondaryTextureAtlas() as
                | {
                      // 780 obf: g._gbs
                      getTextureId: () => unknown;

                      // 780 obf: g._pnw
                      getSlotCount: () => number;

                      // 780 obf: g._pnx
                      getAtlasTextureSize: () => number;
                  }
                | undefined;
        }
        if (var1 !== undefined) {
            const var3: unknown = field_9210.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_9210.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_9209[0] = var1.getSlotCount();
            field_9209[1] = TextureAtlasSettings.field_8364;
            field_9209[2] = var1.getAtlasTextureSize();
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_9209);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_9210.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_9210.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_9209[0] = var2.getSlotCount();
            field_9209[1] = TextureAtlasSettings.field_8364;
            field_9209[2] = var2.getAtlasTextureSize();
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_9209);
        }
    }

    // 780 obf: g.fbl._bfc
    static mainLogic(): void {}

    // 780 obf: g.fbl._poo
    static printEntries(): void {
        for (const var1 in field_9212) {
            (field_9212 as typeof field_9212 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 780 obf: g.fbl._bfd
    static mainDraw(): void {
        for (const var1 in field_9212) {
            (field_9212 as typeof field_9212 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_9212 as typeof field_9212 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_9212 as typeof field_9212 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_9212 as typeof field_9212 & Record<string, unknown>)[var1];
            }
        }
    }

    // 780 obf: g.fbl._lij
    // 780 obf: g.fbl.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_9212) {
            (field_9212 as typeof field_9212 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 780 obf: g.fbl.a
method_6923 = TextureAtlasManager.createTextureAtlas;
