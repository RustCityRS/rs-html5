import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 854 obf: bootstrap.eo.L

// 854 obf: bootstrap.eo.A

// 854 obf: bootstrap.eo.z

// 854 obf: bootstrap.eo.y

// 854 obf: bootstrap.eo.v

// 854 obf: bootstrap.eo.r

// 854 obf: bootstrap.eo.I

// 854 obf: bootstrap.eo.E

// 854 obf: bootstrap.eo.C

// 854 obf: bootstrap.eo.s

// 854 obf: bootstrap.eo.J

// 854 obf: bootstrap.eo.K

// 854 obf: bootstrap.eo.F

// 854 obf: bootstrap.eo.u

// 854 obf: bootstrap.eo.j
const field_5717 = 1;
// 854 obf: bootstrap.eo.q
const field_5718 = 2;
// 854 obf: bootstrap.eo.h
const field_5719 = 3;
// 854 obf: bootstrap.eo.a
const field_5720 = 4;
// 854 obf: bootstrap.eo.e
const field_5721 = 5;
// 854 obf: bootstrap.eo.c
const field_5722 = 6;
// 854 obf: bootstrap.eo.i
const field_5723 = 7;
// 854 obf: bootstrap.eo.n
const field_5724 = 8;
// 854 obf: bootstrap.eo.m
const field_5725 = 9;
// 854 obf: bootstrap.eo.o
const field_5726 = 10;
// 854 obf: bootstrap.eo.g
const field_5727 = 11;
// 854 obf: bootstrap.eo.k
const field_5728 = 12;
// 854 obf: bootstrap.eo.d
const field_5729 = 13;
// 854 obf: bootstrap.eo.b
const field_5730 = 14;

