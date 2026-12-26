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

// 831 obf: f.fbl.a
let method_7165: (arg0: TextureInfo[], arg1: boolean) => unknown;

// 831 obf: f.fbl.k
const field_9621 = new Float32Array(3);
// 831 obf: f.fbl.l
let field_9622: {
    // 831 obf: f._djc
    isTextureFloatSupported: () => unknown;

    // 831 obf: f.bindTexture
    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
    // 831 obf: f.gl
    gl: WebGLRenderingContext;
};
// 831 obf: f.fbl.b
let field_9623: typeof TextureManager;
// 831 obf: f.fbl.i
let method_7166: (arg0: {
    primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    primaryTextureInfos: TextureInfo[];
    secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
    secondaryTextureInfos: TextureInfo[];
}) => unknown;
// 831 obf: f.fbl.d
const field_9624 = {};

// 831 obf: f.fbl.c
// 831 obf: f.fbl
export class TextureAtlasManager {
    // 831 obf: f.fbl.h
    static #field_9625 = false;

    // 831 obf: f.fbl.j
    static readonly #method_7167 = (arg0: TextureInfo[], arg1: TextureInfo[]) => {
        if (arg0.length === 0 && arg1.length === 0) {
            return undefined;
        } else {
            const var1 = method_7165(arg0, false);
            if (var1 !== undefined) {
                (var1 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg0);
            }
            const var2 = method_7165(arg1, true);
            if (var2 !== undefined) {
                (var2 as { updateTextureInfoSlotIDs: (arg0: TextureInfo[]) => void }).updateTextureInfoSlotIDs(arg1);
            }
            return (
                method_7166 as ((arg0: {
                    primaryTextureAtlas: unknown;
                    primaryTextureInfos: TextureInfo[];
                    secondaryTextureAtlas: unknown;
                    secondaryTextureInfos: TextureInfo[];
                }) => ReturnType<typeof method_7166>) &
                    typeof method_7166
            )({
                primaryTextureAtlas: var1,
                primaryTextureInfos: arg0,
                secondaryTextureAtlas: var2,
                secondaryTextureInfos: arg1
            });
        }
    };

    // 831 obf: f.fbl.g
    static #method_7168(arg0: Material, arg1: TextureInfo[], arg2: TextureInfo[]): void {
        const var1 = arg0.getSize();
        const var2 = arg0.method_6451();
        if (arg0.method_6434()) {
            if (arg0.isHdr() && field_9622.isTextureFloatSupported()) {
                arg2.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            } else {
                arg1.push(new TextureInfo(arg0.getID(), var1, var2, arg0.getAlphaMode()));
            }
        }
    }

    private constructor() {}

    // 831 obf: f.fbl._swt
    static getTextureAtlases(): unknown {
        return field_9624;
    }

    // 831 obf: f.fbl._swv
    static method_6739(): boolean {
        return TextureAtlasManager.#field_9625;
    }

    // 831 obf: f.fbl._swx
    static method_6740(arg0: boolean): void {
        TextureAtlasManager.#field_9625 = arg0;
    }

    // 831 obf: f.fbl._bg
    static init(arg0: {
        // 831 obf: f._bi
        field_8768: {
            isTextureFloatSupported: () => unknown;
            bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
            gl: WebGLRenderingContext;
        };
        // 831 obf: f._cee
        textureManager: typeof TextureManager;
        // 831 obf: f._lic
        buildTextureAtlas: unknown;
    }): void {
        field_9622 = arg0.field_8768;
        field_9623 = arg0.textureManager;
        method_7166 = arg0.buildTextureAtlas as (arg0: {
            primaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            primaryTextureInfos: TextureInfo[];
            secondaryTextureAtlas: { updateTextureInfoSlotIDs: (arg0: unknown[]) => void } | undefined;
            secondaryTextureInfos: TextureInfo[];
        }) => unknown;
    }

    // 831 obf: f.fbl._swz
    static createTextureAtlasesInfoFromMaterials(arg0: unknown[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            if (arg0[var3] === undefined) {
                continue;
            }
            TextureAtlasManager.#method_7168(arg0[var3] as Material, var1, var2);
        }
        return TextureAtlasManager.#method_7167(var1, var2);
    }

    // 831 obf: f.fbl._sxb
    static createTextureAtlasesInfoFromMaterialIDList(arg0: number[]): unknown {
        const var1 = new Array<TextureInfo>(0);
        const var2 = new Array<TextureInfo>(0);
        for (let var3 = 0; var3 < arg0.length; var3++) {
            const var4 = arg0[var3];
            if (var4 === undefined) {
                continue;
            }
            if (var4 === -1) {
                var1.push(new TextureInfo(-1, TextureAtlasSettings.field_8770, true, AlphaMode.OPAQUE));
                continue;
            }
            const var5 = MaterialManager.getMaterial(var4);
            if (var5 === undefined) {
                continue;
            }
            TextureAtlasManager.#method_7168(var5, var1, var2);
        }
        return TextureAtlasManager.#method_7167(var1, var2);
    }

    // 831 obf: f.fbl._sxc
    static createTextureAtlas(arg0: TextureInfo[], arg1: boolean): unknown {
        let var1: string;

        if (arg0.length === 0) {
            return undefined;
        }
        for (var1 in field_9624) {
            const var2: {
                // 831 obf: f._kd
                isFloatTexture: () => boolean;

                // 831 obf: f._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 831 obf: f._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_9624 as typeof field_9624 &
                    Array<{
                        // 831 obf: f._kd
                        isFloatTexture: () => boolean;

                        // 831 obf: f._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 831 obf: f._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 831 obf: f._kd
                    isFloatTexture: () => boolean;

                    // 831 obf: f._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 831 obf: f._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 831 obf: f._kd
                            isFloatTexture: () => boolean;

                            // 831 obf: f._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 831 obf: f._pon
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
        for (var1 in field_9624) {
            const var3: {
                // 831 obf: f._kd
                isFloatTexture: () => boolean;

                // 831 obf: f._poj
                isTexturesReady: (arg0: TextureInfo[]) => unknown;

                // 831 obf: f._pon
                addReferences: (arg0: TextureInfo[]) => unknown;
            } = (
                field_9624 as typeof field_9624 &
                    Array<{
                        // 831 obf: f._kd
                        isFloatTexture: () => boolean;

                        // 831 obf: f._poj
                        isTexturesReady: (arg0: TextureInfo[]) => unknown;

                        // 831 obf: f._pon
                        addReferences: (arg0: TextureInfo[]) => unknown;
                    }> as {
                    // 831 obf: f._kd
                    isFloatTexture: () => boolean;

                    // 831 obf: f._poj
                    isTexturesReady: (arg0: TextureInfo[]) => unknown;

                    // 831 obf: f._pon
                    addReferences: (arg0: TextureInfo[]) => unknown;
                }[] &
                    Record<
                        string,
                        {
                            // 831 obf: f._kd
                            isFloatTexture: () => boolean;

                            // 831 obf: f._poj
                            isTexturesReady: (arg0: TextureInfo[]) => unknown;

                            // 831 obf: f._pon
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
        while ((field_9624 as typeof field_9624 & unknown[])[var4] !== undefined) {
            var4++;
        }
        const var5 = (
            TextureAtlas as ((arg0: {
                field_8768: {
                    // 831 obf: f._djc
                    isTextureFloatSupported: () => unknown;

                    // 831 obf: f.bindTexture
                    bindTexture: (arg0: unknown, arg1: unknown, arg2: number) => unknown;
                    // 831 obf: f.gl
                    gl: WebGLRenderingContext;
                };
                textureManager: unknown;
                id: number;
                floatTexels: boolean;
            }) => TextureAtlas) &
                typeof TextureAtlas
        )({
            field_8768: field_9622,
            textureManager: field_9623,
            id: var4,
            floatTexels: arg1
        });
        if (!(var5.addReferences as ((arg0_2: typeof arg0) => boolean) & typeof var5.addReferences)(arg0)) {
            throw new Error('2951 ' + (arg1 ? '2951 ' : '2951 ') + '2951 ');
        }
        (field_9624 as typeof field_9624 & unknown[])[var4] = var5;
        return var5;
    }

    // 831 obf: f.fbl._cet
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
            field_9624 as typeof field_9624 &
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

    // 831 obf: f.fbl._sxd
    static bindTextureAtlases(
        arg0: TextureAtlasesInfo,
        arg1: {
            // 831 obf: f._nky
            setUniform: (arg0: unknown, arg1: unknown) => void;

            // 831 obf: f._njk
            getEffectList: () => { isEnabled: (arg0: number) => boolean };
        }
    ): void {
        let var1:
            | {
                  // 831 obf: f._gbs
                  getTextureId: () => unknown;

                  // 831 obf: f._pnw
                  getSlotCount: () => number;

                  // 831 obf: f._pnx
                  getAtlasTextureSize: () => number;
              }
            | undefined = undefined;
        let var2:
            | {
                  // 831 obf: f._gbs
                  getTextureId: () => unknown;

                  // 831 obf: f._pnw
                  getSlotCount: () => number;

                  // 831 obf: f._pnx
                  getAtlasTextureSize: () => number;
              }
            | undefined = undefined;
        if (arg0 !== undefined && arg0 !== null) {
            var1 = arg0.getPrimaryTextureAtlas() as
                | {
                      // 831 obf: f._gbs
                      getTextureId: () => unknown;

                      // 831 obf: f._pnw
                      getSlotCount: () => number;

                      // 831 obf: f._pnx
                      getAtlasTextureSize: () => number;
                  }
                | undefined;
            var2 = arg0.getSecondaryTextureAtlas() as
                | {
                      // 831 obf: f._gbs
                      getTextureId: () => unknown;

                      // 831 obf: f._pnw
                      getSlotCount: () => number;

                      // 831 obf: f._pnx
                      getAtlasTextureSize: () => number;
                  }
                | undefined;
        }
        if (var1 !== undefined) {
            const var3: unknown = field_9622.bindTexture(TextureUnits.PRIMARY_TEXTURE_ATLAS, var1.getTextureId(), field_9622.gl.TEXTURE_2D);
            arg1.setUniform(ShaderElement.uTextureAtlasPrimary, var3);
            field_9621[0] = var1.getSlotCount();
            field_9621[1] = TextureAtlasSettings.field_8770;
            field_9621[2] = var1.getAtlasTextureSize();
            arg1.setUniform(ShaderElement.uAtlasMetaPrimary, field_9621);
        }
        if (var2 !== undefined && arg1.getEffectList().isEnabled(EffectType.TEXTURE_ATLAS_SECONDARY)) {
            const var4: unknown = field_9622.bindTexture(
                TextureUnits.SECONDARY_TEXTURE_ATLAS,
                var2.getTextureId(),
                field_9622.gl.TEXTURE_2D
            );
            arg1.setUniform(ShaderElement.uTextureAtlasSecondary, var4);
            field_9621[0] = var2.getSlotCount();
            field_9621[1] = TextureAtlasSettings.field_8770;
            field_9621[2] = var2.getAtlasTextureSize();
            arg1.setUniform(ShaderElement.uAtlasMetaSecondary, field_9621);
        }
    }

    // 831 obf: f.fbl._bfc
    static mainLogic(): void {}

    // 831 obf: f.fbl._poo
    static printEntries(): void {
        for (const var1 in field_9624) {
            (field_9624 as typeof field_9624 & Record<string, { printEntries: (arg0: string) => void }>)[var1].printEntries(var1);
        }
    }

    // 831 obf: f.fbl._bfd
    static mainDraw(): void {
        for (const var1 in field_9624) {
            (field_9624 as typeof field_9624 & Record<string, { service: () => void }>)[var1].service();
            if (!(field_9624 as typeof field_9624 & Record<string, { isTextureAtlasUsed: () => unknown }>)[var1].isTextureAtlasUsed()) {
                (field_9624 as typeof field_9624 & Record<string, { destroy: () => void }>)[var1].destroy();
                delete (field_9624 as typeof field_9624 & Record<string, unknown>)[var1];
            }
        }
    }

    // 831 obf: f.fbl._lij
    // 831 obf: f.fbl.e
    static applyAnisotropicFilter(): void {
        for (const var1 in field_9624) {
            (field_9624 as typeof field_9624 & Record<string, { applyAnisotropicFilter: () => void }>)[var1].applyAnisotropicFilter();
        }
    }
}

// 831 obf: f.fbl.a
method_7165 = TextureAtlasManager.createTextureAtlas;
