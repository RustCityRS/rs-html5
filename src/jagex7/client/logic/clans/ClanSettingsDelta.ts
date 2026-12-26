import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ClanSettings } from './ClanSettings';

// 831 obf: bootstrap.gx.L

// 831 obf: bootstrap.gx.A

// 831 obf: bootstrap.gx.z

// 831 obf: bootstrap.gx.y

// 831 obf: bootstrap.gx.v

// 831 obf: bootstrap.gx.r

// 831 obf: bootstrap.gx.I

// 831 obf: bootstrap.gx.E

// 831 obf: bootstrap.gx.C

// 831 obf: bootstrap.gx.t

// 831 obf: bootstrap.gx.J

// 831 obf: bootstrap.gx.K

// 831 obf: bootstrap.gx.F

// 831 obf: bootstrap.gx.u

// 831 obf: bootstrap.gx.j
const field_6227 = 1;
// 831 obf: bootstrap.gx.q
const field_6228 = 2;
// 831 obf: bootstrap.gx.h
const field_6229 = 3;
// 831 obf: bootstrap.gx.a
const field_6230 = 4;
// 831 obf: bootstrap.gx.e
const field_6231 = 5;
// 831 obf: bootstrap.gx.c
const field_6232 = 6;
// 831 obf: bootstrap.gx.i
const field_6233 = 7;
// 831 obf: bootstrap.gx.n
const field_6234 = 8;
// 831 obf: bootstrap.gx.m
const field_6235 = 9;
// 831 obf: bootstrap.gx.o
const field_6236 = 10;
// 831 obf: bootstrap.gx.g
const field_6237 = 11;
// 831 obf: bootstrap.gx.k
const field_6238 = 12;
// 831 obf: bootstrap.gx.d
const field_6239 = 13;
// 831 obf: bootstrap.gx.b
const field_6240 = 14;

