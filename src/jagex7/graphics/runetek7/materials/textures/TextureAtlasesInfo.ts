import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 855 obf: bootstrap.bwx
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 855 obf: bootstrap.bwx
class TextureAtlasesInfoImpl {
    // 855 obf: bootstrap.bwx._qji
    primaryTextureAtlasID: number;
    // 855 obf: bootstrap.bwx._qjk
    secondaryTextureAtlasID: number;
    // 855 obf: bootstrap.bwx._qjl
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_194: (arg0: TextureInfo[] | undefined) => void;
              method_195: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 855 obf: bootstrap._ghr
                      method_179: (arg0: number) => void;

                      // 855 obf: bootstrap._ghs
                      method_178: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_197: (arg0: TextureInfo[] | undefined) => boolean;
              method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 855 obf: bootstrap.bwx._qjn
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_194: (arg0: TextureInfo[] | undefined) => void;
              method_195: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 855 obf: bootstrap._ghr
                      method_179: (arg0: number) => void;

                      // 855 obf: bootstrap._ghs
                      method_178: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_197: (arg0: TextureInfo[] | undefined) => boolean;
              method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 855 obf: bootstrap.bwx._qjo
    primaryTextureInfos: TextureInfo[] | undefined;
    // 855 obf: bootstrap.bwx._qjp
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 855 obf: bootstrap.bwx._qjr
    primaryTextureInfoSlotIDs: unknown;
    // 855 obf: bootstrap.bwx._qjs
    secondaryTextureInfoSlotIDs: unknown;

    // 855 obf: bootstrap.bwx.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qjl
        primaryTextureAtlas?: unknown;
        // 855 obf: bootstrap._qjn
        secondaryTextureAtlas?: unknown;
        // 855 obf: bootstrap._qjo
        primaryTextureInfos?: TextureInfo[];
        // 855 obf: bootstrap._qjp
        secondaryTextureInfos?: TextureInfo[];
        // 855 obf: bootstrap._qji
        primaryTextureAtlasID?: number;
        // 855 obf: bootstrap._qjk
        secondaryTextureAtlasID?: number;
        // 855 obf: bootstrap._qkf
        primaryAtlas?: unknown;
        // 855 obf: bootstrap._qkh
        secondaryAtlas?: unknown;
        // 855 obf: bootstrap._nsg
        field_870?: Packet;
        // 855 obf: bootstrap._uej
        field_871: unknown;
        // 855 obf: bootstrap.empty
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

