import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 789 obf: bootstrap.bwi.f

// 789 obf: bootstrap.bwi.n

// 789 obf: bootstrap.bwi.g

// 789 obf: bootstrap.bwi.h

// 789 obf: bootstrap.bwi.b
const field_5574 = 1;
// 789 obf: bootstrap.bwi.c
const field_5575 = 3;
// 789 obf: bootstrap.bwi.d
const field_5576 = 4;
// 789 obf: bootstrap.bwi.a
const field_5577 = 5;

// 789 obf: bootstrap.bwi
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 789 obf: bootstrap.bwi.f.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bwi.f.apply
              apply(arg0: {
                  // 789 obf: bootstrap._tuy
                  method_2315: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 789 obf: bootstrap.bwi.f._bdm
              field_1709: string | undefined;
              // 789 obf: bootstrap.bwi.f._cpd
              worldId: number;
              // 789 obf: bootstrap.bwi.f._bds
              field_2727: unknown;
              // 789 obf: bootstrap.bwi.f._ipp
              field_2728: Int64Parts;
          }
        | {
              // 789 obf: bootstrap.bwi.n.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bwi.n.apply
              apply(arg0: {
                  // 789 obf: bootstrap._tva
                  method_2316: (arg0: number) => void;
              }): void;
              // 789 obf: bootstrap.bwi.n._ipq
              field_2729: unknown;
              // 789 obf: bootstrap.bwi.n._ipr
              field_2730: number;
          }
        | {
              // 789 obf: bootstrap.bwi.g.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bwi.g.apply
              apply(arg0: {
                  // 789 obf: bootstrap._tvb
                  method_2317: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 789 obf: bootstrap.bwi.g._csy
              field_2731: string | undefined;
              // 789 obf: bootstrap.bwi.g._ipu
              field_2732: boolean;
              // 789 obf: bootstrap.bwi.g._ipw
              field_2733: unknown;
              // 789 obf: bootstrap.bwi.g._ipy
              field_2734: unknown;
          }
        | {
              // 789 obf: bootstrap.bwi.h.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bwi.h.apply
              apply(arg0: {
                  // 789 obf: bootstrap._tuk
                  method_2318: (arg0: number) => {
                      method_2319: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 789 obf: bootstrap.bwi.h._ipq
              field_2729: unknown;
              // 789 obf: bootstrap.bwi.h._bds
              field_2727: unknown;
              // 789 obf: bootstrap.bwi.h._cpd
              worldId: number;
              // 789 obf: bootstrap.bwi.h._bdl
              field_762: Int64Parts;
              // 789 obf: bootstrap.bwi.h._bdm
              field_1709: unknown;
              // 789 obf: bootstrap.bwi.h._ipt
              field_2735: boolean;
          }
    )[];
    readonly #field_2: number;

    // 789 obf: bootstrap.bwi.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaFInstanceImpl {
            // 789 obf: bootstrap.bwi.f._bdm
            field_1709: string | undefined;
            // 789 obf: bootstrap.bwi.f._cpd
            worldId!: number;
            // 789 obf: bootstrap.bwi.f._bds
            field_2727: unknown;
            // 789 obf: bootstrap.bwi.f._ipp
            field_2728!: Int64Parts;

            // 789 obf: bootstrap.bwi.f.<init>
            constructor() {}

            // 789 obf: bootstrap.bwi.f.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bwi.f.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.f.apply
                    apply(arg0: ClanChannel): void;
                    // 789 obf: bootstrap.bwi.f._bdm
                    field_1709: string | undefined;
                    // 789 obf: bootstrap.bwi.f._cpd
                    worldId: number;
                    // 789 obf: bootstrap.bwi.f._bds
                    field_2727: number;
                    // 789 obf: bootstrap.bwi.f._ipp
                    field_2728: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_1709 = arg0.method_305();
                if (this.field_1709 === '') {
                    this.field_1709 = undefined;
                }
                this.worldId = arg0.method_46();
                this.field_2727 = arg0.method_48();
                this.field_2728 = arg0.method_295();
            }

            // 789 obf: bootstrap.bwi.f.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bwi.f.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.f.apply
                    apply(arg0: ClanChannel): void;
                    // 789 obf: bootstrap.bwi.f._bdm
                    field_1709: string | undefined;
                    // 789 obf: bootstrap.bwi.f._cpd
                    worldId: number;
                    // 789 obf: bootstrap.bwi.f._bds
                    field_2727: unknown;
                    // 789 obf: bootstrap.bwi.f._ipp
                    field_2728: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_2315(this.field_1709, this.field_2727, this.worldId, this.field_2728);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaNInstanceImpl {
            // 789 obf: bootstrap.bwi.n._ipq
            field_2729: unknown;
            // 789 obf: bootstrap.bwi.n._ipr
            field_2730!: number;

            // 789 obf: bootstrap.bwi.n.<init>
            constructor() {}

            // 789 obf: bootstrap.bwi.n.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bwi.n.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.n.apply
                    apply(arg0: ClanChannel): void;
                    // 789 obf: bootstrap.bwi.n._ipq
                    field_2729: number;
                    // 789 obf: bootstrap.bwi.n._ipr
                    field_2730: number;
                },
                arg0: Packet
            ): void {
                this.field_2729 = arg0.method_46();
                this.field_2730 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 789 obf: bootstrap.bwi.n.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bwi.n.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.n.apply
                    apply(arg0: ClanChannel): void;
                    // 789 obf: bootstrap.bwi.n._ipq
                    field_2729: unknown;
                    // 789 obf: bootstrap.bwi.n._ipr
                    field_2730: number;
                },
                arg0: {
                    // 789 obf: bootstrap._tva
                    method_2316: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2316(this.field_2729);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 789 obf: bootstrap.bwi.h._ipq
            field_2729: unknown;
            // 789 obf: bootstrap.bwi.h._bds
            field_2727: unknown;
            // 789 obf: bootstrap.bwi.h._cpd
            worldId!: number;
            // 789 obf: bootstrap.bwi.h._bdl
            field_762!: Int64Parts;
            // 789 obf: bootstrap.bwi.h._bdm
            field_1709: unknown;
            // 789 obf: bootstrap.bwi.h._ipt
            field_2735!: boolean;

            // 789 obf: bootstrap.bwi.h.<init>
            constructor() {}

            // 789 obf: bootstrap.bwi.h.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bwi.h.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.h.apply
                    apply(arg0: ClanChannel): void;
                    // 789 obf: bootstrap.bwi.h._ipq
                    field_2729: number;
                    // 789 obf: bootstrap.bwi.h._bds
                    field_2727: number;
                    // 789 obf: bootstrap.bwi.h._cpd
                    worldId: number;
                    // 789 obf: bootstrap.bwi.h._bdl
                    field_762: Int64Parts;
                    // 789 obf: bootstrap.bwi.h._bdm
                    field_1709: string;
                    // 789 obf: bootstrap.bwi.h._ipt
                    field_2735: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_2729 = arg0.method_46();
                this.field_2727 = arg0.method_48();
                this.worldId = arg0.method_46();
                this.field_762 = arg0.method_295();
                this.field_1709 = arg0.method_305();
                this.field_2735 = arg0.g1() === 1;
            }

            // 789 obf: bootstrap.bwi.h.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bwi.h.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.h.apply
                    apply(arg0: ClanChannel): void;
                    // 789 obf: bootstrap.bwi.h._ipq
                    field_2729: unknown;
                    // 789 obf: bootstrap.bwi.h._bds
                    field_2727: unknown;
                    // 789 obf: bootstrap.bwi.h._cpd
                    worldId: number;
                    // 789 obf: bootstrap.bwi.h._bdl
                    field_762: Int64Parts;
                    // 789 obf: bootstrap.bwi.h._bdm
                    field_1709: unknown;
                    // 789 obf: bootstrap.bwi.h._ipt
                    field_2735: boolean;
                },
                arg0: {
                    // 789 obf: bootstrap._tuk
                    method_2318: (arg0: unknown) => {
                        method_2319: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_2318(this.field_2729);
                var1.method_2319(this.field_2727, this.worldId, this.field_762, this.field_1709, this.field_2735);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaGInstanceImpl {
            // 789 obf: bootstrap.bwi.g._csy
            field_2731: string | undefined;
            // 789 obf: bootstrap.bwi.g._ipu
            field_2732!: boolean;
            // 789 obf: bootstrap.bwi.g._ipw
            field_2733: unknown;
            // 789 obf: bootstrap.bwi.g._ipy
            field_2734: unknown;

            // 789 obf: bootstrap.bwi.g.<init>
            constructor() {}

            // 789 obf: bootstrap.bwi.g.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bwi.g.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.g.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._tvb
                        method_2317: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 789 obf: bootstrap.bwi.g._csy
                    field_2731: string | undefined;
                    // 789 obf: bootstrap.bwi.g._ipu
                    field_2732: boolean;
                    // 789 obf: bootstrap.bwi.g._ipw
                    field_2733: number;
                    // 789 obf: bootstrap.bwi.g._ipy
                    field_2734: number;
                },
                arg0: Packet
            ): void {
                this.field_2731 = arg0.method_305();
                if (this.field_2731 === '') {
                    this.field_2731 = undefined;
                } else {
                    this.field_2732 = arg0.g1() === 1;
                    this.field_2733 = arg0.method_48();
                    this.field_2734 = arg0.method_48();
                }
            }

            // 789 obf: bootstrap.bwi.g.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bwi.g.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bwi.g.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._tvb
                        method_2317: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 789 obf: bootstrap.bwi.g._csy
                    field_2731: string | undefined;
                    // 789 obf: bootstrap.bwi.g._ipu
                    field_2732: boolean;
                    // 789 obf: bootstrap.bwi.g._ipw
                    field_2733: unknown;
                    // 789 obf: bootstrap.bwi.g._ipy
                    field_2734: unknown;
                },
                arg0: {
                    // 789 obf: bootstrap._tvb
                    method_2317: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_2317(this.field_2731, this.field_2732, this.field_2733, this.field_2734);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('731 ');
        }

        let var1_2:
            | {
                  // 789 obf: bootstrap.bwi.f.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bwi.f.apply
                  apply(arg0: ClanChannel): void;
                  // 789 obf: bootstrap.bwi.f._bdm
                  field_1709: string | undefined;
                  // 789 obf: bootstrap.bwi.f._cpd
                  worldId: number;
                  // 789 obf: bootstrap.bwi.f._bds
                  field_2727: unknown;
                  // 789 obf: bootstrap.bwi.f._ipp
                  field_2728: Int64Parts;
              }
            | {
                  // 789 obf: bootstrap.bwi.n.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bwi.n.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._tva
                      method_2316: (arg0: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bwi.n._ipq
                  field_2729: unknown;
                  // 789 obf: bootstrap.bwi.n._ipr
                  field_2730: number;
              }
            | {
                  // 789 obf: bootstrap.bwi.g.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bwi.g.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._tvb
                      method_2317: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 789 obf: bootstrap.bwi.g._csy
                  field_2731: string | undefined;
                  // 789 obf: bootstrap.bwi.g._ipu
                  field_2732: boolean;
                  // 789 obf: bootstrap.bwi.g._ipw
                  field_2733: unknown;
                  // 789 obf: bootstrap.bwi.g._ipy
                  field_2734: unknown;
              }
            | {
                  // 789 obf: bootstrap.bwi.h.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bwi.h.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._tuk
                      method_2318: (arg0: number) => {
                          method_2319: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 789 obf: bootstrap.bwi.h._ipq
                  field_2729: unknown;
                  // 789 obf: bootstrap.bwi.h._bds
                  field_2727: unknown;
                  // 789 obf: bootstrap.bwi.h._cpd
                  worldId: number;
                  // 789 obf: bootstrap.bwi.h._bdl
                  field_762: Int64Parts;
                  // 789 obf: bootstrap.bwi.h._bdm
                  field_1709: unknown;
                  // 789 obf: bootstrap.bwi.h._ipt
                  field_2735: boolean;
              };

        arg0.method_295();
        const var2_2 = arg0.method_295();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_5574) {
                var1_2 = new ClanChannelDeltaFInstanceImpl();
            } else if (selector === field_5575) {
                var1_2 = new ClanChannelDeltaNInstanceImpl();
            } else if (selector === field_5576) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_5577) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 789 obf: bootstrap.bwi._iqa
    method_2320(arg0: {
        method_2321: () => number;
        method_2322: () => void;
        method_2315: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_2316: (arg0: number) => void;
        method_2318: (arg0: number) => {
            method_2319: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_2317: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_2321() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_2322();
    }
}
