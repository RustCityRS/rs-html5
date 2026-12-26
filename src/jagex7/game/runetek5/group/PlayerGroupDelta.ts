import type { Packet } from '../../../bytepacking/Packet';
import type { PlayerGroup } from './PlayerGroup';
import { class_114 } from '../../../unidentified/class_114';
import { class_85 } from '../../../unidentified/class_85';

// 822 obf: bootstrap.wn.x

// 822 obf: bootstrap.wn.A

// 822 obf: bootstrap.wn.D

// 822 obf: bootstrap.wn.r

// 822 obf: bootstrap.wn.t

// 822 obf: bootstrap.wn.B

// 822 obf: bootstrap.wn.z

// 822 obf: bootstrap.wn.C

// 822 obf: bootstrap.wn.C

// 822 obf: bootstrap.wn.v

// 822 obf: bootstrap.wn.y

// 822 obf: bootstrap.wn.s

// 822 obf: bootstrap.wn.E

// 822 obf: bootstrap.wn.F

// 822 obf: bootstrap.wn.u

// 822 obf: bootstrap.wn.b
const field_5946 = 1;
// 822 obf: bootstrap.wn.o
const field_5947 = 2;
// 822 obf: bootstrap.wn.q
const field_5948 = 3;
// 822 obf: bootstrap.wn.m
const field_5949 = 4;
// 822 obf: bootstrap.wn.i
const field_5950 = 5;
// 822 obf: bootstrap.wn.j
const field_5951 = 6;
// 822 obf: bootstrap.wn.n
const field_5952 = 7;
// 822 obf: bootstrap.wn.d
const field_5953 = 8;
// 822 obf: bootstrap.wn.c
const field_5954 = 9;
// 822 obf: bootstrap.wn.k
const field_5955 = 10;
// 822 obf: bootstrap.wn.e
const field_5956 = 11;
// 822 obf: bootstrap.wn.a
const field_5957 = 12;
// 822 obf: bootstrap.wn.h
const field_5958 = 13;
// 822 obf: bootstrap.wn.g
const field_5959 = 14;