    // 855 obf: bootstrap.bwx._bg
    method_1(arg0: {
        // 855 obf: bootstrap._qjl
        primaryTextureAtlas?: unknown;
        // 855 obf: bootstrap._qjn
        secondaryTextureAtlas?: unknown;
        // 855 obf: bootstrap._qjo
        primaryTextureInfos?: TextureInfo[];
        // 855 obf: bootstrap._qjp
        secondaryTextureInfos?: TextureInfo[];
        // 855 obf: bootstrap._qji
        primaryTextureAtlasID?: number;
        // 855 obf: bootstrap._qjk
        secondaryTextureAtlasID?: number;
        // 855 obf: bootstrap._qkf
        primaryAtlas?: unknown;
        // 855 obf: bootstrap._qkh
        secondaryAtlas?: unknown;
        // 855 obf: bootstrap._nsg
        field_870?: Packet;
        // 855 obf: bootstrap._uej
        field_871: unknown;
        // 855 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_194: (arg0: TextureInfo[] | undefined) => void;
                      method_195: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 855 obf: bootstrap._ghr
                              method_179: (arg0: number) => void;

                              // 855 obf: bootstrap._ghs
                              method_178: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_197: (arg0: TextureInfo[] | undefined) => boolean;
                      method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_194: (arg0: TextureInfo[] | undefined) => void;
                      method_195: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 855 obf: bootstrap._ghr
                              method_179: (arg0: number) => void;

                              // 855 obf: bootstrap._ghs
                              method_178: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_197: (arg0: TextureInfo[] | undefined) => boolean;
                      method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_194();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_199: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_93: () => void;
                      method_200: () => void;
                      method_102: () => boolean;
                      method_196: (arg0: unknown[]) => unknown;
                      method_198: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_214(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_199: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_93: () => void;
                      method_200: () => void;
                      method_102: () => boolean;
                      method_196: (arg0: unknown[]) => unknown;
                      method_198: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_214(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_194();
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
            this.method_194();
        } else if (arg0.field_870 !== undefined) {
            const var1 = arg0.field_870.g1() === 0;
            if (var1) {
                if (arg0.field_870.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_870 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_870.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_870 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_870.method_647();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_199: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_93: () => void;
                              method_200: () => void;
                              method_102: () => boolean;
                              method_196: (arg0: unknown[]) => unknown;
                              method_198: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_214(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_870.method_647();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_199: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_93: () => void;
                              method_200: () => void;
                              method_102: () => boolean;
                              method_196: (arg0: unknown[]) => unknown;
                              method_198: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_214(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_870.method_142());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_870);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_870.method_142());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_870);
            }
            if (arg0.field_871) {
                this.method_776();
            } else {
                this.method_194();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('1509 ');
        }
    }

    // 855 obf: bootstrap.bwx._qjw
    method_770(): number {
        return this.primaryTextureAtlasID;
    }

    // 855 obf: bootstrap.bwx._qjy
    method_771(): number {
        return this.secondaryTextureAtlasID;
    }

    // 855 obf: bootstrap.bwx._qjz
    method_768(): unknown {
        return this.primaryTextureAtlas;
    }

    // 855 obf: bootstrap.bwx._qka
    method_769(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 855 obf: bootstrap.bwx._qkb
    method_772(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 855 obf: bootstrap.bwx._qkc
    method_773(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 855 obf: bootstrap.bwx._qkd
    method_774(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 855 obf: bootstrap.bwx._jws
    method_194(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_194(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_194(this.secondaryTextureInfos);
        }
    }

    // 855 obf: bootstrap.bwx._jd
    method_93(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_195(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_195(this.secondaryTextureInfos);
        }
    }

    // 855 obf: bootstrap.bwx._bcq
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

    // 855 obf: bootstrap.bwx._fzm
    method_201(
        arg0: {
            // 855 obf: bootstrap._ghr
            method_179: (arg0: number) => void;

            // 855 obf: bootstrap._ghs
            method_178: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_179(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_179(0);
            } else {
                arg0.method_179(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_179(0);
            } else {
                arg0.method_179(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_179(1);
            arg0.method_178(this.primaryTextureAtlasID);
            arg0.method_178(this.secondaryTextureAtlasID);
        }
        arg0.method_178(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_201 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_178(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_201 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 855 obf: bootstrap.bwx._qkj
    method_775(arg0: {
        // 855 obf: bootstrap._qjw
        method_770: () => number;

        // 855 obf: bootstrap._qjy
        method_771: () => number;

        // 855 obf: bootstrap._qjz
        method_768: () => unknown;

        // 855 obf: bootstrap._qka
        method_769: () => unknown;

        // 855 obf: bootstrap._qkb
        method_772: () => { textureId: unknown }[];

        // 855 obf: bootstrap._qkc
        method_773: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_770();
        const var2 = arg0.method_771();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_768() as
                | {
                      getID: () => number;
                      method_194: (arg0: TextureInfo[] | undefined) => void;
                      method_195: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 855 obf: bootstrap._ghr
                              method_179: (arg0: number) => void;

                              // 855 obf: bootstrap._ghs
                              method_178: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_197: (arg0: TextureInfo[] | undefined) => boolean;
                      method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_769() as
                | {
                      getID: () => number;
                      method_194: (arg0: TextureInfo[] | undefined) => void;
                      method_195: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 855 obf: bootstrap._ghr
                              method_179: (arg0: number) => void;

                              // 855 obf: bootstrap._ghs
                              method_178: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_197: (arg0: TextureInfo[] | undefined) => boolean;
                      method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1510 ' + var1 + '1510 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1511 ' + var2 + '1511 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_772();
            _qkl: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _qkl;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.method_773();
            _qkm: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _qkm;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 855 obf: bootstrap.bwx._jwx
    method_197(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_197(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_197(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 855 obf: bootstrap.bwx._qko
    method_776(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_766(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_194: (arg0: TextureInfo[] | undefined) => void;
                      method_195: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 855 obf: bootstrap._ghr
                              method_179: (arg0: number) => void;

                              // 855 obf: bootstrap._ghs
                              method_178: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_197: (arg0: TextureInfo[] | undefined) => boolean;
                      method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_766(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_194: (arg0: TextureInfo[] | undefined) => void;
                      method_195: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 855 obf: bootstrap._ghr
                              method_179: (arg0: number) => void;

                              // 855 obf: bootstrap._ghs
                              method_178: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_197: (arg0: TextureInfo[] | undefined) => boolean;
                      method_191: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_191(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_191(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_194();
    }

    // 855 obf: bootstrap.bwx._qkq
    method_777(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bwx
export const TextureAtlasesInfo = (arg0: {
    // 855 obf: bootstrap._qjl
    primaryTextureAtlas?: unknown;
    // 855 obf: bootstrap._qjn
    secondaryTextureAtlas?: unknown;
    // 855 obf: bootstrap._qjo
    primaryTextureInfos?: TextureInfo[];
    // 855 obf: bootstrap._qjp
    secondaryTextureInfos?: TextureInfo[];
    // 855 obf: bootstrap._qji
    primaryTextureAtlasID?: number;
    // 855 obf: bootstrap._qjk
    secondaryTextureAtlasID?: number;
    // 855 obf: bootstrap._qkf
    primaryAtlas?: unknown;
    // 855 obf: bootstrap._qkh
    secondaryAtlas?: unknown;
    // 855 obf: bootstrap._nsg
    field_870?: Packet;
    // 855 obf: bootstrap._uej
    field_871: unknown;
    // 855 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
