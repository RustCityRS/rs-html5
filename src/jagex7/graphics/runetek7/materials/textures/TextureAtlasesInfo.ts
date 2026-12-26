import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 783 obf: bootstrap.pi
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 783 obf: bootstrap.pi
class TextureAtlasesInfoImpl {
    // 783 obf: bootstrap.pi._pkb
    primaryTextureAtlasID: number;
    // 783 obf: bootstrap.pi._pkd
    secondaryTextureAtlasID: number;
    // 783 obf: bootstrap.pi._pkf
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_815: (arg0: TextureInfo[] | undefined) => void;
              method_816: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 783 obf: bootstrap._gby
                      method_454: (arg0: number) => void;

                      // 783 obf: bootstrap._gbz
                      method_456: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_818: (arg0: TextureInfo[] | undefined) => boolean;
              method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 783 obf: bootstrap.pi._pkh
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_815: (arg0: TextureInfo[] | undefined) => void;
              method_816: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 783 obf: bootstrap._gby
                      method_454: (arg0: number) => void;

                      // 783 obf: bootstrap._gbz
                      method_456: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_818: (arg0: TextureInfo[] | undefined) => boolean;
              method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 783 obf: bootstrap.pi._pkj
    primaryTextureInfos: TextureInfo[] | undefined;
    // 783 obf: bootstrap.pi._pkk
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 783 obf: bootstrap.pi._pkm
    primaryTextureInfoSlotIDs: unknown;
    // 783 obf: bootstrap.pi._pko
    secondaryTextureInfoSlotIDs: unknown;

