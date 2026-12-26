import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

import type { PlayerGroup } from './PlayerGroup';
import { PlayerGroupBanned } from './PlayerGroupBanned';
import { PlayerGroupMember } from './PlayerGroupMember';

// 858 obf: bootstrap.mz.x

// 858 obf: bootstrap.mz.A

// 858 obf: bootstrap.mz.D

// 858 obf: bootstrap.mz.r

// 858 obf: bootstrap.mz.t

// 858 obf: bootstrap.mz.B

// 858 obf: bootstrap.mz.z

// 858 obf: bootstrap.mz.C

// 858 obf: bootstrap.mz.v

// 858 obf: bootstrap.mz.y

// 858 obf: bootstrap.mz.s

// 858 obf: bootstrap.mz.E

// 858 obf: bootstrap.mz.F

// 858 obf: bootstrap.mz.u

// 858 obf: bootstrap.mz.b
const field_4183 = 1;
// 858 obf: bootstrap.mz.o
const field_4184 = 2;
// 858 obf: bootstrap.mz.q
const field_4185 = 3;
// 858 obf: bootstrap.mz.m
const field_4186 = 4;
// 858 obf: bootstrap.mz.i
const field_4187 = 5;
// 858 obf: bootstrap.mz.j
const field_4188 = 6;
// 858 obf: bootstrap.mz.n
const field_4189 = 7;
// 858 obf: bootstrap.mz.d
const field_4190 = 8;
// 858 obf: bootstrap.mz.c
const field_4191 = 9;
// 858 obf: bootstrap.mz.k
const field_4192 = 10;
// 858 obf: bootstrap.mz.e
const field_4193 = 11;
// 858 obf: bootstrap.mz.a
const field_4194 = 12;
// 858 obf: bootstrap.mz.h
const field_4195 = 13;
// 858 obf: bootstrap.mz.g
const field_4196 = 14;

