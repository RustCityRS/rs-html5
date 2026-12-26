import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 789 obf: bootstrap.bgw.K

// 789 obf: bootstrap.bgw.y

// 789 obf: bootstrap.bgw.x

// 789 obf: bootstrap.bgw.v

// 789 obf: bootstrap.bgw.t

// 789 obf: bootstrap.bgw.q

// 789 obf: bootstrap.bgw.G

// 789 obf: bootstrap.bgw.C

// 789 obf: bootstrap.bgw.A

// 789 obf: bootstrap.bgw.r

// 789 obf: bootstrap.bgw.H

// 789 obf: bootstrap.bgw.J

// 789 obf: bootstrap.bgw.D

// 789 obf: bootstrap.bgw.s

// 789 obf: bootstrap.bgw.i
const field_5593 = 1;
// 789 obf: bootstrap.bgw.o
const field_5594 = 2;
// 789 obf: bootstrap.bgw.g
const field_5595 = 3;
// 789 obf: bootstrap.bgw.a
const field_5596 = 4;
// 789 obf: bootstrap.bgw.e
const field_5597 = 5;
// 789 obf: bootstrap.bgw.c
const field_5598 = 6;
// 789 obf: bootstrap.bgw.h
const field_5599 = 7;
// 789 obf: bootstrap.bgw.m
const field_5600 = 8;
// 789 obf: bootstrap.bgw.k
const field_5601 = 9;
// 789 obf: bootstrap.bgw.n
const field_5602 = 10;
// 789 obf: bootstrap.bgw.f
const field_5603 = 11;
// 789 obf: bootstrap.bgw.j
const field_5604 = 12;
// 789 obf: bootstrap.bgw.d
const field_5605 = 13;
// 789 obf: bootstrap.bgw.b
const field_5606 = 14;

