import type { AssetTransferBuffer } from '../../../../game/runetek5/assetbuilder/AssetTransferBuffer';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 780 obf: g.epn
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 780 obf: g.epn
class TextureAtlasesInfoImpl {
    // 780 obf: g.epn._hcj
    field_8583: number;
    // 780 obf: g.epn._hcl
    field_8584: number;
    // 780 obf: g.epn._hcm
    primaryTextureAtlas:
        | {
              getID: () => number;
              useTextures: (arg0: TextureInfo[] | undefined) => void;
              unuseTextures: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (arg0: AssetTransferBuffer, arg1: TextureInfo[] | undefined) => void;
              texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
              updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 780 obf: g.epn._hcn
    secondaryTextureAtlas:
        | {
              getID: () => number;
              useTextures: (arg0: TextureInfo[] | undefined) => void;
              unuseTextures: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (arg0: AssetTransferBuffer, arg1: TextureInfo[] | undefined) => void;
              texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
              updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 780 obf: g.epn._hcp
    primaryTextureInfos: TextureInfo[] | undefined;
    // 780 obf: g.epn._hcr
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 780 obf: g.epn._hcs
    primaryTextureInfoSlotIDs: unknown;
    // 780 obf: g.epn._hcu
    secondaryTextureInfoSlotIDs: unknown;

    // 780 obf: g.epn.<init>
    constructor(arg0: {
        // 780 obf: g._hcm
        primaryTextureAtlas?: unknown;
        // 780 obf: g._hcn
        secondaryTextureAtlas?: unknown;
        // 780 obf: g._hcp
        primaryTextureInfos?: TextureInfo[];
        // 780 obf: g._hcr
        secondaryTextureInfos?: TextureInfo[];
        // 780 obf: g._hcj
        field_8583?: number;
        // 780 obf: g._hcl
        field_8584?: number;
        // 780 obf: g._hdm
        field_8585?: unknown;
        // 780 obf: g._hdn
        field_8586?: unknown;
        // 780 obf: g._dax
        serialisedPacket?: AssetTransferBuffer;
        // 780 obf: g._internal_llu
        _internal_llu: unknown;
        // 780 obf: g.empty
        empty?: boolean;
    }) {
        this.field_8583 = -1;
        this.field_8584 = -1;
        this.primaryTextureAtlas = undefined;
        this.secondaryTextureAtlas = undefined;
        this.primaryTextureInfos = undefined;
        this.secondaryTextureInfos = undefined;
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
        this.init(arg0);
    }

    // 780 obf: g.epn._bg
    init(arg0: {
        // 780 obf: g._hcm
        primaryTextureAtlas?: unknown;
        // 780 obf: g._hcn
        secondaryTextureAtlas?: unknown;
        // 780 obf: g._hcp
        primaryTextureInfos?: TextureInfo[];
        // 780 obf: g._hcr
        secondaryTextureInfos?: TextureInfo[];
        // 780 obf: g._hcj
        field_8583?: number;
        // 780 obf: g._hcl
        field_8584?: number;
        // 780 obf: g._hdm
        field_8585?: unknown;
        // 780 obf: g._hdn
        field_8586?: unknown;
        // 780 obf: g._dax
        serialisedPacket?: AssetTransferBuffer;
        // 780 obf: g._internal_llu
        _internal_llu: unknown;
        // 780 obf: g.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: { p1: (arg0: number) => void; p2: (arg0: number) => void },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: { p1: (arg0: number) => void; p2: (arg0: number) => void },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            if (this.primaryTextureAtlas !== undefined) {
                this.field_8583 = this.primaryTextureAtlas.getID();
            }
            if (this.secondaryTextureAtlas !== undefined) {
                this.field_8584 = this.secondaryTextureAtlas.getID();
            }
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.useTextures();
        } else if (arg0.field_8583 !== undefined && arg0.field_8584 !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.field_8583 = arg0.field_8583;
            this.field_8584 = arg0.field_8584;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      printEntries: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      destroy: () => void;
                      applyAnisotropicFilter: () => void;
                      isFloatTexture: () => boolean;
                      isTexturesReady: (arg0: unknown[]) => unknown;
                      addReferences: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.getTextureAtlas(this.field_8583);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      printEntries: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      destroy: () => void;
                      applyAnisotropicFilter: () => void;
                      isFloatTexture: () => boolean;
                      isTexturesReady: (arg0: unknown[]) => unknown;
                      addReferences: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.getTextureAtlas(this.field_8584);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.useTextures();
        } else if ((arg0.field_8585 !== undefined || arg0.field_8586 !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            if (arg0.field_8585 !== undefined) {
                (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                    TextureAtlas as ((arg0: { field_8367: {} | null }) => TextureAtlas) & typeof TextureAtlas
                )({ field_8367: arg0.field_8585 });
                this.field_8583 = this.primaryTextureAtlas!.getID();
            }
            if (arg0.field_8586 !== undefined) {
                (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                    TextureAtlas as ((arg0: { field_8367: {} | null }) => TextureAtlas) & typeof TextureAtlas
                )({ field_8367: arg0.field_8586 });
                this.field_8584 = this.secondaryTextureAtlas!.getID();
            }
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.useTextures();
        } else if (arg0.serialisedPacket !== undefined) {
            const var1 = arg0.serialisedPacket.g1() === 0;
            if (var1) {
                if (arg0.serialisedPacket.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: AssetTransferBuffer }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.serialisedPacket });
                    this.field_8583 = this.primaryTextureAtlas!.getID();
                }
                if (arg0.serialisedPacket.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: AssetTransferBuffer }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.serialisedPacket });
                    this.field_8584 = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.field_8583 = arg0.serialisedPacket.g2s();
                if (this.field_8583 !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              printEntries: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              destroy: () => void;
                              applyAnisotropicFilter: () => void;
                              isFloatTexture: () => boolean;
                              isTexturesReady: (arg0: unknown[]) => unknown;
                              addReferences: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.getTextureAtlas(this.field_8583);
                }
                this.field_8584 = arg0.serialisedPacket.g2s();
                if (this.field_8584 !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              printEntries: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              destroy: () => void;
                              applyAnisotropicFilter: () => void;
                              isFloatTexture: () => boolean;
                              isTexturesReady: (arg0: unknown[]) => unknown;
                              addReferences: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.getTextureAtlas(this.field_8584);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.serialisedPacket.g2());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.serialisedPacket);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.serialisedPacket.g2());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.serialisedPacket);
            }
            if (arg0._internal_llu) {
                this.processAtlasBuild();
            } else {
                this.useTextures();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('2543 ');
        }
    }

    // 780 obf: g.epn._hcz
    getPrimaryTextureAtlasID(): number {
        return this.field_8583;
    }

    // 780 obf: g.epn._hdb
    getSecondaryTextureAtlasID(): number {
        return this.field_8584;
    }

    // 780 obf: g.epn._hdd
    getPrimaryTextureAtlas(): unknown {
        return this.primaryTextureAtlas;
    }

    // 780 obf: g.epn._hde
    getSecondaryTextureAtlas(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 780 obf: g.epn._hdg
    getPrimaryTextureInfos(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 780 obf: g.epn._hdh
    getSecondaryTextureInfos(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 780 obf: g.epn._hdj
    hasSecondaryTextureInfos(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 780 obf: g.epn._hdl
    useTextures(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.useTextures(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.useTextures(this.secondaryTextureInfos);
        }
    }

    // 780 obf: g.epn._kb
    destroy(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.unuseTextures(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.unuseTextures(this.secondaryTextureInfos);
        }
    }

    // 780 obf: g.epn._rv
    serialize(
        arg0: boolean,
        arg1: unknown
    ):
        | {
              field_8585: unknown;
              field_8586: unknown;
              primaryTextureInfos: TextureInfo[] | undefined;
              secondaryTextureInfos: TextureInfo[] | undefined;
              field_8583?: undefined;
              field_8584?: undefined;
          }
        | {
              field_8583: number;
              field_8584: number;
              primaryTextureInfos: TextureInfo[] | undefined;
              secondaryTextureInfos: TextureInfo[] | undefined;
              field_8585?: undefined;
              field_8586?: undefined;
          } {
        if (arg0) {
            return {
                field_8585: this.primaryTextureAtlas?.createSubTextureAtlas(arg1 ? this.primaryTextureInfos : undefined),
                field_8586: this.secondaryTextureAtlas?.createSubTextureAtlas(arg1 ? this.secondaryTextureInfos : undefined),
                primaryTextureInfos: this.primaryTextureInfos,
                secondaryTextureInfos: this.secondaryTextureInfos
            };
        } else {
            return {
                field_8583: this.field_8583,
                field_8584: this.field_8584,
                primaryTextureInfos: this.primaryTextureInfos,
                secondaryTextureInfos: this.secondaryTextureInfos
            };
        }
    }

    // 780 obf: g.epn._dsf
    serializeToPacket(arg0: AssetTransferBuffer, arg1: boolean, arg2: boolean): void {
        if (arg1) {
            arg0.p1(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.p1(0);
            } else {
                arg0.p1(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.p1(0);
            } else {
                arg0.p1(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.p1(1);
            arg0.p2(this.field_8583);
            arg0.p2(this.field_8584);
        }
        arg0.p2(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.p2(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].serializeToPacket as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 780 obf: g.epn._hdp
    method_6499(arg0: {
        // 780 obf: g._hcz
        getPrimaryTextureAtlasID: () => number;

        // 780 obf: g._hdb
        getSecondaryTextureAtlasID: () => number;

        // 780 obf: g._hdd
        getPrimaryTextureAtlas: () => unknown;

        // 780 obf: g._hde
        getSecondaryTextureAtlas: () => unknown;

        // 780 obf: g._hdg
        getPrimaryTextureInfos: () => { textureId: number }[];

        // 780 obf: g._hdh
        getSecondaryTextureInfos: () => { textureId: number }[];
    }): void {
        const var1 = arg0.getPrimaryTextureAtlasID();
        const var2 = arg0.getSecondaryTextureAtlasID();
        if (this.field_8583 === -1) {
            this.primaryTextureAtlas = arg0.getPrimaryTextureAtlas() as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: { p1: (arg0: number) => void; p2: (arg0: number) => void },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.field_8583 = var1;
        }
        if (this.field_8584 === -1) {
            this.secondaryTextureAtlas = arg0.getSecondaryTextureAtlas() as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: { p1: (arg0: number) => void; p2: (arg0: number) => void },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.field_8584 = var2;
        }
        if (var1 !== -1 && var1 !== this.field_8583) {
            throw new Error('2544 ' + var1 + '2544 ' + this.field_8583);
        }
        if (var2 !== -1 && var2 !== this.field_8584) {
            throw new Error('2545 ' + var2 + '2545 ' + this.field_8584);
        }
        if (var1 !== -1) {
            const var3 = arg0.getPrimaryTextureInfos();
            _hdt: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _hdt;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.getSecondaryTextureInfos();
            _hdu: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _hdu;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 780 obf: g.epn._hdv
    texturesReady(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.texturesReady(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.texturesReady(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 780 obf: g.epn._hdx
    processAtlasBuild(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.createTextureAtlas(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: { p1: (arg0: number) => void; p2: (arg0: number) => void },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.createTextureAtlas(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: { p1: (arg0: number) => void; p2: (arg0: number) => void },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.updateTextureInfoSlotIDs(this.primaryTextureInfos, true);
            this.field_8583 = this.primaryTextureAtlas.getID();
        } else {
            this.field_8583 = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.updateTextureInfoSlotIDs(this.secondaryTextureInfos, true);
            this.field_8584 = this.secondaryTextureAtlas.getID();
        } else {
            this.field_8584 = -1;
        }
        this.useTextures();
    }

    // 780 obf: g.epn._hdz
    resetTextureSlotIDs(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: g.epn
export const TextureAtlasesInfo = (arg0: {
    // 780 obf: g._hcm
    primaryTextureAtlas?: unknown;
    // 780 obf: g._hcn
    secondaryTextureAtlas?: unknown;
    // 780 obf: g._hcp
    primaryTextureInfos?: TextureInfo[];
    // 780 obf: g._hcr
    secondaryTextureInfos?: TextureInfo[];
    // 780 obf: g._hcj
    field_8583?: number;
    // 780 obf: g._hcl
    field_8584?: number;
    // 780 obf: g._hdm
    field_8585?: unknown;
    // 780 obf: g._hdn
    field_8586?: unknown;
    // 780 obf: g._dax
    serialisedPacket?: AssetTransferBuffer;
    // 780 obf: g._internal_llu
    _internal_llu: unknown;
    // 780 obf: g.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
