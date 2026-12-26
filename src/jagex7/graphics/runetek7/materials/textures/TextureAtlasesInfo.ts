import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 789 obf: bootstrap.bwl
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 789 obf: bootstrap.bwl
class TextureAtlasesInfoImpl {
    // 789 obf: bootstrap.bwl._prv
    primaryTextureAtlasID: number;
    // 789 obf: bootstrap.bwl._prx
    secondaryTextureAtlasID: number;
    // 789 obf: bootstrap.bwl._pry
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_202: (arg0: TextureInfo[] | undefined) => void;
              method_203: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 789 obf: bootstrap._gfd
                      method_187: (arg0: number) => void;

                      // 789 obf: bootstrap._gfe
                      method_186: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_205: (arg0: TextureInfo[] | undefined) => boolean;
              method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 789 obf: bootstrap.bwl._psa
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_202: (arg0: TextureInfo[] | undefined) => void;
              method_203: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 789 obf: bootstrap._gfd
                      method_187: (arg0: number) => void;

                      // 789 obf: bootstrap._gfe
                      method_186: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_205: (arg0: TextureInfo[] | undefined) => boolean;
              method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 789 obf: bootstrap.bwl._psc
    primaryTextureInfos: TextureInfo[] | undefined;
    // 789 obf: bootstrap.bwl._pse
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 789 obf: bootstrap.bwl._psf
    primaryTextureInfoSlotIDs: unknown;
    // 789 obf: bootstrap.bwl._psh
    secondaryTextureInfoSlotIDs: unknown;

