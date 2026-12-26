import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 831 obf: bootstrap.bsa
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 831 obf: bootstrap.bsa
class TextureAtlasesInfoImpl {
    // 831 obf: bootstrap.bsa._qhl
    primaryTextureAtlasID: number;
    // 831 obf: bootstrap.bsa._qhn
    secondaryTextureAtlasID: number;
    // 831 obf: bootstrap.bsa._qhp
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_773: (arg0: TextureInfo[] | undefined) => void;
              method_774: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 831 obf: bootstrap._gjx
                      method_210: (arg0: number) => void;

                      // 831 obf: bootstrap._gjz
                      method_212: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_776: (arg0: TextureInfo[] | undefined) => boolean;
              method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 831 obf: bootstrap.bsa._qhq
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_773: (arg0: TextureInfo[] | undefined) => void;
              method_774: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 831 obf: bootstrap._gjx
                      method_210: (arg0: number) => void;

                      // 831 obf: bootstrap._gjz
                      method_212: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_776: (arg0: TextureInfo[] | undefined) => boolean;
              method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 831 obf: bootstrap.bsa._qhs
    primaryTextureInfos: TextureInfo[] | undefined;
    // 831 obf: bootstrap.bsa._qhu
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 831 obf: bootstrap.bsa._qhv
    primaryTextureInfoSlotIDs: unknown;
    // 831 obf: bootstrap.bsa._qhx
    secondaryTextureInfoSlotIDs: unknown;

