import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

import type { PlayerGroup } from './PlayerGroup';
import { class_124 } from '../../../unidentified/class_124';
import { PlayerGroupMember } from './PlayerGroupMember';

// 855 obf: bootstrap.buw.x

// 855 obf: bootstrap.buw.A

// 855 obf: bootstrap.buw.D

// 855 obf: bootstrap.buw.r

// 855 obf: bootstrap.buw.t

// 855 obf: bootstrap.buw.B

// 855 obf: bootstrap.buw.z

// 855 obf: bootstrap.buw.C

// 855 obf: bootstrap.buw.v

// 855 obf: bootstrap.buw.y

// 855 obf: bootstrap.buw.s

// 855 obf: bootstrap.buw.E

// 855 obf: bootstrap.buw.F

// 855 obf: bootstrap.buw.u

// 855 obf: bootstrap.buw.b
const field_6916 = 1;
// 855 obf: bootstrap.buw.o
const field_6917 = 2;
// 855 obf: bootstrap.buw.q
const field_6918 = 3;
// 855 obf: bootstrap.buw.m
const field_6919 = 4;
// 855 obf: bootstrap.buw.i
const field_6920 = 5;
// 855 obf: bootstrap.buw.j
const field_6921 = 6;
// 855 obf: bootstrap.buw.n
const field_6922 = 7;
// 855 obf: bootstrap.buw.d
const field_6923 = 8;
// 855 obf: bootstrap.buw.c
const field_6924 = 9;
// 855 obf: bootstrap.buw.k
const field_6925 = 10;
// 855 obf: bootstrap.buw.e
const field_6926 = 11;
// 855 obf: bootstrap.buw.a
const field_6927 = 12;
// 855 obf: bootstrap.buw.h
const field_6928 = 13;
// 855 obf: bootstrap.buw.g
const field_6929 = 14;

