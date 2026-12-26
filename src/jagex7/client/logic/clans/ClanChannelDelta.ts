import type { ClanChannel } from './ClanChannel';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';

// 780 obf: bootstrap.bpy.f

// 780 obf: bootstrap.bpy.m

// 780 obf: bootstrap.bpy.g

// 780 obf: bootstrap.bpy.h

// 780 obf: bootstrap.bpy.b
const field_6584 = 1;
// 780 obf: bootstrap.bpy.c
const field_6585 = 3;
// 780 obf: bootstrap.bpy.d
const field_6586 = 4;
// 780 obf: bootstrap.bpy.a
const field_6587 = 5;

// 780 obf: bootstrap.bpy
export class ClanChannelDelta {
    readonly #field_1: (
        | {
              // 780 obf: bootstrap.bpy.f.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.bpy.f.apply
              apply(arg0: {
                  // 780 obf: bootstrap._tiq
                  method_2818: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
              }): void;
              // 780 obf: bootstrap.bpy.f._bee
              field_3144: string | undefined;
              // 780 obf: bootstrap.bpy.f._com
              worldId: number;
              // 780 obf: bootstrap.bpy.f._bek
              field_3145: unknown;
              // 780 obf: bootstrap.bpy.f._ioa
              field_3146: Int64Parts;
          }
        | {
              // 780 obf: bootstrap.bpy.m.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.bpy.m.apply
              apply(arg0: {
                  // 780 obf: bootstrap._tir
                  method_2819: (arg0: number) => void;
              }): void;
              // 780 obf: bootstrap.bpy.m._iob
              field_4068: unknown;
              // 780 obf: bootstrap.bpy.m._iod
              field_4089: number;
          }
        | {
              // 780 obf: bootstrap.bpy.g.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.bpy.g.apply
              apply(arg0: {
                  // 780 obf: bootstrap._tit
                  method_2820: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
              }): void;
              // 780 obf: bootstrap.bpy.g._csj
              field_3536: string | undefined;
              // 780 obf: bootstrap.bpy.g._iog
              field_4063: boolean;
              // 780 obf: bootstrap.bpy.g._ioh
              field_4064: unknown;
              // 780 obf: bootstrap.bpy.g._ioi
              field_4065: unknown;
          }
        | {
              // 780 obf: bootstrap.bpy.h.decode
              decode(arg0: Packet): void;

              // 780 obf: bootstrap.bpy.h.apply
              apply(arg0: {
                  // 780 obf: bootstrap._tid
                  method_2808: (arg0: number) => {
                      method_2807: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                  };
              }): void;
              // 780 obf: bootstrap.bpy.h._iob
              field_4068: unknown;
              // 780 obf: bootstrap.bpy.h._bek
              field_3145: unknown;
              // 780 obf: bootstrap.bpy.h._com
              worldId: number;
              // 780 obf: bootstrap.bpy.h._bec
              field_662: Int64Parts;
              // 780 obf: bootstrap.bpy.h._bee
              field_3144: unknown;
              // 780 obf: bootstrap.bpy.h._ioe
              field_3147: boolean;
          }
    )[];
    readonly #field_2: number;

    // 780 obf: bootstrap.bpy.<init>
    constructor(arg0: Packet) {
        class ClanChannelDeltaFInstanceImpl {
            // 780 obf: bootstrap.bpy.f._bee
            field_3144: string | undefined;
            // 780 obf: bootstrap.bpy.f._com
            worldId!: number;
            // 780 obf: bootstrap.bpy.f._bek
            field_3145: unknown;
            // 780 obf: bootstrap.bpy.f._ioa
            field_3146!: Int64Parts;

            // 780 obf: bootstrap.bpy.f.<init>
            constructor() {}

            // 780 obf: bootstrap.bpy.f.decode
            decode(
                this: {
                    // 780 obf: bootstrap.bpy.f.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.f.apply
                    apply(arg0: ClanChannel): void;
                    // 780 obf: bootstrap.bpy.f._bee
                    field_3144: string | undefined;
                    // 780 obf: bootstrap.bpy.f._com
                    worldId: number;
                    // 780 obf: bootstrap.bpy.f._bek
                    field_3145: number;
                    // 780 obf: bootstrap.bpy.f._ioa
                    field_3146: Int64Parts;
                },
                arg0: Packet
            ): void {
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
                this.field_3144 = arg0.method_315();
                if (this.field_3144 === '') {
                    this.field_3144 = undefined;
                }
                this.worldId = arg0.method_69();
                this.field_3145 = arg0.method_70();
                this.field_3146 = arg0.method_305();
            }

            // 780 obf: bootstrap.bpy.f.apply
            apply(
                this: {
                    // 780 obf: bootstrap.bpy.f.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.f.apply
                    apply(arg0: ClanChannel): void;
                    // 780 obf: bootstrap.bpy.f._bee
                    field_3144: string | undefined;
                    // 780 obf: bootstrap.bpy.f._com
                    worldId: number;
                    // 780 obf: bootstrap.bpy.f._bek
                    field_3145: unknown;
                    // 780 obf: bootstrap.bpy.f._ioa
                    field_3146: Int64Parts;
                },
                arg0: ClanChannel
            ): void {
                arg0.method_2818(this.field_3144, this.field_3145, this.worldId, this.field_3146);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaMInstanceImpl {
            // 780 obf: bootstrap.bpy.m._iob
            field_4068: unknown;
            // 780 obf: bootstrap.bpy.m._iod
            field_4089!: number;

            // 780 obf: bootstrap.bpy.m.<init>
            constructor() {}

            // 780 obf: bootstrap.bpy.m.decode
            decode(
                this: {
                    // 780 obf: bootstrap.bpy.m.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.m.apply
                    apply(arg0: ClanChannel): void;
                    // 780 obf: bootstrap.bpy.m._iob
                    field_4068: number;
                    // 780 obf: bootstrap.bpy.m._iod
                    field_4089: number;
                },
                arg0: Packet
            ): void {
                this.field_4068 = arg0.method_69();
                this.field_4089 = arg0.g1();
                if (arg0.g1() !== 255) {
                    throw new Error();
                }
            }

            // 780 obf: bootstrap.bpy.m.apply
            apply(
                this: {
                    // 780 obf: bootstrap.bpy.m.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.m.apply
                    apply(arg0: ClanChannel): void;
                    // 780 obf: bootstrap.bpy.m._iob
                    field_4068: unknown;
                    // 780 obf: bootstrap.bpy.m._iod
                    field_4089: number;
                },
                arg0: {
                    // 780 obf: bootstrap._tir
                    method_2819: (arg0: unknown) => void;
                }
            ): void {
                arg0.method_2819(this.field_4068);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaHInstanceImpl {
            // 780 obf: bootstrap.bpy.h._iob
            field_4068: unknown;
            // 780 obf: bootstrap.bpy.h._bek
            field_3145: unknown;
            // 780 obf: bootstrap.bpy.h._com
            worldId!: number;
            // 780 obf: bootstrap.bpy.h._bec
            field_662!: Int64Parts;
            // 780 obf: bootstrap.bpy.h._bee
            field_3144: unknown;
            // 780 obf: bootstrap.bpy.h._ioe
            field_3147!: boolean;

            // 780 obf: bootstrap.bpy.h.<init>
            constructor() {}

            // 780 obf: bootstrap.bpy.h.decode
            decode(
                this: {
                    // 780 obf: bootstrap.bpy.h.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.h.apply
                    apply(arg0: ClanChannel): void;
                    // 780 obf: bootstrap.bpy.h._iob
                    field_4068: number;
                    // 780 obf: bootstrap.bpy.h._bek
                    field_3145: number;
                    // 780 obf: bootstrap.bpy.h._com
                    worldId: number;
                    // 780 obf: bootstrap.bpy.h._bec
                    field_662: Int64Parts;
                    // 780 obf: bootstrap.bpy.h._bee
                    field_3144: string;
                    // 780 obf: bootstrap.bpy.h._ioe
                    field_3147: boolean;
                },
                arg0: Packet
            ): void {
                arg0.g1();
                this.field_4068 = arg0.method_69();
                this.field_3145 = arg0.method_70();
                this.worldId = arg0.method_69();
                this.field_662 = arg0.method_305();
                this.field_3144 = arg0.method_315();
                this.field_3147 = arg0.g1() === 1;
            }

            // 780 obf: bootstrap.bpy.h.apply
            apply(
                this: {
                    // 780 obf: bootstrap.bpy.h.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.h.apply
                    apply(arg0: ClanChannel): void;
                    // 780 obf: bootstrap.bpy.h._iob
                    field_4068: unknown;
                    // 780 obf: bootstrap.bpy.h._bek
                    field_3145: unknown;
                    // 780 obf: bootstrap.bpy.h._com
                    worldId: number;
                    // 780 obf: bootstrap.bpy.h._bec
                    field_662: Int64Parts;
                    // 780 obf: bootstrap.bpy.h._bee
                    field_3144: unknown;
                    // 780 obf: bootstrap.bpy.h._ioe
                    field_3147: boolean;
                },
                arg0: {
                    // 780 obf: bootstrap._tid
                    method_2808: (arg0: unknown) => {
                        method_2807: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                    };
                }
            ): void {
                const var1 = arg0.method_2808(this.field_4068);
                var1.method_2807(this.field_3145, this.worldId, this.field_662, this.field_3144, this.field_3147);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        class ClanChannelDeltaGInstanceImpl {
            // 780 obf: bootstrap.bpy.g._csj
            field_3536: string | undefined;
            // 780 obf: bootstrap.bpy.g._iog
            field_4063!: boolean;
            // 780 obf: bootstrap.bpy.g._ioh
            field_4064: unknown;
            // 780 obf: bootstrap.bpy.g._ioi
            field_4065: unknown;

            // 780 obf: bootstrap.bpy.g.<init>
            constructor() {}

            // 780 obf: bootstrap.bpy.g.decode
            decode(
                this: {
                    // 780 obf: bootstrap.bpy.g.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.g.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._tit
                        method_2820: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 780 obf: bootstrap.bpy.g._csj
                    field_3536: string | undefined;
                    // 780 obf: bootstrap.bpy.g._iog
                    field_4063: boolean;
                    // 780 obf: bootstrap.bpy.g._ioh
                    field_4064: number;
                    // 780 obf: bootstrap.bpy.g._ioi
                    field_4065: number;
                },
                arg0: Packet
            ): void {
                this.field_3536 = arg0.method_315();
                if (this.field_3536 === '') {
                    this.field_3536 = undefined;
                } else {
                    this.field_4063 = arg0.g1() === 1;
                    this.field_4064 = arg0.method_70();
                    this.field_4065 = arg0.method_70();
                }
            }

            // 780 obf: bootstrap.bpy.g.apply
            apply(
                this: {
                    // 780 obf: bootstrap.bpy.g.decode
                    decode(arg0: Packet): void;

                    // 780 obf: bootstrap.bpy.g.apply
                    apply(arg0: {
                        // 780 obf: bootstrap._tit
                        method_2820: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                    }): void;
                    // 780 obf: bootstrap.bpy.g._csj
                    field_3536: string | undefined;
                    // 780 obf: bootstrap.bpy.g._iog
                    field_4063: boolean;
                    // 780 obf: bootstrap.bpy.g._ioh
                    field_4064: unknown;
                    // 780 obf: bootstrap.bpy.g._ioi
                    field_4065: unknown;
                },
                arg0: {
                    // 780 obf: bootstrap._tit
                    method_2820: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                }
            ): void {
                arg0.method_2820(this.field_3536, this.field_4063, this.field_4064, this.field_4065);
            }
            static {
                for (const key of Object.getOwnPropertyNames(this.prototype)) {
                    if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
                }
            }
        }
        if (arg0 === undefined) {
            throw new Error('917 ');
        }

        let var1_2:
            | {
                  // 780 obf: bootstrap.bpy.f.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.bpy.f.apply
                  apply(arg0: ClanChannel): void;
                  // 780 obf: bootstrap.bpy.f._bee
                  field_3144: string | undefined;
                  // 780 obf: bootstrap.bpy.f._com
                  worldId: number;
                  // 780 obf: bootstrap.bpy.f._bek
                  field_3145: unknown;
                  // 780 obf: bootstrap.bpy.f._ioa
                  field_3146: Int64Parts;
              }
            | {
                  // 780 obf: bootstrap.bpy.m.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.bpy.m.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._tir
                      method_2819: (arg0: number) => void;
                  }): void;
                  // 780 obf: bootstrap.bpy.m._iob
                  field_4068: unknown;
                  // 780 obf: bootstrap.bpy.m._iod
                  field_4089: number;
              }
            | {
                  // 780 obf: bootstrap.bpy.g.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.bpy.g.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._tit
                      method_2820: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
                  }): void;
                  // 780 obf: bootstrap.bpy.g._csj
                  field_3536: string | undefined;
                  // 780 obf: bootstrap.bpy.g._iog
                  field_4063: boolean;
                  // 780 obf: bootstrap.bpy.g._ioh
                  field_4064: unknown;
                  // 780 obf: bootstrap.bpy.g._ioi
                  field_4065: unknown;
              }
            | {
                  // 780 obf: bootstrap.bpy.h.decode
                  decode(arg0: Packet): void;

                  // 780 obf: bootstrap.bpy.h.apply
                  apply(arg0: {
                      // 780 obf: bootstrap._tid
                      method_2808: (arg0: number) => {
                          method_2807: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
                      };
                  }): void;
                  // 780 obf: bootstrap.bpy.h._iob
                  field_4068: unknown;
                  // 780 obf: bootstrap.bpy.h._bek
                  field_3145: unknown;
                  // 780 obf: bootstrap.bpy.h._com
                  worldId: number;
                  // 780 obf: bootstrap.bpy.h._bec
                  field_662: Int64Parts;
                  // 780 obf: bootstrap.bpy.h._bee
                  field_3144: unknown;
                  // 780 obf: bootstrap.bpy.h._ioe
                  field_3147: boolean;
              };

        arg0.method_305();
        const var2_2 = arg0.method_305();
        this.#field_2 = var2_2.high * Math.pow(2, 32) + var2_2.low;
        this.#field_1 = [];
        let var3 = arg0.g1();
        while (var3 !== 0) {
            const selector = var3;
            if (selector === field_6584) {
                var1_2 = new ClanChannelDeltaFInstanceImpl();
            } else if (selector === field_6585) {
                var1_2 = new ClanChannelDeltaMInstanceImpl();
            } else if (selector === field_6586) {
                var1_2 = new ClanChannelDeltaGInstanceImpl();
            } else if (selector === field_6587) {
                var1_2 = new ClanChannelDeltaHInstanceImpl();
            } else {
                throw new Error();
            }
            var1_2.decode(arg0);
            this.#field_1.push(var1_2);
            var3 = arg0.g1();
        }
    }

    // 780 obf: bootstrap.bpy._iok
    method_3828(arg0: {
        method_2811: () => number;
        method_2812: () => void;
        method_2818: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;
        method_2819: (arg0: number) => void;
        method_2808: (arg0: number) => {
            method_2807: (arg0: unknown, arg1: number, arg2: Int64Parts, arg3: unknown, arg4: boolean) => void;
        };
        method_2820: (arg0: string | undefined, arg1: boolean, arg2: unknown, arg3: unknown) => void;
    }): void {
        if (arg0.method_2811() !== this.#field_2) {
            {
                throw new Error();
            }
        }
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].apply(arg0);
        }
        arg0.method_2812();
    }
}
