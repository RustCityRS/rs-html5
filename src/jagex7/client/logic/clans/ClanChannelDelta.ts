import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 783 obf: bootstrap.boa.f

// 783 obf: bootstrap.boa.m

// 783 obf: bootstrap.boa.g

// 783 obf: bootstrap.boa.h

// 783 obf: bootstrap.boa.b
const field_5829 = 1;
// 783 obf: bootstrap.boa.c
const field_5830 = 3;
// 783 obf: bootstrap.boa.d
const field_5831 = 4;
// 783 obf: bootstrap.boa.a
const field_5832 = 5;

// 783 obf: bootstrap.boa
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 783 obf: bootstrap.boa.f.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.boa.f.apply
              apply(arg0: {
                  // 783 obf: bootstrap._tjv
                  method_2912: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 783 obf: bootstrap.boa.f._bdv
              field_2586: string | undefined;
              // 783 obf: bootstrap.boa.f._cny
              worldId: number;
              // 783 obf: bootstrap.boa.f._bea
              field_3265: unknown;
              // 783 obf: bootstrap.boa.f._inx
              field_3266: Int64Parts;
          }
        | {
              // 783 obf: bootstrap.boa.m.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.boa.m.apply
              apply(arg0: {
                  // 783 obf: bootstrap._tjw
                  method_2913: (arg0: number) => void;
              }): void;
              // 783 obf: bootstrap.boa.m._iny
              field_3257: unknown;
              // 783 obf: bootstrap.boa.m._inz
              field_3267: number;
          }
        | {
              // 783 obf: bootstrap.boa.g.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.boa.g.apply
              apply(arg0: {
                  // 783 obf: bootstrap._tjy
                  method_2904: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 783 obf: bootstrap.boa.g._cry
              field_3263: string | undefined;
              // 783 obf: bootstrap.boa.g._iod
              field_3252: boolean;
              // 783 obf: bootstrap.boa.g._iof
              field_3253: unknown;
              // 783 obf: bootstrap.boa.g._iog
              field_3254: unknown;
          }
        | {
              // 783 obf: bootstrap.boa.h.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.boa.h.apply
              apply(arg0: {
                  // 783 obf: bootstrap._tji
                  method_2914: (arg0: number) => {
                      method_2911: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 783 obf: bootstrap.boa.h._iny
              field_3257: unknown;
              // 783 obf: bootstrap.boa.h._bea
              field_3265: unknown;
              // 783 obf: bootstrap.boa.h._cny
              worldId: number;
              // 783 obf: bootstrap.boa.h._bdt
              field_515: Int64Parts;
              // 783 obf: bootstrap.boa.h._bdv
              field_2586: unknown;
              // 783 obf: bootstrap.boa.h._iob
              field_3262: boolean;
          }
    )[];
    readonly #field_2: number;

    // 783 obf: bootstrap.boa.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaFInstanceImpl {
            // 783 obf: bootstrap.boa.f._bdv
            field_2586: string | undefined;
            // 783 obf: bootstrap.boa.f._cny
            worldId!: number;
            // 783 obf: bootstrap.boa.f._bea
            field_3265: unknown;
            // 783 obf: bootstrap.boa.f._inx
            field_3266!: Int64Parts;

            // 783 obf: bootstrap.boa.f.<init>
            constructor() {}

            // 783 obf: bootstrap.boa.f.decode
            decode(
                this: {
                    // 783 obf: bootstrap.boa.f.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.f.apply
                    apply(arg0: ClanChannel): void;
                    // 783 obf: bootstrap.boa.f._bdv
                    field_2586: string | undefined;
                    // 783 obf: bootstrap.boa.f._cny
                    worldId: number;
                    // 783 obf: bootstrap.boa.f._bea
                    field_3265: number;
                    // 783 obf: bootstrap.boa.f._inx
                    field_3266: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2586 = arg0.method_190();
                if (this.field_2586 === '') {
                    this.field_2586 = undefined;
                }
                this.worldId = arg0.method_171();
                this.field_3265 = arg0.method_189();
                this.field_3266 = arg0.method_472();
            }

            // 783 obf: bootstrap.boa.f.apply
            apply(
                this: {
                    // 783 obf: bootstrap.boa.f.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.f.apply
                    apply(arg0: ClanChannel): void;
                    // 783 obf: bootstrap.boa.f._bdv
                    field_2586: string | undefined;
                    // 783 obf: bootstrap.boa.f._cny
                    worldId: number;
                    // 783 obf: bootstrap.boa.f._bea
                    field_3265: unknown;
                    // 783 obf: bootstrap.boa.f._inx
                    field_3266: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_2912(this.field_2586, this.field_3265, this.worldId, this.field_3266);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaMInstanceImpl {
            // 783 obf: bootstrap.boa.m._iny
            field_3257: unknown;
            // 783 obf: bootstrap.boa.m._inz
            field_3267!: number;

            // 783 obf: bootstrap.boa.m.<init>
            constructor() {}

            // 783 obf: bootstrap.boa.m.decode
            decode(
                this: {
                    // 783 obf: bootstrap.boa.m.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.m.apply
                    apply(arg0: ClanChannel): void;
                    // 783 obf: bootstrap.boa.m._iny
                    field_3257: number;
                    // 783 obf: bootstrap.boa.m._inz
                    field_3267: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_171();
                this.field_3267 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 783 obf: bootstrap.boa.m.apply
            apply(
                this: {
                    // 783 obf: bootstrap.boa.m.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.m.apply
                    apply(arg0: ClanChannel): void;
                    // 783 obf: bootstrap.boa.m._iny
                    field_3257: unknown;
                    // 783 obf: bootstrap.boa.m._inz
                    field_3267: number;
                },
                arg0: {
                    // 783 obf: bootstrap._tjw
                    method_2913: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2913(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 783 obf: bootstrap.boa.h._iny
            field_3257: unknown;
            // 783 obf: bootstrap.boa.h._bea
            field_3265: unknown;
            // 783 obf: bootstrap.boa.h._cny
            worldId!: number;
            // 783 obf: bootstrap.boa.h._bdt
            field_515!: Int64Parts;
            // 783 obf: bootstrap.boa.h._bdv
            field_2586: unknown;
            // 783 obf: bootstrap.boa.h._iob
            field_3262!: boolean;

            // 783 obf: bootstrap.boa.h.<init>
            constructor() {}

            // 783 obf: bootstrap.boa.h.decode
            decode(
                this: {
                    // 783 obf: bootstrap.boa.h.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.h.apply
                    apply(arg0: ClanChannel): void;
                    // 783 obf: bootstrap.boa.h._iny
                    field_3257: number;
                    // 783 obf: bootstrap.boa.h._bea
                    field_3265: number;
                    // 783 obf: bootstrap.boa.h._cny
                    worldId: number;
                    // 783 obf: bootstrap.boa.h._bdt
                    field_515: Int64Parts;
                    // 783 obf: bootstrap.boa.h._bdv
                    field_2586: string;
                    // 783 obf: bootstrap.boa.h._iob
                    field_3262: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_3257 = arg0.method_171();
                this.field_3265 = arg0.method_189();
                this.worldId = arg0.method_171();
                this.field_515 = arg0.method_472();
                this.field_2586 = arg0.method_190();
                this.field_3262 = arg0.g1() === 1;
            }

            // 783 obf: bootstrap.boa.h.apply
            apply(
                this: {
                    // 783 obf: bootstrap.boa.h.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.h.apply
                    apply(arg0: ClanChannel): void;
                    // 783 obf: bootstrap.boa.h._iny
                    field_3257: unknown;
                    // 783 obf: bootstrap.boa.h._bea
                    field_3265: unknown;
                    // 783 obf: bootstrap.boa.h._cny
                    worldId: number;
                    // 783 obf: bootstrap.boa.h._bdt
                    field_515: Int64Parts;
                    // 783 obf: bootstrap.boa.h._bdv
                    field_2586: unknown;
                    // 783 obf: bootstrap.boa.h._iob
                    field_3262: boolean;
                },
                arg0: {
                    // 783 obf: bootstrap._tji
                    method_2914: (arg0: unknown) => {
                        method_2911: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_2914(this.field_3257);
                var1.method_2911(this.field_3265, this.worldId, this.field_515, this.field_2586, this.field_3262);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaGInstanceImpl {
            // 783 obf: bootstrap.boa.g._cry
            field_3263: string | undefined;
            // 783 obf: bootstrap.boa.g._iod
            field_3252!: boolean;
            // 783 obf: bootstrap.boa.g._iof
            field_3253: unknown;
            // 783 obf: bootstrap.boa.g._iog
            field_3254: unknown;

            // 783 obf: bootstrap.boa.g.<init>
            constructor() {}

            // 783 obf: bootstrap.boa.g.decode
            decode(
                this: {
                    // 783 obf: bootstrap.boa.g.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.g.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._tjy
                        method_2904: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 783 obf: bootstrap.boa.g._cry
                    field_3263: string | undefined;
                    // 783 obf: bootstrap.boa.g._iod
                    field_3252: boolean;
                    // 783 obf: bootstrap.boa.g._iof
                    field_3253: number;
                    // 783 obf: bootstrap.boa.g._iog
                    field_3254: number;
                },
                arg0: Packet
            ): void {
                this.field_3263 = arg0.method_190();
                if (this.field_3263 === '') {
                    this.field_3263 = undefined;
                } else {
                    this.field_3252 = arg0.g1() === 1;
                    this.field_3253 = arg0.method_189();
                    this.field_3254 = arg0.method_189();
                }
            }

            // 783 obf: bootstrap.boa.g.apply
            apply(
                this: {
                    // 783 obf: bootstrap.boa.g.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.boa.g.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._tjy
                        method_2904: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 783 obf: bootstrap.boa.g._cry
                    field_3263: string | undefined;
                    // 783 obf: bootstrap.boa.g._iod
                    field_3252: boolean;
                    // 783 obf: bootstrap.boa.g._iof
                    field_3253: unknown;
                    // 783 obf: bootstrap.boa.g._iog
                    field_3254: unknown;
                },
                arg0: {
                    // 783 obf: bootstrap._tjy
                    method_2904: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_2904(this.field_3263, this.field_3252, this.field_3253, this.field_3254);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1193 ');
        }

        let var1_2:
            | {
                  // 783 obf: bootstrap.boa.f.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.boa.f.apply
                  apply(arg0: ClanChannel): void;
                  // 783 obf: bootstrap.boa.f._bdv
                  field_2586: string | undefined;
                  // 783 obf: bootstrap.boa.f._cny
                  worldId: number;
                  // 783 obf: bootstrap.boa.f._bea
                  field_3265: unknown;
                  // 783 obf: bootstrap.boa.f._inx
                  field_3266: Int64Parts;
              }
            | {
                  // 783 obf: bootstrap.boa.m.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.boa.m.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._tjw
                      method_2913: (arg0: number) => void;
                  }): void;
                  // 783 obf: bootstrap.boa.m._iny
                  field_3257: unknown;
                  // 783 obf: bootstrap.boa.m._inz
                  field_3267: number;
              }
            | {
                  // 783 obf: bootstrap.boa.g.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.boa.g.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._tjy
                      method_2904: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 783 obf: bootstrap.boa.g._cry
                  field_3263: string | undefined;
                  // 783 obf: bootstrap.boa.g._iod
                  field_3252: boolean;
                  // 783 obf: bootstrap.boa.g._iof
                  field_3253: unknown;
                  // 783 obf: bootstrap.boa.g._iog
                  field_3254: unknown;
              }
            | {
                  // 783 obf: bootstrap.boa.h.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.boa.h.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._tji
                      method_2914: (arg0: number) => {
                          method_2911: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 783 obf: bootstrap.boa.h._iny
                  field_3257: unknown;
                  // 783 obf: bootstrap.boa.h._bea
                  field_3265: unknown;
                  // 783 obf: bootstrap.boa.h._cny
                  worldId: number;
                  // 783 obf: bootstrap.boa.h._bdt
                  field_515: Int64Parts;
                  // 783 obf: bootstrap.boa.h._bdv
                  field_2586: unknown;
                  // 783 obf: bootstrap.boa.h._iob
                  field_3262: boolean;
              };

        arg0.method_472();
        const var2_2 = arg0.method_472();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_5829) {
                var1_2 = new ClanChannelDeltaFInstanceImpl();
            } else if (selector === field_5830) {
                var1_2 = new ClanChannelDeltaMInstanceImpl();
            } else if (selector === field_5831) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_5832) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 783 obf: bootstrap.boa._ioh
    method_2915(arg0: {
        method_2906: () => number;
        method_2907: () => void;
        method_2912: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_2913: (arg0: number) => void;
        method_2914: (arg0: number) => {
            method_2911: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_2904: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_2906() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_2907();
    }
}