// 855 obf: bootstrap.buw
export class PlayerGroupDelta {
    readonly #field_1: number = -1;
    readonly #field_2: (
        | {
              // 855 obf: bootstrap.buw.x.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.x.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.x._dvc
              field_4140: PlayerGroupMember;
          }
        | {
              // 855 obf: bootstrap.buw.A.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.A.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.A._dve
              field_3588: number;
          }
        | {
              // 855 obf: bootstrap.buw.D.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.D.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.D._dvf
              field_4141: class_124;
          }
        | {
              // 855 obf: bootstrap.buw.r.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.r.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.r._dve
              field_3588: number;
          }
        | {
              // 855 obf: bootstrap.buw.t.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.t.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.t._dve
              field_3588: number;
              // 855 obf: bootstrap.buw.t._bdx
              field_2751: number;
          }
        | {
              // 855 obf: bootstrap.buw.B.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.B.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.B._dve
              field_3588: number;
              // 855 obf: bootstrap.buw.B._cph
              worldId: number;
          }
        | {
              // 855 obf: bootstrap.buw.z.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.z.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.z._dve
              field_3588: number;
          }
        | {
              // 855 obf: bootstrap.buw.C.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.C.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.C._dve
              field_3588: number;
              // 855 obf: bootstrap.buw.C._jw
              ready: boolean;
          }
        | {
              // 855 obf: bootstrap.buw.v.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.v.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 855 obf: bootstrap.buw.y.decode
              decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.y.apply
              apply(arg0: PlayerGroup): void;
          }
        | {
              // 855 obf: bootstrap.buw.s.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.s.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.s._dve
              field_3588: number;
              // 855 obf: bootstrap.buw.s._dvc
              field_4140: PlayerGroupMember;
          }
        | {
              // 855 obf: bootstrap.buw.E.decode
              decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.E.apply
              apply(arg0: PlayerGroup): undefined;
              // 855 obf: bootstrap.buw.E._dvh
              field_4142: { id: number; value: number | Int64Parts } | null | undefined;
          }
        | {
              // 855 obf: bootstrap.buw.F.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.F.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.F._dvi
              field_4143: number;
              // 855 obf: bootstrap.buw.F._dvj
              field_4144: number;
          }
        | {
              // 855 obf: bootstrap.buw.u.decode
              decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

              // 855 obf: bootstrap.buw.u.apply
              apply(arg0: PlayerGroup): void;
              // 855 obf: bootstrap.buw.u._dve
              field_3588: number;
              // 855 obf: bootstrap.buw.u._dvg
              team: number;
          }
    )[];

    // 855 obf: bootstrap.buw.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        class PlayerGroupDeltaXInstanceImpl {
            // 855 obf: bootstrap.buw.x._dvc
            field_4140!: PlayerGroupMember;

            // 855 obf: bootstrap.buw.x.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.x.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.x._dvc
                    field_4140: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('894 ');
                }
                this.field_4140 = new PlayerGroupMember(arg0, arg1);
            }

            // 855 obf: bootstrap.buw.x.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.x.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.x.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.x._dvc
                    field_4140: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3987(this.field_4140);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaAInstanceImpl {
            // 855 obf: bootstrap.buw.A._dve
            field_3588!: number;

            // 855 obf: bootstrap.buw.A.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.A.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.A._dve
                    field_3588: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
            }

            // 855 obf: bootstrap.buw.A.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.A.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.A.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.A._dve
                    field_3588: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3988(this.field_3588);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaDInstanceImpl {
            // 855 obf: bootstrap.buw.D._dvf
            field_4141!: class_124;

            // 855 obf: bootstrap.buw.D.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.D.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.D._dvf
                    field_4141: class_124;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error('895 ');
                }
                this.field_4141 = new class_124(arg0);
            }

            // 855 obf: bootstrap.buw.D.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.D.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.D.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.D._dvf
                    field_4141: class_124;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_4001(this.field_4141);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaRInstanceImpl {
            // 855 obf: bootstrap.buw.r._dve
            field_3588!: number;

            // 855 obf: bootstrap.buw.r.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.r.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.r._dve
                    field_3588: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
            }

            // 855 obf: bootstrap.buw.r.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.r.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.r.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.r._dve
                    field_3588: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3989(this.field_3588);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaTInstanceImpl {
            // 855 obf: bootstrap.buw.t._dve
            field_3588!: number;
            // 855 obf: bootstrap.buw.t._bdx
            field_2751!: number;

            // 855 obf: bootstrap.buw.t.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.t.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.t._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.t._bdx
                    field_2751: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
                this.field_2751 = arg0.g1();
            }

            // 855 obf: bootstrap.buw.t.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.t.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.t.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.t._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.t._bdx
                    field_2751: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3990(this.field_3588, this.field_2751);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaBInstanceImpl {
            // 855 obf: bootstrap.buw.B._dve
            field_3588!: number;
            // 855 obf: bootstrap.buw.B._cph
            worldId!: number;

            // 855 obf: bootstrap.buw.B.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.B.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.B._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.B._cph
                    worldId: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
                this.worldId = arg0.method_142();
            }

            // 855 obf: bootstrap.buw.B.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.B.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.B.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.B._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.B._cph
                    worldId: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3991(this.field_3588, this.worldId);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaZInstanceImpl {
            // 855 obf: bootstrap.buw.z._dve
            field_3588!: number;

            // 855 obf: bootstrap.buw.z.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.z.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.z._dve
                    field_3588: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
            }

            // 855 obf: bootstrap.buw.z.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.z.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.z.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.z._dve
                    field_3588: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3992(this.field_3588);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaCInstanceImpl {
            // 855 obf: bootstrap.buw.C._dve
            field_3588!: number;
            // 855 obf: bootstrap.buw.C._jw
            ready!: boolean;

            // 855 obf: bootstrap.buw.C.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.C.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.C._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.C._jw
                    ready: boolean;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
                this.ready = arg0.g1() === 1;
            }

            // 855 obf: bootstrap.buw.C.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.C.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.C.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.C._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.C._jw
                    ready: boolean;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3993(this.field_3588, this.ready);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaUInstanceImpl {
            // 855 obf: bootstrap.buw.u._dve
            field_3588!: number;
            // 855 obf: bootstrap.buw.u._dvg
            team!: number;

            // 855 obf: bootstrap.buw.u.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.u.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.u._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.u._dvg
                    team: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
                this.team = arg0.g1();
            }

            // 855 obf: bootstrap.buw.u.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.u.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.u.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.u._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.u._dvg
                    team: number;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3996(this.field_3588, this.team);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaVInstanceImpl {
            // 855 obf: bootstrap.buw.v.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.v.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 855 obf: bootstrap.buw.v.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_4002();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaYInstanceImpl {
            // 855 obf: bootstrap.buw.y.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.y.decode
            decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void {}

            // 855 obf: bootstrap.buw.y.apply
            apply(arg0: PlayerGroup): void {
                arg0.method_4003();
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaSInstanceImpl {
            // 855 obf: bootstrap.buw.s._dve
            field_3588!: number;
            // 855 obf: bootstrap.buw.s._dvc
            field_4140!: PlayerGroupMember;

            // 855 obf: bootstrap.buw.s.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.s.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.s._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.s._dvc
                    field_4140: PlayerGroupMember;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                this.field_3588 = arg0.method_142();
                this.field_4140 = new PlayerGroupMember(arg0, arg1);
            }

            // 855 obf: bootstrap.buw.s.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.s.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.s.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.s._dve
                    field_3588: number;
                    // 855 obf: bootstrap.buw.s._dvc
                    field_4140: PlayerGroupMember;
                },
                arg0: PlayerGroup
            ): void {
                arg0.method_3994(this.field_3588, this.field_4140);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaEInstanceImpl {
            // 855 obf: bootstrap.buw.E._dvh
            field_4142: { id: number; value: number | Int64Parts } | null | undefined;

            // 855 obf: bootstrap.buw.E.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.E.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 855 obf: bootstrap.buw.E._dvh
                    field_4142: { id: number; value: number | Int64Parts } | null | undefined;
                },
                arg0: Packet,
                arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.getPos();
                if (arg0.method_142() !== 65535) {
                    arg0.setPos(var1);
                    this.field_4142 = arg1.method_3922().method_3639(arg0);
                } else {
                    this.field_4142 = undefined;
                }
            }

            // 855 obf: bootstrap.buw.E.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.E.decode
                    decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.E.apply
                    apply(arg0: PlayerGroup): undefined;
                    // 855 obf: bootstrap.buw.E._dvh
                    field_4142: { id: number; value: number | Int64Parts } | null | undefined;
                },
                arg0: PlayerGroup
            ): undefined {
                if (this.field_4142 === undefined) {
                    return;
                }
                const variables = arg0.method_3995();
                const types = arg1.method_3922();
                if (this.field_4142 === null) throw new TypeError();
                const type = types.list(this.field_4142.id);
                if (type === null) throw new TypeError();
                variables.setVarValue(type, this.field_4142.value);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class PlayerGroupDeltaFInstanceImpl {
            // 855 obf: bootstrap.buw.F._dvi
            field_4143!: number;
            // 855 obf: bootstrap.buw.F._dvj
            field_4144!: number;

            // 855 obf: bootstrap.buw.F.<init>
            constructor() {}

            // 855 obf: bootstrap.buw.F.decode
            decode(
                this: {
                    // 855 obf: bootstrap.buw.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.F._dvi
                    field_4143: number;
                    // 855 obf: bootstrap.buw.F._dvj
                    field_4144: number;
                },
                arg0: Packet,
                arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]
            ): void {
                const var1 = arg0.method_142();
                if (var1 !== 65535) {
                    this.field_4143 = var1;
                    this.field_4144 = arg0.g4();
                } else {
                    this.field_4143 = -1;
                    this.field_4144 = 0;
                }
            }

            // 855 obf: bootstrap.buw.F.apply
            apply(
                this: {
                    // 855 obf: bootstrap.buw.F.decode
                    decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                    // 855 obf: bootstrap.buw.F.apply
                    apply(arg0: PlayerGroup): void;
                    // 855 obf: bootstrap.buw.F._dvi
                    field_4143: number;
                    // 855 obf: bootstrap.buw.F._dvj
                    field_4144: number;
                },
                arg0: PlayerGroup
            ): void {
                if (this.field_4143 !== -1) {
                    const variables = arg0.method_3995();
                    const types = arg1.method_3920?.();
                    if (types === undefined) throw new TypeError();
                    const type = types.list(this.field_4143);
                    if (type === null) throw new TypeError();
                    variables.setVarBitValue(type, this.field_4144);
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
                      // 855 obf: bootstrap.buw.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.x._dvc
                      field_4140: PlayerGroupMember;
                  }
                | {
                      // 855 obf: bootstrap.buw.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.A._dve
                      field_3588: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.D._dvf
                      field_4141: class_124;
                  }
                | {
                      // 855 obf: bootstrap.buw.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.r._dve
                      field_3588: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.t._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.t._bdx
                      field_2751: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.B._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.B._cph
                      worldId: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.z._dve
                      field_3588: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.C._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.C._jw
                      ready: boolean;
                  }
                | {
                      // 855 obf: bootstrap.buw.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 855 obf: bootstrap.buw.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 855 obf: bootstrap.buw.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.s._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.s._dvc
                      field_4140: PlayerGroupMember;
                  }
                | {
                      // 855 obf: bootstrap.buw.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 855 obf: bootstrap.buw.E._dvh
                      field_4142: { id: number; value: number | Int64Parts } | null | undefined;
                  }
                | {
                      // 855 obf: bootstrap.buw.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.F._dvi
                      field_4143: number;
                      // 855 obf: bootstrap.buw.F._dvj
                      field_4144: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.u._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.u._dvg
                      team: number;
                  };

            const var2_2 = arg0.method_651();
            this.#field_1 = arg0.g4();
            let var3 = arg0.g1();
            this.#field_2 = new Array<
                | {
                      // 855 obf: bootstrap.buw.x.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.x.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.x._dvc
                      field_4140: PlayerGroupMember;
                  }
                | {
                      // 855 obf: bootstrap.buw.A.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.A.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.A._dve
                      field_3588: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.D.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.D.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.D._dvf
                      field_4141: class_124;
                  }
                | {
                      // 855 obf: bootstrap.buw.r.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.r.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.r._dve
                      field_3588: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.t.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.t.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.t._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.t._bdx
                      field_2751: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.B.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.B.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.B._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.B._cph
                      worldId: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.z.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.z.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.z._dve
                      field_3588: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.C.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.C.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.C._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.C._jw
                      ready: boolean;
                  }
                | {
                      // 855 obf: bootstrap.buw.v.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.v.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 855 obf: bootstrap.buw.y.decode
                      decode(arg0?: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.y.apply
                      apply(arg0: PlayerGroup): void;
                  }
                | {
                      // 855 obf: bootstrap.buw.s.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.s.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.s._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.s._dvc
                      field_4140: PlayerGroupMember;
                  }
                | {
                      // 855 obf: bootstrap.buw.E.decode
                      decode(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.E.apply
                      apply(arg0: PlayerGroup): undefined;
                      // 855 obf: bootstrap.buw.E._dvh
                      field_4142: { id: number; value: number | Int64Parts } | null | undefined;
                  }
                | {
                      // 855 obf: bootstrap.buw.F.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.F.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.F._dvi
                      field_4143: number;
                      // 855 obf: bootstrap.buw.F._dvj
                      field_4144: number;
                  }
                | {
                      // 855 obf: bootstrap.buw.u.decode
                      decode(arg0: Packet, arg1?: Parameters<typeof PlayerGroup.prototype.decode>[1]): void;

                      // 855 obf: bootstrap.buw.u.apply
                      apply(arg0: PlayerGroup): void;
                      // 855 obf: bootstrap.buw.u._dve
                      field_3588: number;
                      // 855 obf: bootstrap.buw.u._dvg
                      team: number;
                  }
            >();
            while (var3 !== 0) {
                const selector = var3;
                if (selector === field_6916) {
                    var1_2 = new PlayerGroupDeltaXInstanceImpl();
                } else if (selector === field_6917) {
                    var1_2 = new PlayerGroupDeltaAInstanceImpl();
                } else if (selector === field_6918) {
                    var1_2 = new PlayerGroupDeltaDInstanceImpl();
                } else if (selector === field_6919) {
                    var1_2 = new PlayerGroupDeltaRInstanceImpl();
                } else if (selector === field_6920) {
                    var1_2 = new PlayerGroupDeltaTInstanceImpl();
                } else if (selector === field_6921) {
                    var1_2 = new PlayerGroupDeltaBInstanceImpl();
                } else if (selector === field_6922) {
                    var1_2 = new PlayerGroupDeltaZInstanceImpl();
                } else if (selector === field_6923) {
                    var1_2 = new PlayerGroupDeltaCInstanceImpl();
                } else if (selector === field_6924) {
                    var1_2 = new PlayerGroupDeltaVInstanceImpl();
                } else if (selector === field_6925) {
                    var1_2 = new PlayerGroupDeltaYInstanceImpl();
                } else if (selector === field_6926) {
                    var1_2 = new PlayerGroupDeltaSInstanceImpl();
                } else if (selector === field_6927) {
                    var1_2 = new PlayerGroupDeltaEInstanceImpl();
                } else if (selector === field_6928) {
                    var1_2 = new PlayerGroupDeltaFInstanceImpl();
                } else if (selector === field_6929) {
                    var1_2 = new PlayerGroupDeltaUInstanceImpl();
                } else {
                    throw new Error();
                }
                var1_2.decode(arg0, arg1);
                this.#field_2.push(var1_2);
                var3 = arg0.g1();
            }
        } else {
            throw new Error('897 ');
        }
    }

    // 855 obf: bootstrap.buw._dux
    method_3997(): number {
        return this.#field_1;
    }

    // 855 obf: bootstrap.buw._duz
    method_3998(arg0: PlayerGroup): void {
        if (arg0.method_3997() !== this.#field_1) {
            throw new Error('893 ');
        }
        for (let var1_2 = 0; var1_2 < this.#field_2.length; var1_2++) {
            this.#field_2[var1_2].apply(arg0);
        }
        arg0.method_4000();
    }

    // 855 obf: bootstrap.buw._dvb
    method_3999(): boolean {
        return this.#field_2.length > 0;
    }
}