// 858 obf: bootstrap.mz
export class PlayerGroupDelta {
    readonly #field_1: number = -1;
    readonly #field_2: (
        | {
              // 858 obf: bootstrap.mz.x.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.x.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.x._dvv
              field_632: PlayerGroupMember;
          }
        | {
              // 858 obf: bootstrap.mz.A.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.A.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.A._dvw
              field_1785: number;
          }
        | {
              // 858 obf: bootstrap.mz.D.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.D.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.D._dvy
              field_1786: PlayerGroupBanned;
          }
        | {
              // 858 obf: bootstrap.mz.r.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.r.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.r._dvw
              field_1785: number;
          }
        | {
              // 858 obf: bootstrap.mz.t.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.t.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.t._dvw
              field_1785: number;
              // 858 obf: bootstrap.mz.t._ben
              field_1787: number;
          }
        | {
              // 858 obf: bootstrap.mz.B.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.B.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.B._dvw
              field_1785: number;
              // 858 obf: bootstrap.mz.B._cqg
              worldId: number;
          }
        | {
              // 858 obf: bootstrap.mz.z.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.z.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.z._dvw
              field_1785: number;
          }
        | {
              // 858 obf: bootstrap.mz.C.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.C.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.C._dvw
              field_1785: number;
              // 858 obf: bootstrap.mz.C._jn
              ready: boolean;
          }
        | {
              // 858 obf: bootstrap.mz.v.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.v.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 858 obf: bootstrap.mz.y.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.y.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 858 obf: bootstrap.mz.s.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.s.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.s._dvw
              field_1785: number;
              // 858 obf: bootstrap.mz.s._dvv
              field_632: PlayerGroupMember;
          }
        | {
              // 858 obf: bootstrap.mz.E.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.E.apply
              apply(arg0: PlayerGroup): undefined;
              // 858 obf: bootstrap.mz.E._dwa
              field_1788: { id: number; value: number | Int64Parts | string } | null | undefined;
          }
        | {
              // 858 obf: bootstrap.mz.F.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.F.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.F._dwb
              field_1789: number;
              // 858 obf: bootstrap.mz.F._dwd
              field_1790: number;
          }
        | {
              // 858 obf: bootstrap.mz.u.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 858 obf: bootstrap.mz.u.apply
              apply(arg0: PlayerGroup): void;
              // 858 obf: bootstrap.mz.u._dvw
              field_1785: number;
              // 858 obf: bootstrap.mz.u._dvz
              team: number;
          }
    )[];

    // 858 obf: bootstrap.mz.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        class PlayerGroupDeltaXInstanceImpl {
            // 858 obf: bootstrap.mz.x._dvv
            field_632!: PlayerGroupMember;

            // 858 obf: bootstrap.mz.x.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.x.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.x._dvv
                    field_632: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('967 ');
                }
                this.field_632 = new PlayerGroupMember(arg0, arg1);
            }

            // 858 obf: bootstrap.mz.x.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.x._dvv
                    field_632: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2083(this.field_632);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaAInstanceImpl {
            // 858 obf: bootstrap.mz.A._dvw
            field_1785!: number;

            // 858 obf: bootstrap.mz.A.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.A.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.A._dvw
                    field_1785: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
            }

            // 858 obf: bootstrap.mz.A.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.A._dvw
                    field_1785: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2084(this.field_1785);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaDInstanceImpl {
            // 858 obf: bootstrap.mz.D._dvy
            field_1786!: PlayerGroupBanned;

            // 858 obf: bootstrap.mz.D.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.D.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.D._dvy
                    field_1786: PlayerGroupBanned;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('968 ');
                }
                this.field_1786 = new PlayerGroupBanned(arg0);
            }

            // 858 obf: bootstrap.mz.D.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.D._dvy
                    field_1786: PlayerGroupBanned;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2085(this.field_1786);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaRInstanceImpl {
            // 858 obf: bootstrap.mz.r._dvw
            field_1785!: number;

            // 858 obf: bootstrap.mz.r.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.r.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.r._dvw
                    field_1785: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
            }

            // 858 obf: bootstrap.mz.r.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.r._dvw
                    field_1785: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2086(this.field_1785);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaTInstanceImpl {
            // 858 obf: bootstrap.mz.t._dvw
            field_1785!: number;
            // 858 obf: bootstrap.mz.t._ben
            field_1787!: number;

            // 858 obf: bootstrap.mz.t.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.t.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.t._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.t._ben
                    field_1787: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
                this.field_1787 = arg0.g1();
            }

            // 858 obf: bootstrap.mz.t.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.t._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.t._ben
                    field_1787: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2087(this.field_1785, this.field_1787);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaBInstanceImpl {
            // 858 obf: bootstrap.mz.B._dvw
            field_1785!: number;
            // 858 obf: bootstrap.mz.B._cqg
            worldId!: number;

            // 858 obf: bootstrap.mz.B.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.B.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.B._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.B._cqg
                    worldId: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
                this.worldId = arg0.g2();
            }

            // 858 obf: bootstrap.mz.B.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.B._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.B._cqg
                    worldId: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2088(this.field_1785, this.worldId);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaZInstanceImpl {
            // 858 obf: bootstrap.mz.z._dvw
            field_1785!: number;

            // 858 obf: bootstrap.mz.z.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.z.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.z._dvw
                    field_1785: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
            }

            // 858 obf: bootstrap.mz.z.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.z._dvw
                    field_1785: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2089(this.field_1785);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaCInstanceImpl {
            // 858 obf: bootstrap.mz.C._dvw
            field_1785!: number;
            // 858 obf: bootstrap.mz.C._jn
            ready!: boolean;

            // 858 obf: bootstrap.mz.C.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.C.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.C._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.C._jn
                    ready: boolean;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
                this.ready = arg0.g1() === 1;
            }

            // 858 obf: bootstrap.mz.C.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.C._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.C._jn
                    ready: boolean;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2090(this.field_1785, this.ready);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaUInstanceImpl {
            // 858 obf: bootstrap.mz.u._dvw
            field_1785!: number;
            // 858 obf: bootstrap.mz.u._dvz
            team!: number;

            // 858 obf: bootstrap.mz.u.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.u.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.u._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.u._dvz
                    team: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
                this.team = arg0.g1();
            }

            // 858 obf: bootstrap.mz.u.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.u._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.u._dvz
                    team: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2091(this.field_1785, this.team);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaVInstanceImpl {
            // 858 obf: bootstrap.mz.v.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.v.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 858 obf: bootstrap.mz.v.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_2092();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaYInstanceImpl {
            // 858 obf: bootstrap.mz.y.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.y.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 858 obf: bootstrap.mz.y.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_2093();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaSInstanceImpl {
            // 858 obf: bootstrap.mz.s._dvw
            field_1785!: number;
            // 858 obf: bootstrap.mz.s._dvv
            field_632!: PlayerGroupMember;

            // 858 obf: bootstrap.mz.s.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.s.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.s._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.s._dvv
                    field_632: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_1785 = arg0.g2();
                this.field_632 = new PlayerGroupMember(arg0, arg1);
            }

            // 858 obf: bootstrap.mz.s.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.s._dvw
                    field_1785: number;
                    // 858 obf: bootstrap.mz.s._dvv
                    field_632: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_2094(this.field_1785, this.field_632);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaEInstanceImpl {
            // 858 obf: bootstrap.mz.E._dwa
            field_1788: { id: number; value: number | Int64Parts | string } | null | undefined;

            // 858 obf: bootstrap.mz.E.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.E.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 858 obf: bootstrap.mz.E._dwa
                    field_1788: { id: number; value: number | Int64Parts | string } | null | undefined;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.getPos();
                if (arg0.g2() !== 65535) {
                    arg0.setPos(var1);
                    this.field_1788 = arg1.getVarPlayerGroupTypeList().method_645(arg0);
                } else {
                    this.field_1788 = undefined;
                }
            }

            // 858 obf: bootstrap.mz.E.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 858 obf: bootstrap.mz.E._dwa
                    field_1788: { id: number; value: number | Int64Parts | string } | null | undefined;
                },
                arg0: PlayerGroup
            ): undefined {
                if (this.field_1788 === undefined) {
                    return;
                }
                const variables = arg0.method_2075();
                const types = arg1.getVarPlayerGroupTypeList();
                if (this.field_1788 === null) throw new TypeError();
                const type = types.list(this.field_1788.id);
                if (type === null) throw new TypeError();
                variables.setVarValue(type, this.field_1788.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaFInstanceImpl {
            // 858 obf: bootstrap.mz.F._dwb
            field_1789!: number;
            // 858 obf: bootstrap.mz.F._dwd
            field_1790!: number;

            // 858 obf: bootstrap.mz.F.<init>
            constructor() {}

            // 858 obf: bootstrap.mz.F.decode
            decode(
                this: {
                    // 858 obf: bootstrap.mz.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.F._dwb
                    field_1789: number;
                    // 858 obf: bootstrap.mz.F._dwd
                    field_1790: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.g2();
                if (var1 !== 65535) {
                    this.field_1789 = var1;
                    this.field_1790 = arg0.g4();
                } else {
                    this.field_1789 = -1;
                    this.field_1790 = 0;
                }
            }

            // 858 obf: bootstrap.mz.F.apply
            apply(
                this: {
                    // 858 obf: bootstrap.mz.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 858 obf: bootstrap.mz.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 858 obf: bootstrap.mz.F._dwb
                    field_1789: number;
                    // 858 obf: bootstrap.mz.F._dwd
                    field_1790: number;
                },
                arg0: PlayerGroup
            ): void {
                if (this.field_1789 !== -1) {
                    const variables = arg0.method_2075();
                    const types = arg1.getVarBitTypeList?.();
                    if (types === undefined) throw new TypeError();
                    const type = types.list(this.field_1789);
                    if (type === null) throw new TypeError();
                    variables.setVarBitValue(type, this.field_1790);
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
                      // 858 obf: bootstrap.mz.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.x._dvv
                      field_632: PlayerGroupMember;
                  }
                | {
                      // 858 obf: bootstrap.mz.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.A._dvw
                      field_1785: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.D._dvy
                      field_1786: PlayerGroupBanned;
                  }
                | {
                      // 858 obf: bootstrap.mz.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.r._dvw
                      field_1785: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.t._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.t._ben
                      field_1787: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.B._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.B._cqg
                      worldId: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.z._dvw
                      field_1785: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.C._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.C._jn
                      ready: boolean;
                  }
                | {
                      // 858 obf: bootstrap.mz.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 858 obf: bootstrap.mz.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 858 obf: bootstrap.mz.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.s._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.s._dvv
                      field_632: PlayerGroupMember;
                  }
                | {
                      // 858 obf: bootstrap.mz.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 858 obf: bootstrap.mz.E._dwa
                      field_1788: { id: number; value: number | Int64Parts | string } | null | undefined;
                  }
                | {
                      // 858 obf: bootstrap.mz.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.F._dwb
                      field_1789: number;
                      // 858 obf: bootstrap.mz.F._dwd
                      field_1790: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.u._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.u._dvz
                      team: number;
                  };

            const var2_2 = arg0.g8();
            this.#field_1 = arg0.g4();
            let var3 = arg0.g1();
            this.#field_2 = new Array<
                | {
                      // 858 obf: bootstrap.mz.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.x._dvv
                      field_632: PlayerGroupMember;
                  }
                | {
                      // 858 obf: bootstrap.mz.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.A._dvw
                      field_1785: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.D._dvy
                      field_1786: PlayerGroupBanned;
                  }
                | {
                      // 858 obf: bootstrap.mz.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.r._dvw
                      field_1785: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.t._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.t._ben
                      field_1787: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.B._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.B._cqg
                      worldId: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.z._dvw
                      field_1785: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.C._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.C._jn
                      ready: boolean;
                  }
                | {
                      // 858 obf: bootstrap.mz.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 858 obf: bootstrap.mz.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 858 obf: bootstrap.mz.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.s._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.s._dvv
                      field_632: PlayerGroupMember;
                  }
                | {
                      // 858 obf: bootstrap.mz.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 858 obf: bootstrap.mz.E._dwa
                      field_1788: { id: number; value: number | Int64Parts | string } | null | undefined;
                  }
                | {
                      // 858 obf: bootstrap.mz.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.F._dwb
                      field_1789: number;
                      // 858 obf: bootstrap.mz.F._dwd
                      field_1790: number;
                  }
                | {
                      // 858 obf: bootstrap.mz.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 858 obf: bootstrap.mz.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 858 obf: bootstrap.mz.u._dvw
                      field_1785: number;
                      // 858 obf: bootstrap.mz.u._dvz
                      team: number;
                  }
            >();
            while (var3 !== 0) {
                const selector = var3;
                if (selector === field_4183) {
                    var1_2 = new PlayerGroupDeltaXInstanceImpl();
                } else if (selector === field_4184) {
                    var1_2 = new PlayerGroupDeltaAInstanceImpl();
                } else if (selector === field_4185) {
                    var1_2 = new PlayerGroupDeltaDInstanceImpl();
                } else if (selector === field_4186) {
                    var1_2 = new PlayerGroupDeltaRInstanceImpl();
                } else if (selector === field_4187) {
                    var1_2 = new PlayerGroupDeltaTInstanceImpl();
                } else if (selector === field_4188) {
                    var1_2 = new PlayerGroupDeltaBInstanceImpl();
                } else if (selector === field_4189) {
                    var1_2 = new PlayerGroupDeltaZInstanceImpl();
                } else if (selector === field_4190) {
                    var1_2 = new PlayerGroupDeltaCInstanceImpl();
                } else if (selector === field_4191) {
                    var1_2 = new PlayerGroupDeltaVInstanceImpl();
                } else if (selector === field_4192) {
                    var1_2 = new PlayerGroupDeltaYInstanceImpl();
                } else if (selector === field_4193) {
                    var1_2 = new PlayerGroupDeltaSInstanceImpl();
                } else if (selector === field_4194) {
                    var1_2 = new PlayerGroupDeltaEInstanceImpl();
                } else if (selector === field_4195) {
                    var1_2 = new PlayerGroupDeltaFInstanceImpl();
                } else if (selector === field_4196) {
                    var1_2 = new PlayerGroupDeltaUInstanceImpl();
                } else {
                    throw new Error();
                }
                var1_2.decode(arg0, arg1);
                this.#field_2.push(var1_2);
                var3 = arg0.g1();
            }
        } else {
            throw new Error('970 ');
        }
    }

    // 858 obf: bootstrap.mz._dvr
    method_2078(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.mz._dvs
    method_2095(arg0: PlayerGroup): void {
        if (arg0.method_2078() !== this.#field_1) {
            throw new Error('966 ');
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            this.#field_2[var1_2].apply(arg0);
        }
        arg0.method_2079();
    }

    // 858 obf: bootstrap.mz._dvu
    method_2096(): boolean {
        return this.#field_2.length > 0;
    }
}
