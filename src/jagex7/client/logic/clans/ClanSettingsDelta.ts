import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 855 obf: bootstrap.bfd.L

// 855 obf: bootstrap.bfd.z

// 855 obf: bootstrap.bfd.y

// 855 obf: bootstrap.bfd.x

// 855 obf: bootstrap.bfd.u

// 855 obf: bootstrap.bfd.r

// 855 obf: bootstrap.bfd.H

// 855 obf: bootstrap.bfd.D

// 855 obf: bootstrap.bfd.B

// 855 obf: bootstrap.bfd.s

// 855 obf: bootstrap.bfd.I

// 855 obf: bootstrap.bfd.K

// 855 obf: bootstrap.bfd.E

// 855 obf: bootstrap.bfd.t

// 855 obf: bootstrap.bfd.j
const field_6205 = 1;
// 855 obf: bootstrap.bfd.q
const field_6206 = 2;
// 855 obf: bootstrap.bfd.h
const field_6207 = 3;
// 855 obf: bootstrap.bfd.a
const field_6208 = 4;
// 855 obf: bootstrap.bfd.e
const field_6209 = 5;
// 855 obf: bootstrap.bfd.c
const field_6210 = 6;
// 855 obf: bootstrap.bfd.i
const field_6211 = 7;
// 855 obf: bootstrap.bfd.n
const field_6212 = 8;
// 855 obf: bootstrap.bfd.m
const field_6213 = 9;
// 855 obf: bootstrap.bfd.o
const field_6214 = 10;
// 855 obf: bootstrap.bfd.g
const field_6215 = 11;
// 855 obf: bootstrap.bfd.k
const field_6216 = 12;
// 855 obf: bootstrap.bfd.d
const field_6217 = 13;
// 855 obf: bootstrap.bfd.b
const field_6218 = 14;

