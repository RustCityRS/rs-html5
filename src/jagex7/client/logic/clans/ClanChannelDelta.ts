import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 855 obf: bootstrap.bdc.h

// 855 obf: bootstrap.bdc.o

// 855 obf: bootstrap.bdc.i

// 855 obf: bootstrap.bdc.j

// 855 obf: bootstrap.bdc.b
const field_6189 = 1;
// 855 obf: bootstrap.bdc.c
const field_6190 = 3;
// 855 obf: bootstrap.bdc.d
const field_6191 = 4;
// 855 obf: bootstrap.bdc.a
const field_6192 = 5;

// 855 obf: bootstrap.bdc
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 855 obf: bootstrap.bdc.h.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bdc.h.apply
              apply(arg0: {
                  // 855 obf: bootstrap._uwn
                  method_3498: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 855 obf: bootstrap.bdc.h._bds
              field_2734: string | undefined;
              // 855 obf: bootstrap.bdc.h._cph
              worldId: number;
              // 855 obf: bootstrap.bdc.h._bdx
              field_2751: unknown;
              // 855 obf: bootstrap.bdc.h._iyh
              field_3587: Int64Parts;
          }
        | {
              // 855 obf: bootstrap.bdc.o.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bdc.o.apply
              apply(arg0: {
                  // 855 obf: bootstrap._uwo
                  method_3499: (arg0: number) => void;
              }): void;
              // 855 obf: bootstrap.bdc.o._dve
              field_3588: unknown;
              // 855 obf: bootstrap.bdc.o._iyi
              field_3589: number;
          }
        | {
              // 855 obf: bootstrap.bdc.i.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bdc.i.apply
              apply(arg0: {
                  // 855 obf: bootstrap._uwq
                  method_3482: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 855 obf: bootstrap.bdc.i._ctj
              field_2695: string | undefined;
              // 855 obf: bootstrap.bdc.i._iyl
              field_3590: boolean;
              // 855 obf: bootstrap.bdc.i._iyn
              field_3591: unknown;
              // 855 obf: bootstrap.bdc.i._iyp
              field_3592: unknown;
          }
        | {
              // 855 obf: bootstrap.bdc.j.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bdc.j.apply
              apply(arg0: {
                  // 855 obf: bootstrap._uwa
                  method_3500: (arg0: number) => {
                      method_3501: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 855 obf: bootstrap.bdc.j._dve
              field_3588: unknown;
              // 855 obf: bootstrap.bdc.j._bdx
              field_2751: unknown;
              // 855 obf: bootstrap.bdc.j._cph
              worldId: number;
              // 855 obf: bootstrap.bdc.j._bdq
              field_429: Int64Parts;
              // 855 obf: bootstrap.bdc.j._bds
              field_2734: unknown;
              // 855 obf: bootstrap.bdc.j._iyk
              field_3593: boolean;
          }
    )[];
    readonly #field_2: number;

    // 855 obf: bootstrap.bdc.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaHInstanceImpl {
            // 855 obf: bootstrap.bdc.h._bds
            field_2734: string | undefined;
            // 855 obf: bootstrap.bdc.h._cph
            worldId!: number;
            // 855 obf: bootstrap.bdc.h._bdx
            field_2751: unknown;
            // 855 obf: bootstrap.bdc.h._iyh
            field_3587!: Int64Parts;

            // 855 obf: bootstrap.bdc.h.<init>
            constructor() {}

            // 855 obf: bootstrap.bdc.h.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bdc.h.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.h.apply
                    apply(arg0: ClanChannel): void;
                    // 855 obf: bootstrap.bdc.h._bds
                    field_2734: string | undefined;
                    // 855 obf: bootstrap.bdc.h._cph
                    worldId: number;
                    // 855 obf: bootstrap.bdc.h._bdx
                    field_2751: number;
                    // 855 obf: bootstrap.bdc.h._iyh
                    field_3587: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2734 = arg0.method_661();
                if (this.field_2734 === '') {
                    this.field_2734 = undefined;
                }
                this.worldId = arg0.method_142();
                this.field_2751 = arg0.method_145();
                this.field_3587 = arg0.method_651();
            }

            // 855 obf: bootstrap.bdc.h.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bdc.h.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.h.apply
                    apply(arg0: ClanChannel): void;
                    // 855 obf: bootstrap.bdc.h._bds
                    field_2734: string | undefined;
                    // 855 obf: bootstrap.bdc.h._cph
                    worldId: number;
                    // 855 obf: bootstrap.bdc.h._bdx
                    field_2751: unknown;
                    // 855 obf: bootstrap.bdc.h._iyh
                    field_3587: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_3498(this.field_2734, this.field_2751, this.worldId, this.field_3587);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaOInstanceImpl {
            // 855 obf: bootstrap.bdc.o._dve
            field_3588: unknown;
            // 855 obf: bootstrap.bdc.o._iyi
            field_3589!: number;

            // 855 obf: bootstrap.bdc.o.<init>
            constructor() {}

            // 855 obf: bootstrap.bdc.o.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bdc.o.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.o.apply
                    apply(arg0: ClanChannel): void;
                    // 855 obf: bootstrap.bdc.o._dve
                    field_3588: number;
                    // 855 obf: bootstrap.bdc.o._iyi
                    field_3589: number;
                },
                arg0: Packet
            ): void {
                this.field_3588 = arg0.method_142();
                this.field_3589 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 855 obf: bootstrap.bdc.o.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bdc.o.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.o.apply
                    apply(arg0: ClanChannel): void;
                    // 855 obf: bootstrap.bdc.o._dve
                    field_3588: unknown;
                    // 855 obf: bootstrap.bdc.o._iyi
                    field_3589: number;
                },
                arg0: {
                    // 855 obf: bootstrap._uwo
                    method_3499: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3499(this.field_3588);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaJInstanceImpl {
            // 855 obf: bootstrap.bdc.j._dve
            field_3588: unknown;
            // 855 obf: bootstrap.bdc.j._bdx
            field_2751: unknown;
            // 855 obf: bootstrap.bdc.j._cph
            worldId!: number;
            // 855 obf: bootstrap.bdc.j._bdq
            field_429!: Int64Parts;
            // 855 obf: bootstrap.bdc.j._bds
            field_2734: unknown;
            // 855 obf: bootstrap.bdc.j._iyk
            field_3593!: boolean;

            // 855 obf: bootstrap.bdc.j.<init>
            constructor() {}

            // 855 obf: bootstrap.bdc.j.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bdc.j.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.j.apply
                    apply(arg0: ClanChannel): void;
                    // 855 obf: bootstrap.bdc.j._dve
                    field_3588: number;
                    // 855 obf: bootstrap.bdc.j._bdx
                    field_2751: number;
                    // 855 obf: bootstrap.bdc.j._cph
                    worldId: number;
                    // 855 obf: bootstrap.bdc.j._bdq
                    field_429: Int64Parts;
                    // 855 obf: bootstrap.bdc.j._bds
                    field_2734: string;
                    // 855 obf: bootstrap.bdc.j._iyk
                    field_3593: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_3588 = arg0.method_142();
                this.field_2751 = arg0.method_145();
                this.worldId = arg0.method_142();
                this.field_429 = arg0.method_651();
                this.field_2734 = arg0.method_661();
                this.field_3593 = arg0.g1() === 1;
            }

            // 855 obf: bootstrap.bdc.j.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bdc.j.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.j.apply
                    apply(arg0: ClanChannel): void;
                    // 855 obf: bootstrap.bdc.j._dve
                    field_3588: unknown;
                    // 855 obf: bootstrap.bdc.j._bdx
                    field_2751: unknown;
                    // 855 obf: bootstrap.bdc.j._cph
                    worldId: number;
                    // 855 obf: bootstrap.bdc.j._bdq
                    field_429: Int64Parts;
                    // 855 obf: bootstrap.bdc.j._bds
                    field_2734: unknown;
                    // 855 obf: bootstrap.bdc.j._iyk
                    field_3593: boolean;
                },
                arg0: {
                    // 855 obf: bootstrap._uwa
                    method_3500: (arg0: unknown) => {
                        method_3501: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_3500(this.field_3588);
                var1.method_3501(this.field_2751, this.worldId, this.field_429, this.field_2734, this.field_3593);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaIInstanceImpl {
            // 855 obf: bootstrap.bdc.i._ctj
            field_2695: string | undefined;
            // 855 obf: bootstrap.bdc.i._iyl
            field_3590!: boolean;
            // 855 obf: bootstrap.bdc.i._iyn
            field_3591: unknown;
            // 855 obf: bootstrap.bdc.i._iyp
            field_3592: unknown;

            // 855 obf: bootstrap.bdc.i.<init>
            constructor() {}

            // 855 obf: bootstrap.bdc.i.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bdc.i.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.i.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._uwq
                        method_3482: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 855 obf: bootstrap.bdc.i._ctj
                    field_2695: string | undefined;
                    // 855 obf: bootstrap.bdc.i._iyl
                    field_3590: boolean;
                    // 855 obf: bootstrap.bdc.i._iyn
                    field_3591: number;
                    // 855 obf: bootstrap.bdc.i._iyp
                    field_3592: number;
                },
                arg0: Packet
            ): void {
                this.field_2695 = arg0.method_661();
                if (this.field_2695 === '') {
                    this.field_2695 = undefined;
                } else {
                    this.field_3590 = arg0.g1() === 1;
                    this.field_3591 = arg0.method_145();
                    this.field_3592 = arg0.method_145();
                }
            }

            // 855 obf: bootstrap.bdc.i.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bdc.i.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bdc.i.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._uwq
                        method_3482: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 855 obf: bootstrap.bdc.i._ctj
                    field_2695: string | undefined;
                    // 855 obf: bootstrap.bdc.i._iyl
                    field_3590: boolean;
                    // 855 obf: bootstrap.bdc.i._iyn
                    field_3591: unknown;
                    // 855 obf: bootstrap.bdc.i._iyp
                    field_3592: unknown;
                },
                arg0: {
                    // 855 obf: bootstrap._uwq
                    method_3482: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_3482(this.field_2695, this.field_3590, this.field_3591, this.field_3592);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1094 ');
        }

        let var1_2:
            | {
                  // 855 obf: bootstrap.bdc.h.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bdc.h.apply
                  apply(arg0: ClanChannel): void;
                  // 855 obf: bootstrap.bdc.h._bds
                  field_2734: string | undefined;
                  // 855 obf: bootstrap.bdc.h._cph
                  worldId: number;
                  // 855 obf: bootstrap.bdc.h._bdx
                  field_2751: unknown;
                  // 855 obf: bootstrap.bdc.h._iyh
                  field_3587: Int64Parts;
              }
            | {
                  // 855 obf: bootstrap.bdc.o.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bdc.o.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._uwo
                      method_3499: (arg0: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bdc.o._dve
                  field_3588: unknown;
                  // 855 obf: bootstrap.bdc.o._iyi
                  field_3589: number;
              }
            | {
                  // 855 obf: bootstrap.bdc.i.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bdc.i.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._uwq
                      method_3482: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 855 obf: bootstrap.bdc.i._ctj
                  field_2695: string | undefined;
                  // 855 obf: bootstrap.bdc.i._iyl
                  field_3590: boolean;
                  // 855 obf: bootstrap.bdc.i._iyn
                  field_3591: unknown;
                  // 855 obf: bootstrap.bdc.i._iyp
                  field_3592: unknown;
              }
            | {
                  // 855 obf: bootstrap.bdc.j.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bdc.j.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._uwa
                      method_3500: (arg0: number) => {
                          method_3501: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 855 obf: bootstrap.bdc.j._dve
                  field_3588: unknown;
                  // 855 obf: bootstrap.bdc.j._bdx
                  field_2751: unknown;
                  // 855 obf: bootstrap.bdc.j._cph
                  worldId: number;
                  // 855 obf: bootstrap.bdc.j._bdq
                  field_429: Int64Parts;
                  // 855 obf: bootstrap.bdc.j._bds
                  field_2734: unknown;
                  // 855 obf: bootstrap.bdc.j._iyk
                  field_3593: boolean;
              };

        arg0.method_651();
        const var2_2 = arg0.method_651();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_6189) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else if (selector === field_6190) {
                var1_2 = new ClanChannelDeltaOInstanceImpl();
            } else if (selector === field_6191) {
                var1_2 = new ClanChannelDeltaIInstanceImpl();
            } else if (selector === field_6192) {
                var1_2 = new ClanChannelDeltaJInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 855 obf: bootstrap.bdc._iyq
    method_3502(arg0: {
        method_3453: () => number;
        method_3454: () => void;
        method_3498: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_3499: (arg0: number) => void;
        method_3500: (arg0: number) => {
            method_3501: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_3482: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_3453() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_3454();
    }
}
