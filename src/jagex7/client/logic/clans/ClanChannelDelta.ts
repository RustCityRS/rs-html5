import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 822 obf: bootstrap.ej.g

// 822 obf: bootstrap.ej.n

// 822 obf: bootstrap.ej.h

// 822 obf: bootstrap.ej.i

// 822 obf: bootstrap.ej.b
const field_6506 = 1;
// 822 obf: bootstrap.ej.c
const field_6507 = 3;
// 822 obf: bootstrap.ej.d
const field_6508 = 4;
// 822 obf: bootstrap.ej.a
const field_6509 = 5;

// 822 obf: bootstrap.ej
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 822 obf: bootstrap.ej.g.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.ej.g.apply
              apply(arg0: {
                  // 822 obf: bootstrap._ujq
                  method_3420: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 822 obf: bootstrap.ej.g._beb
              field_1656: string | undefined;
              // 822 obf: bootstrap.ej.g._cpq
              worldId: number;
              // 822 obf: bootstrap.ej.g._bei
              field_2855: unknown;
              // 822 obf: bootstrap.ej.g._ius
              field_2856: Int64Parts;
          }
        | {
              // 822 obf: bootstrap.ej.n.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.ej.n.apply
              apply(arg0: {
                  // 822 obf: bootstrap._ujr
                  method_3421: (arg0: number) => void;
              }): void;
              // 822 obf: bootstrap.ej.n._dyh
              field_3257: unknown;
              // 822 obf: bootstrap.ej.n._iuu
              field_3924: number;
          }
        | {
              // 822 obf: bootstrap.ej.h.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.ej.h.apply
              apply(arg0: {
                  // 822 obf: bootstrap._ujt
                  method_3422: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 822 obf: bootstrap.ej.h._cto
              field_48: string | undefined;
              // 822 obf: bootstrap.ej.h._iuw
              field_3925: boolean;
              // 822 obf: bootstrap.ej.h._iuy
              field_3926: unknown;
              // 822 obf: bootstrap.ej.h._iva
              field_3927: unknown;
          }
        | {
              // 822 obf: bootstrap.ej.i.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.ej.i.apply
              apply(arg0: {
                  // 822 obf: bootstrap._ujd
                  method_2190: (arg0: number) => {
                      method_2341: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 822 obf: bootstrap.ej.i._dyh
              field_3257: unknown;
              // 822 obf: bootstrap.ej.i._bei
              field_2855: unknown;
              // 822 obf: bootstrap.ej.i._cpq
              worldId: number;
              // 822 obf: bootstrap.ej.i._bea
              field_1004: Int64Parts;
              // 822 obf: bootstrap.ej.i._beb
              field_1656: unknown;
              // 822 obf: bootstrap.ej.i._iuv
              field_2857: boolean;
          }
    )[];
    readonly #field_2: number;

    // 822 obf: bootstrap.ej.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaGInstanceImpl {
            // 822 obf: bootstrap.ej.g._beb
            field_1656: string | undefined;
            // 822 obf: bootstrap.ej.g._cpq
            worldId!: number;
            // 822 obf: bootstrap.ej.g._bei
            field_2855: unknown;
            // 822 obf: bootstrap.ej.g._ius
            field_2856!: Int64Parts;

            // 822 obf: bootstrap.ej.g.<init>
            constructor() {}

            // 822 obf: bootstrap.ej.g.decode
            decode(
                this: {
                    // 822 obf: bootstrap.ej.g.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.g.apply
                    apply(arg0: ClanChannel): void;
                    // 822 obf: bootstrap.ej.g._beb
                    field_1656: string | undefined;
                    // 822 obf: bootstrap.ej.g._cpq
                    worldId: number;
                    // 822 obf: bootstrap.ej.g._bei
                    field_2855: number;
                    // 822 obf: bootstrap.ej.g._ius
                    field_2856: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_1656 = arg0.method_841();
                if (this.field_1656 === '') {
                    this.field_1656 = undefined;
                }
                this.worldId = arg0.method_116();
                this.field_2855 = arg0.method_131();
                this.field_2856 = arg0.method_832();
            }

            // 822 obf: bootstrap.ej.g.apply
            apply(
                this: {
                    // 822 obf: bootstrap.ej.g.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.g.apply
                    apply(arg0: ClanChannel): void;
                    // 822 obf: bootstrap.ej.g._beb
                    field_1656: string | undefined;
                    // 822 obf: bootstrap.ej.g._cpq
                    worldId: number;
                    // 822 obf: bootstrap.ej.g._bei
                    field_2855: unknown;
                    // 822 obf: bootstrap.ej.g._ius
                    field_2856: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_3420(this.field_1656, this.field_2855, this.worldId, this.field_2856);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaNInstanceImpl {
            // 822 obf: bootstrap.ej.n._dyh
            field_3257: unknown;
            // 822 obf: bootstrap.ej.n._iuu
            field_3924!: number;

            // 822 obf: bootstrap.ej.n.<init>
            constructor() {}

            // 822 obf: bootstrap.ej.n.decode
            decode(
                this: {
                    // 822 obf: bootstrap.ej.n.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.n.apply
                    apply(arg0: ClanChannel): void;
                    // 822 obf: bootstrap.ej.n._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.ej.n._iuu
                    field_3924: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_116();
                this.field_3924 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 822 obf: bootstrap.ej.n.apply
            apply(
                this: {
                    // 822 obf: bootstrap.ej.n.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.n.apply
                    apply(arg0: ClanChannel): void;
                    // 822 obf: bootstrap.ej.n._dyh
                    field_3257: unknown;
                    // 822 obf: bootstrap.ej.n._iuu
                    field_3924: number;
                },
                arg0: {
                    // 822 obf: bootstrap._ujr
                    method_3421: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3421(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaIInstanceImpl {
            // 822 obf: bootstrap.ej.i._dyh
            field_3257: unknown;
            // 822 obf: bootstrap.ej.i._bei
            field_2855: unknown;
            // 822 obf: bootstrap.ej.i._cpq
            worldId!: number;
            // 822 obf: bootstrap.ej.i._bea
            field_1004!: Int64Parts;
            // 822 obf: bootstrap.ej.i._beb
            field_1656: unknown;
            // 822 obf: bootstrap.ej.i._iuv
            field_2857!: boolean;

            // 822 obf: bootstrap.ej.i.<init>
            constructor() {}

            // 822 obf: bootstrap.ej.i.decode
            decode(
                this: {
                    // 822 obf: bootstrap.ej.i.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.i.apply
                    apply(arg0: ClanChannel): void;
                    // 822 obf: bootstrap.ej.i._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.ej.i._bei
                    field_2855: number;
                    // 822 obf: bootstrap.ej.i._cpq
                    worldId: number;
                    // 822 obf: bootstrap.ej.i._bea
                    field_1004: Int64Parts;
                    // 822 obf: bootstrap.ej.i._beb
                    field_1656: string;
                    // 822 obf: bootstrap.ej.i._iuv
                    field_2857: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_3257 = arg0.method_116();
                this.field_2855 = arg0.method_131();
                this.worldId = arg0.method_116();
                this.field_1004 = arg0.method_832();
                this.field_1656 = arg0.method_841();
                this.field_2857 = arg0.g1() === 1;
            }

            // 822 obf: bootstrap.ej.i.apply
            apply(
                this: {
                    // 822 obf: bootstrap.ej.i.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.i.apply
                    apply(arg0: ClanChannel): void;
                    // 822 obf: bootstrap.ej.i._dyh
                    field_3257: unknown;
                    // 822 obf: bootstrap.ej.i._bei
                    field_2855: unknown;
                    // 822 obf: bootstrap.ej.i._cpq
                    worldId: number;
                    // 822 obf: bootstrap.ej.i._bea
                    field_1004: Int64Parts;
                    // 822 obf: bootstrap.ej.i._beb
                    field_1656: unknown;
                    // 822 obf: bootstrap.ej.i._iuv
                    field_2857: boolean;
                },
                arg0: {
                    // 822 obf: bootstrap._ujd
                    method_2190: (arg0: unknown) => {
                        method_2341: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_2190(this.field_3257);
                var1.method_2341(this.field_2855, this.worldId, this.field_1004, this.field_1656, this.field_2857);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 822 obf: bootstrap.ej.h._cto
            field_48: string | undefined;
            // 822 obf: bootstrap.ej.h._iuw
            field_3925!: boolean;
            // 822 obf: bootstrap.ej.h._iuy
            field_3926: unknown;
            // 822 obf: bootstrap.ej.h._iva
            field_3927: unknown;

            // 822 obf: bootstrap.ej.h.<init>
            constructor() {}

            // 822 obf: bootstrap.ej.h.decode
            decode(
                this: {
                    // 822 obf: bootstrap.ej.h.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.h.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._ujt
                        method_3422: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 822 obf: bootstrap.ej.h._cto
                    field_48: string | undefined;
                    // 822 obf: bootstrap.ej.h._iuw
                    field_3925: boolean;
                    // 822 obf: bootstrap.ej.h._iuy
                    field_3926: number;
                    // 822 obf: bootstrap.ej.h._iva
                    field_3927: number;
                },
                arg0: Packet
            ): void {
                this.field_48 = arg0.method_841();
                if (this.field_48 === '') {
                    this.field_48 = undefined;
                } else {
                    this.field_3925 = arg0.g1() === 1;
                    this.field_3926 = arg0.method_131();
                    this.field_3927 = arg0.method_131();
                }
            }

            // 822 obf: bootstrap.ej.h.apply
            apply(
                this: {
                    // 822 obf: bootstrap.ej.h.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.ej.h.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._ujt
                        method_3422: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 822 obf: bootstrap.ej.h._cto
                    field_48: string | undefined;
                    // 822 obf: bootstrap.ej.h._iuw
                    field_3925: boolean;
                    // 822 obf: bootstrap.ej.h._iuy
                    field_3926: unknown;
                    // 822 obf: bootstrap.ej.h._iva
                    field_3927: unknown;
                },
                arg0: {
                    // 822 obf: bootstrap._ujt
                    method_3422: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_3422(this.field_48, this.field_3925, this.field_3926, this.field_3927);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1039 ');
        }

        let var1_2:
            | {
                  // 822 obf: bootstrap.ej.g.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.ej.g.apply
                  apply(arg0: ClanChannel): void;
                  // 822 obf: bootstrap.ej.g._beb
                  field_1656: string | undefined;
                  // 822 obf: bootstrap.ej.g._cpq
                  worldId: number;
                  // 822 obf: bootstrap.ej.g._bei
                  field_2855: unknown;
                  // 822 obf: bootstrap.ej.g._ius
                  field_2856: Int64Parts;
              }
            | {
                  // 822 obf: bootstrap.ej.n.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.ej.n.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._ujr
                      method_3421: (arg0: number) => void;
                  }): void;
                  // 822 obf: bootstrap.ej.n._dyh
                  field_3257: unknown;
                  // 822 obf: bootstrap.ej.n._iuu
                  field_3924: number;
              }
            | {
                  // 822 obf: bootstrap.ej.h.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.ej.h.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._ujt
                      method_3422: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 822 obf: bootstrap.ej.h._cto
                  field_48: string | undefined;
                  // 822 obf: bootstrap.ej.h._iuw
                  field_3925: boolean;
                  // 822 obf: bootstrap.ej.h._iuy
                  field_3926: unknown;
                  // 822 obf: bootstrap.ej.h._iva
                  field_3927: unknown;
              }
            | {
                  // 822 obf: bootstrap.ej.i.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.ej.i.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._ujd
                      method_2190: (arg0: number) => {
                          method_2341: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 822 obf: bootstrap.ej.i._dyh
                  field_3257: unknown;
                  // 822 obf: bootstrap.ej.i._bei
                  field_2855: unknown;
                  // 822 obf: bootstrap.ej.i._cpq
                  worldId: number;
                  // 822 obf: bootstrap.ej.i._bea
                  field_1004: Int64Parts;
                  // 822 obf: bootstrap.ej.i._beb
                  field_1656: unknown;
                  // 822 obf: bootstrap.ej.i._iuv
                  field_2857: boolean;
              };

        arg0.method_832();
        const var2_2 = arg0.method_832();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_6506) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_6507) {
                var1_2 = new ClanChannelDeltaNInstanceImpl();
            } else if (selector === field_6508) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else if (selector === field_6509) {
                var1_2 = new ClanChannelDeltaIInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 822 obf: bootstrap.ej._ivb
    method_3743(arg0: {
        method_3418: () => number;
        method_3419: () => void;
        method_3420: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_3421: (arg0: number) => void;
        method_2190: (arg0: number) => {
            method_2341: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_3422: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_3418() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_3419();
    }
}