// 855 obf: bootstrap.bfd
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 855 obf: bootstrap.bfd.L.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.L.apply
              apply(arg0: ClanSettings): void;
              // 855 obf: bootstrap.bfd.L._qhb
              field_3594: string | undefined;
          }
        | {
              // 855 obf: bootstrap.bfd.z.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.z.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrg
                  method_3474: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.z._qgt
              field_3595: string | undefined;
          }
        | {
              // 855 obf: bootstrap.bfd.y.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.y.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrg
                  method_3474: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.y._qgt
              field_3595: string | undefined;
              // 855 obf: bootstrap.bfd.y._qgu
              field_3596: unknown;
          }
        | {
              // 855 obf: bootstrap.bfd.x.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.x.apply
              apply(arg0: ClanSettings): void;
              // 855 obf: bootstrap.bfd.x._iyl
              field_3590: boolean;
              // 855 obf: bootstrap.bfd.x._iyn
              field_3591: unknown;
              // 855 obf: bootstrap.bfd.x._iyp
              field_3592: unknown;
              // 855 obf: bootstrap.bfd.x._qhf
              field_3597: unknown;
              // 855 obf: bootstrap.bfd.x._qhg
              field_3598: unknown;
          }
        | {
              // 855 obf: bootstrap.bfd.u.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.u.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrj
                  method_3477: (arg0: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.u._dve
              field_3588: unknown;
          }
        | {
              // 855 obf: bootstrap.bfd.r.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.r.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrh
                  method_3475: (arg0: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.r._dve
              field_3588: unknown;
          }
        | {
              // 855 obf: bootstrap.bfd.H.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.H.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrl
                  method_3478: (arg0: number, arg1: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.H._dve
              field_3588: unknown;
              // 855 obf: bootstrap.bfd.H._qgv
              field_3599: unknown;
          }
        | {
              // 855 obf: bootstrap.bfd.D.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.D.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrn
                  method_3479: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.D._dve
              field_3588: unknown;
              // 855 obf: bootstrap.bfd.D._qgw
              field_3600: number;
              // 855 obf: bootstrap.bfd.D._qgy
              field_3601: number;
              // 855 obf: bootstrap.bfd.D._qgz
              field_3602: number;
          }
        | {
              // 855 obf: bootstrap.bfd.B.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.B.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vro
                  method_3480: (arg0: number, arg1: boolean) => void;
              }): void;
              // 855 obf: bootstrap.bfd.B._dve
              field_3588: unknown;
              // 855 obf: bootstrap.bfd.B._iyk
              field_3593: boolean;
          }
        | {
              // 855 obf: bootstrap.bfd.s.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.s.apply
              apply(arg0: ClanSettings): void;
              // 855 obf: bootstrap.bfd.s.id
              id: number;
              // 855 obf: bootstrap.bfd.s.value
              value: number;
          }
        | {
              // 855 obf: bootstrap.bfd.I.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.I.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrq
                  method_3483: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 855 obf: bootstrap.bfd.I.id
              id: number;
              // 855 obf: bootstrap.bfd.I.value
              value: Int64Parts;
          }
        | {
              // 855 obf: bootstrap.bfd.K.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.K.apply
              apply(arg0: {
                  // 855 obf: bootstrap._vrq
                  method_3483: (arg0: number, arg1: number) => void;
              }): void;
              // 855 obf: bootstrap.bfd.K.id
              id: number;
              // 855 obf: bootstrap.bfd.K.value
              value: unknown;
          }
        | {
              // 855 obf: bootstrap.bfd.E.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.E.apply
              apply(arg0: ClanSettings): void;
              // 855 obf: bootstrap.bfd.E.id
              id: number;
              // 855 obf: bootstrap.bfd.E.value
              value: number;
              // 855 obf: bootstrap.bfd.E._qgy
              field_3601: number;
              // 855 obf: bootstrap.bfd.E._qgz
              field_3602: number;
          }
        | {
              // 855 obf: bootstrap.bfd.t.decode
              decode(arg0: Packet): void;

              // 855 obf: bootstrap.bfd.t.apply
              apply(arg0: ClanSettings): void;
              // 855 obf: bootstrap.bfd.t._ctj
              field_2695: unknown;
              // 855 obf: bootstrap.bfd.t._qhd
              field_3603: number;
          }
    )[];
    readonly #field_2: number;

    // 855 obf: bootstrap.bfd.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaZInstanceImpl {
            // 855 obf: bootstrap.bfd.z._qgt
            field_3595: string | undefined;

            // 855 obf: bootstrap.bfd.z.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.z.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.z.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.z.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrg
                        method_3474: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.z._qgt
                    field_3595: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3595 = arg0.method_661();
                if (this.field_3595 === '') {
                    this.field_3595 = undefined;
                }
            }

            // 855 obf: bootstrap.bfd.z.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.z.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.z.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrg
                        method_3474: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.z._qgt
                    field_3595: string | undefined;
                },
                arg0: {
                    // 855 obf: bootstrap._vrg
                    method_3474: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_3474(this.field_3595, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaYInstanceImpl {
            // 855 obf: bootstrap.bfd.y._qgt
            field_3595: string | undefined;
            // 855 obf: bootstrap.bfd.y._qgu
            field_3596: unknown;

            // 855 obf: bootstrap.bfd.y.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.y.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.y.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.y.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrg
                        method_3474: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.y._qgt
                    field_3595: string | undefined;
                    // 855 obf: bootstrap.bfd.y._qgu
                    field_3596: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3595 = arg0.method_661();
                if (this.field_3595 === '') {
                    this.field_3595 = undefined;
                }
                this.field_3596 = arg0.method_142();
            }

            // 855 obf: bootstrap.bfd.y.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.y.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.y.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrg
                        method_3474: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.y._qgt
                    field_3595: string | undefined;
                    // 855 obf: bootstrap.bfd.y._qgu
                    field_3596: unknown;
                },
                arg0: {
                    // 855 obf: bootstrap._vrg
                    method_3474: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3474(this.field_3595, this.field_3596);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 855 obf: bootstrap.bfd.r._dve
            field_3588: unknown;

            // 855 obf: bootstrap.bfd.r.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.r.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.r.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.r.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrh
                        method_3475: (arg0: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.r._dve
                    field_3588: number;
                },
                arg0: Packet
            ): void {
                this.field_3588 = arg0.method_142();
            }

            // 855 obf: bootstrap.bfd.r.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.r.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.r.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrh
                        method_3475: (arg0: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.r._dve
                    field_3588: unknown;
                },
                arg0: {
                    // 855 obf: bootstrap._vrh
                    method_3475: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3475(this.field_3588);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaHInstanceImpl {
            // 855 obf: bootstrap.bfd.H._dve
            field_3588: unknown;
            // 855 obf: bootstrap.bfd.H._qgv
            field_3599: unknown;

            // 855 obf: bootstrap.bfd.H.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.H.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.H.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.H.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrl
                        method_3478: (arg0: number, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.H._dve
                    field_3588: number;
                    // 855 obf: bootstrap.bfd.H._qgv
                    field_3599: number;
                },
                arg0: Packet
            ): void {
                this.field_3588 = arg0.method_142();
                this.field_3599 = arg0.method_145();
            }

            // 855 obf: bootstrap.bfd.H.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.H.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.H.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrl
                        method_3478: (arg0: number, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.H._dve
                    field_3588: unknown;
                    // 855 obf: bootstrap.bfd.H._qgv
                    field_3599: unknown;
                },
                arg0: {
                    // 855 obf: bootstrap._vrl
                    method_3478: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3478(this.field_3588, this.field_3599);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaDInstanceImpl {
            // 855 obf: bootstrap.bfd.D._dve
            field_3588: unknown;
            // 855 obf: bootstrap.bfd.D._qgw
            field_3600!: number;
            // 855 obf: bootstrap.bfd.D._qgy
            field_3601!: number;
            // 855 obf: bootstrap.bfd.D._qgz
            field_3602!: number;

            // 855 obf: bootstrap.bfd.D.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.D.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.D.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.D.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrn
                        method_3479: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.D._dve
                    field_3588: number;
                    // 855 obf: bootstrap.bfd.D._qgw
                    field_3600: number;
                    // 855 obf: bootstrap.bfd.D._qgy
                    field_3601: number;
                    // 855 obf: bootstrap.bfd.D._qgz
                    field_3602: number;
                },
                arg0: Packet
            ): void {
                this.field_3588 = arg0.method_142();
                this.field_3600 = arg0.g4();
                this.field_3601 = arg0.g1();
                this.field_3602 = arg0.g1();
            }

            // 855 obf: bootstrap.bfd.D.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.D.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.D.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrn
                        method_3479: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.D._dve
                    field_3588: unknown;
                    // 855 obf: bootstrap.bfd.D._qgw
                    field_3600: number;
                    // 855 obf: bootstrap.bfd.D._qgy
                    field_3601: number;
                    // 855 obf: bootstrap.bfd.D._qgz
                    field_3602: number;
                },
                arg0: {
                    // 855 obf: bootstrap._vrn
                    method_3479: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_3479(this.field_3588, this.field_3600, this.field_3601, this.field_3602);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaBInstanceImpl {
            // 855 obf: bootstrap.bfd.B._dve
            field_3588: unknown;
            // 855 obf: bootstrap.bfd.B._iyk
            field_3593!: boolean;

            // 855 obf: bootstrap.bfd.B.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.B.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.B.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.B.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vro
                        method_3480: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.B._dve
                    field_3588: number;
                    // 855 obf: bootstrap.bfd.B._iyk
                    field_3593: boolean;
                },
                arg0: Packet
            ): void {
                this.field_3588 = arg0.method_142();
                this.field_3593 = arg0.g1() === 1;
            }

            // 855 obf: bootstrap.bfd.B.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.B.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.B.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vro
                        method_3480: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.B._dve
                    field_3588: unknown;
                    // 855 obf: bootstrap.bfd.B._iyk
                    field_3593: boolean;
                },
                arg0: {
                    // 855 obf: bootstrap._vro
                    method_3480: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_3480(this.field_3588, this.field_3593);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaLInstanceImpl {
            // 855 obf: bootstrap.bfd.L._qhb
            field_3594: string | undefined;

            // 855 obf: bootstrap.bfd.L.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.L.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.L.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.L.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.L._qhb
                    field_3594: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3594 = arg0.method_661();
                if (this.field_3594 === '') {
                    this.field_3594 = undefined;
                }
            }

            // 855 obf: bootstrap.bfd.L.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.L.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.L.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.L._qhb
                    field_3594: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3476(this.field_3594);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaUInstanceImpl {
            // 855 obf: bootstrap.bfd.u._dve
            field_3588: unknown;

            // 855 obf: bootstrap.bfd.u.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.u.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.u.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.u.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrj
                        method_3477: (arg0: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.u._dve
                    field_3588: number;
                },
                arg0: Packet
            ): void {
                this.field_3588 = arg0.method_142();
            }

            // 855 obf: bootstrap.bfd.u.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.u.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.u.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrj
                        method_3477: (arg0: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.u._dve
                    field_3588: unknown;
                },
                arg0: {
                    // 855 obf: bootstrap._vrj
                    method_3477: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3477(this.field_3588);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaTInstanceImpl {
            // 855 obf: bootstrap.bfd.t._ctj
            field_2695: unknown;
            // 855 obf: bootstrap.bfd.t._qhd
            field_3603!: number;

            // 855 obf: bootstrap.bfd.t.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.t.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.t.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.t.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.t._ctj
                    field_2695: string;
                    // 855 obf: bootstrap.bfd.t._qhd
                    field_3603: number;
                },
                arg0: Packet
            ): void {
                this.field_2695 = arg0.method_661();
                this.field_3603 = arg0.g4();
            }

            // 855 obf: bootstrap.bfd.t.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.t.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.t.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.t._ctj
                    field_2695: unknown;
                    // 855 obf: bootstrap.bfd.t._qhd
                    field_3603: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3481(this.field_2695, this.field_3603);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaXInstanceImpl {
            // 855 obf: bootstrap.bfd.x._iyl
            field_3590!: boolean;
            // 855 obf: bootstrap.bfd.x._iyn
            field_3591: unknown;
            // 855 obf: bootstrap.bfd.x._iyp
            field_3592: unknown;
            // 855 obf: bootstrap.bfd.x._qhf
            field_3597: unknown;
            // 855 obf: bootstrap.bfd.x._qhg
            field_3598: unknown;

            // 855 obf: bootstrap.bfd.x.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.x.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.x.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.x.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.x._iyl
                    field_3590: boolean;
                    // 855 obf: bootstrap.bfd.x._iyn
                    field_3591: number;
                    // 855 obf: bootstrap.bfd.x._iyp
                    field_3592: number;
                    // 855 obf: bootstrap.bfd.x._qhf
                    field_3597: number;
                    // 855 obf: bootstrap.bfd.x._qhg
                    field_3598: number;
                },
                arg0: Packet
            ): void {
                this.field_3590 = arg0.g1() === 1;
                this.field_3591 = arg0.method_145();
                this.field_3592 = arg0.method_145();
                this.field_3597 = arg0.method_145();
                this.field_3598 = arg0.method_145();
            }

            // 855 obf: bootstrap.bfd.x.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.x.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.x.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.x._iyl
                    field_3590: boolean;
                    // 855 obf: bootstrap.bfd.x._iyn
                    field_3591: unknown;
                    // 855 obf: bootstrap.bfd.x._iyp
                    field_3592: unknown;
                    // 855 obf: bootstrap.bfd.x._qhf
                    field_3597: unknown;
                    // 855 obf: bootstrap.bfd.x._qhg
                    field_3598: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3482(this.field_3590, this.field_3591, this.field_3592, this.field_3597, this.field_3598);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 855 obf: bootstrap.bfd.s.id
            id!: number;
            // 855 obf: bootstrap.bfd.s.value
            value!: number;

            // 855 obf: bootstrap.bfd.s.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.s.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.s.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.s.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.s.id
                    id: number;
                    // 855 obf: bootstrap.bfd.s.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 855 obf: bootstrap.bfd.s.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.s.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.s.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.s.id
                    id: number;
                    // 855 obf: bootstrap.bfd.s.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3483(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaEInstanceImpl {
            // 855 obf: bootstrap.bfd.E.id
            id!: number;
            // 855 obf: bootstrap.bfd.E.value
            value!: number;
            // 855 obf: bootstrap.bfd.E._qgy
            field_3601!: number;
            // 855 obf: bootstrap.bfd.E._qgz
            field_3602!: number;

            // 855 obf: bootstrap.bfd.E.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.E.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.E.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.E.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.E.id
                    id: number;
                    // 855 obf: bootstrap.bfd.E.value
                    value: number;
                    // 855 obf: bootstrap.bfd.E._qgy
                    field_3601: number;
                    // 855 obf: bootstrap.bfd.E._qgz
                    field_3602: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_3601 = arg0.g1();
                this.field_3602 = arg0.g1();
            }

            // 855 obf: bootstrap.bfd.E.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.E.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.E.apply
                    apply(arg0: ClanSettings): void;
                    // 855 obf: bootstrap.bfd.E.id
                    id: number;
                    // 855 obf: bootstrap.bfd.E.value
                    value: number;
                    // 855 obf: bootstrap.bfd.E._qgy
                    field_3601: number;
                    // 855 obf: bootstrap.bfd.E._qgz
                    field_3602: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3484(this.id, this.value, this.field_3601, this.field_3602);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 855 obf: bootstrap.bfd.I.id
            id!: number;
            // 855 obf: bootstrap.bfd.I.value
            value!: Int64Parts;

            // 855 obf: bootstrap.bfd.I.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.I.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.I.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.I.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrq
                        method_3483: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.I.id
                    id: number;
                    // 855 obf: bootstrap.bfd.I.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_651();
            }

            // 855 obf: bootstrap.bfd.I.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.I.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.I.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrq
                        method_3483: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.I.id
                    id: number;
                    // 855 obf: bootstrap.bfd.I.value
                    value: Int64Parts;
                },
                arg0: {
                    // 855 obf: bootstrap._vrq
                    method_3483: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_3483(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 855 obf: bootstrap.bfd.K.id
            id!: number;
            // 855 obf: bootstrap.bfd.K.value
            value: unknown;

            // 855 obf: bootstrap.bfd.K.<init>
            constructor() {}

            // 855 obf: bootstrap.bfd.K.decode
            decode(
                this: {
                    // 855 obf: bootstrap.bfd.K.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.K.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrq
                        method_3483: (arg0: number, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.K.id
                    id: number;
                    // 855 obf: bootstrap.bfd.K.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_661();
            }

            // 855 obf: bootstrap.bfd.K.apply
            apply(
                this: {
                    // 855 obf: bootstrap.bfd.K.decode
                    decode(arg0: Packet): void;

                    // 855 obf: bootstrap.bfd.K.apply
                    apply(arg0: {
                        // 855 obf: bootstrap._vrq
                        method_3483: (arg0: number, arg1: number) => void;
                    }): void;
                    // 855 obf: bootstrap.bfd.K.id
                    id: number;
                    // 855 obf: bootstrap.bfd.K.value
                    value: unknown;
                },
                arg0: {
                    // 855 obf: bootstrap._vrq
                    method_3483: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3483(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1507 ');
        }

        let var1_2:
            | {
                  // 855 obf: bootstrap.bfd.L.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.L.apply
                  apply(arg0: ClanSettings): void;
                  // 855 obf: bootstrap.bfd.L._qhb
                  field_3594: string | undefined;
              }
            | {
                  // 855 obf: bootstrap.bfd.z.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.z.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrg
                      method_3474: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.z._qgt
                  field_3595: string | undefined;
              }
            | {
                  // 855 obf: bootstrap.bfd.y.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.y.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrg
                      method_3474: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.y._qgt
                  field_3595: string | undefined;
                  // 855 obf: bootstrap.bfd.y._qgu
                  field_3596: unknown;
              }
            | {
                  // 855 obf: bootstrap.bfd.x.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.x.apply
                  apply(arg0: ClanSettings): void;
                  // 855 obf: bootstrap.bfd.x._iyl
                  field_3590: boolean;
                  // 855 obf: bootstrap.bfd.x._iyn
                  field_3591: unknown;
                  // 855 obf: bootstrap.bfd.x._iyp
                  field_3592: unknown;
                  // 855 obf: bootstrap.bfd.x._qhf
                  field_3597: unknown;
                  // 855 obf: bootstrap.bfd.x._qhg
                  field_3598: unknown;
              }
            | {
                  // 855 obf: bootstrap.bfd.u.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.u.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrj
                      method_3477: (arg0: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.u._dve
                  field_3588: unknown;
              }
            | {
                  // 855 obf: bootstrap.bfd.r.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.r.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrh
                      method_3475: (arg0: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.r._dve
                  field_3588: unknown;
              }
            | {
                  // 855 obf: bootstrap.bfd.H.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.H.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrl
                      method_3478: (arg0: number, arg1: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.H._dve
                  field_3588: unknown;
                  // 855 obf: bootstrap.bfd.H._qgv
                  field_3599: unknown;
              }
            | {
                  // 855 obf: bootstrap.bfd.D.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.D.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrn
                      method_3479: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.D._dve
                  field_3588: unknown;
                  // 855 obf: bootstrap.bfd.D._qgw
                  field_3600: number;
                  // 855 obf: bootstrap.bfd.D._qgy
                  field_3601: number;
                  // 855 obf: bootstrap.bfd.D._qgz
                  field_3602: number;
              }
            | {
                  // 855 obf: bootstrap.bfd.B.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.B.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vro
                      method_3480: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.B._dve
                  field_3588: unknown;
                  // 855 obf: bootstrap.bfd.B._iyk
                  field_3593: boolean;
              }
            | {
                  // 855 obf: bootstrap.bfd.s.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.s.apply
                  apply(arg0: ClanSettings): void;
                  // 855 obf: bootstrap.bfd.s.id
                  id: number;
                  // 855 obf: bootstrap.bfd.s.value
                  value: number;
              }
            | {
                  // 855 obf: bootstrap.bfd.I.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.I.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrq
                      method_3483: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.I.id
                  id: number;
                  // 855 obf: bootstrap.bfd.I.value
                  value: Int64Parts;
              }
            | {
                  // 855 obf: bootstrap.bfd.K.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.K.apply
                  apply(arg0: {
                      // 855 obf: bootstrap._vrq
                      method_3483: (arg0: number, arg1: number) => void;
                  }): void;
                  // 855 obf: bootstrap.bfd.K.id
                  id: number;
                  // 855 obf: bootstrap.bfd.K.value
                  value: unknown;
              }
            | {
                  // 855 obf: bootstrap.bfd.E.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.E.apply
                  apply(arg0: ClanSettings): void;
                  // 855 obf: bootstrap.bfd.E.id
                  id: number;
                  // 855 obf: bootstrap.bfd.E.value
                  value: number;
                  // 855 obf: bootstrap.bfd.E._qgy
                  field_3601: number;
                  // 855 obf: bootstrap.bfd.E._qgz
                  field_3602: number;
              }
            | {
                  // 855 obf: bootstrap.bfd.t.decode
                  decode(arg0: Packet): void;

                  // 855 obf: bootstrap.bfd.t.apply
                  apply(arg0: ClanSettings): void;
                  // 855 obf: bootstrap.bfd.t._ctj
                  field_2695: unknown;
                  // 855 obf: bootstrap.bfd.t._qhd
                  field_3603: number;
              };

        arg0.method_651();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_6207) {
                var1_2 = new ClanSettingsDeltaLInstanceImpl();
            } else if (selector === field_6205) {
                var1_2 = new ClanSettingsDeltaZInstanceImpl();
            } else if (selector === field_6217) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_6208) {
                var1_2 = new ClanSettingsDeltaXInstanceImpl();
            } else if (selector === field_6210) {
                var1_2 = new ClanSettingsDeltaUInstanceImpl();
            } else if (selector === field_6209) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_6206) {
                var1_2 = new ClanSettingsDeltaHInstanceImpl();
            } else if (selector === field_6211) {
                var1_2 = new ClanSettingsDeltaDInstanceImpl();
            } else if (selector === field_6218) {
                var1_2 = new ClanSettingsDeltaBInstanceImpl();
            } else if (selector === field_6212) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else if (selector === field_6213) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_6214) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_6215) {
                var1_2 = new ClanSettingsDeltaEInstanceImpl();
            } else if (selector === field_6216) {
                var1_2 = new ClanSettingsDeltaTInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 855 obf: bootstrap.bfd._qhh
    method_3509(arg0: ClanSettings): void {
        if (arg0.method_3453() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_3454();
    }
}
