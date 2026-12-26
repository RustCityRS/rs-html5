import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 831 obf: bootstrap.bfp.g

// 831 obf: bootstrap.bfp.o

// 831 obf: bootstrap.bfp.h

// 831 obf: bootstrap.bfp.i

// 831 obf: bootstrap.bfp.b
const field_6133 = 1;
// 831 obf: bootstrap.bfp.c
const field_6134 = 3;
// 831 obf: bootstrap.bfp.d
const field_6135 = 4;
// 831 obf: bootstrap.bfp.a
const field_6136 = 5;

// 831 obf: bootstrap.bfp
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 831 obf: bootstrap.bfp.g.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.bfp.g.apply
              apply(arg0: {
                  // 831 obf: bootstrap._utx
                  method_2937: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 831 obf: bootstrap.bfp.g._bep
              field_2258: string | undefined;
              // 831 obf: bootstrap.bfp.g._cql
              worldId: number;
              // 831 obf: bootstrap.bfp.g._bew
              field_3060: unknown;
              // 831 obf: bootstrap.bfp.g._jam
              field_3061: Int64Parts;
          }
        | {
              // 831 obf: bootstrap.bfp.o.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.bfp.o.apply
              apply(arg0: {
                  // 831 obf: bootstrap._uty
                  method_2938: (arg0: number) => void;
              }): void;
              // 831 obf: bootstrap.bfp.o._dyn
              field_3503: unknown;
              // 831 obf: bootstrap.bfp.o._jao
              field_3504: number;
          }
        | {
              // 831 obf: bootstrap.bfp.h.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.bfp.h.apply
              apply(arg0: {
                  // 831 obf: bootstrap._uua
                  method_2156: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 831 obf: bootstrap.bfp.h._cue
              field_2690: string | undefined;
              // 831 obf: bootstrap.bfp.h._jas
              field_3505: boolean;
              // 831 obf: bootstrap.bfp.h._jau
              field_3506: unknown;
              // 831 obf: bootstrap.bfp.h._jaw
              field_3507: unknown;
          }
        | {
              // 831 obf: bootstrap.bfp.i.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.bfp.i.apply
              apply(arg0: {
                  // 831 obf: bootstrap._utk
                  method_2365: (arg0: number) => {
                      method_2603: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 831 obf: bootstrap.bfp.i._dyn
              field_3503: unknown;
              // 831 obf: bootstrap.bfp.i._bew
              field_3060: unknown;
              // 831 obf: bootstrap.bfp.i._cql
              worldId: number;
              // 831 obf: bootstrap.bfp.i._ben
              field_550: Int64Parts;
              // 831 obf: bootstrap.bfp.i._bep
              field_2258: unknown;
              // 831 obf: bootstrap.bfp.i._jaq
              field_3062: boolean;
          }
    )[];
    readonly #field_2: number;

    // 831 obf: bootstrap.bfp.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaGInstanceImpl {
            // 831 obf: bootstrap.bfp.g._bep
            field_2258: string | undefined;
            // 831 obf: bootstrap.bfp.g._cql
            worldId!: number;
            // 831 obf: bootstrap.bfp.g._bew
            field_3060: unknown;
            // 831 obf: bootstrap.bfp.g._jam
            field_3061!: Int64Parts;

            // 831 obf: bootstrap.bfp.g.<init>
            constructor() {}

            // 831 obf: bootstrap.bfp.g.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bfp.g.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.g.apply
                    apply(arg0: ClanChannel): void;
                    // 831 obf: bootstrap.bfp.g._bep
                    field_2258: string | undefined;
                    // 831 obf: bootstrap.bfp.g._cql
                    worldId: number;
                    // 831 obf: bootstrap.bfp.g._bew
                    field_3060: number;
                    // 831 obf: bootstrap.bfp.g._jam
                    field_3061: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2258 = arg0.method_241();
                if (this.field_2258 === '') {
                    this.field_2258 = undefined;
                }
                this.worldId = arg0.method_226();
                this.field_3060 = arg0.method_225();
                this.field_3061 = arg0.method_231();
            }

            // 831 obf: bootstrap.bfp.g.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bfp.g.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.g.apply
                    apply(arg0: ClanChannel): void;
                    // 831 obf: bootstrap.bfp.g._bep
                    field_2258: string | undefined;
                    // 831 obf: bootstrap.bfp.g._cql
                    worldId: number;
                    // 831 obf: bootstrap.bfp.g._bew
                    field_3060: unknown;
                    // 831 obf: bootstrap.bfp.g._jam
                    field_3061: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_2937(this.field_2258, this.field_3060, this.worldId, this.field_3061);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaOInstanceImpl {
            // 831 obf: bootstrap.bfp.o._dyn
            field_3503: unknown;
            // 831 obf: bootstrap.bfp.o._jao
            field_3504!: number;

            // 831 obf: bootstrap.bfp.o.<init>
            constructor() {}

            // 831 obf: bootstrap.bfp.o.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bfp.o.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.o.apply
                    apply(arg0: ClanChannel): void;
                    // 831 obf: bootstrap.bfp.o._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bfp.o._jao
                    field_3504: number;
                },
                arg0: Packet
            ): void {
                this.field_3503 = arg0.method_226();
                this.field_3504 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 831 obf: bootstrap.bfp.o.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bfp.o.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.o.apply
                    apply(arg0: ClanChannel): void;
                    // 831 obf: bootstrap.bfp.o._dyn
                    field_3503: unknown;
                    // 831 obf: bootstrap.bfp.o._jao
                    field_3504: number;
                },
                arg0: {
                    // 831 obf: bootstrap._uty
                    method_2938: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2938(this.field_3503);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaIInstanceImpl {
            // 831 obf: bootstrap.bfp.i._dyn
            field_3503: unknown;
            // 831 obf: bootstrap.bfp.i._bew
            field_3060: unknown;
            // 831 obf: bootstrap.bfp.i._cql
            worldId!: number;
            // 831 obf: bootstrap.bfp.i._ben
            field_550!: Int64Parts;
            // 831 obf: bootstrap.bfp.i._bep
            field_2258: unknown;
            // 831 obf: bootstrap.bfp.i._jaq
            field_3062!: boolean;

            // 831 obf: bootstrap.bfp.i.<init>
            constructor() {}

            // 831 obf: bootstrap.bfp.i.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bfp.i.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.i.apply
                    apply(arg0: ClanChannel): void;
                    // 831 obf: bootstrap.bfp.i._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bfp.i._bew
                    field_3060: number;
                    // 831 obf: bootstrap.bfp.i._cql
                    worldId: number;
                    // 831 obf: bootstrap.bfp.i._ben
                    field_550: Int64Parts;
                    // 831 obf: bootstrap.bfp.i._bep
                    field_2258: string;
                    // 831 obf: bootstrap.bfp.i._jaq
                    field_3062: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_3503 = arg0.method_226();
                this.field_3060 = arg0.method_225();
                this.worldId = arg0.method_226();
                this.field_550 = arg0.method_231();
                this.field_2258 = arg0.method_241();
                this.field_3062 = arg0.g1() === 1;
            }

            // 831 obf: bootstrap.bfp.i.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bfp.i.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.i.apply
                    apply(arg0: ClanChannel): void;
                    // 831 obf: bootstrap.bfp.i._dyn
                    field_3503: unknown;
                    // 831 obf: bootstrap.bfp.i._bew
                    field_3060: unknown;
                    // 831 obf: bootstrap.bfp.i._cql
                    worldId: number;
                    // 831 obf: bootstrap.bfp.i._ben
                    field_550: Int64Parts;
                    // 831 obf: bootstrap.bfp.i._bep
                    field_2258: unknown;
                    // 831 obf: bootstrap.bfp.i._jaq
                    field_3062: boolean;
                },
                arg0: {
                    // 831 obf: bootstrap._utk
                    method_2365: (arg0: unknown) => {
                        method_2603: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_2365(this.field_3503);
                var1.method_2603(this.field_3060, this.worldId, this.field_550, this.field_2258, this.field_3062);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 831 obf: bootstrap.bfp.h._cue
            field_2690: string | undefined;
            // 831 obf: bootstrap.bfp.h._jas
            field_3505!: boolean;
            // 831 obf: bootstrap.bfp.h._jau
            field_3506: unknown;
            // 831 obf: bootstrap.bfp.h._jaw
            field_3507: unknown;

            // 831 obf: bootstrap.bfp.h.<init>
            constructor() {}

            // 831 obf: bootstrap.bfp.h.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bfp.h.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.h.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._uua
                        method_2156: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 831 obf: bootstrap.bfp.h._cue
                    field_2690: string | undefined;
                    // 831 obf: bootstrap.bfp.h._jas
                    field_3505: boolean;
                    // 831 obf: bootstrap.bfp.h._jau
                    field_3506: number;
                    // 831 obf: bootstrap.bfp.h._jaw
                    field_3507: number;
                },
                arg0: Packet
            ): void {
                this.field_2690 = arg0.method_241();
                if (this.field_2690 === '') {
                    this.field_2690 = undefined;
                } else {
                    this.field_3505 = arg0.g1() === 1;
                    this.field_3506 = arg0.method_225();
                    this.field_3507 = arg0.method_225();
                }
            }

            // 831 obf: bootstrap.bfp.h.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bfp.h.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.bfp.h.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._uua
                        method_2156: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 831 obf: bootstrap.bfp.h._cue
                    field_2690: string | undefined;
                    // 831 obf: bootstrap.bfp.h._jas
                    field_3505: boolean;
                    // 831 obf: bootstrap.bfp.h._jau
                    field_3506: unknown;
                    // 831 obf: bootstrap.bfp.h._jaw
                    field_3507: unknown;
                },
                arg0: {
                    // 831 obf: bootstrap._uua
                    method_2156: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_2156(this.field_2690, this.field_3505, this.field_3506, this.field_3507);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('302 ');
        }

        let var1_2:
            | {
                  // 831 obf: bootstrap.bfp.g.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.bfp.g.apply
                  apply(arg0: ClanChannel): void;
                  // 831 obf: bootstrap.bfp.g._bep
                  field_2258: string | undefined;
                  // 831 obf: bootstrap.bfp.g._cql
                  worldId: number;
                  // 831 obf: bootstrap.bfp.g._bew
                  field_3060: unknown;
                  // 831 obf: bootstrap.bfp.g._jam
                  field_3061: Int64Parts;
              }
            | {
                  // 831 obf: bootstrap.bfp.o.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.bfp.o.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._uty
                      method_2938: (arg0: number) => void;
                  }): void;
                  // 831 obf: bootstrap.bfp.o._dyn
                  field_3503: unknown;
                  // 831 obf: bootstrap.bfp.o._jao
                  field_3504: number;
              }
            | {
                  // 831 obf: bootstrap.bfp.h.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.bfp.h.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._uua
                      method_2156: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 831 obf: bootstrap.bfp.h._cue
                  field_2690: string | undefined;
                  // 831 obf: bootstrap.bfp.h._jas
                  field_3505: boolean;
                  // 831 obf: bootstrap.bfp.h._jau
                  field_3506: unknown;
                  // 831 obf: bootstrap.bfp.h._jaw
                  field_3507: unknown;
              }
            | {
                  // 831 obf: bootstrap.bfp.i.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.bfp.i.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._utk
                      method_2365: (arg0: number) => {
                          method_2603: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 831 obf: bootstrap.bfp.i._dyn
                  field_3503: unknown;
                  // 831 obf: bootstrap.bfp.i._bew
                  field_3060: unknown;
                  // 831 obf: bootstrap.bfp.i._cql
                  worldId: number;
                  // 831 obf: bootstrap.bfp.i._ben
                  field_550: Int64Parts;
                  // 831 obf: bootstrap.bfp.i._bep
                  field_2258: unknown;
                  // 831 obf: bootstrap.bfp.i._jaq
                  field_3062: boolean;
              };

        arg0.method_231();
        const var2_2 = arg0.method_231();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_6133) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_6134) {
                var1_2 = new ClanChannelDeltaOInstanceImpl();
            } else if (selector === field_6135) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else if (selector === field_6136) {
                var1_2 = new ClanChannelDeltaIInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 831 obf: bootstrap.bfp._jay
    method_2939(arg0: {
        method_2127: () => number;
        method_2128: () => void;
        method_2937: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_2938: (arg0: number) => void;
        method_2365: (arg0: number) => {
            method_2603: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_2156: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_2127() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_2128();
    }
}
