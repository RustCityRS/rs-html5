import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 822 obf: bootstrap.jo
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 822 obf: bootstrap.jo
class TextureAtlasesInfoImpl {
    // 822 obf: bootstrap.jo._pzy
    primaryTextureAtlasID: number;
    // 822 obf: bootstrap.jo._qaa
    secondaryTextureAtlasID: number;
    // 822 obf: bootstrap.jo._qac
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_186: (arg0: TextureInfo[] | undefined) => void;
              method_187: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 822 obf: bootstrap._giw
                      method_119: (arg0: number) => void;

                      // 822 obf: bootstrap._giy
                      method_118: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_189: (arg0: TextureInfo[] | undefined) => boolean;
              method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 822 obf: bootstrap.jo._qae
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_186: (arg0: TextureInfo[] | undefined) => void;
              method_187: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 822 obf: bootstrap._giw
                      method_119: (arg0: number) => void;

                      // 822 obf: bootstrap._giy
                      method_118: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_189: (arg0: TextureInfo[] | undefined) => boolean;
              method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 822 obf: bootstrap.jo._qaf
    primaryTextureInfos: TextureInfo[] | undefined;
    // 822 obf: bootstrap.jo._qah
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 822 obf: bootstrap.jo._qai
    primaryTextureInfoSlotIDs: unknown;
    // 822 obf: bootstrap.jo._qaj
    secondaryTextureInfoSlotIDs: unknown;

    // 822 obf: bootstrap.jo.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qac
        primaryTextureAtlas?: unknown;
        // 822 obf: bootstrap._qae
        secondaryTextureAtlas?: unknown;
        // 822 obf: bootstrap._qaf
        primaryTextureInfos?: TextureInfo[];
        // 822 obf: bootstrap._qah
        secondaryTextureInfos?: TextureInfo[];
        // 822 obf: bootstrap._pzy
        primaryTextureAtlasID?: number;
        // 822 obf: bootstrap._qaa
        secondaryTextureAtlasID?: number;
        // 822 obf: bootstrap._qbc
        primaryAtlas?: unknown;
        // 822 obf: bootstrap._qbe
        secondaryAtlas?: unknown;
        // 822 obf: bootstrap._nng
        field_678?: Packet;
        // 822 obf: bootstrap._tsd
        field_679: unknown;
        // 822 obf: bootstrap.empty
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

