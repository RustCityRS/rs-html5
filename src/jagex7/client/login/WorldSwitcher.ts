import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { class_58 } from '../../unidentified/class_58';

// 822 obf: bootstrap.bnx.A
let method_4677: () => {
    // 822 obf: bootstrap._baq
    getPopulation: () => number;

    // 822 obf: bootstrap._bay
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 822 obf: bootstrap.activity
    activity: string;

    // 822 obf: bootstrap._bbf
    isLootshare: () => boolean;

    // 822 obf: bootstrap._bbc
    isQuickchat: () => boolean;

    // 822 obf: bootstrap._bbd
    isPVP: () => boolean;

    // 822 obf: bootstrap._bba
    isMembers: () => boolean;

    // 822 obf: bootstrap._bam
    method_1942: () => number;
} | null;
// 822 obf: bootstrap.bnx.g
let method_4678: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// 822 obf: bootstrap.bnx.e
let field_5508: class_58 | null | undefined;
// 822 obf: bootstrap.bnx.k
let field_5509: boolean;

// 822 obf: bootstrap.bnx.r
let field_5510: {
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2086: () => ServerConnection;
    };
};
// 822 obf: bootstrap.bnx.H
let field_5511: class_58 | null = null;

// 822 obf: bootstrap.bnx.j
let field_5512: class_58 | null = null;

// 822 obf: bootstrap.bnx.c
let field_5513: class_58 | null = null;

// 822 obf: bootstrap.bnx.e
field_5508 = undefined;
// 822 obf: bootstrap.bnx.k
field_5509 = false;
// 822 obf: bootstrap.bnx.h
let field_5514: {
    // 822 obf: bootstrap._okr
    getWorldID: () => unknown;

    // 822 obf: bootstrap._oku
    method_2080: () => unknown;

    // 822 obf: bootstrap._oks
    method_2081: (arg0: unknown) => void;

    // 822 obf: bootstrap._okv
    method_2082: (arg0: unknown) => void;
} | null = null;

// 822 obf: bootstrap.bnx.B
let field_5515:
    | {
          // 822 obf: bootstrap._okv
          method_2082: (arg0: unknown) => void;

          // 822 obf: bootstrap._oks
          method_2081: (arg0: unknown) => void;
      }
    | null
    | undefined = null;

// 822 obf: bootstrap.bnx.i
let field_5516:
    | {
          // 822 obf: bootstrap._okv
          method_2082: (arg0: unknown) => void;

          // 822 obf: bootstrap._oks
          method_2081: (arg0: unknown) => void;
      }
    | null
    | undefined = null;

// 822 obf: bootstrap.bnx.q
let field_5517: class_58 | null = null;

// 822 obf: bootstrap.bnx.e
field_5508 = null;
// 822 obf: bootstrap.bnx.k
field_5509 = false;
// 822 obf: bootstrap.bnx.J
let field_5518 = false;

// 822 obf: bootstrap.bnx.d
let field_5519 = 0;

// 822 obf: bootstrap.bnx.y
let field_5521: Packet | null = null;
// 822 obf: bootstrap.bnx.E
let field_5522 = new Array<{
    // 822 obf: bootstrap._baq
    getPopulation: () => number;

    // 822 obf: bootstrap._bay
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 822 obf: bootstrap.activity
    activity: string;

    // 822 obf: bootstrap._bbf
    isLootshare: () => boolean;

    // 822 obf: bootstrap._bbc
    isQuickchat: () => boolean;

    // 822 obf: bootstrap._bbd
    isPVP: () => boolean;

    // 822 obf: bootstrap._bba
    isMembers: () => boolean;

    // 822 obf: bootstrap._bam
    method_1942: () => number;
}>(0);
// 822 obf: bootstrap.bnx.s
let field_5523 = 999999;

// 822 obf: bootstrap.bnx.a
const method_4679 = (arg0: number, arg1: unknown) => {
    if (field_5512 !== null) {
        if (field_5512.getWorldID() === arg0 && field_5512.method_2080 === arg1) {
            return;
        }
        field_5512.method_2081(arg0);
        field_5512.method_2082(arg1);
    } else {
        field_5512 = new class_58({
            worldId: arg0,
            field_2355: arg1,
            method_2079: false
        });
    }
    return true;
};

// 822 obf: bootstrap.bnx.A
method_4677 = () => {
    if (field_5523 < field_5522.length) {
        return field_5522[field_5523++];
    }
    return null;
};