// 822 obf: bootstrap.wn
export class PlayerGroupDelta {
    readonly #field_1: number = -1;
    readonly #field_2: (
        | {
              // 822 obf: bootstrap.wn.x.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.x.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.x._dyf
              field_3256: class_114;
          }
        | {
              // 822 obf: bootstrap.wn.A.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.A.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.A._dyh
              field_3257: number;
          }
        | {
              // 822 obf: bootstrap.wn.D.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.D.apply
              apply(arg0?: PlayerGroup): void;
              // 822 obf: bootstrap.wn.D._dyi
              field_3258: class_85;
          }
        | {
              // 822 obf: bootstrap.wn.r.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.r.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.r._dyh
              field_3257: number;
          }
        | {
              // 822 obf: bootstrap.wn.t.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.t.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.t._dyh
              field_3257: number;
              // 822 obf: bootstrap.wn.t._bei
              field_2855: number;
          }
        | {
              // 822 obf: bootstrap.wn.B.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.B.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.B._dyh
              field_3257: number;
              // 822 obf: bootstrap.wn.B._cpq
              worldId: number;
          }
        | {
              // 822 obf: bootstrap.wn.z.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.z.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.z._dyh
              field_3257: number;
          }
        | {
              // 822 obf: bootstrap.wn.C.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
              // 822 obf: bootstrap.wn.C._dyh
              field_3257: number;
              // 822 obf: bootstrap.wn.C._kb
              ready: boolean;
          }
        | {
              // 822 obf: bootstrap.wn.v.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.v.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 822 obf: bootstrap.wn.y.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.y.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 822 obf: bootstrap.wn.s.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.s.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.s._dyh
              field_3257: number;
              // 822 obf: bootstrap.wn.s._dyf
              field_3256: class_114;
          }
        | {
              // 822 obf: bootstrap.wn.E.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.E.apply
              apply(arg0?: PlayerGroup): void;
          }
        | {
              // 822 obf: bootstrap.wn.F.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.F.apply
              apply(arg0?: PlayerGroup): void;
          }
        | {
              // 822 obf: bootstrap.wn.u.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 822 obf: bootstrap.wn.u.apply
              apply(arg0: PlayerGroup): void;
              // 822 obf: bootstrap.wn.u._dyh
              field_3257: number;
              // 822 obf: bootstrap.wn.u._dyk
              team: number;
          }
    )[];

    // 822 obf: bootstrap.wn.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        class PlayerGroupDeltaXInstanceImpl {
            // 822 obf: bootstrap.wn.x._dyf
            field_3256!: class_114;

            // 822 obf: bootstrap.wn.x.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.x.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.x._dyf
                    field_3256: class_114;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('840 ');
                }
                this.field_3256 = new class_114(arg0, arg1);
            }

            // 822 obf: bootstrap.wn.x.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.x._dyf
                    field_3256: class_114;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2950(this.field_3256);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaAInstanceImpl {
            // 822 obf: bootstrap.wn.A._dyh
            field_3257!: number;

            // 822 obf: bootstrap.wn.A.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.A.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.A._dyh
                    field_3257: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
            }

            // 822 obf: bootstrap.wn.A.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.A._dyh
                    field_3257: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2951(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaDInstanceImpl {
            // 822 obf: bootstrap.wn.D._dyi
            field_3258!: class_85;

            // 822 obf: bootstrap.wn.D.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.D.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.D.apply
                    apply(arg0?: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.D._dyi
                    field_3258: class_85;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('841 ');
                }
                this.field_3258 = new class_85(arg0);
            }

            // 822 obf: bootstrap.wn.D.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.D.apply
                    apply(arg0?: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.D._dyi
                    field_3258: class_85;
                },
                arg0?: PlayerGroup
            ): void {
                (globalThis as typeof globalThis & { group: { method_2962: (arg0: unknown) => void } }).group.method_2962(this.field_3258);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaRInstanceImpl {
            // 822 obf: bootstrap.wn.r._dyh
            field_3257!: number;

            // 822 obf: bootstrap.wn.r.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.r.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.r._dyh
                    field_3257: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
            }

            // 822 obf: bootstrap.wn.r.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.r._dyh
                    field_3257: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2952(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaTInstanceImpl {
            // 822 obf: bootstrap.wn.t._dyh
            field_3257!: number;
            // 822 obf: bootstrap.wn.t._bei
            field_2855!: number;

            // 822 obf: bootstrap.wn.t.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.t.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.t._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.t._bei
                    field_2855: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
                this.field_2855 = arg0.g1();
            }

            // 822 obf: bootstrap.wn.t.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.t._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.t._bei
                    field_2855: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2953(this.field_3257, this.field_2855);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaBInstanceImpl {
            // 822 obf: bootstrap.wn.B._dyh
            field_3257!: number;
            // 822 obf: bootstrap.wn.B._cpq
            worldId!: number;

            // 822 obf: bootstrap.wn.B.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.B.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.B._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.B._cpq
                    worldId: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
                this.worldId = arg0.method_116();
            }

            // 822 obf: bootstrap.wn.B.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.B._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.B._cpq
                    worldId: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2954(this.field_3257, this.worldId);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaZInstanceImpl {
            // 822 obf: bootstrap.wn.z._dyh
            field_3257!: number;

            // 822 obf: bootstrap.wn.z.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.z.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.z._dyh
                    field_3257: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
            }

            // 822 obf: bootstrap.wn.z.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.z._dyh
                    field_3257: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2955(this.field_3257);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaCInstanceImpl {
            // 822 obf: bootstrap.wn.C._dyh
            field_3257!: number;
            // 822 obf: bootstrap.wn.C._kb
            ready!: boolean;

            // 822 obf: bootstrap.wn.C.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.C.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                    // 822 obf: bootstrap.wn.C._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.C._kb
                    ready: boolean;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
                this.ready = arg0.g1() === 1;
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        PlayerGroupDeltaCInstanceImpl.apply = function apply(arg0: { method_2963: (arg0: unknown, arg1: unknown) => void }): void {
            arg0.method_2963(
                (
                    this as {
                        // 822 obf: bootstrap.wn.C.<init>
                        new (): {
                            // 822 obf: bootstrap.wn.C.decode
                            decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                            // 822 obf: bootstrap.wn.C._dyh
                            field_3257: number;
                            // 822 obf: bootstrap.wn.C._kb
                            ready: boolean;
                        };

                        // 822 obf: bootstrap.wn.C.<init>
                        (this: {
                            // 822 obf: bootstrap.wn.C.decode
                            decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                            // 822 obf: bootstrap.wn.C._dyh
                            field_3257: number;
                            // 822 obf: bootstrap.wn.C._kb
                            ready: boolean;
                        }): void;
                        // 822 obf: bootstrap.wn.C.prototype
                        prototype: Pick<
                            {
                                // 822 obf: bootstrap.wn.C.decode
                                decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                                // 822 obf: bootstrap.wn.C._dyh
                                field_3257: number;
                                // 822 obf: bootstrap.wn.C._kb
                                ready: boolean;
                            },
                            'decode'
                        >;

                        // 822 obf: bootstrap.wn.C.apply
                        apply: (arg0: PlayerGroup) => void;
                    } & { field_3257: unknown }
                ).field_3257,
                (
                    this as {
                        // 822 obf: bootstrap.wn.C.<init>
                        new (): {
                            // 822 obf: bootstrap.wn.C.decode
                            decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                            // 822 obf: bootstrap.wn.C._dyh
                            field_3257: number;
                            // 822 obf: bootstrap.wn.C._kb
                            ready: boolean;
                        };

                        // 822 obf: bootstrap.wn.C.<init>
                        (this: {
                            // 822 obf: bootstrap.wn.C.decode
                            decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                            // 822 obf: bootstrap.wn.C._dyh
                            field_3257: number;
                            // 822 obf: bootstrap.wn.C._kb
                            ready: boolean;
                        }): void;
                        // 822 obf: bootstrap.wn.C.prototype
                        prototype: Pick<
                            {
                                // 822 obf: bootstrap.wn.C.decode
                                decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                                // 822 obf: bootstrap.wn.C._dyh
                                field_3257: number;
                                // 822 obf: bootstrap.wn.C._kb
                                ready: boolean;
                            },
                            'decode'
                        >;

                        // 822 obf: bootstrap.wn.C.apply
                        apply: (arg0: PlayerGroup) => void;
                    } & { ready: unknown }
                ).ready
            );
        };
        class PlayerGroupDeltaUInstanceImpl {
            // 822 obf: bootstrap.wn.u._dyh
            field_3257!: number;
            // 822 obf: bootstrap.wn.u._dyk
            team!: number;

            // 822 obf: bootstrap.wn.u.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.u.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.u._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.u._dyk
                    team: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
                this.team = arg0.g1();
            }

            // 822 obf: bootstrap.wn.u.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.u._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.u._dyk
                    team: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2957(this.field_3257, this.team);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaVInstanceImpl {
            // 822 obf: bootstrap.wn.v.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.v.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 822 obf: bootstrap.wn.v.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_2964();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaYInstanceImpl {
            // 822 obf: bootstrap.wn.y.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.y.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 822 obf: bootstrap.wn.y.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_2965();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaSInstanceImpl {
            // 822 obf: bootstrap.wn.s._dyh
            field_3257!: number;
            // 822 obf: bootstrap.wn.s._dyf
            field_3256!: class_114;

            // 822 obf: bootstrap.wn.s.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.s.decode
            decode(
                this: {
                    // 822 obf: bootstrap.wn.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.s._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.s._dyf
                    field_3256: class_114;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3257 = arg0.method_116();
                this.field_3256 = new class_114(arg0, arg1);
            }

            // 822 obf: bootstrap.wn.s.apply
            apply(
                this: {
                    // 822 obf: bootstrap.wn.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 822 obf: bootstrap.wn.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 822 obf: bootstrap.wn.s._dyh
                    field_3257: number;
                    // 822 obf: bootstrap.wn.s._dyf
                    field_3256: class_114;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2956(this.field_3257, this.field_3256);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaEInstanceImpl {
            // 822 obf: bootstrap.wn.E.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.E.decode
            decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {
                if (arg0.method_116() !== -1) {
                    throw new Error();
                }
            }

            // 822 obf: bootstrap.wn.E.apply
            apply(arg0?: PlayerGroup): void {}
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaFInstanceImpl {
            // 822 obf: bootstrap.wn.F.<init>
            constructor() {}

            // 822 obf: bootstrap.wn.F.decode
            decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {
                if (arg0.method_116() !== -1) {
                    throw new Error();
                }
            }

            // 822 obf: bootstrap.wn.F.apply
            apply(arg0?: PlayerGroup): void {}
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 !== undefined && arg1 !== undefined) {
            let var1_2:
                | {
                      // 822 obf: bootstrap.wn.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.x._dyf
                      field_3256: class_114;
                  }
                | {
                      // 822 obf: bootstrap.wn.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.A._dyh
                      field_3257: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.D.apply
                      apply(arg0?: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.D._dyi
                      field_3258: class_85;
                  }
                | {
                      // 822 obf: bootstrap.wn.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.r._dyh
                      field_3257: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.t._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.t._bei
                      field_2855: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.B._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.B._cpq
                      worldId: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.z._dyh
                      field_3257: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                      // 822 obf: bootstrap.wn.C._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.C._kb
                      ready: boolean;
                  }
                | {
                      // 822 obf: bootstrap.wn.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.s._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.s._dyf
                      field_3256: class_114;
                  }
                | {
                      // 822 obf: bootstrap.wn.E.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.E.apply
                      apply(arg0?: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.F.apply
                      apply(arg0?: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.u._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.u._dyk
                      team: number;
                  };

            const var2_2 = arg0.method_832();
            this.#field_1 = arg0.g4();
            let var3 = arg0.g1();
            this.#field_2 = new Array<
                | {
                      // 822 obf: bootstrap.wn.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.x._dyf
                      field_3256: class_114;
                  }
                | {
                      // 822 obf: bootstrap.wn.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.A._dyh
                      field_3257: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.D.apply
                      apply(arg0?: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.D._dyi
                      field_3258: class_85;
                  }
                | {
                      // 822 obf: bootstrap.wn.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.r._dyh
                      field_3257: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.t._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.t._bei
                      field_2855: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.B._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.B._cpq
                      worldId: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.z._dyh
                      field_3257: number;
                  }
                | {
                      // 822 obf: bootstrap.wn.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;
                      // 822 obf: bootstrap.wn.C._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.C._kb
                      ready: boolean;
                  }
                | {
                      // 822 obf: bootstrap.wn.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.s._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.s._dyf
                      field_3256: class_114;
                  }
                | {
                      // 822 obf: bootstrap.wn.E.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.E.apply
                      apply(arg0?: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.F.apply
                      apply(arg0?: PlayerGroup): void;
                  }
                | {
                      // 822 obf: bootstrap.wn.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 822 obf: bootstrap.wn.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 822 obf: bootstrap.wn.u._dyh
                      field_3257: number;
                      // 822 obf: bootstrap.wn.u._dyk
                      team: number;
                  }
            >();
            while (var3 !== 0) {
                const selector = var3;
                if (selector === field_5946) {
                    var1_2 = new PlayerGroupDeltaXInstanceImpl();
                } else if (selector === field_5947) {
                    var1_2 = new PlayerGroupDeltaAInstanceImpl();
                } else if (selector === field_5948) {
                    var1_2 = new PlayerGroupDeltaDInstanceImpl();
                } else if (selector === field_5949) {
                    var1_2 = new PlayerGroupDeltaRInstanceImpl();
                } else if (selector === field_5950) {
                    var1_2 = new PlayerGroupDeltaTInstanceImpl();
                } else if (selector === field_5951) {
                    var1_2 = new PlayerGroupDeltaBInstanceImpl();
                } else if (selector === field_5952) {
                    var1_2 = new PlayerGroupDeltaZInstanceImpl();
                } else if (selector === field_5953) {
                    var1_2 = new PlayerGroupDeltaCInstanceImpl();
                } else if (selector === field_5954) {
                    var1_2 = new PlayerGroupDeltaVInstanceImpl();
                } else if (selector === field_5955) {
                    var1_2 = new PlayerGroupDeltaYInstanceImpl();
                } else if (selector === field_5956) {
                    var1_2 = new PlayerGroupDeltaSInstanceImpl();
                } else if (selector === field_5957) {
                    var1_2 = new PlayerGroupDeltaEInstanceImpl();
                } else if (selector === field_5958) {
                    var1_2 = new PlayerGroupDeltaFInstanceImpl();
                } else if (selector === field_5959) {
                    var1_2 = new PlayerGroupDeltaUInstanceImpl();
                } else {
                    throw new Error();
                }
                var1_2.decode(arg0, arg1);
                this.#field_2.push(var1_2);
                var3 = arg0.g1();
            }
        } else {
            throw new Error('845 ');
        }
    }

    // 822 obf: bootstrap.wn._dyc
    method_2958(): number {
        return this.#field_1;
    }

    // 822 obf: bootstrap.wn._dyd
    method_2959(arg0: PlayerGroup): void {
        if (arg0.method_2958() !== this.#field_1) {
            throw new Error('839 ');
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            const update = this.#field_2[var1_2];
            if (!('apply' in update)) throw new TypeError();
            update.apply(arg0);
        }
        arg0.method_2961();
    }

    // 822 obf: bootstrap.wn._dye
    method_2960(): boolean {
        return this.#field_2.length > 0;
    }
}
