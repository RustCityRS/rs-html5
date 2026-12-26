import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 858 obf: bootstrap.ty.L

// 858 obf: bootstrap.ty.z

// 858 obf: bootstrap.ty.y

// 858 obf: bootstrap.ty.x

// 858 obf: bootstrap.ty.u

// 858 obf: bootstrap.ty.r

// 858 obf: bootstrap.ty.I

// 858 obf: bootstrap.ty.E

// 858 obf: bootstrap.ty.B

// 858 obf: bootstrap.ty.s

// 858 obf: bootstrap.ty.J

// 858 obf: bootstrap.ty.K

// 858 obf: bootstrap.ty.F

// 858 obf: bootstrap.ty.t

// 858 obf: bootstrap.ty.j
const field_4731 = 1;
// 858 obf: bootstrap.ty.q
const field_4732 = 2;
// 858 obf: bootstrap.ty.h
const field_4733 = 3;
// 858 obf: bootstrap.ty.a
const field_4734 = 4;
// 858 obf: bootstrap.ty.e
const field_4735 = 5;
// 858 obf: bootstrap.ty.c
const field_4736 = 6;
// 858 obf: bootstrap.ty.i
const field_4737 = 7;
// 858 obf: bootstrap.ty.n
const field_4738 = 8;
// 858 obf: bootstrap.ty.m
const field_4739 = 9;
// 858 obf: bootstrap.ty.o
const field_4740 = 10;
// 858 obf: bootstrap.ty.g
const field_4741 = 11;
// 858 obf: bootstrap.ty.k
const field_4742 = 12;
// 858 obf: bootstrap.ty.d
const field_4743 = 13;
// 858 obf: bootstrap.ty.b
const field_4744 = 14;