// 822 obf: bootstrap.bnx.g
method_4678 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_5522[var1];
        field_5522[var1] = field_5522[arg1];
        field_5522[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_4681(field_5522[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_5522[var4];
                field_5522[var4] = field_5522[var2];
                field_5522[var2++] = var5;
                continue;
            }
        }
        field_5522[arg1] = field_5522[var2];
        field_5522[var2] = var3;
        method_4678(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_4678(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 822 obf: bootstrap.bnx.t
const method_4681 = (
    arg0: {
        // 822 obf: bootstrap._baq
        getPopulation: () => number;

        // 822 obf: bootstrap._bay
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 822 obf: bootstrap.activity
        activity: string;

        // 822 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 822 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 822 obf: bootstrap._bbd
        isPVP: () => boolean;

        // 822 obf: bootstrap._bba
        isMembers: () => boolean;

        // 822 obf: bootstrap._bam
        method_1942: () => number;
    },
    arg1: {
        // 822 obf: bootstrap._baq
        getPopulation: () => number;

        // 822 obf: bootstrap._bay
        getLocationName: () => unknown;
        // 822 obf: bootstrap.activity
        activity: string;

        // 822 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 822 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 822 obf: bootstrap._bbd
        isPVP: () => boolean;

        // 822 obf: bootstrap._bba
        isMembers: () => boolean;

        // 822 obf: bootstrap._bam
        method_1942: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_4682(arg0, arg1, arg2, arg3);
    if (var1 !== 0) {
        if (arg3) {
            return -var1;
        } else {
            return var1;
        }
    }
    if (arg4 === -1) {
        return 0;
    }
    const var2 = method_4682(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 822 obf: bootstrap.bnx.I
const method_4682 = (
    arg0: {
        // 822 obf: bootstrap._baq
        getPopulation: () => number;

        // 822 obf: bootstrap._bay
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 822 obf: bootstrap.activity
        activity: string;

        // 822 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 822 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 822 obf: bootstrap._bbd
        isPVP: () => boolean;

        // 822 obf: bootstrap._bba
        isMembers: () => boolean;

        // 822 obf: bootstrap._bam
        method_1942: () => number;
    },
    arg1: {
        // 822 obf: bootstrap._baq
        getPopulation: () => number;

        // 822 obf: bootstrap._bay
        getLocationName: () => unknown;
        // 822 obf: bootstrap.activity
        activity: string;

        // 822 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 822 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 822 obf: bootstrap._bbd
        isPVP: () => boolean;

        // 822 obf: bootstrap._bba
        isMembers: () => boolean;

        // 822 obf: bootstrap._bam
        method_1942: () => number;
    },
    arg2: number,
    arg3: unknown
): number => {
    let var1: number;
    let var2: number;

    if (arg2 === 1) {
        var1 = arg0.getPopulation();
        var2 = arg1.getPopulation();
        if (!arg3) {
            if (var1 === -1) {
                var1 = 2001;
            }
            if (var2 === -1) {
                var2 = 2001;
            }
        }
        return var1 - var2;
    }
    if (arg2 === 2) {
        return arg0.getLocationName().localeCompare(arg1.getLocationName());
    }
    if (arg2 === 3) {
        if (arg0.activity === '-') {
            if (arg1.activity === '-') {
                return 0;
            }
            if (arg3) {
                return -1;
            } else {
                return 1;
            }
        } else if (arg1.activity === '-') {
            if (arg3) {
                return 1;
            } else {
                return -1;
            }
        }

        return arg0.activity.localeCompare(arg1.activity);
    }
    if (arg2 === 4) {
        if (arg0.isLootshare()) {
            return arg1.isLootshare() ? 0 : 1;
        } else {
            return arg1.isLootshare() ? -1 : 0;
        }
    }
    if (arg2 === 5) {
        if (arg0.isQuickchat()) {
            return arg1.isQuickchat() ? 0 : 1;
        } else {
            return arg1.isQuickchat() ? -1 : 0;
        }
    }
    if (arg2 === 6) {
        if (arg0.isPVP()) {
            return arg1.isPVP() ? 0 : 1;
        } else {
            return arg1.isPVP() ? -1 : 0;
        }
    }
    if (arg2 === 7) {
        if (arg0.isMembers()) {
            return arg1.isMembers() ? 0 : 1;
        } else {
            return arg1.isMembers() ? -1 : 0;
        }
    }
    if (arg2 === 8) {
        var1 = -1;
        var2 = -1;
        if (arg3) {
            if (var1 === 1e3) {
                var1 = -1;
            }
            if (var2 === 1e3) {
                var2 = -1;
            }
        } else {
            if (var1 === -1) {
                var1 = 1e3;
            }
            if (var2 === -1) {
                var2 = 1e3;
            }
        }
        return var1 - var2;
    }
    return arg0.method_1942() - arg1.method_1942();
};

// 822 obf: bootstrap.bnx.v
// 822 obf: bootstrap.bnx
export class WorldSwitcher {
    private constructor() {}

    // 822 obf: bootstrap.bnx._mtk
    static method_2089(): class_58 | null {
        return field_5511;
    }

    // 822 obf: bootstrap.bnx._mtm
    static method_2090(): class_58 | null {
        return field_5512;
    }

    // 822 obf: bootstrap.bnx._mto
    static method_2091(): class_58 | null {
        return field_5513;
    }

    // 822 obf: bootstrap.bnx._mtq
    static method_2092(): {
        // 822 obf: bootstrap._okr
        getWorldID: () => unknown;

        // 822 obf: bootstrap._oku
        method_2080: () => unknown;

        // 822 obf: bootstrap._oks
        method_2081: (arg0: unknown) => void;

        // 822 obf: bootstrap._okv
        method_2082: (arg0: unknown) => void;
    } | null {
        return field_5514;
    }

    // 822 obf: bootstrap.bnx._mts
    static method_2093():
        | {
              // 822 obf: bootstrap._okv
              method_2082: (arg0: unknown) => void;

              // 822 obf: bootstrap._oks
              method_2081: (arg0: number) => void;
          }
        | null
        | undefined {
        return field_5515;
    }

    // 822 obf: bootstrap.bnx._mtt
    static method_2094():
        | {
              // 822 obf: bootstrap._okv
              method_2082: (arg0: unknown) => void;

              // 822 obf: bootstrap._oks
              method_2081: (arg0: number) => void;
          }
        | null
        | undefined {
        return field_5516;
    }

    // 822 obf: bootstrap.bnx._mtv
    static method_2095(arg0: class_58): void {
        field_5517 = arg0;
    }

    // 822 obf: bootstrap.bnx._mtx
    static method_2096(): class_58 | null {
        return field_5517;
    }

    // 822 obf: bootstrap.bnx._mtz
    static method_2097(): boolean {
        return field_5518;
    }

    // 822 obf: bootstrap.bnx._mub
    static method_2098(): number {
        return field_5519;
    }

    // 822 obf: bootstrap.bnx._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._clv
            field_2356: {
                method_2086: () => ServerConnection;
            };
        },
        arg1: {
            // 822 obf: bootstrap._okr
            getWorldID: () => unknown;

            // 822 obf: bootstrap._oku
            method_2080: () => unknown;

            // 822 obf: bootstrap._oks
            method_2081: (arg0: unknown) => void;

            // 822 obf: bootstrap._okv
            method_2082: (arg0: unknown) => void;
        },
        arg2?: {
            // 822 obf: bootstrap._okv
            method_2082: (arg0: unknown) => void;

            // 822 obf: bootstrap._oks
            method_2081: (arg0: unknown) => void;
        },
        arg3?: {
            // 822 obf: bootstrap._okv
            method_2082: (arg0: unknown) => void;

            // 822 obf: bootstrap._oks
            method_2081: (arg0: unknown) => void;
        }
    ): void {
        field_5510 = arg0;
        field_5514 = (field_5512 as
            | typeof field_5512
            | {
                  // 822 obf: bootstrap._okr
                  getWorldID: () => unknown;

                  // 822 obf: bootstrap._oku
                  method_2080: () => unknown;

                  // 822 obf: bootstrap._oks
                  method_2081: (arg0: unknown) => void;

                  // 822 obf: bootstrap._okv
                  method_2082: (arg0: unknown) => void;
              }) = arg1;
        field_5515 = (field_5511 as
            | typeof field_5511
            | {
                  // 822 obf: bootstrap._okv
                  method_2082: (arg0: unknown) => void;

                  // 822 obf: bootstrap._oks
                  method_2081: (arg0: unknown) => void;
              }) = arg2!;
        field_5516 = (field_5513 as
            | typeof field_5513
            | {
                  // 822 obf: bootstrap._okv
                  method_2082: (arg0: unknown) => void;

                  // 822 obf: bootstrap._oks
                  method_2081: (arg0: unknown) => void;
              }) = arg3!;
    }

    // 822 obf: bootstrap.bnx._muh
    static method_2099(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1634(arg0);
    }

    // 822 obf: bootstrap.bnx._muj
    static readonly method_2100: (arg0: number, arg1: string) => boolean | undefined = method_4679;

    // 822 obf: bootstrap.bnx._mul
    static method_2101(arg0: string, arg1: number): void {
        if (field_5511 === null) {
            field_5511 = new class_58({
                field_2355: arg0,
                worldId: arg1,
                method_2079: true
            });
        } else {
            field_5511.method_2082(arg0);
            field_5511.method_2081(arg1);
        }
    }

    // 822 obf: bootstrap.bnx._mun
    static method_2102(arg0: string, arg1: number): void {
        if (field_5513 === null) {
            field_5513 = new class_58({
                field_2355: arg0,
                worldId: arg1,
                method_2079: true
            });
        } else {
            field_5513.method_2082(arg0);
            field_5513.method_2081(arg1);
        }
    }

    // 822 obf: bootstrap.bnx._mup
    static method_2103(): void {
        if (field_5517!.getWorldID() !== -1) {
            method_4679(field_5517!.getWorldID(), field_5517!.method_2080());
        }
    }

    // 822 obf: bootstrap.bnx._mur
    static method_2104(): boolean {
        if (field_5518) {
            return false;
        } else if (field_5519 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_5510.field_2356.method_2086();
            const var2 = var1.method_2087(ClientProt.field_2010);
            var2.packet.method_120(GWCClient.method_2042());
            var1.method_2088(var2);
            field_5518 = true;
            return false;
        }
    }

    // 822 obf: bootstrap.bnx._mut
    static method_2105(arg0: Packet, arg1: unknown): void {
        const var1 = arg0.g1() === 1;
        if (field_5521 === null) {
            field_5521 = new Packet(2e4);
        }
        (field_5521.pArrayBuffer as (arg0: ArrayBuffer, arg1_2: unknown, arg2: typeof arg1) => void)(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_5521.setPos(0);
            GWCClient.decode(field_5521);
            field_5522 = new Array<{
                // 822 obf: bootstrap._baq
                getPopulation: () => number;

                // 822 obf: bootstrap._bay
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 822 obf: bootstrap.activity
                activity: string;

                // 822 obf: bootstrap._bbf
                isLootshare: () => boolean;

                // 822 obf: bootstrap._bbc
                isQuickchat: () => boolean;

                // 822 obf: bootstrap._bbd
                isPVP: () => boolean;

                // 822 obf: bootstrap._bba
                isMembers: () => boolean;

                // 822 obf: bootstrap._bam
                method_1942: () => number;
            }>(GWCClient.method_2041());
            let var2 = 0;
            for (let var3 = GWCClient.method_2039(); var3 <= GWCClient.method_2040(); var3++) {
                const var4 = GWCClient.method_1634(var3);
                if (var4 !== undefined) {
                    (field_5522[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_5518 = false;
            field_5519 = Date.now();
            field_5521 = null;
        }
    }

    // 822 obf: bootstrap.bnx._muv
    static method_2106(): {
        // 822 obf: bootstrap._baq
        getPopulation: () => number;

        // 822 obf: bootstrap._bay
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 822 obf: bootstrap.activity
        activity: string;

        // 822 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 822 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 822 obf: bootstrap._bbd
        isPVP: () => boolean;

        // 822 obf: bootstrap._bba
        isMembers: () => boolean;

        // 822 obf: bootstrap._bam
        method_1942: () => number;
    } | null {
        field_5523 = 0;
        return method_4677();
    }

    // 822 obf: bootstrap.bnx._muw
    static readonly method_2107: () => {
        // 822 obf: bootstrap._baq
        getPopulation: () => number;

        // 822 obf: bootstrap._bay
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 822 obf: bootstrap.activity
        activity: string;

        // 822 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 822 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 822 obf: bootstrap._bbd
        isPVP: () => boolean;

        // 822 obf: bootstrap._bba
        isMembers: () => boolean;

        // 822 obf: bootstrap._bam
        method_1942: () => number;
    } | null = method_4677;

    // 822 obf: bootstrap.bnx._mux
    // 822 obf: bootstrap.bnx.x
    static method_2108(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_4678(0, field_5522.length - 1, arg0, arg1, arg2, arg3);
    }

    // 822 obf: bootstrap.bnx._muy
    // 822 obf: bootstrap.bnx.u
    static method_2109(): void {
        field_5508 = new class_58({
            worldId: field_5512!.getWorldID(),
            field_2355: field_5512!.method_2080(),
            method_2079: false
        });
    }

    // 822 obf: bootstrap.bnx._mva
    // 822 obf: bootstrap.bnx.o
    static method_2110(): void {
        if (field_5508 !== undefined) {
            method_4679(field_5508!.getWorldID(), field_5508!.method_2080());
        }
    }

    // 822 obf: bootstrap.bnx._mvb
    // 822 obf: bootstrap.bnx.n
    static method_2111(arg0: boolean): void {
        field_5509 = arg0;
    }

    // 822 obf: bootstrap.bnx._mvc
    // 822 obf: bootstrap.bnx.m
    static method_2112(): boolean {
        return field_5509;
    }
}
