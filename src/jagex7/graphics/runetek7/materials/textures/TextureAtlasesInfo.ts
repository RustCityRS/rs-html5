import type { Packet } from '../../../../bytepacking/Packet';
import { TextureAtlas } from './TextureAtlas';
import { TextureAtlasManager } from './TextureAtlasManager';
import { TextureInfo } from './TextureInfo';

// 854 obf: bootstrap.tq
export type TextureAtlasesInfo = TextureAtlasesInfoImpl;
// 854 obf: bootstrap.tq
class TextureAtlasesInfoImpl {
    // 854 obf: bootstrap.tq._qjd
    primaryTextureAtlasID: number;
    // 854 obf: bootstrap.tq._qjf
    secondaryTextureAtlasID: number;
    // 854 obf: bootstrap.tq._qjg
    primaryTextureAtlas:
        | {
              getID: () => number;
              method_440: (arg0: TextureInfo[] | undefined) => void;
              method_441: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 854 obf: bootstrap._ghz
                      method_149: (arg0: number) => void;

                      // 854 obf: bootstrap._gib
                      method_151: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_443: (arg0: TextureInfo[] | undefined) => boolean;
              method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 854 obf: bootstrap.tq._qji
    secondaryTextureAtlas:
        | {
              getID: () => number;
              method_440: (arg0: TextureInfo[] | undefined) => void;
              method_441: (arg0: TextureInfo[] | undefined) => void;
              createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
              serializeTextureReferences: (
                  arg0: {
                      // 854 obf: bootstrap._ghz
                      method_149: (arg0: number) => void;

                      // 854 obf: bootstrap._gib
                      method_151: (arg0: number) => void;
                  },
                  arg1: TextureInfo[] | undefined
              ) => void;
              method_443: (arg0: TextureInfo[] | undefined) => boolean;
              method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
          }
        | undefined;
    // 854 obf: bootstrap.tq._qjj
    primaryTextureInfos: TextureInfo[] | undefined;
    // 854 obf: bootstrap.tq._qjl
    secondaryTextureInfos: TextureInfo[] | undefined;
    // 854 obf: bootstrap.tq._qjm
    primaryTextureInfoSlotIDs: unknown;
    // 854 obf: bootstrap.tq._qjo
    secondaryTextureInfoSlotIDs: unknown;

    // 854 obf: bootstrap.tq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qjg
        primaryTextureAtlas?: unknown;
        // 854 obf: bootstrap._qji
        secondaryTextureAtlas?: unknown;
        // 854 obf: bootstrap._qjj
        primaryTextureInfos?: TextureInfo[];
        // 854 obf: bootstrap._qjl
        secondaryTextureInfos?: TextureInfo[];
        // 854 obf: bootstrap._qjd
        primaryTextureAtlasID?: number;
        // 854 obf: bootstrap._qjf
        secondaryTextureAtlasID?: number;
        // 854 obf: bootstrap._qkf
        primaryAtlas?: unknown;
        // 854 obf: bootstrap._qkh
        secondaryAtlas?: unknown;
        // 854 obf: bootstrap._nrx
        field_49?: Packet;
        // 854 obf: bootstrap._uen
        field_523: unknown;
        // 854 obf: bootstrap.empty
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

    // 854 obf: bootstrap.tq._bg
    method_1(arg0: {
        // 854 obf: bootstrap._qjg
        primaryTextureAtlas?: unknown;
        // 854 obf: bootstrap._qji
        secondaryTextureAtlas?: unknown;
        // 854 obf: bootstrap._qjj
        primaryTextureInfos?: TextureInfo[];
        // 854 obf: bootstrap._qjl
        secondaryTextureInfos?: TextureInfo[];
        // 854 obf: bootstrap._qjd
        primaryTextureAtlasID?: number;
        // 854 obf: bootstrap._qjf
        secondaryTextureAtlasID?: number;
        // 854 obf: bootstrap._qkf
        primaryAtlas?: unknown;
        // 854 obf: bootstrap._qkh
        secondaryAtlas?: unknown;
        // 854 obf: bootstrap._nrx
        field_49?: Packet;
        // 854 obf: bootstrap._uen
        field_523: unknown;
        // 854 obf: bootstrap.empty
        empty?: boolean;
    }): void {
        if ((arg0.primaryTextureAtlas !== undefined || arg0.secondaryTextureAtlas !== undefined) && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlas = arg0.primaryTextureAtlas as
                | {
                      getID: () => number;
                      method_440: (arg0: TextureInfo[] | undefined) => void;
                      method_441: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 854 obf: bootstrap._ghz
                              method_149: (arg0: number) => void;

                              // 854 obf: bootstrap._gib
                              method_151: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_443: (arg0: TextureInfo[] | undefined) => boolean;
                      method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlas = arg0.secondaryTextureAtlas as
                | {
                      getID: () => number;
                      method_440: (arg0: TextureInfo[] | undefined) => void;
                      method_441: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 854 obf: bootstrap._ghz
                              method_149: (arg0: number) => void;

                              // 854 obf: bootstrap._gib
                              method_151: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_443: (arg0: TextureInfo[] | undefined) => boolean;
                      method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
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
            this.method_440();
        } else if (arg0.primaryTextureAtlasID !== undefined && arg0.secondaryTextureAtlasID !== undefined && (arg0.primaryTextureInfos !== undefined || arg0.secondaryTextureInfos !== undefined)) {
            this.primaryTextureAtlasID = arg0.primaryTextureAtlasID;
            this.secondaryTextureAtlasID = arg0.secondaryTextureAtlasID;
            (this.primaryTextureAtlas as
                | typeof this.primaryTextureAtlas
                | {
                      method_445: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_302: () => void;
                      method_446: () => void;
                      method_312: () => boolean;
                      method_442: (arg0: unknown[]) => unknown;
                      method_444: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_456(this.primaryTextureAtlasID);
            (this.secondaryTextureAtlas as
                | typeof this.secondaryTextureAtlas
                | {
                      method_445: (arg0: number) => void;
                      service: () => void;
                      isTextureAtlasUsed: () => unknown;
                      method_302: () => void;
                      method_446: () => void;
                      method_312: () => boolean;
                      method_442: (arg0: unknown[]) => unknown;
                      method_444: (arg0: unknown[]) => unknown;
                  }) = TextureAtlasManager.method_456(this.secondaryTextureAtlasID);
            this.primaryTextureInfos = arg0.primaryTextureInfos;
            this.secondaryTextureInfos = arg0.secondaryTextureInfos;
            this.method_440();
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
            this.method_440();
        } else if (arg0.field_49 !== undefined) {
            const var1 = arg0.field_49.g1() === 0;
            if (var1) {
                if (arg0.field_49.g1() === 1) {
                    (this.primaryTextureAtlas as typeof this.primaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_49 });
                    this.primaryTextureAtlasID = this.primaryTextureAtlas!.getID();
                }
                if (arg0.field_49.g1() === 1) {
                    (this.secondaryTextureAtlas as typeof this.secondaryTextureAtlas | TextureAtlas) = (
                        TextureAtlas as ((arg0: { serialisedAtlas: Packet }) => TextureAtlas) & typeof TextureAtlas
                    )({ serialisedAtlas: arg0.field_49 });
                    this.secondaryTextureAtlasID = this.secondaryTextureAtlas!.getID();
                }
            } else {
                this.primaryTextureAtlasID = arg0.field_49.method_163();
                if (this.primaryTextureAtlasID !== -1) {
                    (this.primaryTextureAtlas as
                        | typeof this.primaryTextureAtlas
                        | {
                              method_445: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_302: () => void;
                              method_446: () => void;
                              method_312: () => boolean;
                              method_442: (arg0: unknown[]) => unknown;
                              method_444: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_456(this.primaryTextureAtlasID);
                }
                this.secondaryTextureAtlasID = arg0.field_49.method_163();
                if (this.secondaryTextureAtlasID !== -1) {
                    (this.secondaryTextureAtlas as
                        | typeof this.secondaryTextureAtlas
                        | {
                              method_445: (arg0: number) => void;
                              service: () => void;
                              isTextureAtlasUsed: () => unknown;
                              method_302: () => void;
                              method_446: () => void;
                              method_312: () => boolean;
                              method_442: (arg0: unknown[]) => unknown;
                              method_444: (arg0: unknown[]) => unknown;
                          }) = TextureAtlasManager.method_456(this.secondaryTextureAtlasID);
                }
            }
            this.primaryTextureInfos = new Array<TextureInfo>(arg0.field_49.method_112());
            for (let var2 = 0; var2 < this.primaryTextureInfos.length; var2++) {
                this.primaryTextureInfos[var2] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_49);
            }
            this.secondaryTextureInfos = new Array<TextureInfo>(arg0.field_49.method_112());
            for (let var3 = 0; var3 < this.secondaryTextureInfos.length; var3++) {
                this.secondaryTextureInfos[var3] = new TextureInfo(undefined, undefined, undefined, undefined, arg0.field_49);
            }
            if (arg0.field_523) {
                this.method_466();
            } else {
                this.method_440();
            }
        } else if (arg0.empty !== undefined) {
            this.primaryTextureInfos = new Array<TextureInfo>(0);
            this.secondaryTextureInfos = new Array<TextureInfo>(0);
        } else {
            throw new Error('1718 ');
        }
    }

    // 854 obf: bootstrap.tq._qjt
    method_460(): number {
        return this.primaryTextureAtlasID;
    }

    // 854 obf: bootstrap.tq._qjv
    method_461(): number {
        return this.secondaryTextureAtlasID;
    }

    // 854 obf: bootstrap.tq._qjx
    method_458(): unknown {
        return this.primaryTextureAtlas;
    }

    // 854 obf: bootstrap.tq._qjz
    method_459(): unknown {
        return this.secondaryTextureAtlas;
    }

    // 854 obf: bootstrap.tq._qka
    method_462(): TextureInfo[] | undefined {
        return this.primaryTextureInfos;
    }

    // 854 obf: bootstrap.tq._qkb
    method_463(): TextureInfo[] | undefined {
        return this.secondaryTextureInfos;
    }

    // 854 obf: bootstrap.tq._qkd
    method_464(): boolean {
        return this.secondaryTextureInfos !== undefined && this.secondaryTextureInfos.length > 0;
    }

    // 854 obf: bootstrap.tq._jwi
    method_440(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_440(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_440(this.secondaryTextureInfos);
        }
    }

    // 854 obf: bootstrap.tq._jl
    method_302(): void {
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureAtlas.method_441(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureAtlas.method_441(this.secondaryTextureInfos);
        }
    }

    // 854 obf: bootstrap.tq._bcw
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

    // 854 obf: bootstrap.tq._fzm
    method_63(
        arg0: {
            // 854 obf: bootstrap._ghz
            method_149: (arg0: number) => void;

            // 854 obf: bootstrap._gib
            method_151: (arg0: number) => void;
        },
        arg1: unknown,
        arg2: unknown
    ): void {
        if (arg1) {
            arg0.method_149(0);
            if (this.primaryTextureAtlas === undefined) {
                arg0.method_149(0);
            } else {
                arg0.method_149(1);
                this.primaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.primaryTextureInfos : undefined);
            }
            if (this.secondaryTextureAtlas === undefined) {
                arg0.method_149(0);
            } else {
                arg0.method_149(1);
                this.secondaryTextureAtlas.serializeTextureReferences(arg0, arg2 ? this.secondaryTextureInfos : undefined);
            }
        } else {
            arg0.method_149(1);
            arg0.method_151(this.primaryTextureAtlasID);
            arg0.method_151(this.secondaryTextureAtlasID);
        }
        arg0.method_151(this.primaryTextureInfos!.length);
        for (let var1 = 0; var1 < this.primaryTextureInfos!.length; var1++) {
            (this.primaryTextureInfos![var1].method_63 as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_151(this.secondaryTextureInfos!.length);
        for (let var2 = 0; var2 < this.secondaryTextureInfos!.length; var2++) {
            (this.secondaryTextureInfos![var2].method_63 as (arg0_2: typeof arg0) => void)(arg0);
        }
    }

    // 854 obf: bootstrap.tq._qki
    method_465(arg0: {
        // 854 obf: bootstrap._qjt
        method_460: () => number;

        // 854 obf: bootstrap._qjv
        method_461: () => number;

        // 854 obf: bootstrap._qjx
        method_458: () => unknown;

        // 854 obf: bootstrap._qjz
        method_459: () => unknown;

        // 854 obf: bootstrap._qka
        method_462: () => { textureId: unknown }[];

        // 854 obf: bootstrap._qkb
        method_463: () => { textureId: unknown }[];
    }): void {
        const var1 = arg0.method_460();
        const var2 = arg0.method_461();
        if (this.primaryTextureAtlasID === -1) {
            this.primaryTextureAtlas = arg0.method_458() as
                | {
                      getID: () => number;
                      method_440: (arg0: TextureInfo[] | undefined) => void;
                      method_441: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 854 obf: bootstrap._ghz
                              method_149: (arg0: number) => void;

                              // 854 obf: bootstrap._gib
                              method_151: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_443: (arg0: TextureInfo[] | undefined) => boolean;
                      method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.primaryTextureAtlasID = var1;
        }
        if (this.secondaryTextureAtlasID === -1) {
            this.secondaryTextureAtlas = arg0.method_459() as
                | {
                      getID: () => number;
                      method_440: (arg0: TextureInfo[] | undefined) => void;
                      method_441: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 854 obf: bootstrap._ghz
                              method_149: (arg0: number) => void;

                              // 854 obf: bootstrap._gib
                              method_151: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_443: (arg0: TextureInfo[] | undefined) => boolean;
                      method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
            this.secondaryTextureAtlasID = var2;
        }
        if (var1 !== -1 && var1 !== this.primaryTextureAtlasID) {
            throw new Error('1719 ' + var1 + '1719 ' + this.primaryTextureAtlasID);
        }
        if (var2 !== -1 && var2 !== this.secondaryTextureAtlasID) {
            throw new Error('1720 ' + var2 + '1720 ' + this.secondaryTextureAtlasID);
        }
        if (var1 !== -1) {
            const var3 = arg0.method_462();
            _qkj: for (let var4 = 0; var4 < var3.length; var4++) {
                for (let var5 = 0; var5 < this.primaryTextureInfos!.length; var5++) {
                    if (this.primaryTextureInfos![var5].textureId === var3[var4].textureId) {
                        continue _qkj;
                    }
                }
                this.primaryTextureInfos!.push(var3[var4] as TextureInfo);
            }
        }
        if (var2 !== -1) {
            const var6 = arg0.method_463();
            _qkk: for (let var7 = 0; var7 < var6.length; var7++) {
                for (let var8 = 0; var8 < this.secondaryTextureInfos!.length; var8++) {
                    if (this.secondaryTextureInfos![var8].textureId === var6[var7].textureId) {
                        continue _qkk;
                    }
                }
                this.secondaryTextureInfos!.push(var6[var7] as TextureInfo);
            }
        }
    }

    // 854 obf: bootstrap.tq._jwo
    method_443(): boolean {
        let var1 = true;
        if (this.primaryTextureAtlas !== undefined) {
            var1 = var1 && this.primaryTextureAtlas.method_443(this.primaryTextureInfos);
        }
        if (this.secondaryTextureAtlas !== undefined) {
            var1 = var1 && this.secondaryTextureAtlas.method_443(this.secondaryTextureInfos);
        }
        return var1;
    }

    // 854 obf: bootstrap.tq._qkm
    method_466(): void {
        if (this.primaryTextureInfos!.length > 0) {
            this.primaryTextureAtlas = TextureAtlasManager.method_455(this.primaryTextureInfos!, false) as
                | {
                      getID: () => number;
                      method_440: (arg0: TextureInfo[] | undefined) => void;
                      method_441: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 854 obf: bootstrap._ghz
                              method_149: (arg0: number) => void;

                              // 854 obf: bootstrap._gib
                              method_151: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_443: (arg0: TextureInfo[] | undefined) => boolean;
                      method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.secondaryTextureInfos!.length > 0) {
            this.secondaryTextureAtlas = TextureAtlasManager.method_455(this.secondaryTextureInfos!, true) as
                | {
                      getID: () => number;
                      method_440: (arg0: TextureInfo[] | undefined) => void;
                      method_441: (arg0: TextureInfo[] | undefined) => void;
                      createSubTextureAtlas: (arg0: TextureInfo[] | undefined) => unknown;
                      serializeTextureReferences: (
                          arg0: {
                              // 854 obf: bootstrap._ghz
                              method_149: (arg0: number) => void;

                              // 854 obf: bootstrap._gib
                              method_151: (arg0: number) => void;
                          },
                          arg1: TextureInfo[] | undefined
                      ) => void;
                      method_443: (arg0: TextureInfo[] | undefined) => boolean;
                      method_437: (arg0: TextureInfo[] | undefined, arg1: boolean) => unknown;
                  }
                | undefined;
        }
        if (this.primaryTextureAtlas !== undefined) {
            this.primaryTextureInfoSlotIDs = this.primaryTextureAtlas.method_437(this.primaryTextureInfos, true);
            this.primaryTextureAtlasID = this.primaryTextureAtlas.getID();
        } else {
            this.primaryTextureAtlasID = -1;
        }
        if (this.secondaryTextureAtlas !== undefined) {
            this.secondaryTextureInfoSlotIDs = this.secondaryTextureAtlas.method_437(this.secondaryTextureInfos, true);
            this.secondaryTextureAtlasID = this.secondaryTextureAtlas.getID();
        } else {
            this.secondaryTextureAtlasID = -1;
        }
        this.method_440();
    }

    // 854 obf: bootstrap.tq._qko
    method_467(): void {
        this.primaryTextureInfoSlotIDs = undefined;
        this.secondaryTextureInfoSlotIDs = undefined;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.tq
export const TextureAtlasesInfo = (arg0: {
    // 854 obf: bootstrap._qjg
    primaryTextureAtlas?: unknown;
    // 854 obf: bootstrap._qji
    secondaryTextureAtlas?: unknown;
    // 854 obf: bootstrap._qjj
    primaryTextureInfos?: TextureInfo[];
    // 854 obf: bootstrap._qjl
    secondaryTextureInfos?: TextureInfo[];
    // 854 obf: bootstrap._qjd
    primaryTextureAtlasID?: number;
    // 854 obf: bootstrap._qjf
    secondaryTextureAtlasID?: number;
    // 854 obf: bootstrap._qkf
    primaryAtlas?: unknown;
    // 854 obf: bootstrap._qkh
    secondaryAtlas?: unknown;
    // 854 obf: bootstrap._nrx
    field_49?: Packet;
    // 854 obf: bootstrap._uen
    field_523: unknown;
    // 854 obf: bootstrap.empty
    empty?: boolean;
}) => {
    return new TextureAtlasesInfoImpl(arg0);
};
