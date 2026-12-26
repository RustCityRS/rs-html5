import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { WorldLobbyData } from './WorldLobbyData';

// 854 obf: bootstrap.biz.m
let method_4815: () => {
    // 854 obf: bootstrap._bax
    getPopulation: () => number;

    // 854 obf: bootstrap._bbd
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 854 obf: bootstrap.activity
    activity: string;

    // 854 obf: bootstrap._bbi
    isLootshare: () => boolean;

    // 854 obf: bootstrap._bbf
    isQuickchat: () => boolean;

    // 854 obf: bootstrap._bbh
    isPVP: () => boolean;

    // 854 obf: bootstrap._bbe
    isMembers: () => boolean;

    // 854 obf: bootstrap._bat
    method_2858: () => number;
} | null;
// 854 obf: bootstrap.biz.d
let method_4816: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// Candidate method: _mzo = setLobby

// 854 obf: bootstrap.biz.c
let field_6089: WorldLobbyData | null | undefined;
// 854 obf: bootstrap.biz.k
let field_6090: boolean;

// 854 obf: bootstrap.biz.q
let field_6091: {
    // 854 obf: bootstrap._cmn
    field_3052: {
        getConnection: () => ServerConnection;
    };
};
// 854 obf: bootstrap.biz.F
let field_6092: WorldLobbyData | null = null;

// 854 obf: bootstrap.biz.h
let field_6093: WorldLobbyData | null = null;

// 854 obf: bootstrap.biz.a
let field_6094: WorldLobbyData | null | undefined = null;

// 854 obf: bootstrap.biz.c
field_6089 = undefined;
// 854 obf: bootstrap.biz.k
field_6090 = false;
// 854 obf: bootstrap.biz.e
let field_6095: {
    // 854 obf: bootstrap._oqb
    getWorldID: () => unknown;

    // 854 obf: bootstrap._oqf
    method_2289: () => unknown;

    // 854 obf: bootstrap._oqd
    method_2292: (arg0: unknown) => void;

    // 854 obf: bootstrap._oqh
    method_2293: (arg0: unknown) => void;

    // 854 obf: bootstrap._oqk
    method_2294: (arg0: unknown) => void;

    // 854 obf: bootstrap._oqn
    method_2295: (arg0: unknown) => void;

    // 854 obf: bootstrap._oqi
    method_2290: () => unknown;

    // 854 obf: bootstrap._oql
    method_2291: () => unknown;
} | null = null;

// 854 obf: bootstrap.biz.C
let field_6096:
    | {
          // 854 obf: bootstrap._oqh
          method_2293: (arg0: unknown) => void;

          // 854 obf: bootstrap._oqd
          method_2292: (arg0: unknown) => void;

          // 854 obf: bootstrap._oqk
          method_2294: (arg0: unknown) => void;

          // 854 obf: bootstrap._oqn
          method_2295: (arg0: unknown) => void;
      }
    | null
    | undefined = null;

// 854 obf: bootstrap.biz.D
let field_6097: unknown = null;

// 854 obf: bootstrap.biz.s
let field_6098: WorldLobbyData | null = null;

// 854 obf: bootstrap.biz.c
field_6089 = null;
// 854 obf: bootstrap.biz.k
field_6090 = false;
// 854 obf: bootstrap.biz.J
let field_6099 = false;

// 854 obf: bootstrap.biz.b
let field_6100 = 0;

// 854 obf: bootstrap.biz.A
let field_6102: Packet | null = null;
// 854 obf: bootstrap.biz.E
let field_6103 = new Array<{
    // 854 obf: bootstrap._bax
    getPopulation: () => number;

    // 854 obf: bootstrap._bbd
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 854 obf: bootstrap.activity
    activity: string;

    // 854 obf: bootstrap._bbi
    isLootshare: () => boolean;

    // 854 obf: bootstrap._bbf
    isQuickchat: () => boolean;

    // 854 obf: bootstrap._bbh
    isPVP: () => boolean;

    // 854 obf: bootstrap._bbe
    isMembers: () => boolean;

    // 854 obf: bootstrap._bat
    method_2858: () => number;
}>(0);
// 854 obf: bootstrap.biz.u
let field_6104 = 999999;