    // 822 obf: bootstrap.jo._bg
    method_1(arg0: {
        // 822 obf: bootstrap._qac
        primaryTextureAtlas?: unknown;
        // 822 obf: bootstrap._qae
        secondaryTextureAtlas?: unknown;
        // 822 obf: bootstrap._qaf
        primaryTextureInfos?: TextureInfo[];
        // 822 obf: bootstrap._qah
        secondaryTextureInfos?: TextureInfo[];
        // 822 obf: bootstrap._pzy
        primaryTextureAtlasID?: number;
        // 822 obf: bootstrap._qaa
        secondaryTextureAtlasID?: number;
        // 822 obf: bootstrap._qbc
        primaryAtlas?: unknown;
        // 822 obf: bootstrap._qbe
        secondaryAtlas?: unknown;
        // 822 obf: bootstrap._nng
        field_678?: Packet;
        // 822 obf: bootstrap._tsd
        field_679: unknown;
        // 822 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_186: (arg0: TextureInfo[] | undefined) => void;
                      method_187: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 822 obf: bootstrap._giw
                              method_119: (arg0: number) => void;

                              // 822 obf: bootstrap._giy
                              method_118: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_189: (arg0: TextureInfo[] | undefined) => boolean;
                      method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_186: (arg0: TextureInfo[] | undefined) => void;
                      method_187: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 822 obf: bootstrap._giw
                              method_119: (arg0: number) => void;

                              // 822 obf: bootstrap._giy
                              method_118: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_189: (arg0: TextureInfo[] | undefined) => boolean;
                      method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_186();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_191: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_150: () => void;
                      method_192: () => void;
                      method_166: () => boolean;
                      method_188: (arg0: unknown[]) => unknown;
                      method_190: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_205(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_191: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_150: () => void;
                      method_192: () => void;
                      method_166: () => boolean;
                      method_188: (arg0: unknown[]) => unknown;
                      method_190: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_205(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_186();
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
            this.method_186();
        } else if (arg0.field_678 !== undefined) {
            const var1 = arg0.field_678.g1() === 0;
            if (var1) {
                if (arg0.field_678.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_678 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_678.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_678 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_678.method_572();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_191: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_150: () => void;
                              method_192: () => void;
                              method_166: () => boolean;
                              method_188: (arg0: unknown[]) => unknown;
                              method_190: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_205(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_678.method_572();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_191: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_150: () => void;
                              method_192: () => void;
                              method_166: () => boolean;
                              method_188: (arg0: unknown[]) => unknown;
                              method_190: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_205(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_678.method_116());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_678);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_678.method_116());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_678);
            }
            if (arg0.field_679) {
                this.method_579();
            } else {
                this.method_186();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('1450 ');
        }
    }

    // 822 obf: bootstrap.jo._qan
    method_573(): number {
        return this.primaryTextureAtlasID;
    }

    // 822 obf: bootstrap.jo._qao
    method_574(): number {
        return this.secondaryTextureAtlasID;
    }

    // 822 obf: bootstrap.jo._qaq
    method_207(): unknown {
        return this.primaryTextureAtlas;
    }

    // 822 obf: bootstrap.jo._qar
    method_208(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 822 obf: bootstrap.jo._qat
    method_575(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 822 obf: bootstrap.jo._qav
    method_576(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 822 obf: bootstrap.jo._qbb
    method_577(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 822 obf: bootstrap.jo._jtc
    method_186(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_186(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_186(this.secondaryTextureInfos);
        }
    }

    // 822 obf: bootstrap.jo._jk
    method_150(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_187(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_187(this.secondaryTextureInfos);
        }
    }

    // 822 obf: bootstrap.jo._bdd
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

    // 822 obf: bootstrap.jo._gay
    method_117(
        arg0: {
            // 822 obf: bootstrap._giw
            method_119: (arg0: number) => void;

            // 822 obf: bootstrap._giy
            method_118: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_119(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_119(0);
            } else {
                arg0.method_119(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_119(0);
            } else {
                arg0.method_119(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_119(1);
            arg0.method_118(this.primaryTextureAtlasID);
            arg0.method_118(this.secondaryTextureAtlasID);
        }
        arg0.method_118(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_117 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_118(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_117 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 822 obf: bootstrap.jo._qbf
    method_578(arg0: {
        // 822 obf: bootstrap._qan
        method_573: () => number;

        // 822 obf: bootstrap._qao
        method_574: () => number;

        // 822 obf: bootstrap._qaq
        method_207: () => unknown;

        // 822 obf: bootstrap._qar
        method_208: () => unknown;

        // 822 obf: bootstrap._qat
        method_575: () => { textureId: unknown }[];

        // 822 obf: bootstrap._qav
        method_576: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_573();
        const var2 = arg0.method_574();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_207() as
                | {
                      getID: () => number;
                      method_186: (arg0: TextureInfo[] | undefined) => void;
                      method_187: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 822 obf: bootstrap._giw
                              method_119: (arg0: number) => void;

                              // 822 obf: bootstrap._giy
                              method_118: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_189: (arg0: TextureInfo[] | undefined) => boolean;
                      method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_208() as
                | {
                      getID: () => number;
                      method_186: (arg0: TextureInfo[] | undefined) => void;
                      method_187: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 822 obf: bootstrap._giw
                              method_119: (arg0: number) => void;

                              // 822 obf: bootstrap._giy
                              method_118: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_189: (arg0: TextureInfo[] | undefined) => boolean;
                      method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1451 ' + var1 + '1451 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1452 ' + var2 + '1452 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_575();
            _qbh: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _qbh;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.method_576();
            _qbj: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _qbj;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 822 obf: bootstrap.jo._jti
    method_189(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_189(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_189(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 822 obf: bootstrap.jo._qbk
    method_579(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_204(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_186: (arg0: TextureInfo[] | undefined) => void;
                      method_187: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 822 obf: bootstrap._giw
                              method_119: (arg0: number) => void;

                              // 822 obf: bootstrap._giy
                              method_118: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_189: (arg0: TextureInfo[] | undefined) => boolean;
                      method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_204(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_186: (arg0: TextureInfo[] | undefined) => void;
                      method_187: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 822 obf: bootstrap._giw
                              method_119: (arg0: number) => void;

                              // 822 obf: bootstrap._giy
                              method_118: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_189: (arg0: TextureInfo[] | undefined) => boolean;
                      method_183: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_183(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_183(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_186();
    }

    // 822 obf: bootstrap.jo._qbl
    method_580(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.jo
export const TextureAtlasesInfo = (arg0: {
    // 822 obf: bootstrap._qac
    primaryTextureAtlas?: unknown;
    // 822 obf: bootstrap._qae
    secondaryTextureAtlas?: unknown;
    // 822 obf: bootstrap._qaf
    primaryTextureInfos?: TextureInfo[];
    // 822 obf: bootstrap._qah
    secondaryTextureInfos?: TextureInfo[];
    // 822 obf: bootstrap._pzy
    primaryTextureAtlasID?: number;
    // 822 obf: bootstrap._qaa
    secondaryTextureAtlasID?: number;
    // 822 obf: bootstrap._qbc
    primaryAtlas?: unknown;
    // 822 obf: bootstrap._qbe
    secondaryAtlas?: unknown;
    // 822 obf: bootstrap._nng
    field_678?: Packet;
    // 822 obf: bootstrap._tsd
    field_679: unknown;
    // 822 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