    // 831 obf: bootstrap.bsa.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qhp
        primaryTextureAtlas?: unknown;
        // 831 obf: bootstrap._qhq
        secondaryTextureAtlas?: unknown;
        // 831 obf: bootstrap._qhs
        primaryTextureInfos?: TextureInfo[];
        // 831 obf: bootstrap._qhu
        secondaryTextureInfos?: TextureInfo[];
        // 831 obf: bootstrap._qhl
        primaryTextureAtlasID?: number;
        // 831 obf: bootstrap._qhn
        secondaryTextureAtlasID?: number;
        // 831 obf: bootstrap._qim
        primaryAtlas?: unknown;
        // 831 obf: bootstrap._qin
        secondaryAtlas?: unknown;
        // 831 obf: bootstrap._nti
        field_1331?: Packet;
        // 831 obf: bootstrap._ucn
        field_1332: unknown;
        // 831 obf: bootstrap.empty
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
        this.method_21(arg0);
    }

    // 831 obf: bootstrap.bsa._bg
    method_21(arg0: {
        // 831 obf: bootstrap._qhp
        primaryTextureAtlas?: unknown;
        // 831 obf: bootstrap._qhq
        secondaryTextureAtlas?: unknown;
        // 831 obf: bootstrap._qhs
        primaryTextureInfos?: TextureInfo[];
        // 831 obf: bootstrap._qhu
        secondaryTextureInfos?: TextureInfo[];
        // 831 obf: bootstrap._qhl
        primaryTextureAtlasID?: number;
        // 831 obf: bootstrap._qhn
        secondaryTextureAtlasID?: number;
        // 831 obf: bootstrap._qim
        primaryAtlas?: unknown;
        // 831 obf: bootstrap._qin
        secondaryAtlas?: unknown;
        // 831 obf: bootstrap._nti
        field_1331?: Packet;
        // 831 obf: bootstrap._ucn
        field_1332: unknown;
        // 831 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_773: (arg0: TextureInfo[] | undefined) => void;
                      method_774: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 831 obf: bootstrap._gjx
                              method_210: (arg0: number) => void;

                              // 831 obf: bootstrap._gjz
                              method_212: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_776: (arg0: TextureInfo[] | undefined) => boolean;
                      method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_773: (arg0: TextureInfo[] | undefined) => void;
                      method_774: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 831 obf: bootstrap._gjx
                              method_210: (arg0: number) => void;

                              // 831 obf: bootstrap._gjz
                              method_212: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_776: (arg0: TextureInfo[] | undefined) => boolean;
                      method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_773();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_778: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_420: () => void;
                      method_779: () => void;
                      method_443: () => boolean;
                      method_775: (arg0: unknown[]) => unknown;
                      method_777: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_808(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_778: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_420: () => void;
                      method_779: () => void;
                      method_443: () => boolean;
                      method_775: (arg0: unknown[]) => unknown;
                      method_777: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_808(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_773();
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
            this.method_773();
        } else if (arg0.field_1331 !== undefined) {
            const var1 = arg0.field_1331.g1() === 0;
            if (var1) {
                if (arg0.field_1331.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_1331 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_1331.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_1331 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_1331.method_227();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_778: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_420: () => void;
                              method_779: () => void;
                              method_443: () => boolean;
                              method_775: (arg0: unknown[]) => unknown;
                              method_777: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_808(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_1331.method_227();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_778: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_420: () => void;
                              method_779: () => void;
                              method_443: () => boolean;
                              method_775: (arg0: unknown[]) => unknown;
                              method_777: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_808(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_1331.method_226());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_1331);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_1331.method_226());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_1331);
            }
            if (arg0.field_1332) {
                this.method_832();
            } else {
                this.method_773();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('713 ');
        }
    }

    // 831 obf: bootstrap.bsa._qib
    method_826(): number {
        return this.primaryTextureAtlasID;
    }

    // 831 obf: bootstrap.bsa._qic
    method_827(): number {
        return this.secondaryTextureAtlasID;
    }

    // 831 obf: bootstrap.bsa._qid
    method_824(): unknown {
        return this.primaryTextureAtlas;
    }

    // 831 obf: bootstrap.bsa._qif
    method_825(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 831 obf: bootstrap.bsa._qih
    method_828(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 831 obf: bootstrap.bsa._qij
    method_829(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 831 obf: bootstrap.bsa._qil
    method_830(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 831 obf: bootstrap.bsa._jyw
    method_773(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_773(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_773(this.secondaryTextureInfos);
        }
    }

    // 831 obf: bootstrap.bsa._je
    method_420(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_774(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_774(this.secondaryTextureInfos);
        }
    }

    // 831 obf: bootstrap.bsa._bdo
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

    // 831 obf: bootstrap.bsa._gbx
    method_780(
        arg0: {
            // 831 obf: bootstrap._gjx
            method_210: (arg0: number) => void;

            // 831 obf: bootstrap._gjz
            method_212: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_210(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_210(0);
            } else {
                arg0.method_210(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_210(0);
            } else {
                arg0.method_210(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_210(1);
            arg0.method_212(this.primaryTextureAtlasID);
            arg0.method_212(this.secondaryTextureAtlasID);
        }
        arg0.method_212(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_780 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_212(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_780 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 831 obf: bootstrap.bsa._qip
    method_831(arg0: {
        // 831 obf: bootstrap._qib
        method_826: () => number;

        // 831 obf: bootstrap._qic
        method_827: () => number;

        // 831 obf: bootstrap._qid
        method_824: () => unknown;

        // 831 obf: bootstrap._qif
        method_825: () => unknown;

        // 831 obf: bootstrap._qih
        method_828: () => { textureId: unknown }[];

        // 831 obf: bootstrap._qij
        method_829: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_826();
        const var2 = arg0.method_827();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_824() as
                | {
                      getID: () => number;
                      method_773: (arg0: TextureInfo[] | undefined) => void;
                      method_774: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 831 obf: bootstrap._gjx
                              method_210: (arg0: number) => void;

                              // 831 obf: bootstrap._gjz
                              method_212: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_776: (arg0: TextureInfo[] | undefined) => boolean;
                      method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_825() as
                | {
                      getID: () => number;
                      method_773: (arg0: TextureInfo[] | undefined) => void;
                      method_774: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 831 obf: bootstrap._gjx
                              method_210: (arg0: number) => void;

                              // 831 obf: bootstrap._gjz
                              method_212: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_776: (arg0: TextureInfo[] | undefined) => boolean;
                      method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('714 ' + var1 + '714 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('715 ' + var2 + '715 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_828();
            _qir: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _qir;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.method_829();
            _qit: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _qit;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 831 obf: bootstrap.bsa._jyz
    method_776(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_776(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_776(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 831 obf: bootstrap.bsa._qiu
    method_832(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_822(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_773: (arg0: TextureInfo[] | undefined) => void;
                      method_774: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 831 obf: bootstrap._gjx
                              method_210: (arg0: number) => void;

                              // 831 obf: bootstrap._gjz
                              method_212: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_776: (arg0: TextureInfo[] | undefined) => boolean;
                      method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_822(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_773: (arg0: TextureInfo[] | undefined) => void;
                      method_774: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 831 obf: bootstrap._gjx
                              method_210: (arg0: number) => void;

                              // 831 obf: bootstrap._gjz
                              method_212: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_776: (arg0: TextureInfo[] | undefined) => boolean;
                      method_770: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_770(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_770(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_773();
    }

    // 831 obf: bootstrap.bsa._qiv
    method_833(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bsa
export const TextureAtlasesInfo = (arg0: {
    // 831 obf: bootstrap._qhp
    primaryTextureAtlas?: unknown;
    // 831 obf: bootstrap._qhq
    secondaryTextureAtlas?: unknown;
    // 831 obf: bootstrap._qhs
    primaryTextureInfos?: TextureInfo[];
    // 831 obf: bootstrap._qhu
    secondaryTextureInfos?: TextureInfo[];
    // 831 obf: bootstrap._qhl
    primaryTextureAtlasID?: number;
    // 831 obf: bootstrap._qhn
    secondaryTextureAtlasID?: number;
    // 831 obf: bootstrap._qim
    primaryAtlas?: unknown;
    // 831 obf: bootstrap._qin
    secondaryAtlas?: unknown;
    // 831 obf: bootstrap._nti
    field_1331?: Packet;
    // 831 obf: bootstrap._ucn
    field_1332: unknown;
    // 831 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