// 854 obf: bootstrap.biz.v
const method_4817 = (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => {
    if (field_6093 !== null) {
        if (field_6093.getWorldID() === arg0 && field_6093.method_2289() === arg1) {
            return;
        }
        field_6093.method_2292(arg0);
        field_6093.method_2293(arg1);
        field_6093.method_2294(arg2);
        field_6093.method_2295(arg3);
    } else {
        field_6093 = new WorldLobbyData({
            worldId: arg0,
            field_2721: arg1,
            field_2722: arg2,
            field_2723: arg3
        });
    }
    return true;
};

// 854 obf: bootstrap.biz.m
method_4815 = () => {
    if (field_6104 < field_6103.length) {
        return field_6103[field_6104++];
    }
    return null;
};

// 854 obf: bootstrap.biz.d
method_4816 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_6103[var1];
        field_6103[var1] = field_6103[arg1];
        field_6103[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_4819(field_6103[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_6103[var4];
                field_6103[var4] = field_6103[var2];
                field_6103[var2++] = var5;
                continue;
            }
        }
        field_6103[arg1] = field_6103[var2];
        field_6103[var2] = var3;
        method_4816(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_4816(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 854 obf: bootstrap.biz.x
const method_4819 = (
    arg0: {
        // 854 obf: bootstrap._bax
        getPopulation: () => number;

        // 854 obf: bootstrap._bbd
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 854 obf: bootstrap.activity
        activity: string;

        // 854 obf: bootstrap._bbi
        isLootshare: () => boolean;

        // 854 obf: bootstrap._bbf
        isQuickchat: () => boolean;

        // 854 obf: bootstrap._bbh
        isPVP: () => boolean;

        // 854 obf: bootstrap._bbe
        isMembers: () => boolean;

        // 854 obf: bootstrap._bat
        method_2858: () => number;
    },
    arg1: {
        // 854 obf: bootstrap._bax
        getPopulation: () => number;

        // 854 obf: bootstrap._bbd
        getLocationName: () => unknown;
        // 854 obf: bootstrap.activity
        activity: string;

        // 854 obf: bootstrap._bbi
        isLootshare: () => boolean;

        // 854 obf: bootstrap._bbf
        isQuickchat: () => boolean;

        // 854 obf: bootstrap._bbh
        isPVP: () => boolean;

        // 854 obf: bootstrap._bbe
        isMembers: () => boolean;

        // 854 obf: bootstrap._bat
        method_2858: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_4820(arg0, arg1, arg2, arg3);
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
    const var2 = method_4820(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 854 obf: bootstrap.biz.I
const method_4820 = (
    arg0: {
        // 854 obf: bootstrap._bax
        getPopulation: () => number;

        // 854 obf: bootstrap._bbd
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 854 obf: bootstrap.activity
        activity: string;

        // 854 obf: bootstrap._bbi
        isLootshare: () => boolean;

        // 854 obf: bootstrap._bbf
        isQuickchat: () => boolean;

        // 854 obf: bootstrap._bbh
        isPVP: () => boolean;

        // 854 obf: bootstrap._bbe
        isMembers: () => boolean;

        // 854 obf: bootstrap._bat
        method_2858: () => number;
    },
    arg1: {
        // 854 obf: bootstrap._bax
        getPopulation: () => number;

        // 854 obf: bootstrap._bbd
        getLocationName: () => unknown;
        // 854 obf: bootstrap.activity
        activity: string;

        // 854 obf: bootstrap._bbi
        isLootshare: () => boolean;

        // 854 obf: bootstrap._bbf
        isQuickchat: () => boolean;

        // 854 obf: bootstrap._bbh
        isPVP: () => boolean;

        // 854 obf: bootstrap._bbe
        isMembers: () => boolean;

        // 854 obf: bootstrap._bat
        method_2858: () => number;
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
    return arg0.method_2858() - arg1.method_2858();
};

// 854 obf: bootstrap.biz.z
// 854 obf: bootstrap.biz
export class WorldSwitcher {
    private constructor() {}

    // 854 obf: bootstrap.biz._myr
    static method_2882(): WorldLobbyData | null {
        return field_6092;
    }

    // 854 obf: bootstrap.biz._myt
    static method_2883(): WorldLobbyData | null {
        return field_6093;
    }

    // 854 obf: bootstrap.biz._myv
    static method_2884(): WorldLobbyData | null | undefined {
        return field_6094;
    }

    // 854 obf: bootstrap.biz._myw
    static method_2885(): {
        // 854 obf: bootstrap._oqb
        getWorldID: () => unknown;

        // 854 obf: bootstrap._oqf
        method_2289: () => unknown;

        // 854 obf: bootstrap._oqd
        method_2292: (arg0: unknown) => void;

        // 854 obf: bootstrap._oqh
        method_2293: (arg0: unknown) => void;

        // 854 obf: bootstrap._oqk
        method_2294: (arg0: unknown) => void;

        // 854 obf: bootstrap._oqn
        method_2295: (arg0: unknown) => void;

        // 854 obf: bootstrap._oqi
        method_2290: () => unknown;

        // 854 obf: bootstrap._oql
        method_2291: () => unknown;
    } | null {
        return field_6095;
    }

    // 854 obf: bootstrap.biz._myx
    static method_2886():
        | {
              // 854 obf: bootstrap._oqh
              method_2293: (arg0: unknown) => void;

              // 854 obf: bootstrap._oqd
              method_2292: (arg0: number) => void;

              // 854 obf: bootstrap._oqk
              method_2294: (arg0: unknown) => void;

              // 854 obf: bootstrap._oqn
              method_2295: (arg0: unknown) => void;
          }
        | null
        | undefined {
        return field_6096;
    }

    // 854 obf: bootstrap.biz._myz
    static method_2887(): unknown {
        return field_6097;
    }

    // 854 obf: bootstrap.biz._mza
    static method_2888(arg0: WorldLobbyData): void {
        field_6098 = arg0;
    }

    // 854 obf: bootstrap.biz._mzb
    static method_2889(): WorldLobbyData | null {
        return field_6098;
    }

    // 854 obf: bootstrap.biz._mzc
    static method_2890(): boolean {
        return field_6099;
    }

    // 854 obf: bootstrap.biz._mze
    static method_2891(): number {
        return field_6100;
    }

    // 854 obf: bootstrap.biz._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._cmn
            field_3052: {
                getConnection: () => ServerConnection;
            };
        },
        arg1: {
            // 854 obf: bootstrap._oqb
            getWorldID: () => unknown;

            // 854 obf: bootstrap._oqf
            method_2289: () => unknown;

            // 854 obf: bootstrap._oqd
            method_2292: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqh
            method_2293: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqk
            method_2294: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqn
            method_2295: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqi
            method_2290: () => unknown;

            // 854 obf: bootstrap._oql
            method_2291: () => unknown;
        },
        arg2?: {
            // 854 obf: bootstrap._oqh
            method_2293: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqd
            method_2292: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqk
            method_2294: (arg0: unknown) => void;

            // 854 obf: bootstrap._oqn
            method_2295: (arg0: unknown) => void;
        },
        arg3?: WorldLobbyData
    ): void {
        field_6091 = arg0;
        field_6095 = (field_6093 as
            | typeof field_6093
            | {
                  // 854 obf: bootstrap._oqb
                  getWorldID: () => unknown;

                  // 854 obf: bootstrap._oqf
                  method_2289: () => unknown;

                  // 854 obf: bootstrap._oqd
                  method_2292: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqh
                  method_2293: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqk
                  method_2294: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqn
                  method_2295: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqi
                  method_2290: () => unknown;

                  // 854 obf: bootstrap._oql
                  method_2291: () => unknown;
              }) = arg1;
        field_6096 = (field_6092 as
            | typeof field_6092
            | {
                  // 854 obf: bootstrap._oqh
                  method_2293: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqd
                  method_2292: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqk
                  method_2294: (arg0: unknown) => void;

                  // 854 obf: bootstrap._oqn
                  method_2295: (arg0: unknown) => void;
              }) = arg2!;
        field_6097 = field_6094 = arg3;
    }

    // 854 obf: bootstrap.biz._mzl
    static method_2892(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1450(arg0);
    }

    // 854 obf: bootstrap.biz._mzm
    static readonly method_2893: (arg0: number, arg1: string, arg2: number, arg3: number) => boolean | undefined = method_4817;

    // 854 obf: bootstrap.biz._mzo
    static method_2894(arg0: string, arg1: number, arg2: number, arg3: number): void {
        if (field_6092 === null) {
            field_6092 = new WorldLobbyData({
                field_2721: arg0,
                worldId: arg1,
                field_2722: arg2,
                field_2723: arg3
            });
        } else {
            field_6092.method_2293(arg0);
            field_6092.method_2292(arg1);
            field_6092.method_2294(arg2);
            field_6092.method_2295(arg3);
        }
    }

    // 854 obf: bootstrap.biz._mzp
    static method_2895(): void {
        if (field_6098!.getWorldID() !== -1) {
            method_4817(field_6098!.getWorldID(), field_6098!.method_2289(), field_6098!.method_2290(), field_6098!.method_2291());
        }
    }

    // 854 obf: bootstrap.biz._mzq
    static method_2896(): boolean {
        if (field_6099) {
            return false;
        } else if (field_6100 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_6091.field_3052.getConnection();
            const var2 = var1.method_2435(ClientProt.field_3038);
            var2.packet.method_153(GWCClient.method_2878());
            var1.method_2436(var2);
            field_6099 = true;
            return false;
        }
    }

    // 854 obf: bootstrap.biz._mzs
    static method_2897(arg0: Packet, arg1: number): void {
        const var1 = arg0.g1() === 1;
        if (field_6102 === null) {
            field_6102 = new (Packet as typeof Packet & (new (arg0: number) => Packet | null))(2e4);
        }
        field_6102!.pArrayBuffer(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_6102!.setPos(0);
            GWCClient.decode(field_6102!);
            field_6103 = new Array<{
                // 854 obf: bootstrap._bax
                getPopulation: () => number;

                // 854 obf: bootstrap._bbd
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 854 obf: bootstrap.activity
                activity: string;

                // 854 obf: bootstrap._bbi
                isLootshare: () => boolean;

                // 854 obf: bootstrap._bbf
                isQuickchat: () => boolean;

                // 854 obf: bootstrap._bbh
                isPVP: () => boolean;

                // 854 obf: bootstrap._bbe
                isMembers: () => boolean;

                // 854 obf: bootstrap._bat
                method_2858: () => number;
            }>(GWCClient.method_2877());
            let var2 = 0;
            for (let var3 = GWCClient.method_2875(); var3 <= GWCClient.method_2876(); var3++) {
                const var4 = GWCClient.method_1450(var3);
                if (var4 !== undefined) {
                    (field_6103[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_6099 = false;
            field_6100 = Date.now();
            field_6102 = null;
        }
    }

    // 854 obf: bootstrap.biz._mzu
    static method_2898(): {
        // 854 obf: bootstrap._bax
        getPopulation: () => number;

        // 854 obf: bootstrap._bbd
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 854 obf: bootstrap.activity
        activity: string;

        // 854 obf: bootstrap._bbi
        isLootshare: () => boolean;

        // 854 obf: bootstrap._bbf
        isQuickchat: () => boolean;

        // 854 obf: bootstrap._bbh
        isPVP: () => boolean;

        // 854 obf: bootstrap._bbe
        isMembers: () => boolean;

        // 854 obf: bootstrap._bat
        method_2858: () => number;
    } | null {
        field_6104 = 0;
        return method_4815();
    }

    // 854 obf: bootstrap.biz._mzv
    static readonly method_2899: () => {
        // 854 obf: bootstrap._bax
        getPopulation: () => number;

        // 854 obf: bootstrap._bbd
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 854 obf: bootstrap.activity
        activity: string;

        // 854 obf: bootstrap._bbi
        isLootshare: () => boolean;

        // 854 obf: bootstrap._bbf
        isQuickchat: () => boolean;

        // 854 obf: bootstrap._bbh
        isPVP: () => boolean;

        // 854 obf: bootstrap._bbe
        isMembers: () => boolean;

        // 854 obf: bootstrap._bat
        method_2858: () => number;
    } | null = method_4815;

    // 854 obf: bootstrap.biz._mzw
    // 854 obf: bootstrap.biz.j
    static method_2900(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_4816(0, field_6103.length - 1, arg0, arg1, arg2, arg3);
    }

    // 854 obf: bootstrap.biz._mzx
    // 854 obf: bootstrap.biz.i
    static method_2901(): void {
        field_6089 = new WorldLobbyData({
            worldId: field_6093!.getWorldID(),
            field_2721: field_6093!.method_2289(),
            field_2722: field_6093!.method_2290(),
            field_2723: field_6093!.method_2291()
        });
    }

    // 854 obf: bootstrap.biz._mzy
    // 854 obf: bootstrap.biz.g
    static method_2902(): void {
        if (field_6089 !== undefined) {
            method_4817(field_6089!.getWorldID(), field_6089!.method_2289(), field_6089!.method_2290(), field_6089!.method_2291());
        }
    }

    // 854 obf: bootstrap.biz._naa
    // 854 obf: bootstrap.biz.H
    static method_2903(arg0: boolean): void {
        field_6090 = arg0;
    }

    // 854 obf: bootstrap.biz._nab
    // 854 obf: bootstrap.biz.G
    static method_2904(): boolean {
        return field_6090;
    }
}
