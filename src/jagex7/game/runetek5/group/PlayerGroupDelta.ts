import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

import type { PlayerGroup } from './PlayerGroup';
import { class_77 } from '../../../unidentified/class_77';
import { PlayerGroupMember } from './PlayerGroupMember';

// 831 obf: bootstrap.bz.x

// 831 obf: bootstrap.bz.A

// 831 obf: bootstrap.bz.D

// 831 obf: bootstrap.bz.r

// 831 obf: bootstrap.bz.t

// 831 obf: bootstrap.bz.B

// 831 obf: bootstrap.bz.z

// 831 obf: bootstrap.bz.C

// 831 obf: bootstrap.bz.v

// 831 obf: bootstrap.bz.y

// 831 obf: bootstrap.bz.s

// 831 obf: bootstrap.bz.E

// 831 obf: bootstrap.bz.F

// 831 obf: bootstrap.bz.u

// 831 obf: bootstrap.bz.b
const field_6634 = 1;
// 831 obf: bootstrap.bz.o
const field_6635 = 2;
// 831 obf: bootstrap.bz.q
const field_6636 = 3;
// 831 obf: bootstrap.bz.m
const field_6637 = 4;
// 831 obf: bootstrap.bz.i
const field_6638 = 5;
// 831 obf: bootstrap.bz.j
const field_6639 = 6;
// 831 obf: bootstrap.bz.n
const field_6640 = 7;
// 831 obf: bootstrap.bz.d
const field_6641 = 8;
// 831 obf: bootstrap.bz.c
const field_6642 = 9;
// 831 obf: bootstrap.bz.k
const field_6643 = 10;
// 831 obf: bootstrap.bz.e
const field_6644 = 11;
// 831 obf: bootstrap.bz.a
const field_6645 = 12;
// 831 obf: bootstrap.bz.h
const field_6646 = 13;
// 831 obf: bootstrap.bz.g
const field_6647 = 14;