// 831 obf: bootstrap.gx
export class ClanSettingsDelta {
    readonly #field_1: (
        | {
              // 831 obf: bootstrap.gx.L.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.L.apply
              apply(arg0: ClanSettings): void;
              // 831 obf: bootstrap.gx.L._qfe
              field_3600: string | undefined;
          }
        | {
              // 831 obf: bootstrap.gx.A.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.A.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpa
                  method_2148: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.A._qeu
              field_3601: string | undefined;
          }
        | {
              // 831 obf: bootstrap.gx.z.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.z.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpa
                  method_2148: (arg0: string | undefined, arg1: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.z._qeu
              field_3601: string | undefined;
              // 831 obf: bootstrap.gx.z._qev
              field_3602: unknown;
          }
        | {
              // 831 obf: bootstrap.gx.y.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.y.apply
              apply(arg0: ClanSettings): void;
              // 831 obf: bootstrap.gx.y._jas
              field_3505: boolean;
              // 831 obf: bootstrap.gx.y._jau
              field_3506: unknown;
              // 831 obf: bootstrap.gx.y._jaw
              field_3507: unknown;
              // 831 obf: bootstrap.gx.y._qfi
              field_3603: unknown;
              // 831 obf: bootstrap.gx.y._qfj
              field_3604: unknown;
          }
        | {
              // 831 obf: bootstrap.gx.v.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.v.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpf
                  method_2151: (arg0: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.v._dyn
              field_3503: unknown;
          }
        | {
              // 831 obf: bootstrap.gx.r.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.r.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpc
                  method_2149: (arg0: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.r._dyn
              field_3503: unknown;
          }
        | {
              // 831 obf: bootstrap.gx.I.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.I.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vph
                  method_2152: (arg0: number, arg1: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.I._dyn
              field_3503: unknown;
              // 831 obf: bootstrap.gx.I._qew
              field_3605: unknown;
          }
        | {
              // 831 obf: bootstrap.gx.E.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.E.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpi
                  method_2153: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.E._dyn
              field_3503: unknown;
              // 831 obf: bootstrap.gx.E._qey
              field_3606: number;
              // 831 obf: bootstrap.gx.E._qez
              field_3607: number;
              // 831 obf: bootstrap.gx.E._qfa
              field_3608: number;
          }
        | {
              // 831 obf: bootstrap.gx.C.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.C.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpk
                  method_2154: (arg0: number, arg1: boolean) => void;
              }): void;
              // 831 obf: bootstrap.gx.C._dyn
              field_3503: unknown;
              // 831 obf: bootstrap.gx.C._jaq
              field_3062: boolean;
          }
        | {
              // 831 obf: bootstrap.gx.t.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.t.apply
              apply(arg0: ClanSettings): void;
              // 831 obf: bootstrap.gx.t.id
              id: number;
              // 831 obf: bootstrap.gx.t.value
              value: number;
          }
        | {
              // 831 obf: bootstrap.gx.J.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.J.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpn
                  method_2157: (arg0: number, arg1: Int64Parts) => void;
              }): void;
              // 831 obf: bootstrap.gx.J.id
              id: number;
              // 831 obf: bootstrap.gx.J.value
              value: Int64Parts;
          }
        | {
              // 831 obf: bootstrap.gx.K.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.K.apply
              apply(arg0: {
                  // 831 obf: bootstrap._vpn
                  method_2157: (arg0: number, arg1: number) => void;
              }): void;
              // 831 obf: bootstrap.gx.K.id
              id: number;
              // 831 obf: bootstrap.gx.K.value
              value: unknown;
          }
        | {
              // 831 obf: bootstrap.gx.F.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.F.apply
              apply(arg0: ClanSettings): void;
              // 831 obf: bootstrap.gx.F.id
              id: number;
              // 831 obf: bootstrap.gx.F.value
              value: number;
              // 831 obf: bootstrap.gx.F._qez
              field_3607: number;
              // 831 obf: bootstrap.gx.F._qfa
              field_3608: number;
          }
        | {
              // 831 obf: bootstrap.gx.u.decode
              decode(arg0: Packet): void;

              // 831 obf: bootstrap.gx.u.apply
              apply(arg0: ClanSettings): void;
              // 831 obf: bootstrap.gx.u._cue
              field_2690: unknown;
              // 831 obf: bootstrap.gx.u._qfg
              field_3609: number;
          }
    )[];
    readonly #field_2: number;

    // 831 obf: bootstrap.gx.<init>
    constructor(arg0: Packet) {
        class ClanSettingsDeltaAInstanceImpl {
            // 831 obf: bootstrap.gx.A._qeu
            field_3601: string | undefined;

            // 831 obf: bootstrap.gx.A.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.A.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.A.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.A.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpa
                        method_2148: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.A._qeu
                    field_3601: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3601 = arg0.method_241();
                if (this.field_3601 === '') {
                    this.field_3601 = undefined;
                }
            }

            // 831 obf: bootstrap.gx.A.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.A.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.A.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpa
                        method_2148: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.A._qeu
                    field_3601: string | undefined;
                },
                arg0: {
                    // 831 obf: bootstrap._vpa
                    method_2148: (arg0: string | undefined, arg1: number) => void;
                }
            ): void {
                arg0.method_2148(this.field_3601, 0);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaZInstanceImpl {
            // 831 obf: bootstrap.gx.z._qeu
            field_3601: string | undefined;
            // 831 obf: bootstrap.gx.z._qev
            field_3602: unknown;

            // 831 obf: bootstrap.gx.z.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.z.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.z.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.z.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpa
                        method_2148: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.z._qeu
                    field_3601: string | undefined;
                    // 831 obf: bootstrap.gx.z._qev
                    field_3602: number;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3601 = arg0.method_241();
                if (this.field_3601 === '') {
                    this.field_3601 = undefined;
                }
                this.field_3602 = arg0.method_226();
            }

            // 831 obf: bootstrap.gx.z.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.z.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.z.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpa
                        method_2148: (arg0: string | undefined, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.z._qeu
                    field_3601: string | undefined;
                    // 831 obf: bootstrap.gx.z._qev
                    field_3602: unknown;
                },
                arg0: {
                    // 831 obf: bootstrap._vpa
                    method_2148: (arg0: string | undefined, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2148(this.field_3601, this.field_3602);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaRInstanceImpl {
            // 831 obf: bootstrap.gx.r._dyn
            field_3503: unknown;

            // 831 obf: bootstrap.gx.r.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.r.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.r.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.r.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpc
                        method_2149: (arg0: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.r._dyn
                    field_3503: number;
                },
                arg0: Packet
            ): void {
                this.field_3503 = arg0.method_226();
            }

            // 831 obf: bootstrap.gx.r.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.r.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.r.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpc
                        method_2149: (arg0: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.r._dyn
                    field_3503: unknown;
                },
                arg0: {
                    // 831 obf: bootstrap._vpc
                    method_2149: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2149(this.field_3503);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaIInstanceImpl {
            // 831 obf: bootstrap.gx.I._dyn
            field_3503: unknown;
            // 831 obf: bootstrap.gx.I._qew
            field_3605: unknown;

            // 831 obf: bootstrap.gx.I.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.I.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.I.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.I.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vph
                        method_2152: (arg0: number, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.I._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.gx.I._qew
                    field_3605: number;
                },
                arg0: Packet
            ): void {
                this.field_3503 = arg0.method_226();
                this.field_3605 = arg0.method_225();
            }

            // 831 obf: bootstrap.gx.I.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.I.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.I.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vph
                        method_2152: (arg0: number, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.I._dyn
                    field_3503: unknown;
                    // 831 obf: bootstrap.gx.I._qew
                    field_3605: unknown;
                },
                arg0: {
                    // 831 obf: bootstrap._vph
                    method_2152: (arg0: unknown, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2152(this.field_3503, this.field_3605);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaEInstanceImpl {
            // 831 obf: bootstrap.gx.E._dyn
            field_3503: unknown;
            // 831 obf: bootstrap.gx.E._qey
            field_3606!: number;
            // 831 obf: bootstrap.gx.E._qez
            field_3607!: number;
            // 831 obf: bootstrap.gx.E._qfa
            field_3608!: number;

            // 831 obf: bootstrap.gx.E.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.E.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.E.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.E.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpi
                        method_2153: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.E._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.gx.E._qey
                    field_3606: number;
                    // 831 obf: bootstrap.gx.E._qez
                    field_3607: number;
                    // 831 obf: bootstrap.gx.E._qfa
                    field_3608: number;
                },
                arg0: Packet
            ): void {
                this.field_3503 = arg0.method_226();
                this.field_3606 = arg0.g4();
                this.field_3607 = arg0.g1();
                this.field_3608 = arg0.g1();
            }

            // 831 obf: bootstrap.gx.E.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.E.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.E.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpi
                        method_2153: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.E._dyn
                    field_3503: unknown;
                    // 831 obf: bootstrap.gx.E._qey
                    field_3606: number;
                    // 831 obf: bootstrap.gx.E._qez
                    field_3607: number;
                    // 831 obf: bootstrap.gx.E._qfa
                    field_3608: number;
                },
                arg0: {
                    // 831 obf: bootstrap._vpi
                    method_2153: (arg0: unknown, arg1: number, arg2: number, arg3: number) => void;
                }
            ): void {
                arg0.method_2153(this.field_3503, this.field_3606, this.field_3607, this.field_3608);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaCInstanceImpl {
            // 831 obf: bootstrap.gx.C._dyn
            field_3503: unknown;
            // 831 obf: bootstrap.gx.C._jaq
            field_3062!: boolean;

            // 831 obf: bootstrap.gx.C.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.C.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.C.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.C.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpk
                        method_2154: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.C._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.gx.C._jaq
                    field_3062: boolean;
                },
                arg0: Packet
            ): void {
                this.field_3503 = arg0.method_226();
                this.field_3062 = arg0.g1() === 1;
            }

            // 831 obf: bootstrap.gx.C.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.C.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.C.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpk
                        method_2154: (arg0: number, arg1: boolean) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.C._dyn
                    field_3503: unknown;
                    // 831 obf: bootstrap.gx.C._jaq
                    field_3062: boolean;
                },
                arg0: {
                    // 831 obf: bootstrap._vpk
                    method_2154: (arg0: unknown, arg1: boolean) => void;
                }
            ): void {
                arg0.method_2154(this.field_3503, this.field_3062);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaLInstanceImpl {
            // 831 obf: bootstrap.gx.L._qfe
            field_3600: string | undefined;

            // 831 obf: bootstrap.gx.L.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.L.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.L.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.L.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.L._qfe
                    field_3600: string | undefined;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3600 = arg0.method_241();
                if (this.field_3600 === '') {
                    this.field_3600 = undefined;
                }
            }

            // 831 obf: bootstrap.gx.L.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.L.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.L.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.L._qfe
                    field_3600: string | undefined;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2150(this.field_3600);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaVInstanceImpl {
            // 831 obf: bootstrap.gx.v._dyn
            field_3503: unknown;

            // 831 obf: bootstrap.gx.v.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.v.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.v.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.v.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpf
                        method_2151: (arg0: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.v._dyn
                    field_3503: number;
                },
                arg0: Packet
            ): void {
                this.field_3503 = arg0.method_226();
            }

            // 831 obf: bootstrap.gx.v.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.v.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.v.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpf
                        method_2151: (arg0: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.v._dyn
                    field_3503: unknown;
                },
                arg0: {
                    // 831 obf: bootstrap._vpf
                    method_2151: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2151(this.field_3503);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaUInstanceImpl {
            // 831 obf: bootstrap.gx.u._cue
            field_2690: unknown;
            // 831 obf: bootstrap.gx.u._qfg
            field_3609!: number;

            // 831 obf: bootstrap.gx.u.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.u.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.u.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.u.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.u._cue
                    field_2690: string;
                    // 831 obf: bootstrap.gx.u._qfg
                    field_3609: number;
                },
                arg0: Packet
            ): void {
                this.field_2690 = arg0.method_241();
                this.field_3609 = arg0.g4();
            }

            // 831 obf: bootstrap.gx.u.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.u.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.u.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.u._cue
                    field_2690: unknown;
                    // 831 obf: bootstrap.gx.u._qfg
                    field_3609: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2155(this.field_2690, this.field_3609);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaYInstanceImpl {
            // 831 obf: bootstrap.gx.y._jas
            field_3505!: boolean;
            // 831 obf: bootstrap.gx.y._jau
            field_3506: unknown;
            // 831 obf: bootstrap.gx.y._jaw
            field_3507: unknown;
            // 831 obf: bootstrap.gx.y._qfi
            field_3603: unknown;
            // 831 obf: bootstrap.gx.y._qfj
            field_3604: unknown;

            // 831 obf: bootstrap.gx.y.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.y.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.y.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.y.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.y._jas
                    field_3505: boolean;
                    // 831 obf: bootstrap.gx.y._jau
                    field_3506: number;
                    // 831 obf: bootstrap.gx.y._jaw
                    field_3507: number;
                    // 831 obf: bootstrap.gx.y._qfi
                    field_3603: number;
                    // 831 obf: bootstrap.gx.y._qfj
                    field_3604: number;
                },
                arg0: Packet
            ): void {
                this.field_3505 = arg0.g1() === 1;
                this.field_3506 = arg0.method_225();
                this.field_3507 = arg0.method_225();
                this.field_3603 = arg0.method_225();
                this.field_3604 = arg0.method_225();
            }

            // 831 obf: bootstrap.gx.y.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.y.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.y.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.y._jas
                    field_3505: boolean;
                    // 831 obf: bootstrap.gx.y._jau
                    field_3506: unknown;
                    // 831 obf: bootstrap.gx.y._jaw
                    field_3507: unknown;
                    // 831 obf: bootstrap.gx.y._qfi
                    field_3603: unknown;
                    // 831 obf: bootstrap.gx.y._qfj
                    field_3604: unknown;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2156(this.field_3505, this.field_3506, this.field_3507, this.field_3603, this.field_3604);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaTInstanceImpl {
            // 831 obf: bootstrap.gx.t.id
            id!: number;
            // 831 obf: bootstrap.gx.t.value
            value!: number;

            // 831 obf: bootstrap.gx.t.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.t.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.t.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.t.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.t.id
                    id: number;
                    // 831 obf: bootstrap.gx.t.value
                    value: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
            }

            // 831 obf: bootstrap.gx.t.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.t.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.t.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.t.id
                    id: number;
                    // 831 obf: bootstrap.gx.t.value
                    value: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2157(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaFInstanceImpl {
            // 831 obf: bootstrap.gx.F.id
            id!: number;
            // 831 obf: bootstrap.gx.F.value
            value!: number;
            // 831 obf: bootstrap.gx.F._qez
            field_3607!: number;
            // 831 obf: bootstrap.gx.F._qfa
            field_3608!: number;

            // 831 obf: bootstrap.gx.F.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.F.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.F.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.F.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.F.id
                    id: number;
                    // 831 obf: bootstrap.gx.F.value
                    value: number;
                    // 831 obf: bootstrap.gx.F._qez
                    field_3607: number;
                    // 831 obf: bootstrap.gx.F._qfa
                    field_3608: number;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.g4();
                this.field_3607 = arg0.g1();
                this.field_3608 = arg0.g1();
            }

            // 831 obf: bootstrap.gx.F.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.F.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.F.apply
                    apply(arg0: ClanSettings): void;
                    // 831 obf: bootstrap.gx.F.id
                    id: number;
                    // 831 obf: bootstrap.gx.F.value
                    value: number;
                    // 831 obf: bootstrap.gx.F._qez
                    field_3607: number;
                    // 831 obf: bootstrap.gx.F._qfa
                    field_3608: number;
                },
                arg0: ClanSettings
            ): void {
                arg0.method_2158(this.id, this.value, this.field_3607, this.field_3608);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaJInstanceImpl {
            // 831 obf: bootstrap.gx.J.id
            id!: number;
            // 831 obf: bootstrap.gx.J.value
            value!: Int64Parts;

            // 831 obf: bootstrap.gx.J.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.J.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.J.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.J.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpn
                        method_2157: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.J.id
                    id: number;
                    // 831 obf: bootstrap.gx.J.value
                    value: Int64Parts;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_231();
            }

            // 831 obf: bootstrap.gx.J.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.J.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.J.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpn
                        method_2157: (arg0: number, arg1: Int64Parts) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.J.id
                    id: number;
                    // 831 obf: bootstrap.gx.J.value
                    value: Int64Parts;
                },
                arg0: {
                    // 831 obf: bootstrap._vpn
                    method_2157: (arg0: number, arg1: Int64Parts) => void;
                }
            ): void {
                arg0.method_2157(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanSettingsDeltaKInstanceImpl {
            // 831 obf: bootstrap.gx.K.id
            id!: number;
            // 831 obf: bootstrap.gx.K.value
            value: unknown;

            // 831 obf: bootstrap.gx.K.<init>
            constructor() {}

            // 831 obf: bootstrap.gx.K.decode
            decode(
                this: {
                    // 831 obf: bootstrap.gx.K.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.K.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpn
                        method_2157: (arg0: number, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.K.id
                    id: number;
                    // 831 obf: bootstrap.gx.K.value
                    value: string;
                },
                arg0: Packet
            ): void {
                this.id = arg0.g4();
                this.value = arg0.method_241();
            }

            // 831 obf: bootstrap.gx.K.apply
            apply(
                this: {
                    // 831 obf: bootstrap.gx.K.decode
                    decode(arg0: Packet): void;

                    // 831 obf: bootstrap.gx.K.apply
                    apply(arg0: {
                        // 831 obf: bootstrap._vpn
                        method_2157: (arg0: number, arg1: number) => void;
                    }): void;
                    // 831 obf: bootstrap.gx.K.id
                    id: number;
                    // 831 obf: bootstrap.gx.K.value
                    value: unknown;
                },
                arg0: {
                    // 831 obf: bootstrap._vpn
                    method_2157: (arg0: number, arg1: unknown) => void;
                }
            ): void {
                arg0.method_2157(this.id, this.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('711 ');
        }

        let var1_2:
            | {
                  // 831 obf: bootstrap.gx.L.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.L.apply
                  apply(arg0: ClanSettings): void;
                  // 831 obf: bootstrap.gx.L._qfe
                  field_3600: string | undefined;
              }
            | {
                  // 831 obf: bootstrap.gx.A.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.A.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpa
                      method_2148: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.A._qeu
                  field_3601: string | undefined;
              }
            | {
                  // 831 obf: bootstrap.gx.z.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.z.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpa
                      method_2148: (arg0: string | undefined, arg1: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.z._qeu
                  field_3601: string | undefined;
                  // 831 obf: bootstrap.gx.z._qev
                  field_3602: unknown;
              }
            | {
                  // 831 obf: bootstrap.gx.y.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.y.apply
                  apply(arg0: ClanSettings): void;
                  // 831 obf: bootstrap.gx.y._jas
                  field_3505: boolean;
                  // 831 obf: bootstrap.gx.y._jau
                  field_3506: unknown;
                  // 831 obf: bootstrap.gx.y._jaw
                  field_3507: unknown;
                  // 831 obf: bootstrap.gx.y._qfi
                  field_3603: unknown;
                  // 831 obf: bootstrap.gx.y._qfj
                  field_3604: unknown;
              }
            | {
                  // 831 obf: bootstrap.gx.v.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.v.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpf
                      method_2151: (arg0: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.v._dyn
                  field_3503: unknown;
              }
            | {
                  // 831 obf: bootstrap.gx.r.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.r.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpc
                      method_2149: (arg0: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.r._dyn
                  field_3503: unknown;
              }
            | {
                  // 831 obf: bootstrap.gx.I.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.I.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vph
                      method_2152: (arg0: number, arg1: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.I._dyn
                  field_3503: unknown;
                  // 831 obf: bootstrap.gx.I._qew
                  field_3605: unknown;
              }
            | {
                  // 831 obf: bootstrap.gx.E.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.E.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpi
                      method_2153: (arg0: number, arg1: number, arg2: number, arg3: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.E._dyn
                  field_3503: unknown;
                  // 831 obf: bootstrap.gx.E._qey
                  field_3606: number;
                  // 831 obf: bootstrap.gx.E._qez
                  field_3607: number;
                  // 831 obf: bootstrap.gx.E._qfa
                  field_3608: number;
              }
            | {
                  // 831 obf: bootstrap.gx.C.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.C.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpk
                      method_2154: (arg0: number, arg1: boolean) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.C._dyn
                  field_3503: unknown;
                  // 831 obf: bootstrap.gx.C._jaq
                  field_3062: boolean;
              }
            | {
                  // 831 obf: bootstrap.gx.t.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.t.apply
                  apply(arg0: ClanSettings): void;
                  // 831 obf: bootstrap.gx.t.id
                  id: number;
                  // 831 obf: bootstrap.gx.t.value
                  value: number;
              }
            | {
                  // 831 obf: bootstrap.gx.J.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.J.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpn
                      method_2157: (arg0: number, arg1: Int64Parts) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.J.id
                  id: number;
                  // 831 obf: bootstrap.gx.J.value
                  value: Int64Parts;
              }
            | {
                  // 831 obf: bootstrap.gx.K.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.K.apply
                  apply(arg0: {
                      // 831 obf: bootstrap._vpn
                      method_2157: (arg0: number, arg1: number) => void;
                  }): void;
                  // 831 obf: bootstrap.gx.K.id
                  id: number;
                  // 831 obf: bootstrap.gx.K.value
                  value: unknown;
              }
            | {
                  // 831 obf: bootstrap.gx.F.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.F.apply
                  apply(arg0: ClanSettings): void;
                  // 831 obf: bootstrap.gx.F.id
                  id: number;
                  // 831 obf: bootstrap.gx.F.value
                  value: number;
                  // 831 obf: bootstrap.gx.F._qez
                  field_3607: number;
                  // 831 obf: bootstrap.gx.F._qfa
                  field_3608: number;
              }
            | {
                  // 831 obf: bootstrap.gx.u.decode
                  decode(arg0: Packet): void;

                  // 831 obf: bootstrap.gx.u.apply
                  apply(arg0: ClanSettings): void;
                  // 831 obf: bootstrap.gx.u._cue
                  field_2690: unknown;
                  // 831 obf: bootstrap.gx.u._qfg
                  field_3609: number;
              };

        arg0.method_231();
        this.#field_2 = arg0.g4();
        this.#field_1 = [];
        let var2_2 = arg0.g1();
        while (var2_2 !== 0) {
            const selector = var2_2;
            if (selector === field_6229) {
                var1_2 = new ClanSettingsDeltaLInstanceImpl();
            } else if (selector === field_6227) {
                var1_2 = new ClanSettingsDeltaAInstanceImpl();
            } else if (selector === field_6239) {
                var1_2 = new ClanSettingsDeltaZInstanceImpl();
            } else if (selector === field_6230) {
                var1_2 = new ClanSettingsDeltaYInstanceImpl();
            } else if (selector === field_6232) {
                var1_2 = new ClanSettingsDeltaVInstanceImpl();
            } else if (selector === field_6231) {
                var1_2 = new ClanSettingsDeltaRInstanceImpl();
            } else if (selector === field_6228) {
                var1_2 = new ClanSettingsDeltaIInstanceImpl();
            } else if (selector === field_6233) {
                var1_2 = new ClanSettingsDeltaEInstanceImpl();
            } else if (selector === field_6240) {
                var1_2 = new ClanSettingsDeltaCInstanceImpl();
            } else if (selector === field_6234) {
                var1_2 = new ClanSettingsDeltaTInstanceImpl();
            } else if (selector === field_6235) {
                var1_2 = new ClanSettingsDeltaJInstanceImpl();
            } else if (selector === field_6236) {
                var1_2 = new ClanSettingsDeltaKInstanceImpl();
            } else if (selector === field_6237) {
                var1_2 = new ClanSettingsDeltaFInstanceImpl();
            } else if (selector === field_6238) {
                var1_2 = new ClanSettingsDeltaUInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var2_2 = arg0.g1();
        }
    }

    // 831 obf: bootstrap.gx._qfk
    method_3209(arg0: ClanSettings): void {
        if (arg0.method_2127() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            (this.#field_1[var1_2].apply as (arg0_2: typeof arg0) => void)(arg0);
        }
        arg0.method_2128();
    }
}
