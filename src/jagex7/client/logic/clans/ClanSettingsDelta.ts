import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 822 obf: bootstrap.btz.L

// 822 obf: bootstrap.btz.z

// 822 obf: bootstrap.btz.y

// 822 obf: bootstrap.btz.x

// 822 obf: bootstrap.btz.u

// 822 obf: bootstrap.btz.r

// 822 obf: bootstrap.btz.I

// 822 obf: bootstrap.btz.E

// 822 obf: bootstrap.btz.C

// 822 obf: bootstrap.btz.s

// 822 obf: bootstrap.btz.J

// 822 obf: bootstrap.btz.K

// 822 obf: bootstrap.btz.F

// 822 obf: bootstrap.btz.t

// 822 obf: bootstrap.btz.j
const field_6767 = 1;
// 822 obf: bootstrap.btz.q
const field_6768 = 2;
// 822 obf: bootstrap.btz.h
const field_6769 = 3;
// 822 obf: bootstrap.btz.a
const field_6770 = 4;
// 822 obf: bootstrap.btz.e
const field_6771 = 5;
// 822 obf: bootstrap.btz.c
const field_6772 = 6;
// 822 obf: bootstrap.btz.i
const field_6773 = 7;
// 822 obf: bootstrap.btz.n
const field_6774 = 8;
// 822 obf: bootstrap.btz.m
const field_6775 = 9;
// 822 obf: bootstrap.btz.o
const field_6776 = 10;
// 822 obf: bootstrap.btz.g
const field_6777 = 11;
// 822 obf: bootstrap.btz.k
const field_6778 = 12;
// 822 obf: bootstrap.btz.d
const field_6779 = 13;
// 822 obf: bootstrap.btz.b
const field_6780 = 14;

