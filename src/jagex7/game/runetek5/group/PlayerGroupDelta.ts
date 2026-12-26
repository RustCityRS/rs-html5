import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

import type { PlayerGroup } from './PlayerGroup';
import { class_78 } from '../../../unidentified/class_78';
import { PlayerGroupMember } from './PlayerGroupMember';

// 854 obf: bootstrap.ben.x

// 854 obf: bootstrap.ben.A

// 854 obf: bootstrap.ben.D

// 854 obf: bootstrap.ben.r

// 854 obf: bootstrap.ben.t

// 854 obf: bootstrap.ben.B

// 854 obf: bootstrap.ben.z

// 854 obf: bootstrap.ben.C

// 854 obf: bootstrap.ben.v

// 854 obf: bootstrap.ben.y

// 854 obf: bootstrap.ben.s

// 854 obf: bootstrap.ben.E

// 854 obf: bootstrap.ben.F

// 854 obf: bootstrap.ben.u

// 854 obf: bootstrap.ben.b
const field_6014 = 1;
// 854 obf: bootstrap.ben.o
const field_6015 = 2;
// 854 obf: bootstrap.ben.q
const field_6016 = 3;
// 854 obf: bootstrap.ben.m
const field_6017 = 4;
// 854 obf: bootstrap.ben.i
const field_6018 = 5;
// 854 obf: bootstrap.ben.j
const field_6019 = 6;
// 854 obf: bootstrap.ben.n
const field_6020 = 7;
// 854 obf: bootstrap.ben.d
const field_6021 = 8;
// 854 obf: bootstrap.ben.c
const field_6022 = 9;
// 854 obf: bootstrap.ben.k
const field_6023 = 10;
// 854 obf: bootstrap.ben.e
const field_6024 = 11;
// 854 obf: bootstrap.ben.a
const field_6025 = 12;
// 854 obf: bootstrap.ben.h
const field_6026 = 13;
// 854 obf: bootstrap.ben.g
const field_6027 = 14;