// 789 obf: bootstrap.bgw
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 789 obf: bootstrap.bgw.K.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.K.apply
              apply(arg0: ClanSettings): void;
              // 789 obf: bootstrap.bgw.K._ppm
              field_2749: string | undefined;
          }
        | {
              // 789 obf: bootstrap.bgw.y.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.y.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upd
                  method_2349: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.y._ppd
              field_2750: string | undefined;
          }
        | {
              // 789 obf: bootstrap.bgw.x.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.x.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upd
                  method_2349: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.x._ppd
              field_2750: string | undefined;
              // 789 obf: bootstrap.bgw.x._ppe
              field_2751: unknown;
          }
        | {
              // 789 obf: bootstrap.bgw.v.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.v.apply
              apply(arg0: ClanSettings): void;
              // 789 obf: bootstrap.bgw.v._ipu
              field_2732: boolean;
              // 789 obf: bootstrap.bgw.v._ipw
              field_2733: unknown;
              // 789 obf: bootstrap.bgw.v._ipy
              field_2734: unknown;
              // 789 obf: bootstrap.bgw.v._ppp
              field_2752: unknown;
              // 789 obf: bootstrap.bgw.v._ppq
              field_2753: unknown;
          }
        | {
              // 789 obf: bootstrap.bgw.t.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.t.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upi
                  method_2352: (arg0: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.t._ipq
              field_2729: unknown;
          }
        | {
              // 789 obf: bootstrap.bgw.q.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.q.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upf
                  method_2350: (arg0: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.q._ipq
              field_2729: unknown;
          }
        | {
              // 789 obf: bootstrap.bgw.G.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.G.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upk
                  method_2353: (arg0: number, arg1: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.G._ipq
              field_2729: unknown;
              // 789 obf: bootstrap.bgw.G._ppg
              field_2754: unknown;
          }
        | {
              // 789 obf: bootstrap.bgw.C.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.C.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upl
                  method_2354: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.C._ipq
              field_2729: unknown;
              // 789 obf: bootstrap.bgw.C._pph
              field_2755: number;
              // 789 obf: bootstrap.bgw.C._ppj
              field_2756: number;
              // 789 obf: bootstrap.bgw.C._ppk
              field_2757: number;
          }
        | {
              // 789 obf: bootstrap.bgw.A.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.A.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upm
                  method_2355: (arg0: number, arg1: boolean) => void;
              }): void;
              // 789 obf: bootstrap.bgw.A._ipq
              field_2729: unknown;
              // 789 obf: bootstrap.bgw.A._ipt
              field_2735: boolean;
          }
        | {
              // 789 obf: bootstrap.bgw.r.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.r.apply
              apply(arg0: ClanSettings): void;
              // 789 obf: bootstrap.bgw.r.id
              id: number;
              // 789 obf: bootstrap.bgw.r.value
              value: number;
          }
        | {
              // 789 obf: bootstrap.bgw.H.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.H.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upp
                  method_2357: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 789 obf: bootstrap.bgw.H.id
              id: number;
              // 789 obf: bootstrap.bgw.H.value
              value: Int64Parts;
          }
        | {
              // 789 obf: bootstrap.bgw.J.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.J.apply
              apply(arg0: {
                  // 789 obf: bootstrap._upp
                  method_2357: (arg0: number, arg1: number) => void;
              }): void;
              // 789 obf: bootstrap.bgw.J.id
              id: number;
              // 789 obf: bootstrap.bgw.J.value
              value: unknown;
          }
        | {
              // 789 obf: bootstrap.bgw.D.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.D.apply
              apply(arg0: ClanSettings): void;
              // 789 obf: bootstrap.bgw.D.id
              id: number;
              // 789 obf: bootstrap.bgw.D.value
              value: number;
              // 789 obf: bootstrap.bgw.D._ppj
              field_2756: number;
              // 789 obf: bootstrap.bgw.D._ppk
              field_2757: number;
          }
        | {
              // 789 obf: bootstrap.bgw.s.decode
              decode(arg0: Packet): void;

              // 789 obf: bootstrap.bgw.s.apply
              apply(arg0: ClanSettings): void;
              // 789 obf: bootstrap.bgw.s._csy
              field_2731: unknown;
              // 789 obf: bootstrap.bgw.s._ppn
              field_2758: number;
          }
    )[];
    readonly #field_2: number;

    // 789 obf: bootstrap.bgw.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaYInstanceImpl {
            // 789 obf: bootstrap.bgw.y._ppd
            field_2750: string | undefined;

            // 789 obf: bootstrap.bgw.y.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.y.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.y.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.y.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upd
                        method_2349: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.y._ppd
                    field_2750: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2750 = arg0.method_305();
                if (this.field_2750 === '') {
                    this.field_2750 = undefined;
                }
            }

            // 789 obf: bootstrap.bgw.y.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.y.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.y.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upd
                        method_2349: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.y._ppd
                    field_2750: string | undefined;
                },
                arg0: {
                    // 789 obf: bootstrap._upd
                    method_2349: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_2349(this.field_2750, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaXInstanceImpl {
            // 789 obf: bootstrap.bgw.x._ppd
            field_2750: string | undefined;
            // 789 obf: bootstrap.bgw.x._ppe
            field_2751: unknown;

            // 789 obf: bootstrap.bgw.x.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.x.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.x.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.x.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upd
                        method_2349: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.x._ppd
                    field_2750: string | undefined;
                    // 789 obf: bootstrap.bgw.x._ppe
                    field_2751: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2750 = arg0.method_305();
                if (this.field_2750 === '') {
                    this.field_2750 = undefined;
                }
                this.field_2751 = arg0.method_46();
            }

            // 789 obf: bootstrap.bgw.x.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.x.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.x.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upd
                        method_2349: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.x._ppd
                    field_2750: string | undefined;
                    // 789 obf: bootstrap.bgw.x._ppe
                    field_2751: unknown;
                },
                arg0: {
                    // 789 obf: bootstrap._upd
                    method_2349: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2349(this.field_2750, this.field_2751);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaQInstanceImpl {
            // 789 obf: bootstrap.bgw.q._ipq
            field_2729: unknown;

            // 789 obf: bootstrap.bgw.q.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.q.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.q.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.q.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upf
                        method_2350: (arg0: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.q._ipq
                    field_2729: number;
                },
                arg0: Packet
            ): void {
                this.field_2729 = arg0.method_46();
            }

            // 789 obf: bootstrap.bgw.q.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.q.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.q.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upf
                        method_2350: (arg0: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.q._ipq
                    field_2729: unknown;
                },
                arg0: {
                    // 789 obf: bootstrap._upf
                    method_2350: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2350(this.field_2729);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaGInstanceImpl {
            // 789 obf: bootstrap.bgw.G._ipq
            field_2729: unknown;
            // 789 obf: bootstrap.bgw.G._ppg
            field_2754: unknown;

            // 789 obf: bootstrap.bgw.G.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.G.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.G.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.G.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upk
                        method_2353: (arg0: number, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.G._ipq
                    field_2729: number;
                    // 789 obf: bootstrap.bgw.G._ppg
                    field_2754: number;
                },
                arg0: Packet
            ): void {
                this.field_2729 = arg0.method_46();
                this.field_2754 = arg0.method_48();
            }

            // 789 obf: bootstrap.bgw.G.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.G.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.G.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upk
                        method_2353: (arg0: number, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.G._ipq
                    field_2729: unknown;
                    // 789 obf: bootstrap.bgw.G._ppg
                    field_2754: unknown;
                },
                arg0: {
                    // 789 obf: bootstrap._upk
                    method_2353: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2353(this.field_2729, this.field_2754);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaCInstanceImpl {
            // 789 obf: bootstrap.bgw.C._ipq
            field_2729: unknown;
            // 789 obf: bootstrap.bgw.C._pph
            field_2755!: number;
            // 789 obf: bootstrap.bgw.C._ppj
            field_2756!: number;
            // 789 obf: bootstrap.bgw.C._ppk
            field_2757!: number;

            // 789 obf: bootstrap.bgw.C.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.C.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.C.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.C.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upl
                        method_2354: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.C._ipq
                    field_2729: number;
                    // 789 obf: bootstrap.bgw.C._pph
                    field_2755: number;
                    // 789 obf: bootstrap.bgw.C._ppj
                    field_2756: number;
                    // 789 obf: bootstrap.bgw.C._ppk
                    field_2757: number;
                },
                arg0: Packet
            ): void {
                this.field_2729 = arg0.method_46();
                this.field_2755 = arg0.g4();
                this.field_2756 = arg0.g1();
                this.field_2757 = arg0.g1();
            }

            // 789 obf: bootstrap.bgw.C.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.C.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.C.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upl
                        method_2354: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.C._ipq
                    field_2729: unknown;
                    // 789 obf: bootstrap.bgw.C._pph
                    field_2755: number;
                    // 789 obf: bootstrap.bgw.C._ppj
                    field_2756: number;
                    // 789 obf: bootstrap.bgw.C._ppk
                    field_2757: number;
                },
                arg0: {
                    // 789 obf: bootstrap._upl
                    method_2354: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_2354(this.field_2729, this.field_2755, this.field_2756, this.field_2757);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaAInstanceImpl {
            // 789 obf: bootstrap.bgw.A._ipq
            field_2729: unknown;
            // 789 obf: bootstrap.bgw.A._ipt
            field_2735!: boolean;

            // 789 obf: bootstrap.bgw.A.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.A.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.A.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.A.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upm
                        method_2355: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.A._ipq
                    field_2729: number;
                    // 789 obf: bootstrap.bgw.A._ipt
                    field_2735: boolean;
                },
                arg0: Packet
            ): void {
                this.field_2729 = arg0.method_46();
                this.field_2735 = arg0.g1() === 1;
            }

            // 789 obf: bootstrap.bgw.A.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.A.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.A.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upm
                        method_2355: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.A._ipq
                    field_2729: unknown;
                    // 789 obf: bootstrap.bgw.A._ipt
                    field_2735: boolean;
                },
                arg0: {
                    // 789 obf: bootstrap._upm
                    method_2355: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_2355(this.field_2729, this.field_2735);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 789 obf: bootstrap.bgw.K._ppm
            field_2749: string | undefined;

            // 789 obf: bootstrap.bgw.K.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.K.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.K.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.K.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.K._ppm
                    field_2749: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_2749 = arg0.method_305();
                if (this.field_2749 === '') {
                    this.field_2749 = undefined;
                }
            }

            // 789 obf: bootstrap.bgw.K.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.K.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.K.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.K._ppm
                    field_2749: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2351(this.field_2749);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaTInstanceImpl {
            // 789 obf: bootstrap.bgw.t._ipq
            field_2729: unknown;

            // 789 obf: bootstrap.bgw.t.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.t.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.t.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.t.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upi
                        method_2352: (arg0: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.t._ipq
                    field_2729: number;
                },
                arg0: Packet
            ): void {
                this.field_2729 = arg0.method_46();
            }

            // 789 obf: bootstrap.bgw.t.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.t.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.t.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upi
                        method_2352: (arg0: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.t._ipq
                    field_2729: unknown;
                },
                arg0: {
                    // 789 obf: bootstrap._upi
                    method_2352: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2352(this.field_2729);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaSInstanceImpl {
            // 789 obf: bootstrap.bgw.s._csy
            field_2731: unknown;
            // 789 obf: bootstrap.bgw.s._ppn
            field_2758!: number;

            // 789 obf: bootstrap.bgw.s.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.s.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.s.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.s.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.s._csy
                    field_2731: string;
                    // 789 obf: bootstrap.bgw.s._ppn
                    field_2758: number;
                },
                arg0: Packet
            ): void {
                this.field_2731 = arg0.method_305();
                this.field_2758 = arg0.g4();
            }

            // 789 obf: bootstrap.bgw.s.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.s.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.s.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.s._csy
                    field_2731: unknown;
                    // 789 obf: bootstrap.bgw.s._ppn
                    field_2758: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2356(this.field_2731, this.field_2758);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaVInstanceImpl {
            // 789 obf: bootstrap.bgw.v._ipu
            field_2732!: boolean;
            // 789 obf: bootstrap.bgw.v._ipw
            field_2733: unknown;
            // 789 obf: bootstrap.bgw.v._ipy
            field_2734: unknown;
            // 789 obf: bootstrap.bgw.v._ppp
            field_2752: unknown;
            // 789 obf: bootstrap.bgw.v._ppq
            field_2753: unknown;

            // 789 obf: bootstrap.bgw.v.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.v.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.v.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.v.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.v._ipu
                    field_2732: boolean;
                    // 789 obf: bootstrap.bgw.v._ipw
                    field_2733: number;
                    // 789 obf: bootstrap.bgw.v._ipy
                    field_2734: number;
                    // 789 obf: bootstrap.bgw.v._ppp
                    field_2752: number;
                    // 789 obf: bootstrap.bgw.v._ppq
                    field_2753: number;
                },
                arg0: Packet
            ): void {
                this.field_2732 = arg0.g1() === 1;
                this.field_2733 = arg0.method_48();
                this.field_2734 = arg0.method_48();
                this.field_2752 = arg0.method_48();
                this.field_2753 = arg0.method_48();
            }

            // 789 obf: bootstrap.bgw.v.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.v.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.v.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.v._ipu
                    field_2732: boolean;
                    // 789 obf: bootstrap.bgw.v._ipw
                    field_2733: unknown;
                    // 789 obf: bootstrap.bgw.v._ipy
                    field_2734: unknown;
                    // 789 obf: bootstrap.bgw.v._ppp
                    field_2752: unknown;
                    // 789 obf: bootstrap.bgw.v._ppq
                    field_2753: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2317(this.field_2732, this.field_2733, this.field_2734, this.field_2752, this.field_2753);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 789 obf: bootstrap.bgw.r.id
            id!: number;
            // 789 obf: bootstrap.bgw.r.value
            value!: number;

            // 789 obf: bootstrap.bgw.r.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.r.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.r.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.r.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.r.id
                    id: number;
                    // 789 obf: bootstrap.bgw.r.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 789 obf: bootstrap.bgw.r.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.r.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.r.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.r.id
                    id: number;
                    // 789 obf: bootstrap.bgw.r.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2357(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaDInstanceImpl {
            // 789 obf: bootstrap.bgw.D.id
            id!: number;
            // 789 obf: bootstrap.bgw.D.value
            value!: number;
            // 789 obf: bootstrap.bgw.D._ppj
            field_2756!: number;
            // 789 obf: bootstrap.bgw.D._ppk
            field_2757!: number;

            // 789 obf: bootstrap.bgw.D.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.D.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.D.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.D.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.D.id
                    id: number;
                    // 789 obf: bootstrap.bgw.D.value
                    value: number;
                    // 789 obf: bootstrap.bgw.D._ppj
                    field_2756: number;
                    // 789 obf: bootstrap.bgw.D._ppk
                    field_2757: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_2756 = arg0.g1();
                this.field_2757 = arg0.g1();
            }

            // 789 obf: bootstrap.bgw.D.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.D.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.D.apply
                    apply(arg0: ClanSettings): void;
                    // 789 obf: bootstrap.bgw.D.id
                    id: number;
                    // 789 obf: bootstrap.bgw.D.value
                    value: number;
                    // 789 obf: bootstrap.bgw.D._ppj
                    field_2756: number;
                    // 789 obf: bootstrap.bgw.D._ppk
                    field_2757: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2358(this.id, this.value, this.field_2756, this.field_2757);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaHInstanceImpl {
            // 789 obf: bootstrap.bgw.H.id
            id!: number;
            // 789 obf: bootstrap.bgw.H.value
            value!: Int64Parts;

            // 789 obf: bootstrap.bgw.H.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.H.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.H.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.H.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upp
                        method_2357: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.H.id
                    id: number;
                    // 789 obf: bootstrap.bgw.H.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_295();
            }

            // 789 obf: bootstrap.bgw.H.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.H.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.H.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upp
                        method_2357: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.H.id
                    id: number;
                    // 789 obf: bootstrap.bgw.H.value
                    value: Int64Parts;
                },
                arg0: {
                    // 789 obf: bootstrap._upp
                    method_2357: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_2357(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 789 obf: bootstrap.bgw.J.id
            id!: number;
            // 789 obf: bootstrap.bgw.J.value
            value: unknown;

            // 789 obf: bootstrap.bgw.J.<init>
            constructor() {}

            // 789 obf: bootstrap.bgw.J.decode
            decode(
                this: {
                    // 789 obf: bootstrap.bgw.J.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.J.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upp
                        method_2357: (arg0: number, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.J.id
                    id: number;
                    // 789 obf: bootstrap.bgw.J.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_305();
            }

            // 789 obf: bootstrap.bgw.J.apply
            apply(
                this: {
                    // 789 obf: bootstrap.bgw.J.decode
                    decode(arg0: Packet): void;

                    // 789 obf: bootstrap.bgw.J.apply
                    apply(arg0: {
                        // 789 obf: bootstrap._upp
                        method_2357: (arg0: number, arg1: number) => void;
                    }): void;
                    // 789 obf: bootstrap.bgw.J.id
                    id: number;
                    // 789 obf: bootstrap.bgw.J.value
                    value: unknown;
                },
                arg0: {
                    // 789 obf: bootstrap._upp
                    method_2357: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2357(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('1138 ');
        }

        let var1_2:
            | {
                  // 789 obf: bootstrap.bgw.K.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.K.apply
                  apply(arg0: ClanSettings): void;
                  // 789 obf: bootstrap.bgw.K._ppm
                  field_2749: string | undefined;
              }
            | {
                  // 789 obf: bootstrap.bgw.y.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.y.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upd
                      method_2349: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.y._ppd
                  field_2750: string | undefined;
              }
            | {
                  // 789 obf: bootstrap.bgw.x.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.x.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upd
                      method_2349: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.x._ppd
                  field_2750: string | undefined;
                  // 789 obf: bootstrap.bgw.x._ppe
                  field_2751: unknown;
              }
            | {
                  // 789 obf: bootstrap.bgw.v.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.v.apply
                  apply(arg0: ClanSettings): void;
                  // 789 obf: bootstrap.bgw.v._ipu
                  field_2732: boolean;
                  // 789 obf: bootstrap.bgw.v._ipw
                  field_2733: unknown;
                  // 789 obf: bootstrap.bgw.v._ipy
                  field_2734: unknown;
                  // 789 obf: bootstrap.bgw.v._ppp
                  field_2752: unknown;
                  // 789 obf: bootstrap.bgw.v._ppq
                  field_2753: unknown;
              }
            | {
                  // 789 obf: bootstrap.bgw.t.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.t.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upi
                      method_2352: (arg0: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.t._ipq
                  field_2729: unknown;
              }
            | {
                  // 789 obf: bootstrap.bgw.q.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.q.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upf
                      method_2350: (arg0: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.q._ipq
                  field_2729: unknown;
              }
            | {
                  // 789 obf: bootstrap.bgw.G.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.G.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upk
                      method_2353: (arg0: number, arg1: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.G._ipq
                  field_2729: unknown;
                  // 789 obf: bootstrap.bgw.G._ppg
                  field_2754: unknown;
              }
            | {
                  // 789 obf: bootstrap.bgw.C.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.C.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upl
                      method_2354: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.C._ipq
                  field_2729: unknown;
                  // 789 obf: bootstrap.bgw.C._pph
                  field_2755: number;
                  // 789 obf: bootstrap.bgw.C._ppj
                  field_2756: number;
                  // 789 obf: bootstrap.bgw.C._ppk
                  field_2757: number;
              }
            | {
                  // 789 obf: bootstrap.bgw.A.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.A.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upm
                      method_2355: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.A._ipq
                  field_2729: unknown;
                  // 789 obf: bootstrap.bgw.A._ipt
                  field_2735: boolean;
              }
            | {
                  // 789 obf: bootstrap.bgw.r.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.r.apply
                  apply(arg0: ClanSettings): void;
                  // 789 obf: bootstrap.bgw.r.id
                  id: number;
                  // 789 obf: bootstrap.bgw.r.value
                  value: number;
              }
            | {
                  // 789 obf: bootstrap.bgw.H.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.H.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upp
                      method_2357: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.H.id
                  id: number;
                  // 789 obf: bootstrap.bgw.H.value
                  value: Int64Parts;
              }
            | {
                  // 789 obf: bootstrap.bgw.J.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.J.apply
                  apply(arg0: {
                      // 789 obf: bootstrap._upp
                      method_2357: (arg0: number, arg1: number) => void;
                  }): void;
                  // 789 obf: bootstrap.bgw.J.id
                  id: number;
                  // 789 obf: bootstrap.bgw.J.value
                  value: unknown;
              }
            | {
                  // 789 obf: bootstrap.bgw.D.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.D.apply
                  apply(arg0: ClanSettings): void;
                  // 789 obf: bootstrap.bgw.D.id
                  id: number;
                  // 789 obf: bootstrap.bgw.D.value
                  value: number;
                  // 789 obf: bootstrap.bgw.D._ppj
                  field_2756: number;
                  // 789 obf: bootstrap.bgw.D._ppk
                  field_2757: number;
              }
            | {
                  // 789 obf: bootstrap.bgw.s.decode
                  decode(arg0: Packet): void;

                  // 789 obf: bootstrap.bgw.s.apply
                  apply(arg0: ClanSettings): void;
                  // 789 obf: bootstrap.bgw.s._csy
                  field_2731: unknown;
                  // 789 obf: bootstrap.bgw.s._ppn
                  field_2758: number;
              };

        arg0.method_295();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_5595) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_5593) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_5605) {
                var1_2 = new ClanSettingsDeltaXInstanceImpl();
            } else if (selector === field_5596) {
                var1_2 = new ClanSettingsDeltaVInstanceImpl();
            } else if (selector === field_5598) {
                var1_2 = new ClanSettingsDeltaTInstanceImpl();
            } else if (selector === field_5597) {
                var1_2 = new ClanSettingsDeltaQInstanceImpl();
            } else if (selector === field_5594) {
                var1_2 = new ClanSettingsDeltaGInstanceImpl();
            } else if (selector === field_5599) {
                var1_2 = new ClanSettingsDeltaCInstanceImpl();
            } else if (selector === field_5606) {
                var1_2 = new ClanSettingsDeltaAInstanceImpl();
            } else if (selector === field_5600) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_5601) {
                var1_2 = new ClanSettingsDeltaHInstanceImpl();
            } else if (selector === field_5602) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_5603) {
                var1_2 = new ClanSettingsDeltaDInstanceImpl();
            } else if (selector === field_5604) {
                var1_2 = new ClanSettingsDeltaSInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 789 obf: bootstrap.bgw._pps
    method_2359(arg0: ClanSettings): void {
        if (arg0.method_2321() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_2322();
    }
}