// 822 obf: bootstrap.btz
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 822 obf: bootstrap.btz.L.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.L.apply
              apply(arg0: ClanSettings): void;
              // 822 obf: bootstrap.btz.L._pxm
              field_4135: string | undefined;
          }
        | {
              // 822 obf: bootstrap.btz.z.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.z.apply
              apply(arg0: {
                  // 822 obf: bootstrap._veu
                  method_3755: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.z._pxd
              field_4136: string | undefined;
          }
        | {
              // 822 obf: bootstrap.btz.y.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.y.apply
              apply(arg0: {
                  // 822 obf: bootstrap._veu
                  method_3755: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.y._pxd
              field_4136: string | undefined;
              // 822 obf: bootstrap.btz.y._pxf
              field_4137: unknown;
          }
        | {
              // 822 obf: bootstrap.btz.x.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.x.apply
              apply(arg0: ClanSettings): void;
              // 822 obf: bootstrap.btz.x._iuw
              field_3925: boolean;
              // 822 obf: bootstrap.btz.x._iuy
              field_3926: unknown;
              // 822 obf: bootstrap.btz.x._iva
              field_3927: unknown;
              // 822 obf: bootstrap.btz.x._pxp
              field_4138: unknown;
              // 822 obf: bootstrap.btz.x._pxq
              field_4139: unknown;
          }
        | {
              // 822 obf: bootstrap.btz.u.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.u.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vez
                  method_3758: (arg0: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.u._dyh
              field_3257: unknown;
          }
        | {
              // 822 obf: bootstrap.btz.r.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.r.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vew
                  method_3756: (arg0: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.r._dyh
              field_3257: unknown;
          }
        | {
              // 822 obf: bootstrap.btz.I.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.I.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vfb
                  method_3759: (arg0: number, arg1: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.I._dyh
              field_3257: unknown;
              // 822 obf: bootstrap.btz.I._pxg
              field_4140: unknown;
          }
        | {
              // 822 obf: bootstrap.btz.E.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.E.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vfc
                  method_3760: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.E._dyh
              field_3257: unknown;
              // 822 obf: bootstrap.btz.E._pxh
              field_4141: number;
              // 822 obf: bootstrap.btz.E._pxj
              field_4142: number;
              // 822 obf: bootstrap.btz.E._pxl
              field_4143: number;
          }
        | {
              // 822 obf: bootstrap.btz.C.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.C.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vfe
                  method_3761: (arg0: number, arg1: boolean) => void;
              }): void;
              // 822 obf: bootstrap.btz.C._dyh
              field_3257: unknown;
              // 822 obf: bootstrap.btz.C._iuv
              field_2857: boolean;
          }
        | {
              // 822 obf: bootstrap.btz.s.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.s.apply
              apply(arg0: ClanSettings): void;
              // 822 obf: bootstrap.btz.s.id
              id: number;
              // 822 obf: bootstrap.btz.s.value
              value: number;
          }
        | {
              // 822 obf: bootstrap.btz.J.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.J.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vfg
                  method_3763: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 822 obf: bootstrap.btz.J.id
              id: number;
              // 822 obf: bootstrap.btz.J.value
              value: Int64Parts;
          }
        | {
              // 822 obf: bootstrap.btz.K.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.K.apply
              apply(arg0: {
                  // 822 obf: bootstrap._vfg
                  method_3763: (arg0: number, arg1: number) => void;
              }): void;
              // 822 obf: bootstrap.btz.K.id
              id: number;
              // 822 obf: bootstrap.btz.K.value
              value: unknown;
          }
        | {
              // 822 obf: bootstrap.btz.F.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.F.apply
              apply(arg0: ClanSettings): void;
              // 822 obf: bootstrap.btz.F.id
              id: number;
              // 822 obf: bootstrap.btz.F.value
              value: number;
              // 822 obf: bootstrap.btz.F._pxj
              field_4142: number;
              // 822 obf: bootstrap.btz.F._pxl
              field_4143: number;
          }
        | {
              // 822 obf: bootstrap.btz.t.decode
              decode(arg0: Packet): void;

              // 822 obf: bootstrap.btz.t.apply
              apply(arg0: ClanSettings): void;
              // 822 obf: bootstrap.btz.t._cto
              field_48: unknown;
              // 822 obf: bootstrap.btz.t._pxo
              field_4144: number;
          }
    )[];
    readonly #field_2: number;

    // 822 obf: bootstrap.btz.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaZInstanceImpl {
            // 822 obf: bootstrap.btz.z._pxd
            field_4136: string | undefined;

            // 822 obf: bootstrap.btz.z.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.z.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.z.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.z.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._veu
                        method_3755: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.z._pxd
                    field_4136: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_4136 = arg0.method_841();
                if (this.field_4136 === '') {
                    this.field_4136 = undefined;
                }
            }

            // 822 obf: bootstrap.btz.z.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.z.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.z.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._veu
                        method_3755: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.z._pxd
                    field_4136: string | undefined;
                },
                arg0: {
                    // 822 obf: bootstrap._veu
                    method_3755: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_3755(this.field_4136, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaYInstanceImpl {
            // 822 obf: bootstrap.btz.y._pxd
            field_4136: string | undefined;
            // 822 obf: bootstrap.btz.y._pxf
            field_4137: unknown;

            // 822 obf: bootstrap.btz.y.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.y.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.y.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.y.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._veu
                        method_3755: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.y._pxd
                    field_4136: string | undefined;
                    // 822 obf: bootstrap.btz.y._pxf
                    field_4137: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_4136 = arg0.method_841();
                if (this.field_4136 === '') {
                    this.field_4136 = undefined;
                }
                this.field_4137 = arg0.method_116();
            }

            // 822 obf: bootstrap.btz.y.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.y.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.y.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._veu
                        method_3755: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.y._pxd
                    field_4136: string | undefined;
                    // 822 obf: bootstrap.btz.y._pxf
                    field_4137: unknown;
                },
                arg0: {
                    // 822 obf: bootstrap._veu
                    method_3755: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3755(this.field_4136, this.field_4137);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 822 obf: bootstrap.btz.r._dyh
            field_3257: unknown;

            // 822 obf: bootstrap.btz.r.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.r.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.r.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.r.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vew
                        method_3756: (arg0: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.r._dyh
                    field_3257: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_116();
            }

            // 822 obf: bootstrap.btz.r.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.r.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.r.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vew
                        method_3756: (arg0: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.r._dyh
                    field_3257: unknown;
                },
                arg0: {
                    // 822 obf: bootstrap._vew
                    method_3756: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3756(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 822 obf: bootstrap.btz.I._dyh
            field_3257: unknown;
            // 822 obf: bootstrap.btz.I._pxg
            field_4140: unknown;

            // 822 obf: bootstrap.btz.I.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.I.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.I.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.I.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfb
                        method_3759: (arg0: number, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.I._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.btz.I._pxg
                    field_4140: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_116();
                this.field_4140 = arg0.method_131();
            }

            // 822 obf: bootstrap.btz.I.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.I.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.I.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfb
                        method_3759: (arg0: number, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.I._dyh
                    field_3257: unknown;
                    // 822 obf: bootstrap.btz.I._pxg
                    field_4140: unknown;
                },
                arg0: {
                    // 822 obf: bootstrap._vfb
                    method_3759: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3759(this.field_3257, this.field_4140);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaEInstanceImpl {
            // 822 obf: bootstrap.btz.E._dyh
            field_3257: unknown;
            // 822 obf: bootstrap.btz.E._pxh
            field_4141!: number;
            // 822 obf: bootstrap.btz.E._pxj
            field_4142!: number;
            // 822 obf: bootstrap.btz.E._pxl
            field_4143!: number;

            // 822 obf: bootstrap.btz.E.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.E.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.E.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.E.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfc
                        method_3760: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.E._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.btz.E._pxh
                    field_4141: number;
                    // 822 obf: bootstrap.btz.E._pxj
                    field_4142: number;
                    // 822 obf: bootstrap.btz.E._pxl
                    field_4143: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_116();
                this.field_4141 = arg0.g4();
                this.field_4142 = arg0.g1();
                this.field_4143 = arg0.g1();
            }

            // 822 obf: bootstrap.btz.E.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.E.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.E.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfc
                        method_3760: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.E._dyh
                    field_3257: unknown;
                    // 822 obf: bootstrap.btz.E._pxh
                    field_4141: number;
                    // 822 obf: bootstrap.btz.E._pxj
                    field_4142: number;
                    // 822 obf: bootstrap.btz.E._pxl
                    field_4143: number;
                },
                arg0: {
                    // 822 obf: bootstrap._vfc
                    method_3760: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_3760(this.field_3257, this.field_4141, this.field_4142, this.field_4143);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaCInstanceImpl {
            // 822 obf: bootstrap.btz.C._dyh
            field_3257: unknown;
            // 822 obf: bootstrap.btz.C._iuv
            field_2857!: boolean;

            // 822 obf: bootstrap.btz.C.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.C.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.C.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.C.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfe
                        method_3761: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.C._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.btz.C._iuv
                    field_2857: boolean;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_116();
                this.field_2857 = arg0.g1() === 1;
            }

            // 822 obf: bootstrap.btz.C.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.C.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.C.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfe
                        method_3761: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.C._dyh
                    field_3257: unknown;
                    // 822 obf: bootstrap.btz.C._iuv
                    field_2857: boolean;
                },
                arg0: {
                    // 822 obf: bootstrap._vfe
                    method_3761: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_3761(this.field_3257, this.field_2857);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaLInstanceImpl {
            // 822 obf: bootstrap.btz.L._pxm
            field_4135: string | undefined;

            // 822 obf: bootstrap.btz.L.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.L.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.L.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.L.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.L._pxm
                    field_4135: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_4135 = arg0.method_841();
                if (this.field_4135 === '') {
                    this.field_4135 = undefined;
                }
            }

            // 822 obf: bootstrap.btz.L.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.L.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.L.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.L._pxm
                    field_4135: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3757(this.field_4135);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaUInstanceImpl {
            // 822 obf: bootstrap.btz.u._dyh
            field_3257: unknown;

            // 822 obf: bootstrap.btz.u.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.u.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.u.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.u.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vez
                        method_3758: (arg0: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.u._dyh
                    field_3257: number;
                },
                arg0: Packet
            ): void {
                this.field_3257 = arg0.method_116();
            }

            // 822 obf: bootstrap.btz.u.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.u.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.u.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vez
                        method_3758: (arg0: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.u._dyh
                    field_3257: unknown;
                },
                arg0: {
                    // 822 obf: bootstrap._vez
                    method_3758: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3758(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaTInstanceImpl {
            // 822 obf: bootstrap.btz.t._cto
            field_48: unknown;
            // 822 obf: bootstrap.btz.t._pxo
            field_4144!: number;

            // 822 obf: bootstrap.btz.t.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.t.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.t.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.t.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.t._cto
                    field_48: string;
                    // 822 obf: bootstrap.btz.t._pxo
                    field_4144: number;
                },
                arg0: Packet
            ): void {
                this.field_48 = arg0.method_841();
                this.field_4144 = arg0.g4();
            }

            // 822 obf: bootstrap.btz.t.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.t.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.t.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.t._cto
                    field_48: unknown;
                    // 822 obf: bootstrap.btz.t._pxo
                    field_4144: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3762(this.field_48, this.field_4144);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaXInstanceImpl {
            // 822 obf: bootstrap.btz.x._iuw
            field_3925!: boolean;
            // 822 obf: bootstrap.btz.x._iuy
            field_3926: unknown;
            // 822 obf: bootstrap.btz.x._iva
            field_3927: unknown;
            // 822 obf: bootstrap.btz.x._pxp
            field_4138: unknown;
            // 822 obf: bootstrap.btz.x._pxq
            field_4139: unknown;

            // 822 obf: bootstrap.btz.x.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.x.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.x.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.x.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.x._iuw
                    field_3925: boolean;
                    // 822 obf: bootstrap.btz.x._iuy
                    field_3926: number;
                    // 822 obf: bootstrap.btz.x._iva
                    field_3927: number;
                    // 822 obf: bootstrap.btz.x._pxp
                    field_4138: number;
                    // 822 obf: bootstrap.btz.x._pxq
                    field_4139: number;
                },
                arg0: Packet
            ): void {
                this.field_3925 = arg0.g1() === 1;
                this.field_3926 = arg0.method_131();
                this.field_3927 = arg0.method_131();
                this.field_4138 = arg0.method_131();
                this.field_4139 = arg0.method_131();
            }

            // 822 obf: bootstrap.btz.x.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.x.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.x.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.x._iuw
                    field_3925: boolean;
                    // 822 obf: bootstrap.btz.x._iuy
                    field_3926: unknown;
                    // 822 obf: bootstrap.btz.x._iva
                    field_3927: unknown;
                    // 822 obf: bootstrap.btz.x._pxp
                    field_4138: unknown;
                    // 822 obf: bootstrap.btz.x._pxq
                    field_4139: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3422(this.field_3925, this.field_3926, this.field_3927, this.field_4138, this.field_4139);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 822 obf: bootstrap.btz.s.id
            id!: number;
            // 822 obf: bootstrap.btz.s.value
            value!: number;

            // 822 obf: bootstrap.btz.s.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.s.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.s.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.s.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.s.id
                    id: number;
                    // 822 obf: bootstrap.btz.s.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 822 obf: bootstrap.btz.s.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.s.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.s.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.s.id
                    id: number;
                    // 822 obf: bootstrap.btz.s.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3763(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaFInstanceImpl {
            // 822 obf: bootstrap.btz.F.id
            id!: number;
            // 822 obf: bootstrap.btz.F.value
            value!: number;
            // 822 obf: bootstrap.btz.F._pxj
            field_4142!: number;
            // 822 obf: bootstrap.btz.F._pxl
            field_4143!: number;

            // 822 obf: bootstrap.btz.F.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.F.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.F.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.F.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.F.id
                    id: number;
                    // 822 obf: bootstrap.btz.F.value
                    value: number;
                    // 822 obf: bootstrap.btz.F._pxj
                    field_4142: number;
                    // 822 obf: bootstrap.btz.F._pxl
                    field_4143: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_4142 = arg0.g1();
                this.field_4143 = arg0.g1();
            }

            // 822 obf: bootstrap.btz.F.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.F.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.F.apply
                    apply(arg0: ClanSettings): void;
                    // 822 obf: bootstrap.btz.F.id
                    id: number;
                    // 822 obf: bootstrap.btz.F.value
                    value: number;
                    // 822 obf: bootstrap.btz.F._pxj
                    field_4142: number;
                    // 822 obf: bootstrap.btz.F._pxl
                    field_4143: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3764(this.id, this.value, this.field_4142, this.field_4143);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 822 obf: bootstrap.btz.J.id
            id!: number;
            // 822 obf: bootstrap.btz.J.value
            value!: Int64Parts;

            // 822 obf: bootstrap.btz.J.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.J.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.J.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.J.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfg
                        method_3763: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.J.id
                    id: number;
                    // 822 obf: bootstrap.btz.J.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_832();
            }

            // 822 obf: bootstrap.btz.J.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.J.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.J.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfg
                        method_3763: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.J.id
                    id: number;
                    // 822 obf: bootstrap.btz.J.value
                    value: Int64Parts;
                },
                arg0: {
                    // 822 obf: bootstrap._vfg
                    method_3763: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_3763(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 822 obf: bootstrap.btz.K.id
            id!: number;
            // 822 obf: bootstrap.btz.K.value
            value: unknown;

            // 822 obf: bootstrap.btz.K.<init>
            constructor() {}

            // 822 obf: bootstrap.btz.K.decode
            decode(
                this: {
                    // 822 obf: bootstrap.btz.K.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.K.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfg
                        method_3763: (arg0: number, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.K.id
                    id: number;
                    // 822 obf: bootstrap.btz.K.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_841();
            }

            // 822 obf: bootstrap.btz.K.apply
            apply(
                this: {
                    // 822 obf: bootstrap.btz.K.decode
                    decode(arg0: Packet): void;

                    // 822 obf: bootstrap.btz.K.apply
                    apply(arg0: {
                        // 822 obf: bootstrap._vfg
                        method_3763: (arg0: number, arg1: number) => void;
                    }): void;
                    // 822 obf: bootstrap.btz.K.id
                    id: number;
                    // 822 obf: bootstrap.btz.K.value
                    value: unknown;
                },
                arg0: {
                    // 822 obf: bootstrap._vfg
                    method_3763: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3763(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1448 ');
        }

        let var1_2:
            | {
                  // 822 obf: bootstrap.btz.L.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.L.apply
                  apply(arg0: ClanSettings): void;
                  // 822 obf: bootstrap.btz.L._pxm
                  field_4135: string | undefined;
              }
            | {
                  // 822 obf: bootstrap.btz.z.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.z.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._veu
                      method_3755: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.z._pxd
                  field_4136: string | undefined;
              }
            | {
                  // 822 obf: bootstrap.btz.y.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.y.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._veu
                      method_3755: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.y._pxd
                  field_4136: string | undefined;
                  // 822 obf: bootstrap.btz.y._pxf
                  field_4137: unknown;
              }
            | {
                  // 822 obf: bootstrap.btz.x.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.x.apply
                  apply(arg0: ClanSettings): void;
                  // 822 obf: bootstrap.btz.x._iuw
                  field_3925: boolean;
                  // 822 obf: bootstrap.btz.x._iuy
                  field_3926: unknown;
                  // 822 obf: bootstrap.btz.x._iva
                  field_3927: unknown;
                  // 822 obf: bootstrap.btz.x._pxp
                  field_4138: unknown;
                  // 822 obf: bootstrap.btz.x._pxq
                  field_4139: unknown;
              }
            | {
                  // 822 obf: bootstrap.btz.u.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.u.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vez
                      method_3758: (arg0: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.u._dyh
                  field_3257: unknown;
              }
            | {
                  // 822 obf: bootstrap.btz.r.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.r.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vew
                      method_3756: (arg0: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.r._dyh
                  field_3257: unknown;
              }
            | {
                  // 822 obf: bootstrap.btz.I.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.I.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vfb
                      method_3759: (arg0: number, arg1: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.I._dyh
                  field_3257: unknown;
                  // 822 obf: bootstrap.btz.I._pxg
                  field_4140: unknown;
              }
            | {
                  // 822 obf: bootstrap.btz.E.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.E.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vfc
                      method_3760: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.E._dyh
                  field_3257: unknown;
                  // 822 obf: bootstrap.btz.E._pxh
                  field_4141: number;
                  // 822 obf: bootstrap.btz.E._pxj
                  field_4142: number;
                  // 822 obf: bootstrap.btz.E._pxl
                  field_4143: number;
              }
            | {
                  // 822 obf: bootstrap.btz.C.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.C.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vfe
                      method_3761: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.C._dyh
                  field_3257: unknown;
                  // 822 obf: bootstrap.btz.C._iuv
                  field_2857: boolean;
              }
            | {
                  // 822 obf: bootstrap.btz.s.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.s.apply
                  apply(arg0: ClanSettings): void;
                  // 822 obf: bootstrap.btz.s.id
                  id: number;
                  // 822 obf: bootstrap.btz.s.value
                  value: number;
              }
            | {
                  // 822 obf: bootstrap.btz.J.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.J.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vfg
                      method_3763: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.J.id
                  id: number;
                  // 822 obf: bootstrap.btz.J.value
                  value: Int64Parts;
              }
            | {
                  // 822 obf: bootstrap.btz.K.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.K.apply
                  apply(arg0: {
                      // 822 obf: bootstrap._vfg
                      method_3763: (arg0: number, arg1: number) => void;
                  }): void;
                  // 822 obf: bootstrap.btz.K.id
                  id: number;
                  // 822 obf: bootstrap.btz.K.value
                  value: unknown;
              }
            | {
                  // 822 obf: bootstrap.btz.F.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.F.apply
                  apply(arg0: ClanSettings): void;
                  // 822 obf: bootstrap.btz.F.id
                  id: number;
                  // 822 obf: bootstrap.btz.F.value
                  value: number;
                  // 822 obf: bootstrap.btz.F._pxj
                  field_4142: number;
                  // 822 obf: bootstrap.btz.F._pxl
                  field_4143: number;
              }
            | {
                  // 822 obf: bootstrap.btz.t.decode
                  decode(arg0: Packet): void;

                  // 822 obf: bootstrap.btz.t.apply
                  apply(arg0: ClanSettings): void;
                  // 822 obf: bootstrap.btz.t._cto
                  field_48: unknown;
                  // 822 obf: bootstrap.btz.t._pxo
                  field_4144: number;
              };

        arg0.method_832();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_6769) {
                var1_2 = new ClanSettingsDeltaLInstanceImpl();
            } else if (selector === field_6767) {
                var1_2 = new ClanSettingsDeltaZInstanceImpl();
            } else if (selector === field_6779) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_6770) {
                var1_2 = new ClanSettingsDeltaXInstanceImpl();
            } else if (selector === field_6772) {
                var1_2 = new ClanSettingsDeltaUInstanceImpl();
            } else if (selector === field_6771) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_6768) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_6773) {
                var1_2 = new ClanSettingsDeltaEInstanceImpl();
            } else if (selector === field_6780) {
                var1_2 = new ClanSettingsDeltaCInstanceImpl();
            } else if (selector === field_6774) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else if (selector === field_6775) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_6776) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_6777) {
                var1_2 = new ClanSettingsDeltaFInstanceImpl();
            } else if (selector === field_6778) {
                var1_2 = new ClanSettingsDeltaTInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 822 obf: bootstrap.btz._pxs
    method_3958(arg0: ClanSettings): void {
        if (arg0.method_3418() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_3419();
    }
}
