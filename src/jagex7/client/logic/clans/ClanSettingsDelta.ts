import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 783 obf: bootstrap.nj.K

// 783 obf: bootstrap.nj.y

// 783 obf: bootstrap.nj.x

// 783 obf: bootstrap.nj.v

// 783 obf: bootstrap.nj.t

// 783 obf: bootstrap.nj.q

// 783 obf: bootstrap.nj.H

// 783 obf: bootstrap.nj.D

// 783 obf: bootstrap.nj.A

// 783 obf: bootstrap.nj.r

// 783 obf: bootstrap.nj.I

// 783 obf: bootstrap.nj.J

// 783 obf: bootstrap.nj.E

// 783 obf: bootstrap.nj.s

// 783 obf: bootstrap.nj.i
const field_5815 = 1;
// 783 obf: bootstrap.nj.o
const field_5816 = 2;
// 783 obf: bootstrap.nj.g
const field_5817 = 3;
// 783 obf: bootstrap.nj.a
const field_5818 = 4;
// 783 obf: bootstrap.nj.e
const field_5819 = 5;
// 783 obf: bootstrap.nj.c
const field_5820 = 6;
// 783 obf: bootstrap.nj.h
const field_5821 = 7;
// 783 obf: bootstrap.nj.m
const field_5822 = 8;
// 783 obf: bootstrap.nj.k
const field_5823 = 9;
// 783 obf: bootstrap.nj.n
const field_5824 = 10;
// 783 obf: bootstrap.nj.f
const field_5825 = 11;
// 783 obf: bootstrap.nj.j
const field_5826 = 12;
// 783 obf: bootstrap.nj.d
const field_5827 = 13;
// 783 obf: bootstrap.nj.b
const field_5828 = 14;