    // 783 obf: bootstrap.pi.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._pkf
        primaryTextureAtlas?: unknown;
        // 783 obf: bootstrap._pkh
        secondaryTextureAtlas?: unknown;
        // 783 obf: bootstrap._pkj
        primaryTextureInfos?: TextureInfo[];
        // 783 obf: bootstrap._pkk
        secondaryTextureInfos?: TextureInfo[];
        // 783 obf: bootstrap._pkb
        primaryTextureAtlasID?: number;
        // 783 obf: bootstrap._pkd
        secondaryTextureAtlasID?: number;
        // 783 obf: bootstrap._plc
        primaryAtlas?: unknown;
        // 783 obf: bootstrap._pld
        secondaryAtlas?: unknown;
        // 783 obf: bootstrap._mxw
        field_1208?: Packet;
        // 783 obf: bootstrap._suc
        field_1209: unknown;
        // 783 obf: bootstrap.empty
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
        this.method_1(arg0);
    }

    // 783 obf: bootstrap.pi._bg
    method_1(arg0: {
        // 783 obf: bootstrap._pkf
        primaryTextureAtlas?: unknown;
        // 783 obf: bootstrap._pkh
        secondaryTextureAtlas?: unknown;
        // 783 obf: bootstrap._pkj
        primaryTextureInfos?: TextureInfo[];
        // 783 obf: bootstrap._pkk
        secondaryTextureInfos?: TextureInfo[];
        // 783 obf: bootstrap._pkb
        primaryTextureAtlasID?: number;
        // 783 obf: bootstrap._pkd
        secondaryTextureAtlasID?: number;
        // 783 obf: bootstrap._plc
        primaryAtlas?: unknown;
        // 783 obf: bootstrap._pld
        secondaryAtlas?: unknown;
        // 783 obf: bootstrap._mxw
        field_1208?: Packet;
        // 783 obf: bootstrap._suc
        field_1209: unknown;
        // 783 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_815: (arg0: TextureInfo[] | undefined) => void;
                      method_816: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 783 obf: bootstrap._gby
                              method_454: (arg0: number) => void;

                              // 783 obf: bootstrap._gbz
                              method_456: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_818: (arg0: TextureInfo[] | undefined) => boolean;
                      method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_815: (arg0: TextureInfo[] | undefined) => void;
                      method_816: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 783 obf: bootstrap._gby
                              method_454: (arg0: number) => void;

                              // 783 obf: bootstrap._gbz
                              method_456: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_818: (arg0: TextureInfo[] | undefined) => boolean;
                      method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_815();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_820: (arg0: number) => void;
                      method_46: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_68: () => void;
                      method_821: () => void;
                      method_181: () => boolean;
                      method_817: (arg0: TextureInfo[]) => unknown;
                      method_819: (arg0: TextureInfo[]) => unknown;
                  }) = TextureAtlasManager.method_915(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_820: (arg0: number) => void;
                      method_46: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_68: () => void;
                      method_821: () => void;
                      method_181: () => boolean;
                      method_817: (arg0: TextureInfo[]) => unknown;
                      method_819: (arg0: TextureInfo[]) => unknown;
                  }) = TextureAtlasManager.method_915(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_815();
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
            this.method_815();
        } else if (arg0.field_1208 !== undefined) {
            const var1 = arg0.field_1208.g1() === 0;
            if (var1) {
                if (arg0.field_1208.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_1208 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_1208.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_1208 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_1208.method_188();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_820: (arg0: number) => void;
                              method_46: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_68: () => void;
                              method_821: () => void;
                              method_181: () => boolean;
                              method_817: (arg0: TextureInfo[]) => unknown;
                              method_819: (arg0: TextureInfo[]) => unknown;
                          }) = TextureAtlasManager.method_915(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_1208.method_188();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_820: (arg0: number) => void;
                              method_46: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_68: () => void;
                              method_821: () => void;
                              method_181: () => boolean;
                              method_817: (arg0: TextureInfo[]) => unknown;
                              method_819: (arg0: TextureInfo[]) => unknown;
                          }) = TextureAtlasManager.method_915(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_1208.method_171());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_1208);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_1208.method_171());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_1208);
            }
            if (arg0.field_1209) {
                this.method_1071();
            } else {
                this.method_815();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('1599 ');
        }
    }

    // 783 obf: bootstrap.pi._pks
    method_1065(): number {
        return this.primaryTextureAtlasID;
    }

    // 783 obf: bootstrap.pi._pku
    method_1066(): number {
        return this.secondaryTextureAtlasID;
    }

    // 783 obf: bootstrap.pi._pkw
    method_1063(): unknown {
        return this.primaryTextureAtlas;
    }

    // 783 obf: bootstrap.pi._pky
    method_1064(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 783 obf: bootstrap.pi._pkz
    method_1067(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 783 obf: bootstrap.pi._pla
    method_1068(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 783 obf: bootstrap.pi._plb
    method_1069(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 783 obf: bootstrap.pi._jmb
    method_815(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_815(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_815(this.secondaryTextureInfos);
        }
    }

    // 783 obf: bootstrap.pi._it
    method_68(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_816(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_816(this.secondaryTextureInfos);
        }
    }

    // 783 obf: bootstrap.pi._bcp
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

    // 783 obf: bootstrap.pi._fve
    method_798(
        arg0: {
            // 783 obf: bootstrap._gby
            method_454: (arg0: number) => void;

            // 783 obf: bootstrap._gbz
            method_456: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_454(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_454(0);
            } else {
                arg0.method_454(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_454(0);
            } else {
                arg0.method_454(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_454(1);
            arg0.method_456(this.primaryTextureAtlasID);
            arg0.method_456(this.secondaryTextureAtlasID);
        }
        arg0.method_456(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_798 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_456(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_798 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 783 obf: bootstrap.pi._plf
    method_1070(arg0: {
        // 783 obf: bootstrap._pks
        method_1065: () => number;

        // 783 obf: bootstrap._pku
        method_1066: () => number;

        // 783 obf: bootstrap._pkw
        method_1063: () => unknown;

        // 783 obf: bootstrap._pky
        method_1064: () => unknown;

        // 783 obf: bootstrap._pkz
        method_1067: () => { textureId: unknown }[];

        // 783 obf: bootstrap._pla
        method_1068: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_1065();
        const var2 = arg0.method_1066();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_1063() as
                | {
                      getID: () => number;
                      method_815: (arg0: TextureInfo[] | undefined) => void;
                      method_816: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 783 obf: bootstrap._gby
                              method_454: (arg0: number) => void;

                              // 783 obf: bootstrap._gbz
                              method_456: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_818: (arg0: TextureInfo[] | undefined) => boolean;
                      method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_1064() as
                | {
                      getID: () => number;
                      method_815: (arg0: TextureInfo[] | undefined) => void;
                      method_816: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 783 obf: bootstrap._gby
                              method_454: (arg0: number) => void;

                              // 783 obf: bootstrap._gbz
                              method_456: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_818: (arg0: TextureInfo[] | undefined) => boolean;
                      method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1600 ' + var1 + '1600 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1601 ' + var2 + '1601 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_1067();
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
            const var6 = arg0.method_1068();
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

    // 783 obf: bootstrap.pi._jmg
    method_818(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_818(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_818(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 783 obf: bootstrap.pi._pli
    method_1071(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_1061(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_815: (arg0: TextureInfo[] | undefined) => void;
                      method_816: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 783 obf: bootstrap._gby
                              method_454: (arg0: number) => void;

                              // 783 obf: bootstrap._gbz
                              method_456: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_818: (arg0: TextureInfo[] | undefined) => boolean;
                      method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_1061(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_815: (arg0: TextureInfo[] | undefined) => void;
                      method_816: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 783 obf: bootstrap._gby
                              method_454: (arg0: number) => void;

                              // 783 obf: bootstrap._gbz
                              method_456: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_818: (arg0: TextureInfo[] | undefined) => boolean;
                      method_812: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_812(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_812(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_815();
    }

    // 783 obf: bootstrap.pi._plk
    method_1072(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.pi
export const TextureAtlasesInfo = (arg0: {
    // 783 obf: bootstrap._pkf
    primaryTextureAtlas?: unknown;
    // 783 obf: bootstrap._pkh
    secondaryTextureAtlas?: unknown;
    // 783 obf: bootstrap._pkj
    primaryTextureInfos?: TextureInfo[];
    // 783 obf: bootstrap._pkk
    secondaryTextureInfos?: TextureInfo[];
    // 783 obf: bootstrap._pkb
    primaryTextureAtlasID?: number;
    // 783 obf: bootstrap._pkd
    secondaryTextureAtlasID?: number;
    // 783 obf: bootstrap._plc
    primaryAtlas?: unknown;
    // 783 obf: bootstrap._pld
    secondaryAtlas?: unknown;
    // 783 obf: bootstrap._mxw
    field_1208?: Packet;
    // 783 obf: bootstrap._suc
    field_1209: unknown;
    // 783 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