// 831 obf: bootstrap.bz
export class PlayerGroupDelta {
    readonly #field_1: number = -1;
    readonly #field_2: (
        | {
              // 831 obf: bootstrap.bz.x.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.x.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.x._dyl
              field_3684: PlayerGroupMember;
          }
        | {
              // 831 obf: bootstrap.bz.A.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.A.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.A._dyn
              field_3503: number;
          }
        | {
              // 831 obf: bootstrap.bz.D.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.D.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.D._dyp
              field_4087: class_77;
          }
        | {
              // 831 obf: bootstrap.bz.r.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.r.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.r._dyn
              field_3503: number;
          }
        | {
              // 831 obf: bootstrap.bz.t.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.t.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.t._dyn
              field_3503: number;
              // 831 obf: bootstrap.bz.t._bew
              field_3060: number;
          }
        | {
              // 831 obf: bootstrap.bz.B.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.B.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.B._dyn
              field_3503: number;
              // 831 obf: bootstrap.bz.B._cql
              worldId: number;
          }
        | {
              // 831 obf: bootstrap.bz.z.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.z.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.z._dyn
              field_3503: number;
          }
        | {
              // 831 obf: bootstrap.bz.C.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.C.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.C._dyn
              field_3503: number;
              // 831 obf: bootstrap.bz.C._kb
              ready: boolean;
          }
        | {
              // 831 obf: bootstrap.bz.v.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.v.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 831 obf: bootstrap.bz.y.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.y.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 831 obf: bootstrap.bz.s.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.s.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.s._dyn
              field_3503: number;
              // 831 obf: bootstrap.bz.s._dyl
              field_3684: PlayerGroupMember;
          }
        | {
              // 831 obf: bootstrap.bz.E.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.E.apply
              apply(arg0: PlayerGroup): undefined;
              // 831 obf: bootstrap.bz.E._dyr
              field_4088: { id: number; value: number | Int64Parts } | null | undefined;
          }
        | {
              // 831 obf: bootstrap.bz.F.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.F.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.F._dyt
              field_4089: number;
              // 831 obf: bootstrap.bz.F._dyu
              field_4090: number;
          }
        | {
              // 831 obf: bootstrap.bz.u.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 831 obf: bootstrap.bz.u.apply
              apply(arg0: PlayerGroup): void;
              // 831 obf: bootstrap.bz.u._dyn
              field_3503: number;
              // 831 obf: bootstrap.bz.u._dyq
              team: number;
          }
    )[];

    // 831 obf: bootstrap.bz.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        class PlayerGroupDeltaXInstanceImpl {
            // 831 obf: bootstrap.bz.x._dyl
            field_3684!: PlayerGroupMember;

            // 831 obf: bootstrap.bz.x.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.x.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.x._dyl
                    field_3684: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('103 ');
                }
                this.field_3684 = new PlayerGroupMember(arg0, arg1);
            }

            // 831 obf: bootstrap.bz.x.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.x._dyl
                    field_3684: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3771(this.field_3684);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaAInstanceImpl {
            // 831 obf: bootstrap.bz.A._dyn
            field_3503!: number;

            // 831 obf: bootstrap.bz.A.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.A.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.A._dyn
                    field_3503: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
            }

            // 831 obf: bootstrap.bz.A.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.A._dyn
                    field_3503: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3772(this.field_3503);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaDInstanceImpl {
            // 831 obf: bootstrap.bz.D._dyp
            field_4087!: class_77;

            // 831 obf: bootstrap.bz.D.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.D.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.D._dyp
                    field_4087: class_77;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('104 ');
                }
                this.field_4087 = new class_77(arg0);
            }

            // 831 obf: bootstrap.bz.D.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.D._dyp
                    field_4087: class_77;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3773(this.field_4087);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaRInstanceImpl {
            // 831 obf: bootstrap.bz.r._dyn
            field_3503!: number;

            // 831 obf: bootstrap.bz.r.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.r.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.r._dyn
                    field_3503: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
            }

            // 831 obf: bootstrap.bz.r.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.r._dyn
                    field_3503: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3774(this.field_3503);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaTInstanceImpl {
            // 831 obf: bootstrap.bz.t._dyn
            field_3503!: number;
            // 831 obf: bootstrap.bz.t._bew
            field_3060!: number;

            // 831 obf: bootstrap.bz.t.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.t.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.t._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.t._bew
                    field_3060: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
                this.field_3060 = arg0.g1();
            }

            // 831 obf: bootstrap.bz.t.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.t._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.t._bew
                    field_3060: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3775(this.field_3503, this.field_3060);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaBInstanceImpl {
            // 831 obf: bootstrap.bz.B._dyn
            field_3503!: number;
            // 831 obf: bootstrap.bz.B._cql
            worldId!: number;

            // 831 obf: bootstrap.bz.B.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.B.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.B._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.B._cql
                    worldId: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
                this.worldId = arg0.method_226();
            }

            // 831 obf: bootstrap.bz.B.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.B._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.B._cql
                    worldId: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3776(this.field_3503, this.worldId);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaZInstanceImpl {
            // 831 obf: bootstrap.bz.z._dyn
            field_3503!: number;

            // 831 obf: bootstrap.bz.z.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.z.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.z._dyn
                    field_3503: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
            }

            // 831 obf: bootstrap.bz.z.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.z._dyn
                    field_3503: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3777(this.field_3503);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaCInstanceImpl {
            // 831 obf: bootstrap.bz.C._dyn
            field_3503!: number;
            // 831 obf: bootstrap.bz.C._kb
            ready!: boolean;

            // 831 obf: bootstrap.bz.C.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.C.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.C._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.C._kb
                    ready: boolean;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
                this.ready = arg0.g1() === 1;
            }

            // 831 obf: bootstrap.bz.C.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.C._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.C._kb
                    ready: boolean;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3778(this.field_3503, this.ready);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaUInstanceImpl {
            // 831 obf: bootstrap.bz.u._dyn
            field_3503!: number;
            // 831 obf: bootstrap.bz.u._dyq
            team!: number;

            // 831 obf: bootstrap.bz.u.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.u.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.u._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.u._dyq
                    team: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
                this.team = arg0.g1();
            }

            // 831 obf: bootstrap.bz.u.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.u._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.u._dyq
                    team: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3779(this.field_3503, this.team);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaVInstanceImpl {
            // 831 obf: bootstrap.bz.v.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.v.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 831 obf: bootstrap.bz.v.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_3780();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaYInstanceImpl {
            // 831 obf: bootstrap.bz.y.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.y.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 831 obf: bootstrap.bz.y.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_3781();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaSInstanceImpl {
            // 831 obf: bootstrap.bz.s._dyn
            field_3503!: number;
            // 831 obf: bootstrap.bz.s._dyl
            field_3684!: PlayerGroupMember;

            // 831 obf: bootstrap.bz.s.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.s.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.s._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.s._dyl
                    field_3684: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3503 = arg0.method_226();
                this.field_3684 = new PlayerGroupMember(arg0, arg1);
            }

            // 831 obf: bootstrap.bz.s.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.s._dyn
                    field_3503: number;
                    // 831 obf: bootstrap.bz.s._dyl
                    field_3684: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3782(this.field_3503, this.field_3684);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaEInstanceImpl {
            // 831 obf: bootstrap.bz.E._dyr
            field_4088: { id: number; value: number | Int64Parts } | null | undefined;

            // 831 obf: bootstrap.bz.E.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.E.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 831 obf: bootstrap.bz.E._dyr
                    field_4088: { id: number; value: number | Int64Parts } | null | undefined;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.getPos();
                if (arg0.method_226() !== 65535) {
                    arg0.setPos(var1);
                    this.field_4088 = arg1.method_3783().method_3296(arg0);
                } else {
                    this.field_4088 = undefined;
                }
            }

            // 831 obf: bootstrap.bz.E.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 831 obf: bootstrap.bz.E._dyr
                    field_4088: { id: number; value: number | Int64Parts } | null | undefined;
                },
                arg0: PlayerGroup
            ): undefined {
                if (this.field_4088 === undefined) {
                    return;
                }
                const variables = arg0.method_3765();
                const types = arg1.method_3783();
                if (this.field_4088 === null) throw new TypeError();
                const type = types.list(this.field_4088.id);
                if (type === null) throw new TypeError();
                variables.setVarValue(type, this.field_4088.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaFInstanceImpl {
            // 831 obf: bootstrap.bz.F._dyt
            field_4089!: number;
            // 831 obf: bootstrap.bz.F._dyu
            field_4090!: number;

            // 831 obf: bootstrap.bz.F.<init>
            constructor() {}

            // 831 obf: bootstrap.bz.F.decode
            decode(
                this: {
                    // 831 obf: bootstrap.bz.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.F._dyt
                    field_4089: number;
                    // 831 obf: bootstrap.bz.F._dyu
                    field_4090: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.method_226();
                if (var1 !== 65535) {
                    this.field_4089 = var1;
                    this.field_4090 = arg0.g4();
                } else {
                    this.field_4089 = -1;
                    this.field_4090 = 0;
                }
            }

            // 831 obf: bootstrap.bz.F.apply
            apply(
                this: {
                    // 831 obf: bootstrap.bz.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 831 obf: bootstrap.bz.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 831 obf: bootstrap.bz.F._dyt
                    field_4089: number;
                    // 831 obf: bootstrap.bz.F._dyu
                    field_4090: number;
                },
                arg0: PlayerGroup
            ): void {
                if (this.field_4089 !== -1) {
                    const variables = arg0.method_3765();
                    const types = arg1.method_3786?.();
                    if (types === undefined) throw new TypeError();
                    const type = types.list(this.field_4089);
                    if (type === null) throw new TypeError();
                    variables.setVarBitValue(type, this.field_4090);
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
                      // 831 obf: bootstrap.bz.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.x._dyl
                      field_3684: PlayerGroupMember;
                  }
                | {
                      // 831 obf: bootstrap.bz.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.A._dyn
                      field_3503: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.D._dyp
                      field_4087: class_77;
                  }
                | {
                      // 831 obf: bootstrap.bz.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.r._dyn
                      field_3503: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.t._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.t._bew
                      field_3060: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.B._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.B._cql
                      worldId: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.z._dyn
                      field_3503: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.C._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.C._kb
                      ready: boolean;
                  }
                | {
                      // 831 obf: bootstrap.bz.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 831 obf: bootstrap.bz.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 831 obf: bootstrap.bz.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.s._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.s._dyl
                      field_3684: PlayerGroupMember;
                  }
                | {
                      // 831 obf: bootstrap.bz.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 831 obf: bootstrap.bz.E._dyr
                      field_4088: { id: number; value: number | Int64Parts } | null | undefined;
                  }
                | {
                      // 831 obf: bootstrap.bz.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.F._dyt
                      field_4089: number;
                      // 831 obf: bootstrap.bz.F._dyu
                      field_4090: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.u._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.u._dyq
                      team: number;
                  };

            const var2_2 = arg0.method_231();
            this.#field_1 = arg0.g4();
            let var3 = arg0.g1();
            this.#field_2 = new Array<
                | {
                      // 831 obf: bootstrap.bz.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.x._dyl
                      field_3684: PlayerGroupMember;
                  }
                | {
                      // 831 obf: bootstrap.bz.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.A._dyn
                      field_3503: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.D._dyp
                      field_4087: class_77;
                  }
                | {
                      // 831 obf: bootstrap.bz.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.r._dyn
                      field_3503: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.t._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.t._bew
                      field_3060: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.B._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.B._cql
                      worldId: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.z._dyn
                      field_3503: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.C._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.C._kb
                      ready: boolean;
                  }
                | {
                      // 831 obf: bootstrap.bz.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 831 obf: bootstrap.bz.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 831 obf: bootstrap.bz.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.s._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.s._dyl
                      field_3684: PlayerGroupMember;
                  }
                | {
                      // 831 obf: bootstrap.bz.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 831 obf: bootstrap.bz.E._dyr
                      field_4088: { id: number; value: number | Int64Parts } | null | undefined;
                  }
                | {
                      // 831 obf: bootstrap.bz.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.F._dyt
                      field_4089: number;
                      // 831 obf: bootstrap.bz.F._dyu
                      field_4090: number;
                  }
                | {
                      // 831 obf: bootstrap.bz.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 831 obf: bootstrap.bz.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 831 obf: bootstrap.bz.u._dyn
                      field_3503: number;
                      // 831 obf: bootstrap.bz.u._dyq
                      team: number;
                  }
            >();
            while (var3 !== 0) {
                const selector = var3;
                if (selector === field_6634) {
                    var1_2 = new PlayerGroupDeltaXInstanceImpl();
                } else if (selector === field_6635) {
                    var1_2 = new PlayerGroupDeltaAInstanceImpl();
                } else if (selector === field_6636) {
                    var1_2 = new PlayerGroupDeltaDInstanceImpl();
                } else if (selector === field_6637) {
                    var1_2 = new PlayerGroupDeltaRInstanceImpl();
                } else if (selector === field_6638) {
                    var1_2 = new PlayerGroupDeltaTInstanceImpl();
                } else if (selector === field_6639) {
                    var1_2 = new PlayerGroupDeltaBInstanceImpl();
                } else if (selector === field_6640) {
                    var1_2 = new PlayerGroupDeltaZInstanceImpl();
                } else if (selector === field_6641) {
                    var1_2 = new PlayerGroupDeltaCInstanceImpl();
                } else if (selector === field_6642) {
                    var1_2 = new PlayerGroupDeltaVInstanceImpl();
                } else if (selector === field_6643) {
                    var1_2 = new PlayerGroupDeltaYInstanceImpl();
                } else if (selector === field_6644) {
                    var1_2 = new PlayerGroupDeltaSInstanceImpl();
                } else if (selector === field_6645) {
                    var1_2 = new PlayerGroupDeltaEInstanceImpl();
                } else if (selector === field_6646) {
                    var1_2 = new PlayerGroupDeltaFInstanceImpl();
                } else if (selector === field_6647) {
                    var1_2 = new PlayerGroupDeltaUInstanceImpl();
                } else {
                    throw new Error();
                }
                var1_2.decode(arg0, arg1);
                this.#field_2.push(var1_2);
                var3 = arg0.g1();
            }
        } else {
            throw new Error('106 ');
        }
    }

    // 831 obf: bootstrap.bz._dyh
    method_3768(): number {
        return this.#field_1;
    }

    // 831 obf: bootstrap.bz._dyi
    method_3784(arg0: PlayerGroup): void {
        if (arg0.method_3768() !== this.#field_1) {
            throw new Error('102 ');
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            this.#field_2[var1_2].apply(arg0);
        }
        arg0.method_3769();
    }

    // 831 obf: bootstrap.bz._dyj
    method_3785(): boolean {
        return this.#field_2.length > 0;
    }
}
