import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 780 obf: bootstrap.pv.J

// 780 obf: bootstrap.pv.y

// 780 obf: bootstrap.pv.x

// 780 obf: bootstrap.pv.u

// 780 obf: bootstrap.pv.s

// 780 obf: bootstrap.pv.p

// 780 obf: bootstrap.pv.G

// 780 obf: bootstrap.pv.C

// 780 obf: bootstrap.pv.A

// 780 obf: bootstrap.pv.q

// 780 obf: bootstrap.pv.H

// 780 obf: bootstrap.pv.I

// 780 obf: bootstrap.pv.D

// 780 obf: bootstrap.pv.r

// 780 obf: bootstrap.pv.i
const field_6526 = 1;
// 780 obf: bootstrap.pv.o
const field_6527 = 2;
// 780 obf: bootstrap.pv.g
const field_6528 = 3;
// 780 obf: bootstrap.pv.a
const field_6529 = 4;
// 780 obf: bootstrap.pv.e
const field_6530 = 5;
// 780 obf: bootstrap.pv.c
const field_6531 = 6;
// 780 obf: bootstrap.pv.h
const field_6532 = 7;
// 780 obf: bootstrap.pv.m
const field_6533 = 8;
// 780 obf: bootstrap.pv.k
const field_6534 = 9;
// 780 obf: bootstrap.pv.n
const field_6535 = 10;
// 780 obf: bootstrap.pv.f
const field_6536 = 11;
// 780 obf: bootstrap.pv.j
const field_6537 = 12;
// 780 obf: bootstrap.pv.d
const field_6538 = 13;
// 780 obf: bootstrap.pv.b
const field_6539 = 14;

