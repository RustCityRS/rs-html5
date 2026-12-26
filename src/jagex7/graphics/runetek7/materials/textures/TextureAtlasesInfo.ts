import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 780 obf: bootstrap.iu
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 780 obf: bootstrap.iu
class TextureAtlasesInfoImpl {
    // 780 obf: bootstrap.iu._pke
    primaryTextureAtlasID: number;
    // 780 obf: bootstrap.iu._pkf
    secondaryTextureAtlasID: number;
    // 780 obf: bootstrap.iu._pkg
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_756: (arg0: TextureInfo[] | undefined) => void;
              method_757: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 780 obf: bootstrap._gcd
                      method_286: (arg0: number) => void;

                      // 780 obf: bootstrap._gcf
                      method_288: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_759: (arg0: TextureInfo[] | undefined) => boolean;
              method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 780 obf: bootstrap.iu._pkh
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_756: (arg0: TextureInfo[] | undefined) => void;
              method_757: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 780 obf: bootstrap._gcd
                      method_286: (arg0: number) => void;

                      // 780 obf: bootstrap._gcf
                      method_288: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_759: (arg0: TextureInfo[] | undefined) => boolean;
              method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 780 obf: bootstrap.iu._pkj
    primaryTextureInfos: TextureInfo[] | undefined;
    // 780 obf: bootstrap.iu._pkl
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 780 obf: bootstrap.iu._pkm
    primaryTextureInfoSlotIDs: unknown;
    // 780 obf: bootstrap.iu._pko
    secondaryTextureInfoSlotIDs: unknown;

