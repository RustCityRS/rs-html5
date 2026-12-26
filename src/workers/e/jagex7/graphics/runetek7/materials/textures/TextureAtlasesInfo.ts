import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 780 obf: e.eep
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 780 obf: e.eep
class TextureAtlasesInfoImpl {
    // 780 obf: e.eep._pke
    primaryTextureAtlasID: number;
    // 780 obf: e.eep._pkf
    secondaryTextureAtlasID: number;
    // 780 obf: e.eep._hcm
    primaryTextureAtlas:
        | {
              getID: () => number;
              useTextures: (arg0: TextureInfo[] | undefined) => void;
              unuseTextures: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 780 obf: e._lhh
                      p1: (arg0: number) => void;

                      // 780 obf: e._lhi
                      p2: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
              updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 780 obf: e.eep._hcn
    secondaryTextureAtlas:
        | {
              getID: () => number;
              useTextures: (arg0: TextureInfo[] | undefined) => void;
              unuseTextures: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 780 obf: e._lhh
                      p1: (arg0: number) => void;

                      // 780 obf: e._lhi
                      p2: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
              updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 780 obf: e.eep._pkj
    primaryTextureInfos: TextureInfo[] | undefined;
    // 780 obf: e.eep._pkl
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 780 obf: e.eep._hcs
    primaryTextureInfoSlotIDs: unknown;
    // 780 obf: e.eep._hcu
    secondaryTextureInfoSlotIDs: unknown;

    // 780 obf: e.eep.<init>
    constructor(arg0: {
        // 780 obf: e._hcm
        primaryTextureAtlas?: unknown;
        // 780 obf: e._hcn
        secondaryTextureAtlas?: unknown;
        // 780 obf: e._pkj
        primaryTextureInfos?: TextureInfo[];
        // 780 obf: e._pkl
        secondaryTextureInfos?: TextureInfo[];
        // 780 obf: e._pke
        primaryTextureAtlasID?: number;
        // 780 obf: e._pkf
        secondaryTextureAtlasID?: number;
        // 780 obf: e._plb
        primaryAtlas?: unknown;
        // 780 obf: e._pld
        secondaryAtlas?: unknown;
        // 780 obf: e._dax
        serialisedPacket?: Packet;
        // 780 obf: e._internal_llu
        _internal_llu: unknown;
        // 780 obf: e.empty
        empty?: boolean;
    }) {
        this.primaryTextureAtlasID = -1;
        this.secondaryTextureAtlasID = -1;
        this.primaryTextureAtlas = undefined;
        this.secondaryTextureAtlas = undefined;
        this.primaryTextureInfos = undefined;
        this.secondaryTextureInfos = undefined;
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
        this.init(arg0);
    }

    // 780 obf: e.eep._bg
    init(arg0: {
        // 780 obf: e._hcm
        primaryTextureAtlas?: unknown;
        // 780 obf: e._hcn
        secondaryTextureAtlas?: unknown;
        // 780 obf: e._pkj
        primaryTextureInfos?: TextureInfo[];
        // 780 obf: e._pkl
        secondaryTextureInfos?: TextureInfo[];
        // 780 obf: e._pke
        primaryTextureAtlasID?: number;
        // 780 obf: e._pkf
        secondaryTextureAtlasID?: number;
        // 780 obf: e._plb
        primaryAtlas?: unknown;
        // 780 obf: e._pld
        secondaryAtlas?: unknown;
        // 780 obf: e._dax
        serialisedPacket?: Packet;
        // 780 obf: e._internal_llu
        _internal_llu: unknown;
        // 780 obf: e.empty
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
                          arg0: {
                              // 780 obf: e._lhh
                              p1: (arg0: number) => void;

                              // 780 obf: e._lhi
                              p2: (arg0: number) => void;
                          },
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
                          arg0: {
                              // 780 obf: e._lhh
                              p1: (arg0: number) => void;

                              // 780 obf: e._lhi
                              p2: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            if (this.primaryTextureAtlas !== undefined) {
                this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
            }
            if (this.secondaryTextureAtlas !== undefined) {
                this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
            }
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.useTextures();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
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
                  }) = TextureAtlasManager.getTextureAtlas(this.primaryTextureAtlasID);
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
                  }) = TextureAtlasManager.getTextureAtlas(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.useTextures();
        } else if ((arg0.primaryAtlas !== undefined || arg0.secondaryAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            if (arg0.primaryAtlas !== undefined) {
                (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                    TextureAtlas as ((arg0: { field_7206: {} | null }) => TextureAtlas) & typeof TextureAtlas
                )({ field_7206: arg0.primaryAtlas });
                this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
            }
            if (arg0.secondaryAtlas !== undefined) {
                (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                    TextureAtlas as ((arg0: { field_7206: {} | null }) => TextureAtlas) & typeof TextureAtlas
                )({ field_7206: arg0.secondaryAtlas });
                this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
            }
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.useTextures();
        } else if (arg0.serialisedPacket !== undefined) {
            const var1 = arg0.serialisedPacket.g1() === 0;
            if (var1) {
                if (arg0.serialisedPacket.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.serialisedPacket });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.serialisedPacket.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.serialisedPacket });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.serialisedPacket.g2s();
                if (this.primaryTextureAtlasID !== -1) {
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
                          }) = TextureAtlasManager.getTextureAtlas(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.serialisedPacket.g2s();
                if (this.secondaryTextureAtlasID !== -1) {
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
                          }) = TextureAtlasManager.getTextureAtlas(this.secondaryTextureAtlasID);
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
            throw new Error('1819 ');
        }
    }

    // 780 obf: e.eep._hcz
    getPrimaryTextureAtlasID(): number {
        return this.primaryTextureAtlasID;
    }

    // 780 obf: e.eep._hdb
    getSecondaryTextureAtlasID(): number {
        return this.secondaryTextureAtlasID;
    }

    // 780 obf: e.eep._hdd
    getPrimaryTextureAtlas(): unknown {
        return this.primaryTextureAtlas;
    }

    // 780 obf: e.eep._hde
    getSecondaryTextureAtlas(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 780 obf: e.eep._hdg
    getPrimaryTextureInfos(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 780 obf: e.eep._hdh
    getSecondaryTextureInfos(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 780 obf: e.eep._hdj
    hasSecondaryTextureInfos(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 780 obf: e.eep._hdl
    useTextures(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.useTextures(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.useTextures(this.secondaryTextureInfos);
        }
    }

    // 780 obf: e.eep._kb
    destroy(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.unuseTextures(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.unuseTextures(this.secondaryTextureInfos);
        }
    }

    // 780 obf: e.eep._rv
    serialize(
        arg0: boolean,
        arg1?: unknown
    ):
        | {
              primaryAtlas: unknown;
              secondaryAtlas: unknown;
              primaryTextureInfos: TextureInfo[] | undefined;
              secondaryTextureInfos: TextureInfo[] | undefined;
              primaryTextureAtlasID?: undefined;
              secondaryTextureAtlasID?: undefined;
          }
        | {
              primaryTextureAtlasID: number;
              secondaryTextureAtlasID: number;
              primaryTextureInfos: TextureInfo[] | undefined;
              secondaryTextureInfos: TextureInfo[] | undefined;
              primaryAtlas?: undefined;
              secondaryAtlas?: undefined;
          } {
        if (arg0) {
            return {
                primaryAtlas: this.primaryTextureAtlas?.createSubTextureAtlas(arg1 ? this.primaryTextureInfos : undefined),
                secondaryAtlas: this.secondaryTextureAtlas?.createSubTextureAtlas(arg1 ? this.secondaryTextureInfos : undefined),
                primaryTextureInfos: this.primaryTextureInfos,
                secondaryTextureInfos: this.secondaryTextureInfos
            };
        } else {
            return {
                primaryTextureAtlasID: this.primaryTextureAtlasID,
                secondaryTextureAtlasID: this.secondaryTextureAtlasID,
                primaryTextureInfos: this.primaryTextureInfos,
                secondaryTextureInfos: this.secondaryTextureInfos
            };
        }
    }

    // 780 obf: e.eep._dsf
    serializeToPacket(
        arg0: {
            // 780 obf: e._lhh
            p1: (arg0: number) => void;

            // 780 obf: e._lhi
            p2: (arg0: number) => void;
        },
        arg1: boolean,
        arg2: boolean
    ): void {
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
            arg0.p2(this.primaryTextureAtlasID);
            arg0.p2(this.secondaryTextureAtlasID);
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

    // 780 obf: e.eep._hdp
    method_5546(arg0: {
        // 780 obf: e._hcz
        getPrimaryTextureAtlasID: () => number;

        // 780 obf: e._hdb
        getSecondaryTextureAtlasID: () => number;

        // 780 obf: e._hdd
        getPrimaryTextureAtlas: () => unknown;

        // 780 obf: e._hde
        getSecondaryTextureAtlas: () => unknown;

        // 780 obf: e._hdg
        getPrimaryTextureInfos: () => { textureId: unknown }[];

        // 780 obf: e._hdh
        getSecondaryTextureInfos: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.getPrimaryTextureAtlasID();
        const var2 = arg0.getSecondaryTextureAtlasID();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.getPrimaryTextureAtlas() as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: e._lhh
                              p1: (arg0: number) => void;

                              // 780 obf: e._lhi
                              p2: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.getSecondaryTextureAtlas() as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: e._lhh
                              p1: (arg0: number) => void;

                              // 780 obf: e._lhi
                              p2: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1820 ' + var1 + '1820 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1821 ' + var2 + '1821 ' + this.secondaryTextureAtlasID);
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

    // 780 obf: e.eep._hdv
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

    // 780 obf: e.eep._hdx
    processAtlasBuild(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.createTextureAtlas(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      useTextures: (arg0: TextureInfo[] | undefined) => void;
                      unuseTextures: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: e._lhh
                              p1: (arg0: number) => void;

                              // 780 obf: e._lhi
                              p2: (arg0: number) => void;
                          },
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
                          arg0: {
                              // 780 obf: e._lhh
                              p1: (arg0: number) => void;

                              // 780 obf: e._lhi
                              p2: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      texturesReady: (arg0: TextureInfo[] | undefined) => boolean;
                      updateTextureInfoSlotIDs: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.updateTextureInfoSlotIDs(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.updateTextureInfoSlotIDs(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.useTextures();
    }

    // 780 obf: e.eep._hdz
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

// 780 obf: e.eep
export const TextureAtlasesInfo = (arg0: {
    // 780 obf: e._hcm
    primaryTextureAtlas?: unknown;
    // 780 obf: e._hcn
    secondaryTextureAtlas?: unknown;
    // 780 obf: e._pkj
    primaryTextureInfos?: TextureInfo[];
    // 780 obf: e._pkl
    secondaryTextureInfos?: TextureInfo[];
    // 780 obf: e._pke
    primaryTextureAtlasID?: number;
    // 780 obf: e._pkf
    secondaryTextureAtlasID?: number;
    // 780 obf: e._plb
    primaryAtlas?: unknown;
    // 780 obf: e._pld
    secondaryAtlas?: unknown;
    // 780 obf: e._dax
    serialisedPacket?: Packet;
    // 780 obf: e._internal_llu
    _internal_llu: unknown;
    // 780 obf: e.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