// 780 obf: bootstrap.pv
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 780 obf: bootstrap.pv.J.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.J.apply
              apply(arg0: ClanSettings): void;
              // 780 obf: bootstrap.pv.J._pin
              field_4060: string | undefined;
          }
        | {
              // 780 obf: bootstrap.pv.y.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.y.apply
              apply(arg0: {
                  // 780 obf: bootstrap._ucd
                  method_3618: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.y._pid
              field_4061: string | undefined;
          }
        | {
              // 780 obf: bootstrap.pv.x.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.x.apply
              apply(arg0: {
                  // 780 obf: bootstrap._ucd
                  method_3618: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.x._pid
              field_4061: string | undefined;
              // 780 obf: bootstrap.pv.x._pif
              field_4062: unknown;
          }
        | {
              // 780 obf: bootstrap.pv.u.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.u.apply
              apply(arg0: ClanSettings): void;
              // 780 obf: bootstrap.pv.u._iog
              field_4063: boolean;
              // 780 obf: bootstrap.pv.u._ioh
              field_4064: unknown;
              // 780 obf: bootstrap.pv.u._ioi
              field_4065: unknown;
              // 780 obf: bootstrap.pv.u._pip
              field_4066: unknown;
              // 780 obf: bootstrap.pv.u._piq
              field_4067: unknown;
          }
        | {
              // 780 obf: bootstrap.pv.s.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.s.apply
              apply(arg0: {
                  // 780 obf: bootstrap._uch
                  method_3621: (arg0: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.s._iob
              field_4068: unknown;
          }
        | {
              // 780 obf: bootstrap.pv.p.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.p.apply
              apply(arg0: {
                  // 780 obf: bootstrap._uce
                  method_3619: (arg0: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.p._iob
              field_4068: unknown;
          }
        | {
              // 780 obf: bootstrap.pv.G.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.G.apply
              apply(arg0: {
                  // 780 obf: bootstrap._ucj
                  method_3622: (arg0: number, arg1: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.G._iob
              field_4068: unknown;
              // 780 obf: bootstrap.pv.G._pih
              field_4069: unknown;
          }
        | {
              // 780 obf: bootstrap.pv.C.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.C.apply
              apply(arg0: {
                  // 780 obf: bootstrap._uck
                  method_3623: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.C._iob
              field_4068: unknown;
              // 780 obf: bootstrap.pv.C._pii
              field_4070: number;
              // 780 obf: bootstrap.pv.C._pik
              field_4071: number;
              // 780 obf: bootstrap.pv.C._pil
              field_4072: number;
          }
        | {
              // 780 obf: bootstrap.pv.A.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.A.apply
              apply(arg0: {
                  // 780 obf: bootstrap._ucm
                  method_3624: (arg0: number, arg1: boolean) => void;
              }): void;
              // 780 obf: bootstrap.pv.A._iob
              field_4068: unknown;
              // 780 obf: bootstrap.pv.A._ioe
              field_3147: boolean;
          }
        | {
              // 780 obf: bootstrap.pv.q.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.q.apply
              apply(arg0: ClanSettings): void;
              // 780 obf: bootstrap.pv.q.id
              id: number;
              // 780 obf: bootstrap.pv.q.value
              value: number;
          }
        | {
              // 780 obf: bootstrap.pv.H.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.H.apply
              apply(arg0: {
                  // 780 obf: bootstrap._ucq
                  method_3626: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 780 obf: bootstrap.pv.H.id
              id: number;
              // 780 obf: bootstrap.pv.H.value
              value: Int64Parts;
          }
        | {
              // 780 obf: bootstrap.pv.I.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.I.apply
              apply(arg0: {
                  // 780 obf: bootstrap._ucq
                  method_3626: (arg0: number, arg1: number) => void;
              }): void;
              // 780 obf: bootstrap.pv.I.id
              id: number;
              // 780 obf: bootstrap.pv.I.value
              value: unknown;
          }
        | {
              // 780 obf: bootstrap.pv.D.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.D.apply
              apply(arg0: ClanSettings): void;
              // 780 obf: bootstrap.pv.D.id
              id: number;
              // 780 obf: bootstrap.pv.D.value
              value: number;
              // 780 obf: bootstrap.pv.D._pik
              field_4071: number;
              // 780 obf: bootstrap.pv.D._pil
              field_4072: number;
          }
        | {
              // 780 obf: bootstrap.pv.r.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.pv.r.apply
              apply(arg0: ClanSettings): void;
              // 780 obf: bootstrap.pv.r._csj
              field_3536: unknown;
              // 780 obf: bootstrap.pv.r._pio
              field_4073: number;
          }
    )[];
    readonly #field_2: number;

    // 780 obf: bootstrap.pv.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaYInstanceImpl {
            // 780 obf: bootstrap.pv.y._pid
            field_4061: string | undefined;

            // 780 obf: bootstrap.pv.y.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.y.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.y.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.y.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucd
                        method_3618: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.y._pid
                    field_4061: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_4061 = arg0.method_315();
                if (this.field_4061 === '') {
                    this.field_4061 = undefined;
                }
            }

            // 780 obf: bootstrap.pv.y.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.y.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.y.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucd
                        method_3618: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.y._pid
                    field_4061: string | undefined;
                },
                arg0: {
                    // 780 obf: bootstrap._ucd
                    method_3618: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_3618(this.field_4061, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaXInstanceImpl {
            // 780 obf: bootstrap.pv.x._pid
            field_4061: string | undefined;
            // 780 obf: bootstrap.pv.x._pif
            field_4062: unknown;

            // 780 obf: bootstrap.pv.x.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.x.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.x.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.x.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucd
                        method_3618: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.x._pid
                    field_4061: string | undefined;
                    // 780 obf: bootstrap.pv.x._pif
                    field_4062: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_4061 = arg0.method_315();
                if (this.field_4061 === '') {
                    this.field_4061 = undefined;
                }
                this.field_4062 = arg0.method_69();
            }

            // 780 obf: bootstrap.pv.x.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.x.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.x.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucd
                        method_3618: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.x._pid
                    field_4061: string | undefined;
                    // 780 obf: bootstrap.pv.x._pif
                    field_4062: unknown;
                },
                arg0: {
                    // 780 obf: bootstrap._ucd
                    method_3618: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3618(this.field_4061, this.field_4062);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaPInstanceImpl {
            // 780 obf: bootstrap.pv.p._iob
            field_4068: unknown;

            // 780 obf: bootstrap.pv.p.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.p.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.p.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.p.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._uce
                        method_3619: (arg0: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.p._iob
                    field_4068: number;
                },
                arg0: Packet
            ): void {
                this.field_4068 = arg0.method_69();
            }

            // 780 obf: bootstrap.pv.p.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.p.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.p.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._uce
                        method_3619: (arg0: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.p._iob
                    field_4068: unknown;
                },
                arg0: {
                    // 780 obf: bootstrap._uce
                    method_3619: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3619(this.field_4068);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaGInstanceImpl {
            // 780 obf: bootstrap.pv.G._iob
            field_4068: unknown;
            // 780 obf: bootstrap.pv.G._pih
            field_4069: unknown;

            // 780 obf: bootstrap.pv.G.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.G.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.G.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.G.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucj
                        method_3622: (arg0: number, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.G._iob
                    field_4068: number;
                    // 780 obf: bootstrap.pv.G._pih
                    field_4069: number;
                },
                arg0: Packet
            ): void {
                this.field_4068 = arg0.method_69();
                this.field_4069 = arg0.method_70();
            }

            // 780 obf: bootstrap.pv.G.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.G.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.G.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucj
                        method_3622: (arg0: number, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.G._iob
                    field_4068: unknown;
                    // 780 obf: bootstrap.pv.G._pih
                    field_4069: unknown;
                },
                arg0: {
                    // 780 obf: bootstrap._ucj
                    method_3622: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3622(this.field_4068, this.field_4069);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaCInstanceImpl {
            // 780 obf: bootstrap.pv.C._iob
            field_4068: unknown;
            // 780 obf: bootstrap.pv.C._pii
            field_4070!: number;
            // 780 obf: bootstrap.pv.C._pik
            field_4071!: number;
            // 780 obf: bootstrap.pv.C._pil
            field_4072!: number;

            // 780 obf: bootstrap.pv.C.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.C.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.C.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.C.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._uck
                        method_3623: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.C._iob
                    field_4068: number;
                    // 780 obf: bootstrap.pv.C._pii
                    field_4070: number;
                    // 780 obf: bootstrap.pv.C._pik
                    field_4071: number;
                    // 780 obf: bootstrap.pv.C._pil
                    field_4072: number;
                },
                arg0: Packet
            ): void {
                this.field_4068 = arg0.method_69();
                this.field_4070 = arg0.g4();
                this.field_4071 = arg0.g1();
                this.field_4072 = arg0.g1();
            }

            // 780 obf: bootstrap.pv.C.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.C.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.C.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._uck
                        method_3623: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.C._iob
                    field_4068: unknown;
                    // 780 obf: bootstrap.pv.C._pii
                    field_4070: number;
                    // 780 obf: bootstrap.pv.C._pik
                    field_4071: number;
                    // 780 obf: bootstrap.pv.C._pil
                    field_4072: number;
                },
                arg0: {
                    // 780 obf: bootstrap._uck
                    method_3623: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_3623(this.field_4068, this.field_4070, this.field_4071, this.field_4072);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaAInstanceImpl {
            // 780 obf: bootstrap.pv.A._iob
            field_4068: unknown;
            // 780 obf: bootstrap.pv.A._ioe
            field_3147!: boolean;

            // 780 obf: bootstrap.pv.A.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.A.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.A.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.A.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucm
                        method_3624: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.A._iob
                    field_4068: number;
                    // 780 obf: bootstrap.pv.A._ioe
                    field_3147: boolean;
                },
                arg0: Packet
            ): void {
                this.field_4068 = arg0.method_69();
                this.field_3147 = arg0.g1() === 1;
            }

            // 780 obf: bootstrap.pv.A.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.A.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.A.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucm
                        method_3624: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.A._iob
                    field_4068: unknown;
                    // 780 obf: bootstrap.pv.A._ioe
                    field_3147: boolean;
                },
                arg0: {
                    // 780 obf: bootstrap._ucm
                    method_3624: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_3624(this.field_4068, this.field_3147);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 780 obf: bootstrap.pv.J._pin
            field_4060: string | undefined;

            // 780 obf: bootstrap.pv.J.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.J.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.J.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.J.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.J._pin
                    field_4060: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_4060 = arg0.method_315();
                if (this.field_4060 === '') {
                    this.field_4060 = undefined;
                }
            }

            // 780 obf: bootstrap.pv.J.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.J.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.J.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.J._pin
                    field_4060: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3620(this.field_4060);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 780 obf: bootstrap.pv.s._iob
            field_4068: unknown;

            // 780 obf: bootstrap.pv.s.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.s.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.s.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.s.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._uch
                        method_3621: (arg0: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.s._iob
                    field_4068: number;
                },
                arg0: Packet
            ): void {
                this.field_4068 = arg0.method_69();
            }

            // 780 obf: bootstrap.pv.s.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.s.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.s.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._uch
                        method_3621: (arg0: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.s._iob
                    field_4068: unknown;
                },
                arg0: {
                    // 780 obf: bootstrap._uch
                    method_3621: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_3621(this.field_4068);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 780 obf: bootstrap.pv.r._csj
            field_3536: unknown;
            // 780 obf: bootstrap.pv.r._pio
            field_4073!: number;

            // 780 obf: bootstrap.pv.r.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.r.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.r.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.r.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.r._csj
                    field_3536: string;
                    // 780 obf: bootstrap.pv.r._pio
                    field_4073: number;
                },
                arg0: Packet
            ): void {
                this.field_3536 = arg0.method_315();
                this.field_4073 = arg0.g4();
            }

            // 780 obf: bootstrap.pv.r.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.r.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.r.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.r._csj
                    field_3536: unknown;
                    // 780 obf: bootstrap.pv.r._pio
                    field_4073: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3625(this.field_3536, this.field_4073);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaUInstanceImpl {
            // 780 obf: bootstrap.pv.u._iog
            field_4063!: boolean;
            // 780 obf: bootstrap.pv.u._ioh
            field_4064: unknown;
            // 780 obf: bootstrap.pv.u._ioi
            field_4065: unknown;
            // 780 obf: bootstrap.pv.u._pip
            field_4066: unknown;
            // 780 obf: bootstrap.pv.u._piq
            field_4067: unknown;

            // 780 obf: bootstrap.pv.u.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.u.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.u.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.u.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.u._iog
                    field_4063: boolean;
                    // 780 obf: bootstrap.pv.u._ioh
                    field_4064: number;
                    // 780 obf: bootstrap.pv.u._ioi
                    field_4065: number;
                    // 780 obf: bootstrap.pv.u._pip
                    field_4066: number;
                    // 780 obf: bootstrap.pv.u._piq
                    field_4067: number;
                },
                arg0: Packet
            ): void {
                this.field_4063 = arg0.g1() === 1;
                this.field_4064 = arg0.method_70();
                this.field_4065 = arg0.method_70();
                this.field_4066 = arg0.method_70();
                this.field_4067 = arg0.method_70();
            }

            // 780 obf: bootstrap.pv.u.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.u.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.u.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.u._iog
                    field_4063: boolean;
                    // 780 obf: bootstrap.pv.u._ioh
                    field_4064: unknown;
                    // 780 obf: bootstrap.pv.u._ioi
                    field_4065: unknown;
                    // 780 obf: bootstrap.pv.u._pip
                    field_4066: unknown;
                    // 780 obf: bootstrap.pv.u._piq
                    field_4067: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2820(this.field_4063, this.field_4064, this.field_4065, this.field_4066, this.field_4067);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaQInstanceImpl {
            // 780 obf: bootstrap.pv.q.id
            id!: number;
            // 780 obf: bootstrap.pv.q.value
            value!: number;

            // 780 obf: bootstrap.pv.q.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.q.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.q.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.q.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.q.id
                    id: number;
                    // 780 obf: bootstrap.pv.q.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 780 obf: bootstrap.pv.q.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.q.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.q.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.q.id
                    id: number;
                    // 780 obf: bootstrap.pv.q.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3626(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaDInstanceImpl {
            // 780 obf: bootstrap.pv.D.id
            id!: number;
            // 780 obf: bootstrap.pv.D.value
            value!: number;
            // 780 obf: bootstrap.pv.D._pik
            field_4071!: number;
            // 780 obf: bootstrap.pv.D._pil
            field_4072!: number;

            // 780 obf: bootstrap.pv.D.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.D.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.D.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.D.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.D.id
                    id: number;
                    // 780 obf: bootstrap.pv.D.value
                    value: number;
                    // 780 obf: bootstrap.pv.D._pik
                    field_4071: number;
                    // 780 obf: bootstrap.pv.D._pil
                    field_4072: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_4071 = arg0.g1();
                this.field_4072 = arg0.g1();
            }

            // 780 obf: bootstrap.pv.D.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.D.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.D.apply
                    apply(arg0: ClanSettings): void;
                    // 780 obf: bootstrap.pv.D.id
                    id: number;
                    // 780 obf: bootstrap.pv.D.value
                    value: number;
                    // 780 obf: bootstrap.pv.D._pik
                    field_4071: number;
                    // 780 obf: bootstrap.pv.D._pil
                    field_4072: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_3627(this.id, this.value, this.field_4071, this.field_4072);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaHInstanceImpl {
            // 780 obf: bootstrap.pv.H.id
            id!: number;
            // 780 obf: bootstrap.pv.H.value
            value!: Int64Parts;

            // 780 obf: bootstrap.pv.H.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.H.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.H.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.H.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucq
                        method_3626: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.H.id
                    id: number;
                    // 780 obf: bootstrap.pv.H.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_305();
            }

            // 780 obf: bootstrap.pv.H.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.H.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.H.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucq
                        method_3626: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.H.id
                    id: number;
                    // 780 obf: bootstrap.pv.H.value
                    value: Int64Parts;
                },
                arg0: {
                    // 780 obf: bootstrap._ucq
                    method_3626: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_3626(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 780 obf: bootstrap.pv.I.id
            id!: number;
            // 780 obf: bootstrap.pv.I.value
            value: unknown;

            // 780 obf: bootstrap.pv.I.<init>
            constructor() {}

            // 780 obf: bootstrap.pv.I.decode
            decode(
                this: {
                    // 780 obf: bootstrap.pv.I.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.I.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucq
                        method_3626: (arg0: number, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.I.id
                    id: number;
                    // 780 obf: bootstrap.pv.I.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_315();
            }

            // 780 obf: bootstrap.pv.I.apply
            apply(
                this: {
                    // 780 obf: bootstrap.pv.I.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.pv.I.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._ucq
                        method_3626: (arg0: number, arg1: number) => void;
                    }): void;
                    // 780 obf: bootstrap.pv.I.id
                    id: number;
                    // 780 obf: bootstrap.pv.I.value
                    value: unknown;
                },
                arg0: {
                    // 780 obf: bootstrap._ucq
                    method_3626: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_3626(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1314 ');
        }

        let var1_2:
            | {
                  // 780 obf: bootstrap.pv.J.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.J.apply
                  apply(arg0: ClanSettings): void;
                  // 780 obf: bootstrap.pv.J._pin
                  field_4060: string | undefined;
              }
            | {
                  // 780 obf: bootstrap.pv.y.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.y.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._ucd
                      method_3618: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.y._pid
                  field_4061: string | undefined;
              }
            | {
                  // 780 obf: bootstrap.pv.x.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.x.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._ucd
                      method_3618: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.x._pid
                  field_4061: string | undefined;
                  // 780 obf: bootstrap.pv.x._pif
                  field_4062: unknown;
              }
            | {
                  // 780 obf: bootstrap.pv.u.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.u.apply
                  apply(arg0: ClanSettings): void;
                  // 780 obf: bootstrap.pv.u._iog
                  field_4063: boolean;
                  // 780 obf: bootstrap.pv.u._ioh
                  field_4064: unknown;
                  // 780 obf: bootstrap.pv.u._ioi
                  field_4065: unknown;
                  // 780 obf: bootstrap.pv.u._pip
                  field_4066: unknown;
                  // 780 obf: bootstrap.pv.u._piq
                  field_4067: unknown;
              }
            | {
                  // 780 obf: bootstrap.pv.s.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.s.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._uch
                      method_3621: (arg0: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.s._iob
                  field_4068: unknown;
              }
            | {
                  // 780 obf: bootstrap.pv.p.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.p.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._uce
                      method_3619: (arg0: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.p._iob
                  field_4068: unknown;
              }
            | {
                  // 780 obf: bootstrap.pv.G.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.G.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._ucj
                      method_3622: (arg0: number, arg1: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.G._iob
                  field_4068: unknown;
                  // 780 obf: bootstrap.pv.G._pih
                  field_4069: unknown;
              }
            | {
                  // 780 obf: bootstrap.pv.C.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.C.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._uck
                      method_3623: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.C._iob
                  field_4068: unknown;
                  // 780 obf: bootstrap.pv.C._pii
                  field_4070: number;
                  // 780 obf: bootstrap.pv.C._pik
                  field_4071: number;
                  // 780 obf: bootstrap.pv.C._pil
                  field_4072: number;
              }
            | {
                  // 780 obf: bootstrap.pv.A.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.A.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._ucm
                      method_3624: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.A._iob
                  field_4068: unknown;
                  // 780 obf: bootstrap.pv.A._ioe
                  field_3147: boolean;
              }
            | {
                  // 780 obf: bootstrap.pv.q.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.q.apply
                  apply(arg0: ClanSettings): void;
                  // 780 obf: bootstrap.pv.q.id
                  id: number;
                  // 780 obf: bootstrap.pv.q.value
                  value: number;
              }
            | {
                  // 780 obf: bootstrap.pv.H.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.H.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._ucq
                      method_3626: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.H.id
                  id: number;
                  // 780 obf: bootstrap.pv.H.value
                  value: Int64Parts;
              }
            | {
                  // 780 obf: bootstrap.pv.I.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.I.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._ucq
                      method_3626: (arg0: number, arg1: number) => void;
                  }): void;
                  // 780 obf: bootstrap.pv.I.id
                  id: number;
                  // 780 obf: bootstrap.pv.I.value
                  value: unknown;
              }
            | {
                  // 780 obf: bootstrap.pv.D.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.D.apply
                  apply(arg0: ClanSettings): void;
                  // 780 obf: bootstrap.pv.D.id
                  id: number;
                  // 780 obf: bootstrap.pv.D.value
                  value: number;
                  // 780 obf: bootstrap.pv.D._pik
                  field_4071: number;
                  // 780 obf: bootstrap.pv.D._pil
                  field_4072: number;
              }
            | {
                  // 780 obf: bootstrap.pv.r.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.pv.r.apply
                  apply(arg0: ClanSettings): void;
                  // 780 obf: bootstrap.pv.r._csj
                  field_3536: unknown;
                  // 780 obf: bootstrap.pv.r._pio
                  field_4073: number;
              };

        arg0.method_305();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_6528) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_6526) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_6538) {
                var1_2 = new ClanSettingsDeltaXInstanceImpl();
            } else if (selector === field_6529) {
                var1_2 = new ClanSettingsDeltaUInstanceImpl();
            } else if (selector === field_6531) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else if (selector === field_6530) {
                var1_2 = new ClanSettingsDeltaPInstanceImpl();
            } else if (selector === field_6527) {
                var1_2 = new ClanSettingsDeltaGInstanceImpl();
            } else if (selector === field_6532) {
                var1_2 = new ClanSettingsDeltaCInstanceImpl();
            } else if (selector === field_6539) {
                var1_2 = new ClanSettingsDeltaAInstanceImpl();
            } else if (selector === field_6533) {
                var1_2 = new ClanSettingsDeltaQInstanceImpl();
            } else if (selector === field_6534) {
                var1_2 = new ClanSettingsDeltaHInstanceImpl();
            } else if (selector === field_6535) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_6536) {
                var1_2 = new ClanSettingsDeltaDInstanceImpl();
            } else if (selector === field_6537) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 780 obf: bootstrap.pv._pir
    method_3804(arg0: ClanSettings): void {
        if (arg0.method_2811() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_2812();
    }
}