// 783 obf: bootstrap.nj
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 783 obf: bootstrap.nj.K.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.K.apply
              apply(arg0: ClanSettings): void;
              // 783 obf: bootstrap.nj.K._pid
              field_3249: string | undefined;
          }
        | {
              // 783 obf: bootstrap.nj.y.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.y.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udm
                  method_2894: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.y._phu
              field_3250: string | undefined;
          }
        | {
              // 783 obf: bootstrap.nj.x.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.x.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udm
                  method_2894: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.x._phu
              field_3250: string | undefined;
              // 783 obf: bootstrap.nj.x._phw
              field_3251: unknown;
          }
        | {
              // 783 obf: bootstrap.nj.v.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.v.apply
              apply(arg0: ClanSettings): void;
              // 783 obf: bootstrap.nj.v._iod
              field_3252: boolean;
              // 783 obf: bootstrap.nj.v._iof
              field_3253: unknown;
              // 783 obf: bootstrap.nj.v._iog
              field_3254: unknown;
              // 783 obf: bootstrap.nj.v._pig
              field_3255: unknown;
              // 783 obf: bootstrap.nj.v._pii
              field_3256: unknown;
          }
        | {
              // 783 obf: bootstrap.nj.t.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.t.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udq
                  method_2895: (arg0: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.t._iny
              field_3257: unknown;
          }
        | {
              // 783 obf: bootstrap.nj.q.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.q.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udo
                  method_2896: (arg0: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.q._iny
              field_3257: unknown;
          }
        | {
              // 783 obf: bootstrap.nj.H.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.H.apply
              apply(arg0: {
                  // 783 obf: bootstrap._uds
                  method_2897: (arg0: number, arg1: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.H._iny
              field_3257: unknown;
              // 783 obf: bootstrap.nj.H._phx
              field_3258: unknown;
          }
        | {
              // 783 obf: bootstrap.nj.D.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.D.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udt
                  method_2898: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.D._iny
              field_3257: unknown;
              // 783 obf: bootstrap.nj.D._phz
              field_3259: number;
              // 783 obf: bootstrap.nj.D._pib
              field_3260: number;
              // 783 obf: bootstrap.nj.D._pic
              field_3261: number;
          }
        | {
              // 783 obf: bootstrap.nj.A.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.A.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udu
                  method_2899: (arg0: number, arg1: boolean) => void;
              }): void;
              // 783 obf: bootstrap.nj.A._iny
              field_3257: unknown;
              // 783 obf: bootstrap.nj.A._iob
              field_3262: boolean;
          }
        | {
              // 783 obf: bootstrap.nj.r.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.r.apply
              apply(arg0: ClanSettings): void;
              // 783 obf: bootstrap.nj.r.id
              id: number;
              // 783 obf: bootstrap.nj.r.value
              value: number;
          }
        | {
              // 783 obf: bootstrap.nj.I.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.I.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udy
                  method_2900: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 783 obf: bootstrap.nj.I.id
              id: number;
              // 783 obf: bootstrap.nj.I.value
              value: Int64Parts;
          }
        | {
              // 783 obf: bootstrap.nj.J.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.J.apply
              apply(arg0: {
                  // 783 obf: bootstrap._udy
                  method_2900: (arg0: number, arg1: number) => void;
              }): void;
              // 783 obf: bootstrap.nj.J.id
              id: number;
              // 783 obf: bootstrap.nj.J.value
              value: unknown;
          }
        | {
              // 783 obf: bootstrap.nj.E.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.E.apply
              apply(arg0: ClanSettings): void;
              // 783 obf: bootstrap.nj.E.id
              id: number;
              // 783 obf: bootstrap.nj.E.value
              value: number;
              // 783 obf: bootstrap.nj.E._pib
              field_3260: number;
              // 783 obf: bootstrap.nj.E._pic
              field_3261: number;
          }
        | {
              // 783 obf: bootstrap.nj.s.decode
              decode(arg0: Packet): void;

              // 783 obf: bootstrap.nj.s.apply
              apply(arg0: ClanSettings): void;
              // 783 obf: bootstrap.nj.s._cry
              field_3263: unknown;
              // 783 obf: bootstrap.nj.s._pie
              field_3264: number;
          }
    )[];
    readonly #field_2: number;

    // 783 obf: bootstrap.nj.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaYInstanceImpl {
            // 783 obf: bootstrap.nj.y._phu
            field_3250: string | undefined;

            // 783 obf: bootstrap.nj.y.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.y.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.y.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.y.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udm
                        method_2894: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.y._phu
                    field_3250: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3250 = arg0.method_190();
                if (this.field_3250 === '') {
                    this.field_3250 = undefined;
                }
            }

            // 783 obf: bootstrap.nj.y.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.y.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.y.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udm
                        method_2894: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.y._phu
                    field_3250: string | undefined;
                },
                arg0: {
                    // 783 obf: bootstrap._udm
                    method_2894: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_2894(this.field_3250, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaXInstanceImpl {
            // 783 obf: bootstrap.nj.x._phu
            field_3250: string | undefined;
            // 783 obf: bootstrap.nj.x._phw
            field_3251: unknown;

            // 783 obf: bootstrap.nj.x.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.x.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.x.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.x.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udm
                        method_2894: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.x._phu
                    field_3250: string | undefined;
                    // 783 obf: bootstrap.nj.x._phw
                    field_3251: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3250 = arg0.method_190();
                if (this.field_3250 === '') {
                    this.field_3250 = undefined;
                }
                this.field_3251 = arg0.method_171();
            }

            // 783 obf: bootstrap.nj.x.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.x.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.x.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udm
                        method_2894: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.x._phu
                    field_3250: string | undefined;
                    // 783 obf: bootstrap.nj.x._phw
                    field_3251: unknown;
                },
                arg0: {
                    // 783 obf: bootstrap._udm
                    method_2894: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2894(this.field_3250, this.field_3251);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaQInstanceImpl {
            // 783 obf: bootstrap.nj.q._iny
            field_3257: unknown;

            // 783 obf: bootstrap.nj.q.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.q.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.q.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.q.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udo
                        method_2896: (arg0: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.q._iny
                    field_3257: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_171();
            }

            // 783 obf: bootstrap.nj.q.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.q.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.q.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udo
                        method_2896: (arg0: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.q._iny
                    field_3257: unknown;
                },
                arg0: {
                    // 783 obf: bootstrap._udo
                    method_2896: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2896(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaHInstanceImpl {
            // 783 obf: bootstrap.nj.H._iny
            field_3257: unknown;
            // 783 obf: bootstrap.nj.H._phx
            field_3258: unknown;

            // 783 obf: bootstrap.nj.H.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.H.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.H.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.H.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._uds
                        method_2897: (arg0: number, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.H._iny
                    field_3257: number;
                    // 783 obf: bootstrap.nj.H._phx
                    field_3258: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_171();
                this.field_3258 = arg0.method_189();
            }

            // 783 obf: bootstrap.nj.H.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.H.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.H.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._uds
                        method_2897: (arg0: number, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.H._iny
                    field_3257: unknown;
                    // 783 obf: bootstrap.nj.H._phx
                    field_3258: unknown;
                },
                arg0: {
                    // 783 obf: bootstrap._uds
                    method_2897: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2897(this.field_3257, this.field_3258);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaDInstanceImpl {
            // 783 obf: bootstrap.nj.D._iny
            field_3257: unknown;
            // 783 obf: bootstrap.nj.D._phz
            field_3259!: number;
            // 783 obf: bootstrap.nj.D._pib
            field_3260!: number;
            // 783 obf: bootstrap.nj.D._pic
            field_3261!: number;

            // 783 obf: bootstrap.nj.D.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.D.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.D.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.D.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udt
                        method_2898: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.D._iny
                    field_3257: number;
                    // 783 obf: bootstrap.nj.D._phz
                    field_3259: number;
                    // 783 obf: bootstrap.nj.D._pib
                    field_3260: number;
                    // 783 obf: bootstrap.nj.D._pic
                    field_3261: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_171();
                this.field_3259 = arg0.g4();
                this.field_3260 = arg0.g1();
                this.field_3261 = arg0.g1();
            }

            // 783 obf: bootstrap.nj.D.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.D.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.D.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udt
                        method_2898: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.D._iny
                    field_3257: unknown;
                    // 783 obf: bootstrap.nj.D._phz
                    field_3259: number;
                    // 783 obf: bootstrap.nj.D._pib
                    field_3260: number;
                    // 783 obf: bootstrap.nj.D._pic
                    field_3261: number;
                },
                arg0: {
                    // 783 obf: bootstrap._udt
                    method_2898: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_2898(this.field_3257, this.field_3259, this.field_3260, this.field_3261);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaAInstanceImpl {
            // 783 obf: bootstrap.nj.A._iny
            field_3257: unknown;
            // 783 obf: bootstrap.nj.A._iob
            field_3262!: boolean;

            // 783 obf: bootstrap.nj.A.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.A.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.A.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.A.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udu
                        method_2899: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.A._iny
                    field_3257: number;
                    // 783 obf: bootstrap.nj.A._iob
                    field_3262: boolean;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_171();
                this.field_3262 = arg0.g1() === 1;
            }

            // 783 obf: bootstrap.nj.A.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.A.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.A.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udu
                        method_2899: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.A._iny
                    field_3257: unknown;
                    // 783 obf: bootstrap.nj.A._iob
                    field_3262: boolean;
                },
                arg0: {
                    // 783 obf: bootstrap._udu
                    method_2899: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_2899(this.field_3257, this.field_3262);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 783 obf: bootstrap.nj.K._pid
            field_3249: string | undefined;

            // 783 obf: bootstrap.nj.K.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.K.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.K.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.K.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.K._pid
                    field_3249: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3249 = arg0.method_190();
                if (this.field_3249 === '') {
                    this.field_3249 = undefined;
                }
            }

            // 783 obf: bootstrap.nj.K.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.K.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.K.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.K._pid
                    field_3249: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2902(this.field_3249);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaTInstanceImpl {
            // 783 obf: bootstrap.nj.t._iny
            field_3257: unknown;

            // 783 obf: bootstrap.nj.t.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.t.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.t.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.t.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udq
                        method_2895: (arg0: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.t._iny
                    field_3257: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_171();
            }

            // 783 obf: bootstrap.nj.t.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.t.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.t.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udq
                        method_2895: (arg0: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.t._iny
                    field_3257: unknown;
                },
                arg0: {
                    // 783 obf: bootstrap._udq
                    method_2895: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2895(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 783 obf: bootstrap.nj.s._cry
            field_3263: unknown;
            // 783 obf: bootstrap.nj.s._pie
            field_3264!: number;

            // 783 obf: bootstrap.nj.s.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.s.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.s.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.s.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.s._cry
                    field_3263: string;
                    // 783 obf: bootstrap.nj.s._pie
                    field_3264: number;
                },
                arg0: Packet
            ): void {
                this.field_3263 = arg0.method_190();
                this.field_3264 = arg0.g4();
            }

            // 783 obf: bootstrap.nj.s.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.s.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.s.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.s._cry
                    field_3263: unknown;
                    // 783 obf: bootstrap.nj.s._pie
                    field_3264: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2903(this.field_3263, this.field_3264);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaVInstanceImpl {
            // 783 obf: bootstrap.nj.v._iod
            field_3252!: boolean;
            // 783 obf: bootstrap.nj.v._iof
            field_3253: unknown;
            // 783 obf: bootstrap.nj.v._iog
            field_3254: unknown;
            // 783 obf: bootstrap.nj.v._pig
            field_3255: unknown;
            // 783 obf: bootstrap.nj.v._pii
            field_3256: unknown;

            // 783 obf: bootstrap.nj.v.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.v.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.v.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.v.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.v._iod
                    field_3252: boolean;
                    // 783 obf: bootstrap.nj.v._iof
                    field_3253: number;
                    // 783 obf: bootstrap.nj.v._iog
                    field_3254: number;
                    // 783 obf: bootstrap.nj.v._pig
                    field_3255: number;
                    // 783 obf: bootstrap.nj.v._pii
                    field_3256: number;
                },
                arg0: Packet
            ): void {
                this.field_3252 = arg0.g1() === 1;
                this.field_3253 = arg0.method_189();
                this.field_3254 = arg0.method_189();
                this.field_3255 = arg0.method_189();
                this.field_3256 = arg0.method_189();
            }

            // 783 obf: bootstrap.nj.v.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.v.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.v.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.v._iod
                    field_3252: boolean;
                    // 783 obf: bootstrap.nj.v._iof
                    field_3253: unknown;
                    // 783 obf: bootstrap.nj.v._iog
                    field_3254: unknown;
                    // 783 obf: bootstrap.nj.v._pig
                    field_3255: unknown;
                    // 783 obf: bootstrap.nj.v._pii
                    field_3256: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2904(this.field_3252, this.field_3253, this.field_3254, this.field_3255, this.field_3256);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 783 obf: bootstrap.nj.r.id
            id!: number;
            // 783 obf: bootstrap.nj.r.value
            value!: number;

            // 783 obf: bootstrap.nj.r.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.r.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.r.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.r.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.r.id
                    id: number;
                    // 783 obf: bootstrap.nj.r.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 783 obf: bootstrap.nj.r.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.r.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.r.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.r.id
                    id: number;
                    // 783 obf: bootstrap.nj.r.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2900(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaEInstanceImpl {
            // 783 obf: bootstrap.nj.E.id
            id!: number;
            // 783 obf: bootstrap.nj.E.value
            value!: number;
            // 783 obf: bootstrap.nj.E._pib
            field_3260!: number;
            // 783 obf: bootstrap.nj.E._pic
            field_3261!: number;

            // 783 obf: bootstrap.nj.E.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.E.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.E.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.E.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.E.id
                    id: number;
                    // 783 obf: bootstrap.nj.E.value
                    value: number;
                    // 783 obf: bootstrap.nj.E._pib
                    field_3260: number;
                    // 783 obf: bootstrap.nj.E._pic
                    field_3261: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_3260 = arg0.g1();
                this.field_3261 = arg0.g1();
            }

            // 783 obf: bootstrap.nj.E.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.E.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.E.apply
                    apply(arg0: ClanSettings): void;
                    // 783 obf: bootstrap.nj.E.id
                    id: number;
                    // 783 obf: bootstrap.nj.E.value
                    value: number;
                    // 783 obf: bootstrap.nj.E._pib
                    field_3260: number;
                    // 783 obf: bootstrap.nj.E._pic
                    field_3261: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2905(this.id, this.value, this.field_3260, this.field_3261);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 783 obf: bootstrap.nj.I.id
            id!: number;
            // 783 obf: bootstrap.nj.I.value
            value!: Int64Parts;

            // 783 obf: bootstrap.nj.I.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.I.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.I.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.I.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udy
                        method_2900: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.I.id
                    id: number;
                    // 783 obf: bootstrap.nj.I.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_472();
            }

            // 783 obf: bootstrap.nj.I.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.I.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.I.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udy
                        method_2900: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.I.id
                    id: number;
                    // 783 obf: bootstrap.nj.I.value
                    value: Int64Parts;
                },
                arg0: {
                    // 783 obf: bootstrap._udy
                    method_2900: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_2900(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 783 obf: bootstrap.nj.J.id
            id!: number;
            // 783 obf: bootstrap.nj.J.value
            value: unknown;

            // 783 obf: bootstrap.nj.J.<init>
            constructor() {}

            // 783 obf: bootstrap.nj.J.decode
            decode(
                this: {
                    // 783 obf: bootstrap.nj.J.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.J.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udy
                        method_2900: (arg0: number, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.J.id
                    id: number;
                    // 783 obf: bootstrap.nj.J.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_190();
            }

            // 783 obf: bootstrap.nj.J.apply
            apply(
                this: {
                    // 783 obf: bootstrap.nj.J.decode
                    decode(arg0: Packet): void;

                    // 783 obf: bootstrap.nj.J.apply
                    apply(arg0: {
                        // 783 obf: bootstrap._udy
                        method_2900: (arg0: number, arg1: number) => void;
                    }): void;
                    // 783 obf: bootstrap.nj.J.id
                    id: number;
                    // 783 obf: bootstrap.nj.J.value
                    value: unknown;
                },
                arg0: {
                    // 783 obf: bootstrap._udy
                    method_2900: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2900(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1598 ');
        }

        let var1_2:
            | {
                  // 783 obf: bootstrap.nj.K.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.K.apply
                  apply(arg0: ClanSettings): void;
                  // 783 obf: bootstrap.nj.K._pid
                  field_3249: string | undefined;
              }
            | {
                  // 783 obf: bootstrap.nj.y.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.y.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udm
                      method_2894: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.y._phu
                  field_3250: string | undefined;
              }
            | {
                  // 783 obf: bootstrap.nj.x.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.x.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udm
                      method_2894: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.x._phu
                  field_3250: string | undefined;
                  // 783 obf: bootstrap.nj.x._phw
                  field_3251: unknown;
              }
            | {
                  // 783 obf: bootstrap.nj.v.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.v.apply
                  apply(arg0: ClanSettings): void;
                  // 783 obf: bootstrap.nj.v._iod
                  field_3252: boolean;
                  // 783 obf: bootstrap.nj.v._iof
                  field_3253: unknown;
                  // 783 obf: bootstrap.nj.v._iog
                  field_3254: unknown;
                  // 783 obf: bootstrap.nj.v._pig
                  field_3255: unknown;
                  // 783 obf: bootstrap.nj.v._pii
                  field_3256: unknown;
              }
            | {
                  // 783 obf: bootstrap.nj.t.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.t.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udq
                      method_2895: (arg0: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.t._iny
                  field_3257: unknown;
              }
            | {
                  // 783 obf: bootstrap.nj.q.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.q.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udo
                      method_2896: (arg0: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.q._iny
                  field_3257: unknown;
              }
            | {
                  // 783 obf: bootstrap.nj.H.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.H.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._uds
                      method_2897: (arg0: number, arg1: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.H._iny
                  field_3257: unknown;
                  // 783 obf: bootstrap.nj.H._phx
                  field_3258: unknown;
              }
            | {
                  // 783 obf: bootstrap.nj.D.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.D.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udt
                      method_2898: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.D._iny
                  field_3257: unknown;
                  // 783 obf: bootstrap.nj.D._phz
                  field_3259: number;
                  // 783 obf: bootstrap.nj.D._pib
                  field_3260: number;
                  // 783 obf: bootstrap.nj.D._pic
                  field_3261: number;
              }
            | {
                  // 783 obf: bootstrap.nj.A.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.A.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udu
                      method_2899: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.A._iny
                  field_3257: unknown;
                  // 783 obf: bootstrap.nj.A._iob
                  field_3262: boolean;
              }
            | {
                  // 783 obf: bootstrap.nj.r.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.r.apply
                  apply(arg0: ClanSettings): void;
                  // 783 obf: bootstrap.nj.r.id
                  id: number;
                  // 783 obf: bootstrap.nj.r.value
                  value: number;
              }
            | {
                  // 783 obf: bootstrap.nj.I.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.I.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udy
                      method_2900: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.I.id
                  id: number;
                  // 783 obf: bootstrap.nj.I.value
                  value: Int64Parts;
              }
            | {
                  // 783 obf: bootstrap.nj.J.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.J.apply
                  apply(arg0: {
                      // 783 obf: bootstrap._udy
                      method_2900: (arg0: number, arg1: number) => void;
                  }): void;
                  // 783 obf: bootstrap.nj.J.id
                  id: number;
                  // 783 obf: bootstrap.nj.J.value
                  value: unknown;
              }
            | {
                  // 783 obf: bootstrap.nj.E.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.E.apply
                  apply(arg0: ClanSettings): void;
                  // 783 obf: bootstrap.nj.E.id
                  id: number;
                  // 783 obf: bootstrap.nj.E.value
                  value: number;
                  // 783 obf: bootstrap.nj.E._pib
                  field_3260: number;
                  // 783 obf: bootstrap.nj.E._pic
                  field_3261: number;
              }
            | {
                  // 783 obf: bootstrap.nj.s.decode
                  decode(arg0: Packet): void;

                  // 783 obf: bootstrap.nj.s.apply
                  apply(arg0: ClanSettings): void;
                  // 783 obf: bootstrap.nj.s._cry
                  field_3263: unknown;
                  // 783 obf: bootstrap.nj.s._pie
                  field_3264: number;
              };

        arg0.method_472();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_5817) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_5815) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_5827) {
                var1_2 = new ClanSettingsDeltaXInstanceImpl();
            } else if (selector === field_5818) {
                var1_2 = new ClanSettingsDeltaVInstanceImpl();
            } else if (selector === field_5820) {
                var1_2 = new ClanSettingsDeltaTInstanceImpl();
            } else if (selector === field_5819) {
                var1_2 = new ClanSettingsDeltaQInstanceImpl();
            } else if (selector === field_5816) {
                var1_2 = new ClanSettingsDeltaHInstanceImpl();
            } else if (selector === field_5821) {
                var1_2 = new ClanSettingsDeltaDInstanceImpl();
            } else if (selector === field_5828) {
                var1_2 = new ClanSettingsDeltaAInstanceImpl();
            } else if (selector === field_5822) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_5823) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_5824) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_5825) {
                var1_2 = new ClanSettingsDeltaEInstanceImpl();
            } else if (selector === field_5826) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 783 obf: bootstrap.nj._pij
    method_2901(arg0: ClanSettings): void {
        if (arg0.method_2906() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_2907();
    }
}
