import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 858 obf: bootstrap.tu.g

// 858 obf: bootstrap.tu.n

// 858 obf: bootstrap.tu.h

// 858 obf: bootstrap.tu.i

// 858 obf: bootstrap.tu.b
const field_4757 = 1;
// 858 obf: bootstrap.tu.c
const field_4758 = 3;
// 858 obf: bootstrap.tu.d
const field_4759 = 4;
// 858 obf: bootstrap.tu.a
const field_4760 = 5;

// 858 obf: bootstrap.tu
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 858 obf: bootstrap.tu.g.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.tu.g.apply
              apply(arg0: {
                  // 858 obf: bootstrap._uux
                  method_2671: (arg0: string | undefined, arg1: number, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 858 obf: bootstrap.tu.g._bef
              field_1587: string | undefined;
              // 858 obf: bootstrap.tu.g._cqg
              worldId: number;
              // 858 obf: bootstrap.tu.g._ben
              field_1787: number;
              // 858 obf: bootstrap.tu.g._iyk
              field_2168: Int64Parts;
          }
        | {
              // 858 obf: bootstrap.tu.n.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.tu.n.apply
              apply(arg0: {
                  // 858 obf: bootstrap._uuz
                  method_2672: (arg0: number) => void;
              }): void;
              // 858 obf: bootstrap.tu.n._dvw
              field_1785: number;
              // 858 obf: bootstrap.tu.n._iym
              field_2183: number;
          }
        | {
              // 858 obf: bootstrap.tu.h.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.tu.h.apply
              apply(arg0: {
                  // 858 obf: bootstrap._uva
                  method_2131: (arg0: string | undefined, arg1: boolean, arg2: number, arg3: number) => void;
              }): void;
              // 858 obf: bootstrap.tu.h._cue
              field_39: string | undefined;
              // 858 obf: bootstrap.tu.h._iyo
              field_2173: boolean;
              // 858 obf: bootstrap.tu.h._iyq
              field_2174: number;
              // 858 obf: bootstrap.tu.h._iys
              field_2175: number;
          }
        | {
              // 858 obf: bootstrap.tu.i.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.tu.i.apply
              apply(arg0: {
                  // 858 obf: bootstrap._uul
                  getUser: (arg0: number) => {
                      method_2670: (arg0: number, arg1: number, arg2: Int64Parts, arg3: string, arg4: boolean) => void;
                  };
              }): void;
              // 858 obf: bootstrap.tu.i._dvw
              field_1785: number;
              // 858 obf: bootstrap.tu.i._ben
              field_1787: number;
              // 858 obf: bootstrap.tu.i._cqg
              worldId: number;
              // 858 obf: bootstrap.tu.i._bee
              field_914: Int64Parts;
              // 858 obf: bootstrap.tu.i._bef
              field_1587: string;
              // 858 obf: bootstrap.tu.i._iyn
              field_2169: boolean;
          }
    )[];
    readonly #field_2: number;

    // 858 obf: bootstrap.tu.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaGInstanceImpl {
            // 858 obf: bootstrap.tu.g._bef
            field_1587: string | undefined;
            // 858 obf: bootstrap.tu.g._cqg
            worldId!: number;
            // 858 obf: bootstrap.tu.g._ben
            field_1787!: number;
            // 858 obf: bootstrap.tu.g._iyk
            field_2168!: Int64Parts;

            // 858 obf: bootstrap.tu.g.<init>
            constructor() {}

            // 858 obf: bootstrap.tu.g.decode
            decode(
                this: {
                    // 858 obf: bootstrap.tu.g.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.g.apply
                    apply(arg0: ClanChannel): void;
                    // 858 obf: bootstrap.tu.g._bef
                    field_1587: string | undefined;
                    // 858 obf: bootstrap.tu.g._cqg
                    worldId: number;
                    // 858 obf: bootstrap.tu.g._ben
                    field_1787: number;
                    // 858 obf: bootstrap.tu.g._iyk
                    field_2168: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_1587 = arg0.gjstr();
                if (this.field_1587 === '') {
                    this.field_1587 = undefined;
                }
                this.worldId = arg0.g2();
                this.field_1787 = arg0.g1s();
                this.field_2168 = arg0.g8();
            }

            // 858 obf: bootstrap.tu.g.apply
            apply(
                this: {
                    // 858 obf: bootstrap.tu.g.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.g.apply
                    apply(arg0: ClanChannel): void;
                    // 858 obf: bootstrap.tu.g._bef
                    field_1587: string | undefined;
                    // 858 obf: bootstrap.tu.g._cqg
                    worldId: number;
                    // 858 obf: bootstrap.tu.g._ben
                    field_1787: number;
                    // 858 obf: bootstrap.tu.g._iyk
                    field_2168: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_2671(this.field_1587, this.field_1787, this.worldId, this.field_2168);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaNInstanceImpl {
            // 858 obf: bootstrap.tu.n._dvw
            field_1785!: number;
            // 858 obf: bootstrap.tu.n._iym
            field_2183!: number;

            // 858 obf: bootstrap.tu.n.<init>
            constructor() {}

            // 858 obf: bootstrap.tu.n.decode
            decode(
                this: {
                    // 858 obf: bootstrap.tu.n.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.n.apply
                    apply(arg0: ClanChannel): void;
                    // 858 obf: bootstrap.tu.n._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.tu.n._iym
                    field_2183: number;
                },
                arg0: Packet
            ): void {
                this.field_1785 = arg0.g2();
                this.field_2183 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 858 obf: bootstrap.tu.n.apply
            apply(
                this: {
                    // 858 obf: bootstrap.tu.n.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.n.apply
                    apply(arg0: ClanChannel): void;
                    // 858 obf: bootstrap.tu.n._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.tu.n._iym
                    field_2183: number;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_2672(this.field_1785);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaIInstanceImpl {
            // 858 obf: bootstrap.tu.i._dvw
            field_1785!: number;
            // 858 obf: bootstrap.tu.i._ben
            field_1787!: number;
            // 858 obf: bootstrap.tu.i._cqg
            worldId!: number;
            // 858 obf: bootstrap.tu.i._bee
            field_914!: Int64Parts;
            // 858 obf: bootstrap.tu.i._bef
            field_1587!: string;
            // 858 obf: bootstrap.tu.i._iyn
            field_2169!: boolean;

            // 858 obf: bootstrap.tu.i.<init>
            constructor() {}

            // 858 obf: bootstrap.tu.i.decode
            decode(
                this: {
                    // 858 obf: bootstrap.tu.i.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.i.apply
                    apply(arg0: ClanChannel): void;
                    // 858 obf: bootstrap.tu.i._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.tu.i._ben
                    field_1787: number;
                    // 858 obf: bootstrap.tu.i._cqg
                    worldId: number;
                    // 858 obf: bootstrap.tu.i._bee
                    field_914: Int64Parts;
                    // 858 obf: bootstrap.tu.i._bef
                    field_1587: string;
                    // 858 obf: bootstrap.tu.i._iyn
                    field_2169: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_1785 = arg0.g2();
                this.field_1787 = arg0.g1s();
                this.worldId = arg0.g2();
                this.field_914 = arg0.g8();
                this.field_1587 = arg0.gjstr();
                this.field_2169 = arg0.g1() === 1;
            }

            // 858 obf: bootstrap.tu.i.apply
            apply(
                this: {
                    // 858 obf: bootstrap.tu.i.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.i.apply
                    apply(arg0: ClanChannel): void;
                    // 858 obf: bootstrap.tu.i._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.tu.i._ben
                    field_1787: number;
                    // 858 obf: bootstrap.tu.i._cqg
                    worldId: number;
                    // 858 obf: bootstrap.tu.i._bee
                    field_914: Int64Parts;
                    // 858 obf: bootstrap.tu.i._bef
                    field_1587: string;
                    // 858 obf: bootstrap.tu.i._iyn
                    field_2169: boolean;
                },
                arg0: ClanChannel
            ): void {
                const var1 = arg0.getUser(this.field_1785);
                var1.method_2670(this.field_1787, this.worldId, this.field_914, this.field_1587, this.field_2169);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 858 obf: bootstrap.tu.h._cue
            field_39: string | undefined;
            // 858 obf: bootstrap.tu.h._iyo
            field_2173!: boolean;
            // 858 obf: bootstrap.tu.h._iyq
            field_2174!: number;
            // 858 obf: bootstrap.tu.h._iys
            field_2175!: number;

            // 858 obf: bootstrap.tu.h.<init>
            constructor() {}

            // 858 obf: bootstrap.tu.h.decode
            decode(
                this: {
                    // 858 obf: bootstrap.tu.h.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.h.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._uva
                        method_2131: (arg0: string | undefined, arg1: boolean, arg2: number, arg3: number) => void;
                    }): void;
                    // 858 obf: bootstrap.tu.h._cue
                    field_39: string | undefined;
                    // 858 obf: bootstrap.tu.h._iyo
                    field_2173: boolean;
                    // 858 obf: bootstrap.tu.h._iyq
                    field_2174: number;
                    // 858 obf: bootstrap.tu.h._iys
                    field_2175: number;
                },
                arg0: Packet
            ): void {
                this.field_39 = arg0.gjstr();
                if (this.field_39 === '') {
                    this.field_39 = undefined;
                } else {
                    this.field_2173 = arg0.g1() === 1;
                    this.field_2174 = arg0.g1s();
                    this.field_2175 = arg0.g1s();
                }
            }

            // 858 obf: bootstrap.tu.h.apply
            apply(
                this: {
                    // 858 obf: bootstrap.tu.h.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.tu.h.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._uva
                        method_2131: (arg0: string | undefined, arg1: boolean, arg2: number, arg3: number) => void;
                    }): void;
                    // 858 obf: bootstrap.tu.h._cue
                    field_39: string | undefined;
                    // 858 obf: bootstrap.tu.h._iyo
                    field_2173: boolean;
                    // 858 obf: bootstrap.tu.h._iyq
                    field_2174: number;
                    // 858 obf: bootstrap.tu.h._iys
                    field_2175: number;
                },
                arg0: {
                    // 858 obf: bootstrap._uva
                    method_2131: (arg0: string | undefined, arg1: boolean, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_2131(this.field_39, this.field_2173, this.field_2174, this.field_2175);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1167 ');
        }

        let var1_2:
            | {
                  // 858 obf: bootstrap.tu.g.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.tu.g.apply
                  apply(arg0: ClanChannel): void;
                  // 858 obf: bootstrap.tu.g._bef
                  field_1587: string | undefined;
                  // 858 obf: bootstrap.tu.g._cqg
                  worldId: number;
                  // 858 obf: bootstrap.tu.g._ben
                  field_1787: number;
                  // 858 obf: bootstrap.tu.g._iyk
                  field_2168: Int64Parts;
              }
            | {
                  // 858 obf: bootstrap.tu.n.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.tu.n.apply
                  apply(arg0: ClanChannel): void;
                  // 858 obf: bootstrap.tu.n._dvw
                  field_1785: number;
                  // 858 obf: bootstrap.tu.n._iym
                  field_2183: number;
              }
            | {
                  // 858 obf: bootstrap.tu.h.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.tu.h.apply
                  apply(arg0: {
                      // 858 obf: bootstrap._uva
                      method_2131: (arg0: string | undefined, arg1: boolean, arg2: number, arg3: number) => void;
                  }): void;
                  // 858 obf: bootstrap.tu.h._cue
                  field_39: string | undefined;
                  // 858 obf: bootstrap.tu.h._iyo
                  field_2173: boolean;
                  // 858 obf: bootstrap.tu.h._iyq
                  field_2174: number;
                  // 858 obf: bootstrap.tu.h._iys
                  field_2175: number;
              }
            | {
                  // 858 obf: bootstrap.tu.i.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.tu.i.apply
                  apply(arg0: ClanChannel): void;
                  // 858 obf: bootstrap.tu.i._dvw
                  field_1785: number;
                  // 858 obf: bootstrap.tu.i._ben
                  field_1787: number;
                  // 858 obf: bootstrap.tu.i._cqg
                  worldId: number;
                  // 858 obf: bootstrap.tu.i._bee
                  field_914: Int64Parts;
                  // 858 obf: bootstrap.tu.i._bef
                  field_1587: string;
                  // 858 obf: bootstrap.tu.i._iyn
                  field_2169: boolean;
              };

        arg0.g8();
        const var2_2 = arg0.g8();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_4757) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_4758) {
                var1_2 = new ClanChannelDeltaNInstanceImpl();
            } else if (selector === field_4759) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else if (selector === field_4760) {
                var1_2 = new ClanChannelDeltaIInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 858 obf: bootstrap.tu._iyu
    applyToClanChannel(arg0: {
        method_2119: () => number;
        method_2120: () => void;
        method_2671: (arg0: string | undefined, arg1: number, arg2: number, arg3: Int64Parts) => void;
        method_2672: (arg0: number) => void;
        getUser: (arg0: number) => {
            method_2670: (arg0: number, arg1: number, arg2: Int64Parts, arg3: string, arg4: boolean) => void;
        };
        method_2131: (arg0: string | undefined, arg1: boolean, arg2: number, arg3: number) => void;
    }): void {
        if (arg0.method_2119() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_2120();
    }
}