    // 780 obf: bootstrap.iu.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._pkg
        primaryTextureAtlas?: unknown;
        // 780 obf: bootstrap._pkh
        secondaryTextureAtlas?: unknown;
        // 780 obf: bootstrap._pkj
        primaryTextureInfos?: TextureInfo[];
        // 780 obf: bootstrap._pkl
        secondaryTextureInfos?: TextureInfo[];
        // 780 obf: bootstrap._pke
        primaryTextureAtlasID?: number;
        // 780 obf: bootstrap._pkf
        secondaryTextureAtlasID?: number;
        // 780 obf: bootstrap._plb
        primaryAtlas?: unknown;
        // 780 obf: bootstrap._pld
        secondaryAtlas?: unknown;
        // 780 obf: bootstrap._myr
        field_1071?: Packet;
        // 780 obf: bootstrap._ssu
        field_1072: unknown;
        // 780 obf: bootstrap.empty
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
        this.method_7(arg0);
    }

    // 780 obf: bootstrap.iu._bi
    method_7(arg0: {
        // 780 obf: bootstrap._pkg
        primaryTextureAtlas?: unknown;
        // 780 obf: bootstrap._pkh
        secondaryTextureAtlas?: unknown;
        // 780 obf: bootstrap._pkj
        primaryTextureInfos?: TextureInfo[];
        // 780 obf: bootstrap._pkl
        secondaryTextureInfos?: TextureInfo[];
        // 780 obf: bootstrap._pke
        primaryTextureAtlasID?: number;
        // 780 obf: bootstrap._pkf
        secondaryTextureAtlasID?: number;
        // 780 obf: bootstrap._plb
        primaryAtlas?: unknown;
        // 780 obf: bootstrap._pld
        secondaryAtlas?: unknown;
        // 780 obf: bootstrap._myr
        field_1071?: Packet;
        // 780 obf: bootstrap._ssu
        field_1072: unknown;
        // 780 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_756: (arg0: TextureInfo[] | undefined) => void;
                      method_757: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: bootstrap._gcd
                              method_286: (arg0: number) => void;

                              // 780 obf: bootstrap._gcf
                              method_288: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_759: (arg0: TextureInfo[] | undefined) => boolean;
                      method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_756: (arg0: TextureInfo[] | undefined) => void;
                      method_757: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: bootstrap._gcd
                              method_286: (arg0: number) => void;

                              // 780 obf: bootstrap._gcf
                              method_288: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_759: (arg0: TextureInfo[] | undefined) => boolean;
                      method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_756();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_762: (arg0: number) => void;
                      method_452: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_607: () => void;
                      method_763: () => void;
                      method_614: () => boolean;
                      method_758: (arg0: TextureInfo[]) => unknown;
                      method_760: (arg0: TextureInfo[]) => unknown;
                  }) = TextureAtlasManager.method_926(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_762: (arg0: number) => void;
                      method_452: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_607: () => void;
                      method_763: () => void;
                      method_614: () => boolean;
                      method_758: (arg0: TextureInfo[]) => unknown;
                      method_760: (arg0: TextureInfo[]) => unknown;
                  }) = TextureAtlasManager.method_926(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_756();
        } else if ((arg0.primaryAtlas !== undefined || arg0.secondaryAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            if (arg0.primaryAtlas !== undefined) {
                (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                    TextureAtlas as ((arg0: { subTextureAtlas: {} | null }) => TextureAtlas) & typeof TextureAtlas
                )({ subTextureAtlas: arg0.primaryAtlas });
                this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
            }
            if (arg0.secondaryAtlas !== undefined) {
                (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                    TextureAtlas as ((arg0: { subTextureAtlas: {} | null }) => TextureAtlas) & typeof TextureAtlas
                )({ subTextureAtlas: arg0.secondaryAtlas });
                this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
            }
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_756();
        } else if (arg0.field_1071 !== undefined) {
            const var1 = arg0.field_1071.g1() === 0;
            if (var1) {
                if (arg0.field_1071.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_1071 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_1071.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_1071 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_1071.method_302();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_762: (arg0: number) => void;
                              method_452: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_607: () => void;
                              method_763: () => void;
                              method_614: () => boolean;
                              method_758: (arg0: TextureInfo[]) => unknown;
                              method_760: (arg0: TextureInfo[]) => unknown;
                          }) = TextureAtlasManager.method_926(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_1071.method_302();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_762: (arg0: number) => void;
                              method_452: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_607: () => void;
                              method_763: () => void;
                              method_614: () => boolean;
                              method_758: (arg0: TextureInfo[]) => unknown;
                              method_760: (arg0: TextureInfo[]) => unknown;
                          }) = TextureAtlasManager.method_926(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_1071.method_69());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_1071);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_1071.method_69());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_1071);
            }
            if (arg0.field_1072) {
                this.method_977();
            } else {
                this.method_756();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('1315 ');
        }
    }

    // 780 obf: bootstrap.iu._pkt
    method_971(): number {
        return this.primaryTextureAtlasID;
    }

    // 780 obf: bootstrap.iu._pku
    method_972(): number {
        return this.secondaryTextureAtlasID;
    }

    // 780 obf: bootstrap.iu._pkv
    method_969(): unknown {
        return this.primaryTextureAtlas;
    }

    // 780 obf: bootstrap.iu._pkw
    method_970(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 780 obf: bootstrap.iu._pkx
    method_973(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 780 obf: bootstrap.iu._pkz
    method_974(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 780 obf: bootstrap.iu._pla
    method_975(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 780 obf: bootstrap.iu._jlv
    method_756(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_756(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_756(this.secondaryTextureInfos);
        }
    }

    // 780 obf: bootstrap.iu._iq
    method_607(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_757(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_757(this.secondaryTextureInfos);
        }
    }

    // 780 obf: bootstrap.iu._bcy
    serialize(
        arg0: unknown,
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

    // 780 obf: bootstrap.iu._fvq
    method_764(
        arg0: {
            // 780 obf: bootstrap._gcd
            method_286: (arg0: number) => void;

            // 780 obf: bootstrap._gcf
            method_288: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_286(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_286(0);
            } else {
                arg0.method_286(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_286(0);
            } else {
                arg0.method_286(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_286(1);
            arg0.method_288(this.primaryTextureAtlasID);
            arg0.method_288(this.secondaryTextureAtlasID);
        }
        arg0.method_288(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_764 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_288(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_764 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 780 obf: bootstrap.iu._ple
    method_976(arg0: {
        // 780 obf: bootstrap._pkt
        method_971: () => number;

        // 780 obf: bootstrap._pku
        method_972: () => number;

        // 780 obf: bootstrap._pkv
        method_969: () => unknown;

        // 780 obf: bootstrap._pkw
        method_970: () => unknown;

        // 780 obf: bootstrap._pkx
        method_973: () => { textureId: unknown }[];

        // 780 obf: bootstrap._pkz
        method_974: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_971();
        const var2 = arg0.method_972();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_969() as
                | {
                      getID: () => number;
                      method_756: (arg0: TextureInfo[] | undefined) => void;
                      method_757: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: bootstrap._gcd
                              method_286: (arg0: number) => void;

                              // 780 obf: bootstrap._gcf
                              method_288: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_759: (arg0: TextureInfo[] | undefined) => boolean;
                      method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_970() as
                | {
                      getID: () => number;
                      method_756: (arg0: TextureInfo[] | undefined) => void;
                      method_757: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: bootstrap._gcd
                              method_286: (arg0: number) => void;

                              // 780 obf: bootstrap._gcf
                              method_288: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_759: (arg0: TextureInfo[] | undefined) => boolean;
                      method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1316 ' + var1 + '1316 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1317 ' + var2 + '1317 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_973();
            _plg: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _plg;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.method_974();
            _plh: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _plh;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 780 obf: bootstrap.iu._jlz
    method_759(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_759(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_759(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 780 obf: bootstrap.iu._pli
    method_977(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_967(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_756: (arg0: TextureInfo[] | undefined) => void;
                      method_757: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: bootstrap._gcd
                              method_286: (arg0: number) => void;

                              // 780 obf: bootstrap._gcf
                              method_288: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_759: (arg0: TextureInfo[] | undefined) => boolean;
                      method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_967(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_756: (arg0: TextureInfo[] | undefined) => void;
                      method_757: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 780 obf: bootstrap._gcd
                              method_286: (arg0: number) => void;

                              // 780 obf: bootstrap._gcf
                              method_288: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_759: (arg0: TextureInfo[] | undefined) => boolean;
                      method_753: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_753(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_753(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_756();
    }

    // 780 obf: bootstrap.iu._plj
    method_978(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.iu
export const TextureAtlasesInfo = (arg0: {
    // 780 obf: bootstrap._pkg
    primaryTextureAtlas?: unknown;
    // 780 obf: bootstrap._pkh
    secondaryTextureAtlas?: unknown;
    // 780 obf: bootstrap._pkj
    primaryTextureInfos?: TextureInfo[];
    // 780 obf: bootstrap._pkl
    secondaryTextureInfos?: TextureInfo[];
    // 780 obf: bootstrap._pke
    primaryTextureAtlasID?: number;
    // 780 obf: bootstrap._pkf
    secondaryTextureAtlasID?: number;
    // 780 obf: bootstrap._plb
    primaryAtlas?: unknown;
    // 780 obf: bootstrap._pld
    secondaryAtlas?: unknown;
    // 780 obf: bootstrap._myr
    field_1071?: Packet;
    // 780 obf: bootstrap._ssu
    field_1072: unknown;
    // 780 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
