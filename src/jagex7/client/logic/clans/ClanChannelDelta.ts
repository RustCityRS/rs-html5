import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 854 obf: bootstrap.bw.g

// 854 obf: bootstrap.bw.n

// 854 obf: bootstrap.bw.h

// 854 obf: bootstrap.bw.i

// 854 obf: bootstrap.bw.b
const field_4271 = 1;
// 854 obf: bootstrap.bw.c
const field_4272 = 3;
// 854 obf: bootstrap.bw.d
const field_4273 = 4;
// 854 obf: bootstrap.bw.a
const field_4274 = 5;

// 854 obf: bootstrap.bw
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 854 obf: bootstrap.bw.g.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.bw.g.apply
              apply(arg0: {
                  // 854 obf: bootstrap._uwr
                  method_103: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 854 obf: bootstrap.bw.g._bdv
              field_59: string | undefined;
              // 854 obf: bootstrap.bw.g._cpz
              worldId: number;
              // 854 obf: bootstrap.bw.g._bec
              field_60: unknown;
              // 854 obf: bootstrap.bw.g._iyh
              field_61: Int64Parts;
          }
        | {
              // 854 obf: bootstrap.bw.n.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.bw.n.apply
              apply(arg0: {
                  // 854 obf: bootstrap._uwt
                  method_104: (arg0: number) => void;
              }): void;
              // 854 obf: bootstrap.bw.n._dvv
              field_62: unknown;
              // 854 obf: bootstrap.bw.n._iyi
              field_63: number;
          }
        | {
              // 854 obf: bootstrap.bw.h.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.bw.h.apply
              apply(arg0: {
                  // 854 obf: bootstrap._uwu
                  method_105: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 854 obf: bootstrap.bw.h._ctu
              field_64: string | undefined;
              // 854 obf: bootstrap.bw.h._iyl
              field_65: boolean;
              // 854 obf: bootstrap.bw.h._iyn
              field_66: unknown;
              // 854 obf: bootstrap.bw.h._iyp
              field_67: unknown;
          }
        | {
              // 854 obf: bootstrap.bw.i.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.bw.i.apply
              apply(arg0: {
                  // 854 obf: bootstrap._uwc
                  method_106: (arg0: number) => {
                      method_107: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 854 obf: bootstrap.bw.i._dvv
              field_62: unknown;
              // 854 obf: bootstrap.bw.i._bec
              field_60: unknown;
              // 854 obf: bootstrap.bw.i._cpz
              worldId: number;
              // 854 obf: bootstrap.bw.i._bdu
              field_68: Int64Parts;
              // 854 obf: bootstrap.bw.i._bdv
              field_59: unknown;
              // 854 obf: bootstrap.bw.i._iyk
              field_69: boolean;
          }
    )[];
    readonly #field_2: number;

    // 854 obf: bootstrap.bw.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaGInstanceImpl {
            // 854 obf: bootstrap.bw.g._bdv
            field_59: string | undefined;
            // 854 obf: bootstrap.bw.g._cpz
            worldId!: number;
            // 854 obf: bootstrap.bw.g._bec
            field_60: unknown;
            // 854 obf: bootstrap.bw.g._iyh
            field_61!: Int64Parts;

            // 854 obf: bootstrap.bw.g.<init>
            constructor() {}

            // 854 obf: bootstrap.bw.g.decode
            decode(
                this: {
                    // 854 obf: bootstrap.bw.g.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.g.apply
                    apply(arg0: ClanChannel): void;
                    // 854 obf: bootstrap.bw.g._bdv
                    field_59: string | undefined;
                    // 854 obf: bootstrap.bw.g._cpz
                    worldId: number;
                    // 854 obf: bootstrap.bw.g._bec
                    field_60: number;
                    // 854 obf: bootstrap.bw.g._iyh
                    field_61: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_59 = arg0.method_111();
                if (this.field_59 === '') {
                    this.field_59 = undefined;
                }
                this.worldId = arg0.method_112();
                this.field_60 = arg0.method_113();
                this.field_61 = arg0.method_114();
            }

            // 854 obf: bootstrap.bw.g.apply
            apply(
                this: {
                    // 854 obf: bootstrap.bw.g.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.g.apply
                    apply(arg0: ClanChannel): void;
                    // 854 obf: bootstrap.bw.g._bdv
                    field_59: string | undefined;
                    // 854 obf: bootstrap.bw.g._cpz
                    worldId: number;
                    // 854 obf: bootstrap.bw.g._bec
                    field_60: unknown;
                    // 854 obf: bootstrap.bw.g._iyh
                    field_61: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_103(this.field_59, this.field_60, this.worldId, this.field_61);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaNInstanceImpl {
            // 854 obf: bootstrap.bw.n._dvv
            field_62: unknown;
            // 854 obf: bootstrap.bw.n._iyi
            field_63!: number;

            // 854 obf: bootstrap.bw.n.<init>
            constructor() {}

            // 854 obf: bootstrap.bw.n.decode
            decode(
                this: {
                    // 854 obf: bootstrap.bw.n.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.n.apply
                    apply(arg0: ClanChannel): void;
                    // 854 obf: bootstrap.bw.n._dvv
                    field_62: number;
                    // 854 obf: bootstrap.bw.n._iyi
                    field_63: number;
                },
                arg0: Packet
            ): void {
                this.field_62 = arg0.method_112();
                this.field_63 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 854 obf: bootstrap.bw.n.apply
            apply(
                this: {
                    // 854 obf: bootstrap.bw.n.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.n.apply
                    apply(arg0: ClanChannel): void;
                    // 854 obf: bootstrap.bw.n._dvv
                    field_62: unknown;
                    // 854 obf: bootstrap.bw.n._iyi
                    field_63: number;
                },
                arg0: {
                    // 854 obf: bootstrap._uwt
                    method_104: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_104(this.field_62);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaIInstanceImpl {
            // 854 obf: bootstrap.bw.i._dvv
            field_62: unknown;
            // 854 obf: bootstrap.bw.i._bec
            field_60: unknown;
            // 854 obf: bootstrap.bw.i._cpz
            worldId!: number;
            // 854 obf: bootstrap.bw.i._bdu
            field_68!: Int64Parts;
            // 854 obf: bootstrap.bw.i._bdv
            field_59: unknown;
            // 854 obf: bootstrap.bw.i._iyk
            field_69!: boolean;

            // 854 obf: bootstrap.bw.i.<init>
            constructor() {}

            // 854 obf: bootstrap.bw.i.decode
            decode(
                this: {
                    // 854 obf: bootstrap.bw.i.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.i.apply
                    apply(arg0: ClanChannel): void;
                    // 854 obf: bootstrap.bw.i._dvv
                    field_62: number;
                    // 854 obf: bootstrap.bw.i._bec
                    field_60: number;
                    // 854 obf: bootstrap.bw.i._cpz
                    worldId: number;
                    // 854 obf: bootstrap.bw.i._bdu
                    field_68: Int64Parts;
                    // 854 obf: bootstrap.bw.i._bdv
                    field_59: string;
                    // 854 obf: bootstrap.bw.i._iyk
                    field_69: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_62 = arg0.method_112();
                this.field_60 = arg0.method_113();
                this.worldId = arg0.method_112();
                this.field_68 = arg0.method_114();
                this.field_59 = arg0.method_111();
                this.field_69 = arg0.g1() === 1;
            }

            // 854 obf: bootstrap.bw.i.apply
            apply(
                this: {
                    // 854 obf: bootstrap.bw.i.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.i.apply
                    apply(arg0: ClanChannel): void;
                    // 854 obf: bootstrap.bw.i._dvv
                    field_62: unknown;
                    // 854 obf: bootstrap.bw.i._bec
                    field_60: unknown;
                    // 854 obf: bootstrap.bw.i._cpz
                    worldId: number;
                    // 854 obf: bootstrap.bw.i._bdu
                    field_68: Int64Parts;
                    // 854 obf: bootstrap.bw.i._bdv
                    field_59: unknown;
                    // 854 obf: bootstrap.bw.i._iyk
                    field_69: boolean;
                },
                arg0: {
                    // 854 obf: bootstrap._uwc
                    method_106: (arg0: unknown) => {
                        method_107: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_106(this.field_62);
                var1.method_107(this.field_60, this.worldId, this.field_68, this.field_59, this.field_69);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 854 obf: bootstrap.bw.h._ctu
            field_64: string | undefined;
            // 854 obf: bootstrap.bw.h._iyl
            field_65!: boolean;
            // 854 obf: bootstrap.bw.h._iyn
            field_66: unknown;
            // 854 obf: bootstrap.bw.h._iyp
            field_67: unknown;

            // 854 obf: bootstrap.bw.h.<init>
            constructor() {}

            // 854 obf: bootstrap.bw.h.decode
            decode(
                this: {
                    // 854 obf: bootstrap.bw.h.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.h.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._uwu
                        method_105: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 854 obf: bootstrap.bw.h._ctu
                    field_64: string | undefined;
                    // 854 obf: bootstrap.bw.h._iyl
                    field_65: boolean;
                    // 854 obf: bootstrap.bw.h._iyn
                    field_66: number;
                    // 854 obf: bootstrap.bw.h._iyp
                    field_67: number;
                },
                arg0: Packet
            ): void {
                this.field_64 = arg0.method_111();
                if (this.field_64 === '') {
                    this.field_64 = undefined;
                } else {
                    this.field_65 = arg0.g1() === 1;
                    this.field_66 = arg0.method_113();
                    this.field_67 = arg0.method_113();
                }
            }

            // 854 obf: bootstrap.bw.h.apply
            apply(
                this: {
                    // 854 obf: bootstrap.bw.h.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.bw.h.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._uwu
                        method_105: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 854 obf: bootstrap.bw.h._ctu
                    field_64: string | undefined;
                    // 854 obf: bootstrap.bw.h._iyl
                    field_65: boolean;
                    // 854 obf: bootstrap.bw.h._iyn
                    field_66: unknown;
                    // 854 obf: bootstrap.bw.h._iyp
                    field_67: unknown;
                },
                arg0: {
                    // 854 obf: bootstrap._uwu
                    method_105: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_105(this.field_64, this.field_65, this.field_66, this.field_67);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1303 ');
        }

        let var1_2:
            | {
                  // 854 obf: bootstrap.bw.g.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.bw.g.apply
                  apply(arg0: ClanChannel): void;
                  // 854 obf: bootstrap.bw.g._bdv
                  field_59: string | undefined;
                  // 854 obf: bootstrap.bw.g._cpz
                  worldId: number;
                  // 854 obf: bootstrap.bw.g._bec
                  field_60: unknown;
                  // 854 obf: bootstrap.bw.g._iyh
                  field_61: Int64Parts;
              }
            | {
                  // 854 obf: bootstrap.bw.n.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.bw.n.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._uwt
                      method_104: (arg0: number) => void;
                  }): void;
                  // 854 obf: bootstrap.bw.n._dvv
                  field_62: unknown;
                  // 854 obf: bootstrap.bw.n._iyi
                  field_63: number;
              }
            | {
                  // 854 obf: bootstrap.bw.h.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.bw.h.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._uwu
                      method_105: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 854 obf: bootstrap.bw.h._ctu
                  field_64: string | undefined;
                  // 854 obf: bootstrap.bw.h._iyl
                  field_65: boolean;
                  // 854 obf: bootstrap.bw.h._iyn
                  field_66: unknown;
                  // 854 obf: bootstrap.bw.h._iyp
                  field_67: unknown;
              }
            | {
                  // 854 obf: bootstrap.bw.i.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.bw.i.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._uwc
                      method_106: (arg0: number) => {
                          method_107: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 854 obf: bootstrap.bw.i._dvv
                  field_62: unknown;
                  // 854 obf: bootstrap.bw.i._bec
                  field_60: unknown;
                  // 854 obf: bootstrap.bw.i._cpz
                  worldId: number;
                  // 854 obf: bootstrap.bw.i._bdu
                  field_68: Int64Parts;
                  // 854 obf: bootstrap.bw.i._bdv
                  field_59: unknown;
                  // 854 obf: bootstrap.bw.i._iyk
                  field_69: boolean;
              };

        arg0.method_114();
        const var2_2 = arg0.method_114();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_4271) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_4272) {
                var1_2 = new ClanChannelDeltaNInstanceImpl();
            } else if (selector === field_4273) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else if (selector === field_4274) {
                var1_2 = new ClanChannelDeltaIInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 854 obf: bootstrap.bw._iyr
    method_108(arg0: {
        method_109: () => number;
        method_110: () => void;
        method_103: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_104: (arg0: number) => void;
        method_106: (arg0: number) => {
            method_107: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_105: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_109() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_110();
    }
}