    // 789 obf: bootstrap.bwl.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._pry
        primaryTextureAtlas?: unknown;
        // 789 obf: bootstrap._psa
        secondaryTextureAtlas?: unknown;
        // 789 obf: bootstrap._psc
        primaryTextureInfos?: TextureInfo[];
        // 789 obf: bootstrap._pse
        secondaryTextureInfos?: TextureInfo[];
        // 789 obf: bootstrap._prv
        primaryTextureAtlasID?: number;
        // 789 obf: bootstrap._prx
        secondaryTextureAtlasID?: number;
        // 789 obf: bootstrap._pta
        primaryAtlas?: unknown;
        // 789 obf: bootstrap._ptb
        secondaryAtlas?: unknown;
        // 789 obf: bootstrap._nfv
        field_715?: Packet;
        // 789 obf: bootstrap._tee
        field_721: unknown;
        // 789 obf: bootstrap.empty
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
        this.method_27(arg0);
    }

    // 789 obf: bootstrap.bwl._bi
    method_27(arg0: {
        // 789 obf: bootstrap._pry
        primaryTextureAtlas?: unknown;
        // 789 obf: bootstrap._psa
        secondaryTextureAtlas?: unknown;
        // 789 obf: bootstrap._psc
        primaryTextureInfos?: TextureInfo[];
        // 789 obf: bootstrap._pse
        secondaryTextureInfos?: TextureInfo[];
        // 789 obf: bootstrap._prv
        primaryTextureAtlasID?: number;
        // 789 obf: bootstrap._prx
        secondaryTextureAtlasID?: number;
        // 789 obf: bootstrap._pta
        primaryAtlas?: unknown;
        // 789 obf: bootstrap._ptb
        secondaryAtlas?: unknown;
        // 789 obf: bootstrap._nfv
        field_715?: Packet;
        // 789 obf: bootstrap._tee
        field_721: unknown;
        // 789 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_202: (arg0: TextureInfo[] | undefined) => void;
                      method_203: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 789 obf: bootstrap._gfd
                              method_187: (arg0: number) => void;

                              // 789 obf: bootstrap._gfe
                              method_186: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_205: (arg0: TextureInfo[] | undefined) => boolean;
                      method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_202: (arg0: TextureInfo[] | undefined) => void;
                      method_203: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 789 obf: bootstrap._gfd
                              method_187: (arg0: number) => void;

                              // 789 obf: bootstrap._gfe
                              method_186: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_205: (arg0: TextureInfo[] | undefined) => boolean;
                      method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_202();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_207: (arg0: number) => void;
                      method_138: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_135: () => void;
                      method_208: () => void;
                      method_179: () => boolean;
                      method_204: (arg0: TextureInfo[]) => unknown;
                      method_206: (arg0: TextureInfo[]) => unknown;
                  }) = TextureAtlasManager.method_259(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_207: (arg0: number) => void;
                      method_138: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_135: () => void;
                      method_208: () => void;
                      method_179: () => boolean;
                      method_204: (arg0: TextureInfo[]) => unknown;
                      method_206: (arg0: TextureInfo[]) => unknown;
                  }) = TextureAtlasManager.method_259(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_202();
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
            this.method_202();
        } else if (arg0.field_715 !== undefined) {
            const var1 = arg0.field_715.g1() === 0;
            if (var1) {
                if (arg0.field_715.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_715 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_715.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_715 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_715.method_292();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_207: (arg0: number) => void;
                              method_138: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_135: () => void;
                              method_208: () => void;
                              method_179: () => boolean;
                              method_204: (arg0: TextureInfo[]) => unknown;
                              method_206: (arg0: TextureInfo[]) => unknown;
                          }) = TextureAtlasManager.method_259(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_715.method_292();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_207: (arg0: number) => void;
                              method_138: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_135: () => void;
                              method_208: () => void;
                              method_179: () => boolean;
                              method_204: (arg0: TextureInfo[]) => unknown;
                              method_206: (arg0: TextureInfo[]) => unknown;
                          }) = TextureAtlasManager.method_259(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_715.method_46());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_715);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_715.method_46());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_715);
            }
            if (arg0.field_721) {
                this.method_561();
            } else {
                this.method_202();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('1140 ');
        }
    }

    // 789 obf: bootstrap.bwl._psm
    method_555(): number {
        return this.primaryTextureAtlasID;
    }

    // 789 obf: bootstrap.bwl._pso
    method_556(): number {
        return this.secondaryTextureAtlasID;
    }

    // 789 obf: bootstrap.bwl._psq
    method_553(): unknown {
        return this.primaryTextureAtlas;
    }

    // 789 obf: bootstrap.bwl._psu
    method_554(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 789 obf: bootstrap.bwl._psw
    method_557(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 789 obf: bootstrap.bwl._psx
    method_558(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 789 obf: bootstrap.bwl._psz
    method_559(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 789 obf: bootstrap.bwl._jom
    method_202(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_202(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_202(this.secondaryTextureInfos);
        }
    }

    // 789 obf: bootstrap.bwl._jc
    method_135(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_203(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_203(this.secondaryTextureInfos);
        }
    }

    // 789 obf: bootstrap.bwl._bch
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

    // 789 obf: bootstrap.bwl._fyf
    method_209(
        arg0: {
            // 789 obf: bootstrap._gfd
            method_187: (arg0: number) => void;

            // 789 obf: bootstrap._gfe
            method_186: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_187(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_187(0);
            } else {
                arg0.method_187(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_187(0);
            } else {
                arg0.method_187(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_187(1);
            arg0.method_186(this.primaryTextureAtlasID);
            arg0.method_186(this.secondaryTextureAtlasID);
        }
        arg0.method_186(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_209 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_186(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_209 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 789 obf: bootstrap.bwl._ptc
    method_560(arg0: {
        // 789 obf: bootstrap._psm
        method_555: () => number;

        // 789 obf: bootstrap._pso
        method_556: () => number;

        // 789 obf: bootstrap._psq
        method_553: () => unknown;

        // 789 obf: bootstrap._psu
        method_554: () => unknown;

        // 789 obf: bootstrap._psw
        method_557: () => { textureId: unknown }[];

        // 789 obf: bootstrap._psx
        method_558: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_555();
        const var2 = arg0.method_556();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_553() as
                | {
                      getID: () => number;
                      method_202: (arg0: TextureInfo[] | undefined) => void;
                      method_203: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 789 obf: bootstrap._gfd
                              method_187: (arg0: number) => void;

                              // 789 obf: bootstrap._gfe
                              method_186: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_205: (arg0: TextureInfo[] | undefined) => boolean;
                      method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_554() as
                | {
                      getID: () => number;
                      method_202: (arg0: TextureInfo[] | undefined) => void;
                      method_203: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 789 obf: bootstrap._gfd
                              method_187: (arg0: number) => void;

                              // 789 obf: bootstrap._gfe
                              method_186: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_205: (arg0: TextureInfo[] | undefined) => boolean;
                      method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1141 ' + var1 + '1141 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1142 ' + var2 + '1142 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_557();
            _ptd: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _ptd;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.method_558();
            _ptf: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _ptf;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 789 obf: bootstrap.bwl._joq
    method_205(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_205(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_205(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 789 obf: bootstrap.bwl._pth
    method_561(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_551(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_202: (arg0: TextureInfo[] | undefined) => void;
                      method_203: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 789 obf: bootstrap._gfd
                              method_187: (arg0: number) => void;

                              // 789 obf: bootstrap._gfe
                              method_186: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_205: (arg0: TextureInfo[] | undefined) => boolean;
                      method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_551(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_202: (arg0: TextureInfo[] | undefined) => void;
                      method_203: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 789 obf: bootstrap._gfd
                              method_187: (arg0: number) => void;

                              // 789 obf: bootstrap._gfe
                              method_186: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_205: (arg0: TextureInfo[] | undefined) => boolean;
                      method_199: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_199(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_199(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_202();
    }

    // 789 obf: bootstrap.bwl._pti
    method_562(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.bwl
export const TextureAtlasesInfo = (arg0: {
    // 789 obf: bootstrap._pry
    primaryTextureAtlas?: unknown;
    // 789 obf: bootstrap._psa
    secondaryTextureAtlas?: unknown;
    // 789 obf: bootstrap._psc
    primaryTextureInfos?: TextureInfo[];
    // 789 obf: bootstrap._pse
    secondaryTextureInfos?: TextureInfo[];
    // 789 obf: bootstrap._prv
    primaryTextureAtlasID?: number;
    // 789 obf: bootstrap._prx
    secondaryTextureAtlasID?: number;
    // 789 obf: bootstrap._pta
    primaryAtlas?: unknown;
    // 789 obf: bootstrap._ptb
    secondaryAtlas?: unknown;
    // 789 obf: bootstrap._nfv
    field_715?: Packet;
    // 789 obf: bootstrap._tee
    field_721: unknown;
    // 789 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