// 854 obf: bootstrap.ben
export class PlayerGroupDelta {
    readonly #field_1: number = -1;
    readonly #field_2: (
        | {
              // 854 obf: bootstrap.ben.x.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.x.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.x._dvu
              field_3346: PlayerGroupMember;
          }
        | {
              // 854 obf: bootstrap.ben.A.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.A.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.A._dvv
              field_62: number;
          }
        | {
              // 854 obf: bootstrap.ben.D.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.D.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.D._dvw
              field_3347: class_78;
          }
        | {
              // 854 obf: bootstrap.ben.r.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.r.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.r._dvv
              field_62: number;
          }
        | {
              // 854 obf: bootstrap.ben.t.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.t.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.t._dvv
              field_62: number;
              // 854 obf: bootstrap.ben.t._bec
              field_60: number;
          }
        | {
              // 854 obf: bootstrap.ben.B.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.B.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.B._dvv
              field_62: number;
              // 854 obf: bootstrap.ben.B._cpz
              worldId: number;
          }
        | {
              // 854 obf: bootstrap.ben.z.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.z.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.z._dvv
              field_62: number;
          }
        | {
              // 854 obf: bootstrap.ben.C.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.C.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.C._dvv
              field_62: number;
              // 854 obf: bootstrap.ben.C._kd
              ready: boolean;
          }
        | {
              // 854 obf: bootstrap.ben.v.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.v.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 854 obf: bootstrap.ben.y.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.y.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 854 obf: bootstrap.ben.s.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.s.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.s._dvv
              field_62: number;
              // 854 obf: bootstrap.ben.s._dvu
              field_3346: PlayerGroupMember;
          }
        | {
              // 854 obf: bootstrap.ben.E.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.E.apply
              apply(arg0: PlayerGroup): undefined;
              // 854 obf: bootstrap.ben.E._dwa
              field_3348: { id: number; value: number | Int64Parts } | null | undefined;
          }
        | {
              // 854 obf: bootstrap.ben.F.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.F.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.F._dwb
              field_3349: number;
              // 854 obf: bootstrap.ben.F._dwd
              field_3350: number;
          }
        | {
              // 854 obf: bootstrap.ben.u.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 854 obf: bootstrap.ben.u.apply
              apply(arg0: PlayerGroup): void;
              // 854 obf: bootstrap.ben.u._dvv
              field_62: number;
              // 854 obf: bootstrap.ben.u._dvy
              team: number;
          }
    )[];

    // 854 obf: bootstrap.ben.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        class PlayerGroupDeltaXInstanceImpl {
            // 854 obf: bootstrap.ben.x._dvu
            field_3346!: PlayerGroupMember;

            // 854 obf: bootstrap.ben.x.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.x.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.x._dvu
                    field_3346: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('1103 ');
                }
                this.field_3346 = new PlayerGroupMember(arg0, arg1);
            }

            // 854 obf: bootstrap.ben.x.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.x._dvu
                    field_3346: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2827(this.field_3346);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaAInstanceImpl {
            // 854 obf: bootstrap.ben.A._dvv
            field_62!: number;

            // 854 obf: bootstrap.ben.A.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.A.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.A._dvv
                    field_62: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
            }

            // 854 obf: bootstrap.ben.A.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.A._dvv
                    field_62: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2828(this.field_62);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaDInstanceImpl {
            // 854 obf: bootstrap.ben.D._dvw
            field_3347!: class_78;

            // 854 obf: bootstrap.ben.D.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.D.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.D._dvw
                    field_3347: class_78;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('1104 ');
                }
                this.field_3347 = new class_78(arg0);
            }

            // 854 obf: bootstrap.ben.D.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.D._dvw
                    field_3347: class_78;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2843(this.field_3347);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaRInstanceImpl {
            // 854 obf: bootstrap.ben.r._dvv
            field_62!: number;

            // 854 obf: bootstrap.ben.r.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.r.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.r._dvv
                    field_62: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
            }

            // 854 obf: bootstrap.ben.r.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.r._dvv
                    field_62: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2829(this.field_62);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaTInstanceImpl {
            // 854 obf: bootstrap.ben.t._dvv
            field_62!: number;
            // 854 obf: bootstrap.ben.t._bec
            field_60!: number;

            // 854 obf: bootstrap.ben.t.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.t.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.t._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.t._bec
                    field_60: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
                this.field_60 = arg0.g1();
            }

            // 854 obf: bootstrap.ben.t.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.t._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.t._bec
                    field_60: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2830(this.field_62, this.field_60);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaBInstanceImpl {
            // 854 obf: bootstrap.ben.B._dvv
            field_62!: number;
            // 854 obf: bootstrap.ben.B._cpz
            worldId!: number;

            // 854 obf: bootstrap.ben.B.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.B.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.B._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.B._cpz
                    worldId: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
                this.worldId = arg0.method_112();
            }

            // 854 obf: bootstrap.ben.B.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.B._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.B._cpz
                    worldId: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2831(this.field_62, this.worldId);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaZInstanceImpl {
            // 854 obf: bootstrap.ben.z._dvv
            field_62!: number;

            // 854 obf: bootstrap.ben.z.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.z.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.z._dvv
                    field_62: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
            }

            // 854 obf: bootstrap.ben.z.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.z._dvv
                    field_62: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2832(this.field_62);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaCInstanceImpl {
            // 854 obf: bootstrap.ben.C._dvv
            field_62!: number;
            // 854 obf: bootstrap.ben.C._kd
            ready!: boolean;

            // 854 obf: bootstrap.ben.C.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.C.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.C._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.C._kd
                    ready: boolean;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
                this.ready = arg0.g1() === 1;
            }

            // 854 obf: bootstrap.ben.C.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.C._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.C._kd
                    ready: boolean;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2833(this.field_62, this.ready);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaUInstanceImpl {
            // 854 obf: bootstrap.ben.u._dvv
            field_62!: number;
            // 854 obf: bootstrap.ben.u._dvy
            team!: number;

            // 854 obf: bootstrap.ben.u.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.u.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.u._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.u._dvy
                    team: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
                this.team = arg0.g1();
            }

            // 854 obf: bootstrap.ben.u.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.u._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.u._dvy
                    team: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2837(this.field_62, this.team);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaVInstanceImpl {
            // 854 obf: bootstrap.ben.v.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.v.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 854 obf: bootstrap.ben.v.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_2844();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaYInstanceImpl {
            // 854 obf: bootstrap.ben.y.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.y.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 854 obf: bootstrap.ben.y.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_2845();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaSInstanceImpl {
            // 854 obf: bootstrap.ben.s._dvv
            field_62!: number;
            // 854 obf: bootstrap.ben.s._dvu
            field_3346!: PlayerGroupMember;

            // 854 obf: bootstrap.ben.s.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.s.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.s._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.s._dvu
                    field_3346: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_62 = arg0.method_112();
                this.field_3346 = new PlayerGroupMember(arg0, arg1);
            }

            // 854 obf: bootstrap.ben.s.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.s._dvv
                    field_62: number;
                    // 854 obf: bootstrap.ben.s._dvu
                    field_3346: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2834(this.field_62, this.field_3346);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaEInstanceImpl {
            // 854 obf: bootstrap.ben.E._dwa
            field_3348: { id: number; value: number | Int64Parts } | null | undefined;

            // 854 obf: bootstrap.ben.E.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.E.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 854 obf: bootstrap.ben.E._dwa
                    field_3348: { id: number; value: number | Int64Parts } | null | undefined;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.getPos();
                if (arg0.method_112() !== 65535) {
                    arg0.setPos(var1);
                    this.field_3348 = arg1.method_2835().method_2813(arg0);
                } else {
                    this.field_3348 = undefined;
                }
            }

            // 854 obf: bootstrap.ben.E.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 854 obf: bootstrap.ben.E._dwa
                    field_3348: { id: number; value: number | Int64Parts } | null | undefined;
                },
                arg0: PlayerGroup
            ): undefined {
                if (this.field_3348 === undefined) {
                    return;
                }
                const variables = arg0.method_2836();
                const types = arg1.method_2835();
                if (this.field_3348 === null) throw new TypeError();
                const type = types.list(this.field_3348.id);
                if (type === null) throw new TypeError();
                variables.setVarValue(type, this.field_3348.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaFInstanceImpl {
            // 854 obf: bootstrap.ben.F._dwb
            field_3349!: number;
            // 854 obf: bootstrap.ben.F._dwd
            field_3350!: number;

            // 854 obf: bootstrap.ben.F.<init>
            constructor() {}

            // 854 obf: bootstrap.ben.F.decode
            decode(
                this: {
                    // 854 obf: bootstrap.ben.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.F._dwb
                    field_3349: number;
                    // 854 obf: bootstrap.ben.F._dwd
                    field_3350: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.method_112();
                if (var1 !== 65535) {
                    this.field_3349 = var1;
                    this.field_3350 = arg0.g4();
                } else {
                    this.field_3349 = -1;
                    this.field_3350 = 0;
                }
            }

            // 854 obf: bootstrap.ben.F.apply
            apply(
                this: {
                    // 854 obf: bootstrap.ben.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 854 obf: bootstrap.ben.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 854 obf: bootstrap.ben.F._dwb
                    field_3349: number;
                    // 854 obf: bootstrap.ben.F._dwd
                    field_3350: number;
                },
                arg0: PlayerGroup
            ): void {
                if (this.field_3349 !== -1) {
                    const variables = arg0.method_2836();
                    const types = arg1.method_2841?.();
                    if (types === undefined) throw new TypeError();
                    const type = types.list(this.field_3349);
                    if (type === null) throw new TypeError();
                    variables.setVarBitValue(type, this.field_3350);
                }
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 !== undefined && arg1 !== undefined) {
            let var1_2:
                | {
                      // 854 obf: bootstrap.ben.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.x._dvu
                      field_3346: PlayerGroupMember;
                  }
                | {
                      // 854 obf: bootstrap.ben.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.A._dvv
                      field_62: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.D._dvw
                      field_3347: class_78;
                  }
                | {
                      // 854 obf: bootstrap.ben.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.r._dvv
                      field_62: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.t._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.t._bec
                      field_60: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.B._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.B._cpz
                      worldId: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.z._dvv
                      field_62: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.C._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.C._kd
                      ready: boolean;
                  }
                | {
                      // 854 obf: bootstrap.ben.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 854 obf: bootstrap.ben.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 854 obf: bootstrap.ben.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.s._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.s._dvu
                      field_3346: PlayerGroupMember;
                  }
                | {
                      // 854 obf: bootstrap.ben.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 854 obf: bootstrap.ben.E._dwa
                      field_3348: { id: number; value: number | Int64Parts } | null | undefined;
                  }
                | {
                      // 854 obf: bootstrap.ben.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.F._dwb
                      field_3349: number;
                      // 854 obf: bootstrap.ben.F._dwd
                      field_3350: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.u._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.u._dvy
                      team: number;
                  };

            const var2_2 = arg0.method_114();
            this.#field_1 = arg0.g4();
            let var3 = arg0.g1();
            this.#field_2 = new Array<
                | {
                      // 854 obf: bootstrap.ben.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.x._dvu
                      field_3346: PlayerGroupMember;
                  }
                | {
                      // 854 obf: bootstrap.ben.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.A._dvv
                      field_62: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.D._dvw
                      field_3347: class_78;
                  }
                | {
                      // 854 obf: bootstrap.ben.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.r._dvv
                      field_62: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.t._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.t._bec
                      field_60: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.B._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.B._cpz
                      worldId: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.z._dvv
                      field_62: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.C._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.C._kd
                      ready: boolean;
                  }
                | {
                      // 854 obf: bootstrap.ben.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 854 obf: bootstrap.ben.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 854 obf: bootstrap.ben.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.s._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.s._dvu
                      field_3346: PlayerGroupMember;
                  }
                | {
                      // 854 obf: bootstrap.ben.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 854 obf: bootstrap.ben.E._dwa
                      field_3348: { id: number; value: number | Int64Parts } | null | undefined;
                  }
                | {
                      // 854 obf: bootstrap.ben.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.F._dwb
                      field_3349: number;
                      // 854 obf: bootstrap.ben.F._dwd
                      field_3350: number;
                  }
                | {
                      // 854 obf: bootstrap.ben.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 854 obf: bootstrap.ben.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 854 obf: bootstrap.ben.u._dvv
                      field_62: number;
                      // 854 obf: bootstrap.ben.u._dvy
                      team: number;
                  }
            >();
            while (var3 !== 0) {
                const selector = var3;
                if (selector === field_6014) {
                    var1_2 = new PlayerGroupDeltaXInstanceImpl();
                } else if (selector === field_6015) {
                    var1_2 = new PlayerGroupDeltaAInstanceImpl();
                } else if (selector === field_6016) {
                    var1_2 = new PlayerGroupDeltaDInstanceImpl();
                } else if (selector === field_6017) {
                    var1_2 = new PlayerGroupDeltaRInstanceImpl();
                } else if (selector === field_6018) {
                    var1_2 = new PlayerGroupDeltaTInstanceImpl();
                } else if (selector === field_6019) {
                    var1_2 = new PlayerGroupDeltaBInstanceImpl();
                } else if (selector === field_6020) {
                    var1_2 = new PlayerGroupDeltaZInstanceImpl();
                } else if (selector === field_6021) {
                    var1_2 = new PlayerGroupDeltaCInstanceImpl();
                } else if (selector === field_6022) {
                    var1_2 = new PlayerGroupDeltaVInstanceImpl();
                } else if (selector === field_6023) {
                    var1_2 = new PlayerGroupDeltaYInstanceImpl();
                } else if (selector === field_6024) {
                    var1_2 = new PlayerGroupDeltaSInstanceImpl();
                } else if (selector === field_6025) {
                    var1_2 = new PlayerGroupDeltaEInstanceImpl();
                } else if (selector === field_6026) {
                    var1_2 = new PlayerGroupDeltaFInstanceImpl();
                } else if (selector === field_6027) {
                    var1_2 = new PlayerGroupDeltaUInstanceImpl();
                } else {
                    throw new Error();
                }
                var1_2.decode(arg0, arg1);
                this.#field_2.push(var1_2);
                var3 = arg0.g1();
            }
        } else {
            throw new Error('1106 ');
        }
    }

    // 854 obf: bootstrap.ben._dvr
    method_2838(): number {
        return this.#field_1;
    }

    // 854 obf: bootstrap.ben._dvs
    method_2839(arg0: PlayerGroup): void {
        if (arg0.method_2838() !== this.#field_1) {
            throw new Error('1102 ');
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            this.#field_2[var1_2].apply(arg0);
        }
        arg0.method_2842();
    }

    // 854 obf: bootstrap.ben._dvt
    method_2840(): boolean {
        return this.#field_2.length > 0;
    }
}