// 858 obf: bootstrap.ty
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 858 obf: bootstrap.ty.L.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.L.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.L._qga
              field_2170: string | undefined;
          }
        | {
              // 858 obf: bootstrap.ty.z.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.z.apply
              apply(arg0: {
                  // 858 obf: bootstrap._vqm
                  method_2123: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 858 obf: bootstrap.ty.z._qft
              field_2171: string | undefined;
          }
        | {
              // 858 obf: bootstrap.ty.y.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.y.apply
              apply(arg0: {
                  // 858 obf: bootstrap._vqm
                  method_2123: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 858 obf: bootstrap.ty.y._qft
              field_2171: string | undefined;
              // 858 obf: bootstrap.ty.y._qfu
              field_2172: number;
          }
        | {
              // 858 obf: bootstrap.ty.x.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.x.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.x._iyo
              field_2173: boolean;
              // 858 obf: bootstrap.ty.x._iyq
              field_2174: number;
              // 858 obf: bootstrap.ty.x._iys
              field_2175: number;
              // 858 obf: bootstrap.ty.x._qgd
              field_2176: number;
              // 858 obf: bootstrap.ty.x._qge
              field_2177: number;
          }
        | {
              // 858 obf: bootstrap.ty.u.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.u.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.u._dvw
              field_1785: number;
          }
        | {
              // 858 obf: bootstrap.ty.r.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.r.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.r._dvw
              field_1785: number;
          }
        | {
              // 858 obf: bootstrap.ty.I.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.I.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.I._dvw
              field_1785: number;
              // 858 obf: bootstrap.ty.I._qfv
              field_2178: number;
          }
        | {
              // 858 obf: bootstrap.ty.E.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.E.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.E._dvw
              field_1785: number;
              // 858 obf: bootstrap.ty.E._qfw
              field_2179: number;
              // 858 obf: bootstrap.ty.E._qfx
              field_2180: number;
              // 858 obf: bootstrap.ty.E._qfz
              field_2181: number;
          }
        | {
              // 858 obf: bootstrap.ty.B.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.B.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.B._dvw
              field_1785: number;
              // 858 obf: bootstrap.ty.B._iyn
              field_2169: boolean;
          }
        | {
              // 858 obf: bootstrap.ty.s.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.s.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.s.id
              id: number;
              // 858 obf: bootstrap.ty.s.value
              value: number;
          }
        | {
              // 858 obf: bootstrap.ty.J.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.J.apply
              apply(arg0: {
                  // 858 obf: bootstrap._vqx
                  method_2132: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 858 obf: bootstrap.ty.J.id
              id: number;
              // 858 obf: bootstrap.ty.J.value
              value: Int64Parts;
          }
        | {
              // 858 obf: bootstrap.ty.K.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.K.apply
              apply(arg0: {
                  // 858 obf: bootstrap._vqx
                  method_2132: (arg0: number, arg1: string) => void;
              }): void;
              // 858 obf: bootstrap.ty.K.id
              id: number;
              // 858 obf: bootstrap.ty.K.value
              value: string;
          }
        | {
              // 858 obf: bootstrap.ty.F.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.F.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.F.id
              id: number;
              // 858 obf: bootstrap.ty.F.value
              value: number;
              // 858 obf: bootstrap.ty.F._qfx
              field_2180: number;
              // 858 obf: bootstrap.ty.F._qfz
              field_2181: number;
          }
        | {
              // 858 obf: bootstrap.ty.t.decode
              decode(arg0: Packet): void;

              // 858 obf: bootstrap.ty.t.apply
              apply(arg0: ClanSettings): void;
              // 858 obf: bootstrap.ty.t._cue
              field_39: string;
              // 858 obf: bootstrap.ty.t._qgb
              field_2182: number;
          }
    )[];
    readonly #field_2: number;

    // 858 obf: bootstrap.ty.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaZInstanceImpl {
            // 858 obf: bootstrap.ty.z._qft
            field_2171: string | undefined;

            // 858 obf: bootstrap.ty.z.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.z.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.z.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.z.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqm
                        method_2123: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.z._qft
                    field_2171: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2171 = arg0.gjstr();
                if (this.field_2171 === '') {
                    this.field_2171 = undefined;
                }
            }

            // 858 obf: bootstrap.ty.z.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.z.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.z.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqm
                        method_2123: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.z._qft
                    field_2171: string | undefined;
                },
                arg0: {
                    // 858 obf: bootstrap._vqm
                    method_2123: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_2123(this.field_2171, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaYInstanceImpl {
            // 858 obf: bootstrap.ty.y._qft
            field_2171: string | undefined;
            // 858 obf: bootstrap.ty.y._qfu
            field_2172!: number;

            // 858 obf: bootstrap.ty.y.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.y.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.y.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.y.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqm
                        method_2123: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.y._qft
                    field_2171: string | undefined;
                    // 858 obf: bootstrap.ty.y._qfu
                    field_2172: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2171 = arg0.gjstr();
                if (this.field_2171 === '') {
                    this.field_2171 = undefined;
                }
                this.field_2172 = arg0.g2();
            }

            // 858 obf: bootstrap.ty.y.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.y.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.y.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqm
                        method_2123: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.y._qft
                    field_2171: string | undefined;
                    // 858 obf: bootstrap.ty.y._qfu
                    field_2172: number;
                },
                arg0: {
                    // 858 obf: bootstrap._vqm
                    method_2123: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_2123(this.field_2171, this.field_2172);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 858 obf: bootstrap.ty.r._dvw
            field_1785!: number;

            // 858 obf: bootstrap.ty.r.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.r.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.r.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.r.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.r._dvw
                    field_1785: number;
                },
                arg0: Packet
            ): void {
                this.field_1785 = arg0.g2();
            }

            // 858 obf: bootstrap.ty.r.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.r.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.r.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.r._dvw
                    field_1785: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2124(this.field_1785);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 858 obf: bootstrap.ty.I._dvw
            field_1785!: number;
            // 858 obf: bootstrap.ty.I._qfv
            field_2178!: number;

            // 858 obf: bootstrap.ty.I.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.I.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.I.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.I.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.I._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.ty.I._qfv
                    field_2178: number;
                },
                arg0: Packet
            ): void {
                this.field_1785 = arg0.g2();
                this.field_2178 = arg0.g1s();
            }

            // 858 obf: bootstrap.ty.I.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.I.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.I.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.I._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.ty.I._qfv
                    field_2178: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2127(this.field_1785, this.field_2178);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaEInstanceImpl {
            // 858 obf: bootstrap.ty.E._dvw
            field_1785!: number;
            // 858 obf: bootstrap.ty.E._qfw
            field_2179!: number;
            // 858 obf: bootstrap.ty.E._qfx
            field_2180!: number;
            // 858 obf: bootstrap.ty.E._qfz
            field_2181!: number;

            // 858 obf: bootstrap.ty.E.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.E.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.E.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.E.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.E._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.ty.E._qfw
                    field_2179: number;
                    // 858 obf: bootstrap.ty.E._qfx
                    field_2180: number;
                    // 858 obf: bootstrap.ty.E._qfz
                    field_2181: number;
                },
                arg0: Packet
            ): void {
                this.field_1785 = arg0.g2();
                this.field_2179 = arg0.g4();
                this.field_2180 = arg0.g1();
                this.field_2181 = arg0.g1();
            }

            // 858 obf: bootstrap.ty.E.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.E.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.E.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.E._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.ty.E._qfw
                    field_2179: number;
                    // 858 obf: bootstrap.ty.E._qfx
                    field_2180: number;
                    // 858 obf: bootstrap.ty.E._qfz
                    field_2181: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2128(this.field_1785, this.field_2179, this.field_2180, this.field_2181);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaBInstanceImpl {
            // 858 obf: bootstrap.ty.B._dvw
            field_1785!: number;
            // 858 obf: bootstrap.ty.B._iyn
            field_2169!: boolean;

            // 858 obf: bootstrap.ty.B.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.B.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.B.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.B.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.B._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.ty.B._iyn
                    field_2169: boolean;
                },
                arg0: Packet
            ): void {
                this.field_1785 = arg0.g2();
                this.field_2169 = arg0.g1() === 1;
            }

            // 858 obf: bootstrap.ty.B.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.B.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.B.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.B._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.ty.B._iyn
                    field_2169: boolean;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2129(this.field_1785, this.field_2169);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaLInstanceImpl {
            // 858 obf: bootstrap.ty.L._qga
            field_2170: string | undefined;

            // 858 obf: bootstrap.ty.L.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.L.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.L.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.L.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.L._qga
                    field_2170: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2170 = arg0.gjstr();
                if (this.field_2170 === '') {
                    this.field_2170 = undefined;
                }
            }

            // 858 obf: bootstrap.ty.L.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.L.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.L.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.L._qga
                    field_2170: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2125(this.field_2170);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaUInstanceImpl {
            // 858 obf: bootstrap.ty.u._dvw
            field_1785!: number;

            // 858 obf: bootstrap.ty.u.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.u.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.u.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.u.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.u._dvw
                    field_1785: number;
                },
                arg0: Packet
            ): void {
                this.field_1785 = arg0.g2();
            }

            // 858 obf: bootstrap.ty.u.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.u.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.u.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.u._dvw
                    field_1785: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2126(this.field_1785);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaTInstanceImpl {
            // 858 obf: bootstrap.ty.t._cue
            field_39!: string;
            // 858 obf: bootstrap.ty.t._qgb
            field_2182!: number;

            // 858 obf: bootstrap.ty.t.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.t.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.t.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.t.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.t._cue
                    field_39: string;
                    // 858 obf: bootstrap.ty.t._qgb
                    field_2182: number;
                },
                arg0: Packet
            ): void {
                this.field_39 = arg0.gjstr();
                this.field_2182 = arg0.g4();
            }

            // 858 obf: bootstrap.ty.t.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.t.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.t.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.t._cue
                    field_39: string;
                    // 858 obf: bootstrap.ty.t._qgb
                    field_2182: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2130(this.field_39, this.field_2182);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaXInstanceImpl {
            // 858 obf: bootstrap.ty.x._iyo
            field_2173!: boolean;
            // 858 obf: bootstrap.ty.x._iyq
            field_2174!: number;
            // 858 obf: bootstrap.ty.x._iys
            field_2175!: number;
            // 858 obf: bootstrap.ty.x._qgd
            field_2176!: number;
            // 858 obf: bootstrap.ty.x._qge
            field_2177!: number;

            // 858 obf: bootstrap.ty.x.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.x.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.x.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.x.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.x._iyo
                    field_2173: boolean;
                    // 858 obf: bootstrap.ty.x._iyq
                    field_2174: number;
                    // 858 obf: bootstrap.ty.x._iys
                    field_2175: number;
                    // 858 obf: bootstrap.ty.x._qgd
                    field_2176: number;
                    // 858 obf: bootstrap.ty.x._qge
                    field_2177: number;
                },
                arg0: Packet
            ): void {
                this.field_2173 = arg0.g1() === 1;
                this.field_2174 = arg0.g1s();
                this.field_2175 = arg0.g1s();
                this.field_2176 = arg0.g1s();
                this.field_2177 = arg0.g1s();
            }

            // 858 obf: bootstrap.ty.x.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.x.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.x.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.x._iyo
                    field_2173: boolean;
                    // 858 obf: bootstrap.ty.x._iyq
                    field_2174: number;
                    // 858 obf: bootstrap.ty.x._iys
                    field_2175: number;
                    // 858 obf: bootstrap.ty.x._qgd
                    field_2176: number;
                    // 858 obf: bootstrap.ty.x._qge
                    field_2177: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2131(this.field_2173, this.field_2174, this.field_2175, this.field_2176, this.field_2177);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 858 obf: bootstrap.ty.s.id
            id!: number;
            // 858 obf: bootstrap.ty.s.value
            value!: number;

            // 858 obf: bootstrap.ty.s.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.s.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.s.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.s.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.s.id
                    id: number;
                    // 858 obf: bootstrap.ty.s.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 858 obf: bootstrap.ty.s.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.s.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.s.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.s.id
                    id: number;
                    // 858 obf: bootstrap.ty.s.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2132(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaFInstanceImpl {
            // 858 obf: bootstrap.ty.F.id
            id!: number;
            // 858 obf: bootstrap.ty.F.value
            value!: number;
            // 858 obf: bootstrap.ty.F._qfx
            field_2180!: number;
            // 858 obf: bootstrap.ty.F._qfz
            field_2181!: number;

            // 858 obf: bootstrap.ty.F.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.F.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.F.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.F.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.F.id
                    id: number;
                    // 858 obf: bootstrap.ty.F.value
                    value: number;
                    // 858 obf: bootstrap.ty.F._qfx
                    field_2180: number;
                    // 858 obf: bootstrap.ty.F._qfz
                    field_2181: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_2180 = arg0.g1();
                this.field_2181 = arg0.g1();
            }

            // 858 obf: bootstrap.ty.F.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.F.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.F.apply
                    apply(arg0: ClanSettings): void;
                    // 858 obf: bootstrap.ty.F.id
                    id: number;
                    // 858 obf: bootstrap.ty.F.value
                    value: number;
                    // 858 obf: bootstrap.ty.F._qfx
                    field_2180: number;
                    // 858 obf: bootstrap.ty.F._qfz
                    field_2181: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2133(this.id, this.value, this.field_2180, this.field_2181);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 858 obf: bootstrap.ty.J.id
            id!: number;
            // 858 obf: bootstrap.ty.J.value
            value!: Int64Parts;

            // 858 obf: bootstrap.ty.J.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.J.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.J.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.J.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqx
                        method_2132: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.J.id
                    id: number;
                    // 858 obf: bootstrap.ty.J.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g8();
            }

            // 858 obf: bootstrap.ty.J.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.J.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.J.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqx
                        method_2132: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.J.id
                    id: number;
                    // 858 obf: bootstrap.ty.J.value
                    value: Int64Parts;
                },
                arg0: {
                    // 858 obf: bootstrap._vqx
                    method_2132: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_2132(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 858 obf: bootstrap.ty.K.id
            id!: number;
            // 858 obf: bootstrap.ty.K.value
            value!: string;

            // 858 obf: bootstrap.ty.K.<init>
            constructor() {}

            // 858 obf: bootstrap.ty.K.decode
            decode(
                this: {
                    // 858 obf: bootstrap.ty.K.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.K.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqx
                        method_2132: (arg0: number, arg1: string) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.K.id
                    id: number;
                    // 858 obf: bootstrap.ty.K.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.gjstr();
            }

            // 858 obf: bootstrap.ty.K.apply
            apply(
                this: {
                    // 858 obf: bootstrap.ty.K.decode
                    decode(arg0: Packet): void;

                    // 858 obf: bootstrap.ty.K.apply
                    apply(arg0: {
                        // 858 obf: bootstrap._vqx
                        method_2132: (arg0: number, arg1: string) => void;
                    }): void;
                    // 858 obf: bootstrap.ty.K.id
                    id: number;
                    // 858 obf: bootstrap.ty.K.value
                    value: string;
                },
                arg0: {
                    // 858 obf: bootstrap._vqx
                    method_2132: (arg0: number, arg1: string) => void;
                }
            ): void {
                arg0.method_2132(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1580 ');
        }

        let var1_2:
            | {
                  // 858 obf: bootstrap.ty.L.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.L.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.L._qga
                  field_2170: string | undefined;
              }
            | {
                  // 858 obf: bootstrap.ty.z.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.z.apply
                  apply(arg0: {
                      // 858 obf: bootstrap._vqm
                      method_2123: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 858 obf: bootstrap.ty.z._qft
                  field_2171: string | undefined;
              }
            | {
                  // 858 obf: bootstrap.ty.y.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.y.apply
                  apply(arg0: {
                      // 858 obf: bootstrap._vqm
                      method_2123: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 858 obf: bootstrap.ty.y._qft
                  field_2171: string | undefined;
                  // 858 obf: bootstrap.ty.y._qfu
                  field_2172: number;
              }
            | {
                  // 858 obf: bootstrap.ty.x.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.x.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.x._iyo
                  field_2173: boolean;
                  // 858 obf: bootstrap.ty.x._iyq
                  field_2174: number;
                  // 858 obf: bootstrap.ty.x._iys
                  field_2175: number;
                  // 858 obf: bootstrap.ty.x._qgd
                  field_2176: number;
                  // 858 obf: bootstrap.ty.x._qge
                  field_2177: number;
              }
            | {
                  // 858 obf: bootstrap.ty.u.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.u.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.u._dvw
                  field_1785: number;
              }
            | {
                  // 858 obf: bootstrap.ty.r.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.r.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.r._dvw
                  field_1785: number;
              }
            | {
                  // 858 obf: bootstrap.ty.I.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.I.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.I._dvw
                  field_1785: number;
                  // 858 obf: bootstrap.ty.I._qfv
                  field_2178: number;
              }
            | {
                  // 858 obf: bootstrap.ty.E.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.E.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.E._dvw
                  field_1785: number;
                  // 858 obf: bootstrap.ty.E._qfw
                  field_2179: number;
                  // 858 obf: bootstrap.ty.E._qfx
                  field_2180: number;
                  // 858 obf: bootstrap.ty.E._qfz
                  field_2181: number;
              }
            | {
                  // 858 obf: bootstrap.ty.B.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.B.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.B._dvw
                  field_1785: number;
                  // 858 obf: bootstrap.ty.B._iyn
                  field_2169: boolean;
              }
            | {
                  // 858 obf: bootstrap.ty.s.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.s.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.s.id
                  id: number;
                  // 858 obf: bootstrap.ty.s.value
                  value: number;
              }
            | {
                  // 858 obf: bootstrap.ty.J.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.J.apply
                  apply(arg0: {
                      // 858 obf: bootstrap._vqx
                      method_2132: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 858 obf: bootstrap.ty.J.id
                  id: number;
                  // 858 obf: bootstrap.ty.J.value
                  value: Int64Parts;
              }
            | {
                  // 858 obf: bootstrap.ty.K.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.K.apply
                  apply(arg0: {
                      // 858 obf: bootstrap._vqx
                      method_2132: (arg0: number, arg1: string) => void;
                  }): void;
                  // 858 obf: bootstrap.ty.K.id
                  id: number;
                  // 858 obf: bootstrap.ty.K.value
                  value: string;
              }
            | {
                  // 858 obf: bootstrap.ty.F.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.F.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.F.id
                  id: number;
                  // 858 obf: bootstrap.ty.F.value
                  value: number;
                  // 858 obf: bootstrap.ty.F._qfx
                  field_2180: number;
                  // 858 obf: bootstrap.ty.F._qfz
                  field_2181: number;
              }
            | {
                  // 858 obf: bootstrap.ty.t.decode
                  decode(arg0: Packet): void;

                  // 858 obf: bootstrap.ty.t.apply
                  apply(arg0: ClanSettings): void;
                  // 858 obf: bootstrap.ty.t._cue
                  field_39: string;
                  // 858 obf: bootstrap.ty.t._qgb
                  field_2182: number;
              };

        arg0.g8();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_4733) {
                var1_2 = new ClanSettingsDeltaLInstanceImpl();
            } else if (selector === field_4731) {
                var1_2 = new ClanSettingsDeltaZInstanceImpl();
            } else if (selector === field_4743) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_4734) {
                var1_2 = new ClanSettingsDeltaXInstanceImpl();
            } else if (selector === field_4736) {
                var1_2 = new ClanSettingsDeltaUInstanceImpl();
            } else if (selector === field_4735) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_4732) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_4737) {
                var1_2 = new ClanSettingsDeltaEInstanceImpl();
            } else if (selector === field_4744) {
                var1_2 = new ClanSettingsDeltaBInstanceImpl();
            } else if (selector === field_4738) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else if (selector === field_4739) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_4740) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_4741) {
                var1_2 = new ClanSettingsDeltaFInstanceImpl();
            } else if (selector === field_4742) {
                var1_2 = new ClanSettingsDeltaTInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 858 obf: bootstrap.ty._qgf
    applyToClanSettings(arg0: ClanSettings): void {
        if (arg0.method_2119() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_2120();
    }
}