// 854 obf: bootstrap.eo
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 854 obf: bootstrap.eo.L.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.L.apply
              apply(arg0: ClanSettings): void;
              // 854 obf: bootstrap.eo.L._qgr
              field_2246: string | undefined;
          }
        | {
              // 854 obf: bootstrap.eo.A.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.A.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vrt
                  method_2073: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.A._qgh
              field_2247: string | undefined;
          }
        | {
              // 854 obf: bootstrap.eo.z.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.z.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vrt
                  method_2073: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.z._qgh
              field_2247: string | undefined;
              // 854 obf: bootstrap.eo.z._qgj
              field_2248: unknown;
          }
        | {
              // 854 obf: bootstrap.eo.y.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.y.apply
              apply(arg0: ClanSettings): void;
              // 854 obf: bootstrap.eo.y._iyl
              field_65: boolean;
              // 854 obf: bootstrap.eo.y._iyn
              field_66: unknown;
              // 854 obf: bootstrap.eo.y._iyp
              field_67: unknown;
              // 854 obf: bootstrap.eo.y._qgu
              field_2249: unknown;
              // 854 obf: bootstrap.eo.y._qgv
              field_2250: unknown;
          }
        | {
              // 854 obf: bootstrap.eo.v.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.v.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vrx
                  method_2074: (arg0: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.v._dvv
              field_62: unknown;
          }
        | {
              // 854 obf: bootstrap.eo.r.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.r.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vrv
                  method_2075: (arg0: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.r._dvv
              field_62: unknown;
          }
        | {
              // 854 obf: bootstrap.eo.I.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.I.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vrz
                  method_2076: (arg0: number, arg1: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.I._dvv
              field_62: unknown;
              // 854 obf: bootstrap.eo.I._qgl
              field_2251: unknown;
          }
        | {
              // 854 obf: bootstrap.eo.E.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.E.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vsa
                  method_2077: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.E._dvv
              field_62: unknown;
              // 854 obf: bootstrap.eo.E._qgn
              field_2252: number;
              // 854 obf: bootstrap.eo.E._qgo
              field_2253: number;
              // 854 obf: bootstrap.eo.E._qgp
              field_2254: number;
          }
        | {
              // 854 obf: bootstrap.eo.C.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.C.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vsb
                  method_2078: (arg0: number, arg1: boolean) => void;
              }): void;
              // 854 obf: bootstrap.eo.C._dvv
              field_62: unknown;
              // 854 obf: bootstrap.eo.C._iyk
              field_69: boolean;
          }
        | {
              // 854 obf: bootstrap.eo.s.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.s.apply
              apply(arg0: ClanSettings): void;
              // 854 obf: bootstrap.eo.s.id
              id: number;
              // 854 obf: bootstrap.eo.s.value
              value: number;
          }
        | {
              // 854 obf: bootstrap.eo.J.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.J.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vse
                  method_2079: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 854 obf: bootstrap.eo.J.id
              id: number;
              // 854 obf: bootstrap.eo.J.value
              value: Int64Parts;
          }
        | {
              // 854 obf: bootstrap.eo.K.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.K.apply
              apply(arg0: {
                  // 854 obf: bootstrap._vse
                  method_2079: (arg0: number, arg1: number) => void;
              }): void;
              // 854 obf: bootstrap.eo.K.id
              id: number;
              // 854 obf: bootstrap.eo.K.value
              value: unknown;
          }
        | {
              // 854 obf: bootstrap.eo.F.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.F.apply
              apply(arg0: ClanSettings): void;
              // 854 obf: bootstrap.eo.F.id
              id: number;
              // 854 obf: bootstrap.eo.F.value
              value: number;
              // 854 obf: bootstrap.eo.F._qgo
              field_2253: number;
              // 854 obf: bootstrap.eo.F._qgp
              field_2254: number;
          }
        | {
              // 854 obf: bootstrap.eo.u.decode
              decode(arg0: Packet): void;

              // 854 obf: bootstrap.eo.u.apply
              apply(arg0: ClanSettings): void;
              // 854 obf: bootstrap.eo.u._ctu
              field_64: unknown;
              // 854 obf: bootstrap.eo.u._qgs
              field_2255: number;
          }
    )[];
    readonly #field_2: number;

    // 854 obf: bootstrap.eo.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaAInstanceImpl {
            // 854 obf: bootstrap.eo.A._qgh
            field_2247: string | undefined;

            // 854 obf: bootstrap.eo.A.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.A.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.A.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.A.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrt
                        method_2073: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.A._qgh
                    field_2247: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2247 = arg0.method_111();
                if (this.field_2247 === '') {
                    this.field_2247 = undefined;
                }
            }

            // 854 obf: bootstrap.eo.A.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.A.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.A.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrt
                        method_2073: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.A._qgh
                    field_2247: string | undefined;
                },
                arg0: {
                    // 854 obf: bootstrap._vrt
                    method_2073: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_2073(this.field_2247, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaZInstanceImpl {
            // 854 obf: bootstrap.eo.z._qgh
            field_2247: string | undefined;
            // 854 obf: bootstrap.eo.z._qgj
            field_2248: unknown;

            // 854 obf: bootstrap.eo.z.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.z.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.z.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.z.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrt
                        method_2073: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.z._qgh
                    field_2247: string | undefined;
                    // 854 obf: bootstrap.eo.z._qgj
                    field_2248: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2247 = arg0.method_111();
                if (this.field_2247 === '') {
                    this.field_2247 = undefined;
                }
                this.field_2248 = arg0.method_112();
            }

            // 854 obf: bootstrap.eo.z.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.z.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.z.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrt
                        method_2073: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.z._qgh
                    field_2247: string | undefined;
                    // 854 obf: bootstrap.eo.z._qgj
                    field_2248: unknown;
                },
                arg0: {
                    // 854 obf: bootstrap._vrt
                    method_2073: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2073(this.field_2247, this.field_2248);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 854 obf: bootstrap.eo.r._dvv
            field_62: unknown;

            // 854 obf: bootstrap.eo.r.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.r.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.r.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.r.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrv
                        method_2075: (arg0: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.r._dvv
                    field_62: number;
                },
                arg0: Packet
            ): void {
                this.field_62 = arg0.method_112();
            }

            // 854 obf: bootstrap.eo.r.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.r.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.r.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrv
                        method_2075: (arg0: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.r._dvv
                    field_62: unknown;
                },
                arg0: {
                    // 854 obf: bootstrap._vrv
                    method_2075: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2075(this.field_62);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 854 obf: bootstrap.eo.I._dvv
            field_62: unknown;
            // 854 obf: bootstrap.eo.I._qgl
            field_2251: unknown;

            // 854 obf: bootstrap.eo.I.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.I.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.I.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.I.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrz
                        method_2076: (arg0: number, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.I._dvv
                    field_62: number;
                    // 854 obf: bootstrap.eo.I._qgl
                    field_2251: number;
                },
                arg0: Packet
            ): void {
                this.field_62 = arg0.method_112();
                this.field_2251 = arg0.method_113();
            }

            // 854 obf: bootstrap.eo.I.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.I.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.I.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrz
                        method_2076: (arg0: number, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.I._dvv
                    field_62: unknown;
                    // 854 obf: bootstrap.eo.I._qgl
                    field_2251: unknown;
                },
                arg0: {
                    // 854 obf: bootstrap._vrz
                    method_2076: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2076(this.field_62, this.field_2251);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaEInstanceImpl {
            // 854 obf: bootstrap.eo.E._dvv
            field_62: unknown;
            // 854 obf: bootstrap.eo.E._qgn
            field_2252!: number;
            // 854 obf: bootstrap.eo.E._qgo
            field_2253!: number;
            // 854 obf: bootstrap.eo.E._qgp
            field_2254!: number;

            // 854 obf: bootstrap.eo.E.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.E.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.E.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.E.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vsa
                        method_2077: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.E._dvv
                    field_62: number;
                    // 854 obf: bootstrap.eo.E._qgn
                    field_2252: number;
                    // 854 obf: bootstrap.eo.E._qgo
                    field_2253: number;
                    // 854 obf: bootstrap.eo.E._qgp
                    field_2254: number;
                },
                arg0: Packet
            ): void {
                this.field_62 = arg0.method_112();
                this.field_2252 = arg0.g4();
                this.field_2253 = arg0.g1();
                this.field_2254 = arg0.g1();
            }

            // 854 obf: bootstrap.eo.E.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.E.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.E.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vsa
                        method_2077: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.E._dvv
                    field_62: unknown;
                    // 854 obf: bootstrap.eo.E._qgn
                    field_2252: number;
                    // 854 obf: bootstrap.eo.E._qgo
                    field_2253: number;
                    // 854 obf: bootstrap.eo.E._qgp
                    field_2254: number;
                },
                arg0: {
                    // 854 obf: bootstrap._vsa
                    method_2077: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_2077(this.field_62, this.field_2252, this.field_2253, this.field_2254);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaCInstanceImpl {
            // 854 obf: bootstrap.eo.C._dvv
            field_62: unknown;
            // 854 obf: bootstrap.eo.C._iyk
            field_69!: boolean;

            // 854 obf: bootstrap.eo.C.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.C.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.C.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.C.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vsb
                        method_2078: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.C._dvv
                    field_62: number;
                    // 854 obf: bootstrap.eo.C._iyk
                    field_69: boolean;
                },
                arg0: Packet
            ): void {
                this.field_62 = arg0.method_112();
                this.field_69 = arg0.g1() === 1;
            }

            // 854 obf: bootstrap.eo.C.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.C.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.C.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vsb
                        method_2078: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.C._dvv
                    field_62: unknown;
                    // 854 obf: bootstrap.eo.C._iyk
                    field_69: boolean;
                },
                arg0: {
                    // 854 obf: bootstrap._vsb
                    method_2078: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_2078(this.field_62, this.field_69);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaLInstanceImpl {
            // 854 obf: bootstrap.eo.L._qgr
            field_2246: string | undefined;

            // 854 obf: bootstrap.eo.L.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.L.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.L.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.L.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.L._qgr
                    field_2246: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2246 = arg0.method_111();
                if (this.field_2246 === '') {
                    this.field_2246 = undefined;
                }
            }

            // 854 obf: bootstrap.eo.L.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.L.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.L.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.L._qgr
                    field_2246: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2081(this.field_2246);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaVInstanceImpl {
            // 854 obf: bootstrap.eo.v._dvv
            field_62: unknown;

            // 854 obf: bootstrap.eo.v.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.v.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.v.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.v.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrx
                        method_2074: (arg0: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.v._dvv
                    field_62: number;
                },
                arg0: Packet
            ): void {
                this.field_62 = arg0.method_112();
            }

            // 854 obf: bootstrap.eo.v.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.v.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.v.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vrx
                        method_2074: (arg0: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.v._dvv
                    field_62: unknown;
                },
                arg0: {
                    // 854 obf: bootstrap._vrx
                    method_2074: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2074(this.field_62);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaUInstanceImpl {
            // 854 obf: bootstrap.eo.u._ctu
            field_64: unknown;
            // 854 obf: bootstrap.eo.u._qgs
            field_2255!: number;

            // 854 obf: bootstrap.eo.u.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.u.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.u.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.u.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.u._ctu
                    field_64: string;
                    // 854 obf: bootstrap.eo.u._qgs
                    field_2255: number;
                },
                arg0: Packet
            ): void {
                this.field_64 = arg0.method_111();
                this.field_2255 = arg0.g4();
            }

            // 854 obf: bootstrap.eo.u.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.u.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.u.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.u._ctu
                    field_64: unknown;
                    // 854 obf: bootstrap.eo.u._qgs
                    field_2255: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2082(this.field_64, this.field_2255);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaYInstanceImpl {
            // 854 obf: bootstrap.eo.y._iyl
            field_65!: boolean;
            // 854 obf: bootstrap.eo.y._iyn
            field_66: unknown;
            // 854 obf: bootstrap.eo.y._iyp
            field_67: unknown;
            // 854 obf: bootstrap.eo.y._qgu
            field_2249: unknown;
            // 854 obf: bootstrap.eo.y._qgv
            field_2250: unknown;

            // 854 obf: bootstrap.eo.y.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.y.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.y.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.y.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.y._iyl
                    field_65: boolean;
                    // 854 obf: bootstrap.eo.y._iyn
                    field_66: number;
                    // 854 obf: bootstrap.eo.y._iyp
                    field_67: number;
                    // 854 obf: bootstrap.eo.y._qgu
                    field_2249: number;
                    // 854 obf: bootstrap.eo.y._qgv
                    field_2250: number;
                },
                arg0: Packet
            ): void {
                this.field_65 = arg0.g1() === 1;
                this.field_66 = arg0.method_113();
                this.field_67 = arg0.method_113();
                this.field_2249 = arg0.method_113();
                this.field_2250 = arg0.method_113();
            }

            // 854 obf: bootstrap.eo.y.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.y.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.y.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.y._iyl
                    field_65: boolean;
                    // 854 obf: bootstrap.eo.y._iyn
                    field_66: unknown;
                    // 854 obf: bootstrap.eo.y._iyp
                    field_67: unknown;
                    // 854 obf: bootstrap.eo.y._qgu
                    field_2249: unknown;
                    // 854 obf: bootstrap.eo.y._qgv
                    field_2250: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_105(this.field_65, this.field_66, this.field_67, this.field_2249, this.field_2250);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 854 obf: bootstrap.eo.s.id
            id!: number;
            // 854 obf: bootstrap.eo.s.value
            value!: number;

            // 854 obf: bootstrap.eo.s.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.s.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.s.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.s.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.s.id
                    id: number;
                    // 854 obf: bootstrap.eo.s.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 854 obf: bootstrap.eo.s.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.s.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.s.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.s.id
                    id: number;
                    // 854 obf: bootstrap.eo.s.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2079(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaFInstanceImpl {
            // 854 obf: bootstrap.eo.F.id
            id!: number;
            // 854 obf: bootstrap.eo.F.value
            value!: number;
            // 854 obf: bootstrap.eo.F._qgo
            field_2253!: number;
            // 854 obf: bootstrap.eo.F._qgp
            field_2254!: number;

            // 854 obf: bootstrap.eo.F.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.F.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.F.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.F.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.F.id
                    id: number;
                    // 854 obf: bootstrap.eo.F.value
                    value: number;
                    // 854 obf: bootstrap.eo.F._qgo
                    field_2253: number;
                    // 854 obf: bootstrap.eo.F._qgp
                    field_2254: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_2253 = arg0.g1();
                this.field_2254 = arg0.g1();
            }

            // 854 obf: bootstrap.eo.F.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.F.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.F.apply
                    apply(arg0: ClanSettings): void;
                    // 854 obf: bootstrap.eo.F.id
                    id: number;
                    // 854 obf: bootstrap.eo.F.value
                    value: number;
                    // 854 obf: bootstrap.eo.F._qgo
                    field_2253: number;
                    // 854 obf: bootstrap.eo.F._qgp
                    field_2254: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2083(this.id, this.value, this.field_2253, this.field_2254);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 854 obf: bootstrap.eo.J.id
            id!: number;
            // 854 obf: bootstrap.eo.J.value
            value!: Int64Parts;

            // 854 obf: bootstrap.eo.J.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.J.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.J.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.J.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vse
                        method_2079: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.J.id
                    id: number;
                    // 854 obf: bootstrap.eo.J.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_114();
            }

            // 854 obf: bootstrap.eo.J.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.J.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.J.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vse
                        method_2079: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.J.id
                    id: number;
                    // 854 obf: bootstrap.eo.J.value
                    value: Int64Parts;
                },
                arg0: {
                    // 854 obf: bootstrap._vse
                    method_2079: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_2079(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 854 obf: bootstrap.eo.K.id
            id!: number;
            // 854 obf: bootstrap.eo.K.value
            value: unknown;

            // 854 obf: bootstrap.eo.K.<init>
            constructor() {}

            // 854 obf: bootstrap.eo.K.decode
            decode(
                this: {
                    // 854 obf: bootstrap.eo.K.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.K.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vse
                        method_2079: (arg0: number, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.K.id
                    id: number;
                    // 854 obf: bootstrap.eo.K.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_111();
            }

            // 854 obf: bootstrap.eo.K.apply
            apply(
                this: {
                    // 854 obf: bootstrap.eo.K.decode
                    decode(arg0: Packet): void;

                    // 854 obf: bootstrap.eo.K.apply
                    apply(arg0: {
                        // 854 obf: bootstrap._vse
                        method_2079: (arg0: number, arg1: number) => void;
                    }): void;
                    // 854 obf: bootstrap.eo.K.id
                    id: number;
                    // 854 obf: bootstrap.eo.K.value
                    value: unknown;
                },
                arg0: {
                    // 854 obf: bootstrap._vse
                    method_2079: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2079(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1716 ');
        }

        let var1_2:
            | {
                  // 854 obf: bootstrap.eo.L.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.L.apply
                  apply(arg0: ClanSettings): void;
                  // 854 obf: bootstrap.eo.L._qgr
                  field_2246: string | undefined;
              }
            | {
                  // 854 obf: bootstrap.eo.A.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.A.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vrt
                      method_2073: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.A._qgh
                  field_2247: string | undefined;
              }
            | {
                  // 854 obf: bootstrap.eo.z.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.z.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vrt
                      method_2073: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.z._qgh
                  field_2247: string | undefined;
                  // 854 obf: bootstrap.eo.z._qgj
                  field_2248: unknown;
              }
            | {
                  // 854 obf: bootstrap.eo.y.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.y.apply
                  apply(arg0: ClanSettings): void;
                  // 854 obf: bootstrap.eo.y._iyl
                  field_65: boolean;
                  // 854 obf: bootstrap.eo.y._iyn
                  field_66: unknown;
                  // 854 obf: bootstrap.eo.y._iyp
                  field_67: unknown;
                  // 854 obf: bootstrap.eo.y._qgu
                  field_2249: unknown;
                  // 854 obf: bootstrap.eo.y._qgv
                  field_2250: unknown;
              }
            | {
                  // 854 obf: bootstrap.eo.v.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.v.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vrx
                      method_2074: (arg0: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.v._dvv
                  field_62: unknown;
              }
            | {
                  // 854 obf: bootstrap.eo.r.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.r.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vrv
                      method_2075: (arg0: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.r._dvv
                  field_62: unknown;
              }
            | {
                  // 854 obf: bootstrap.eo.I.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.I.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vrz
                      method_2076: (arg0: number, arg1: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.I._dvv
                  field_62: unknown;
                  // 854 obf: bootstrap.eo.I._qgl
                  field_2251: unknown;
              }
            | {
                  // 854 obf: bootstrap.eo.E.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.E.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vsa
                      method_2077: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.E._dvv
                  field_62: unknown;
                  // 854 obf: bootstrap.eo.E._qgn
                  field_2252: number;
                  // 854 obf: bootstrap.eo.E._qgo
                  field_2253: number;
                  // 854 obf: bootstrap.eo.E._qgp
                  field_2254: number;
              }
            | {
                  // 854 obf: bootstrap.eo.C.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.C.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vsb
                      method_2078: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.C._dvv
                  field_62: unknown;
                  // 854 obf: bootstrap.eo.C._iyk
                  field_69: boolean;
              }
            | {
                  // 854 obf: bootstrap.eo.s.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.s.apply
                  apply(arg0: ClanSettings): void;
                  // 854 obf: bootstrap.eo.s.id
                  id: number;
                  // 854 obf: bootstrap.eo.s.value
                  value: number;
              }
            | {
                  // 854 obf: bootstrap.eo.J.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.J.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vse
                      method_2079: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.J.id
                  id: number;
                  // 854 obf: bootstrap.eo.J.value
                  value: Int64Parts;
              }
            | {
                  // 854 obf: bootstrap.eo.K.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.K.apply
                  apply(arg0: {
                      // 854 obf: bootstrap._vse
                      method_2079: (arg0: number, arg1: number) => void;
                  }): void;
                  // 854 obf: bootstrap.eo.K.id
                  id: number;
                  // 854 obf: bootstrap.eo.K.value
                  value: unknown;
              }
            | {
                  // 854 obf: bootstrap.eo.F.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.F.apply
                  apply(arg0: ClanSettings): void;
                  // 854 obf: bootstrap.eo.F.id
                  id: number;
                  // 854 obf: bootstrap.eo.F.value
                  value: number;
                  // 854 obf: bootstrap.eo.F._qgo
                  field_2253: number;
                  // 854 obf: bootstrap.eo.F._qgp
                  field_2254: number;
              }
            | {
                  // 854 obf: bootstrap.eo.u.decode
                  decode(arg0: Packet): void;

                  // 854 obf: bootstrap.eo.u.apply
                  apply(arg0: ClanSettings): void;
                  // 854 obf: bootstrap.eo.u._ctu
                  field_64: unknown;
                  // 854 obf: bootstrap.eo.u._qgs
                  field_2255: number;
              };

        arg0.method_114();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_5719) {
                var1_2 = new ClanSettingsDeltaLInstanceImpl();
            } else if (selector === field_5717) {
                var1_2 = new ClanSettingsDeltaAInstanceImpl();
            } else if (selector === field_5729) {
                var1_2 = new ClanSettingsDeltaZInstanceImpl();
            } else if (selector === field_5720) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_5722) {
                var1_2 = new ClanSettingsDeltaVInstanceImpl();
            } else if (selector === field_5721) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_5718) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_5723) {
                var1_2 = new ClanSettingsDeltaEInstanceImpl();
            } else if (selector === field_5730) {
                var1_2 = new ClanSettingsDeltaCInstanceImpl();
            } else if (selector === field_5724) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else if (selector === field_5725) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_5726) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_5727) {
                var1_2 = new ClanSettingsDeltaFInstanceImpl();
            } else if (selector === field_5728) {
                var1_2 = new ClanSettingsDeltaUInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 854 obf: bootstrap.eo._qgx
    method_2080(arg0: ClanSettings): void {
        if (arg0.method_109() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_110();
    }
}
