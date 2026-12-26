import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import type { Client } from '../../../Client';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { WorldLobbyData } from './WorldLobbyData';

// 858 obf: bootstrap.ep.q
let method_4056: () => {
    // 858 obf: bootstrap._bau
    getPopulation: () => number;

    // 858 obf: bootstrap._baz
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 858 obf: bootstrap.activity
    activity: string;

    // 858 obf: bootstrap._bbf
    isLootshare: () => boolean;

    // 858 obf: bootstrap._bbc
    isQuickchat: () => boolean;

    // 858 obf: bootstrap._bbe
    isPVP: () => boolean;

    // 858 obf: bootstrap._bba
    isMembers: () => boolean;

    // 858 obf: bootstrap._bao
    method_2583: () => number;
} | null;
// 858 obf: bootstrap.ep.d
let method_4057: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// 858 obf: bootstrap.ep.c
let field_4905: WorldLobbyData | null | undefined;
// 858 obf: bootstrap.ep.h
let field_4906: boolean;

// 858 obf: bootstrap.ep.D
let field_4907: typeof Client;
// 858 obf: bootstrap.ep.H
let field_4908: WorldLobbyData | null = null;

// 858 obf: bootstrap.ep.g
let field_4909: WorldLobbyData | null = null;

// 858 obf: bootstrap.ep.a
let field_4910: unknown = null;

// 858 obf: bootstrap.ep.c
field_4905 = undefined;
// 858 obf: bootstrap.ep.h
field_4906 = false;
// 858 obf: bootstrap.ep.e
let field_4911: {
    // 858 obf: bootstrap._oqf
    getWorldID: () => unknown;

    // 858 obf: bootstrap._oqh
    method_2009: () => unknown;

    // 858 obf: bootstrap._oqg
    setWorldID: (arg0: unknown) => void;

    // 858 obf: bootstrap._oqi
    method_2711: (arg0: unknown) => void;

    // 858 obf: bootstrap._oqm
    method_2713: (arg0: unknown) => void;

    // 858 obf: bootstrap._oqq
    method_2715: (arg0: unknown) => void;

    // 858 obf: bootstrap._oqk
    method_2712: () => unknown;

    // 858 obf: bootstrap._oqo
    method_2714: () => unknown;
} | null = null;

// 858 obf: bootstrap.ep.A
let field_4912: WorldLobbyData | null | undefined = null;

// 858 obf: bootstrap.ep.F
let field_4913: unknown = null;

// 858 obf: bootstrap.ep.o
let field_4914: WorldLobbyData | null = null;

// 858 obf: bootstrap.ep.c
field_4905 = null;
// 858 obf: bootstrap.ep.h
field_4906 = false;
// 858 obf: bootstrap.ep.J
let field_4915 = false;

// 858 obf: bootstrap.ep.b
let field_4916 = 0;

// 858 obf: bootstrap.ep.z
let field_4918: Packet | null = null;
// 858 obf: bootstrap.ep.G
let field_4919 = new Array<{
    // 858 obf: bootstrap._bau
    getPopulation: () => number;

    // 858 obf: bootstrap._baz
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 858 obf: bootstrap.activity
    activity: string;

    // 858 obf: bootstrap._bbf
    isLootshare: () => boolean;

    // 858 obf: bootstrap._bbc
    isQuickchat: () => boolean;

    // 858 obf: bootstrap._bbe
    isPVP: () => boolean;

    // 858 obf: bootstrap._bba
    isMembers: () => boolean;

    // 858 obf: bootstrap._bao
    method_2583: () => number;
}>(0);
// 858 obf: bootstrap.ep.r
let field_4920 = 999999;

// 858 obf: bootstrap.ep.C
const method_4058 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => {
    if (field_4909 !== null) {
        if (field_4909.getWorldID() === arg0 && field_4909.method_2009() === arg1) {
            return;
        }
        (field_4909.setWorldID as ((arg0_2: typeof arg0) => void) & typeof field_4909.setWorldID)(arg0);
        field_4909.method_2711(arg1);
        field_4909.method_2713(arg2);
        field_4909.method_2715(arg3);
    } else {
        field_4909 = (
            WorldLobbyData as ((arg0: { worldId: unknown; field_2273: unknown; port: unknown; securePort: unknown }) => WorldLobbyData) &
                typeof WorldLobbyData
        )({
            worldId: arg0,
            field_2273: arg1,
            port: arg2,
            securePort: arg3
        });
    }
    return true;
};

// 858 obf: bootstrap.ep.q
method_4056 = () => {
    if (field_4920 < field_4919.length) {
        return field_4919[field_4920++];
    }
    return null;
};

// 858 obf: bootstrap.ep.d
method_4057 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_4919[var1];
        field_4919[var1] = field_4919[arg1];
        field_4919[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_4060(field_4919[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_4919[var4];
                field_4919[var4] = field_4919[var2];
                field_4919[var2++] = var5;
                continue;
            }
        }
        field_4919[arg1] = field_4919[var2];
        field_4919[var2] = var3;
        method_4057(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_4057(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 858 obf: bootstrap.ep.t
const method_4060 = (
    arg0: {
        // 858 obf: bootstrap._bau
        getPopulation: () => number;

        // 858 obf: bootstrap._baz
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 858 obf: bootstrap.activity
        activity: string;

        // 858 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 858 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 858 obf: bootstrap._bbe
        isPVP: () => boolean;

        // 858 obf: bootstrap._bba
        isMembers: () => boolean;

        // 858 obf: bootstrap._bao
        method_2583: () => number;
    },
    arg1: {
        // 858 obf: bootstrap._bau
        getPopulation: () => number;

        // 858 obf: bootstrap._baz
        getLocationName: () => unknown;
        // 858 obf: bootstrap.activity
        activity: string;

        // 858 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 858 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 858 obf: bootstrap._bbe
        isPVP: () => boolean;

        // 858 obf: bootstrap._bba
        isMembers: () => boolean;

        // 858 obf: bootstrap._bao
        method_2583: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_4061(arg0, arg1, arg2, arg3);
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
    const var2 = method_4061(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 858 obf: bootstrap.ep.I
const method_4061 = (
    arg0: {
        // 858 obf: bootstrap._bau
        getPopulation: () => number;

        // 858 obf: bootstrap._baz
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 858 obf: bootstrap.activity
        activity: string;

        // 858 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 858 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 858 obf: bootstrap._bbe
        isPVP: () => boolean;

        // 858 obf: bootstrap._bba
        isMembers: () => boolean;

        // 858 obf: bootstrap._bao
        method_2583: () => number;
    },
    arg1: {
        // 858 obf: bootstrap._bau
        getPopulation: () => number;

        // 858 obf: bootstrap._baz
        getLocationName: () => unknown;
        // 858 obf: bootstrap.activity
        activity: string;

        // 858 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 858 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 858 obf: bootstrap._bbe
        isPVP: () => boolean;

        // 858 obf: bootstrap._bba
        isMembers: () => boolean;

        // 858 obf: bootstrap._bao
        method_2583: () => number;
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
    return arg0.method_2583() - arg1.method_2583();
};

// 858 obf: bootstrap.ep.x
// 858 obf: bootstrap.ep
export class WorldSwitcher_ {
    private constructor() {}

    // 858 obf: bootstrap.ep._myo
    static method_2008(): WorldLobbyData | null {
        return field_4908;
    }

    // 858 obf: bootstrap.ep._myq
    static method_1645(): WorldLobbyData | null {
        return field_4909;
    }

    // 858 obf: bootstrap.ep._mys
    static method_2733(): unknown {
        return field_4910;
    }

    // 858 obf: bootstrap.ep._myu
    static method_1635(): {
        // 858 obf: bootstrap._oqf
        getWorldID: () => unknown;

        // 858 obf: bootstrap._oqh
        method_2009: () => unknown;

        // 858 obf: bootstrap._oqg
        setWorldID: (arg0: unknown) => void;

        // 858 obf: bootstrap._oqi
        method_2711: (arg0: unknown) => void;

        // 858 obf: bootstrap._oqm
        method_2713: (arg0: unknown) => void;

        // 858 obf: bootstrap._oqq
        method_2715: (arg0: unknown) => void;

        // 858 obf: bootstrap._oqk
        method_2712: () => unknown;

        // 858 obf: bootstrap._oqo
        method_2714: () => unknown;
    } | null {
        return field_4911;
    }

    // 858 obf: bootstrap.ep._myv
    static method_2734(): WorldLobbyData | null | undefined {
        return field_4912;
    }

    // 858 obf: bootstrap.ep._myw
    static method_2735(): unknown {
        return field_4913;
    }

    // 858 obf: bootstrap.ep._myx
    static method_2736(arg0: WorldLobbyData): void {
        field_4914 = arg0;
    }

    // 858 obf: bootstrap.ep._myy
    static method_2737(): WorldLobbyData | null {
        return field_4914;
    }

    // 858 obf: bootstrap.ep._myz
    static method_2738(): boolean {
        return field_4915;
    }

    // 858 obf: bootstrap.ep._mza
    static method_2739(): number {
        return field_4916;
    }

    // 858 obf: bootstrap.ep._bf
    static method_7(
        arg0: typeof Client,
        arg1: {
            // 858 obf: bootstrap._oqf
            getWorldID: () => unknown;

            // 858 obf: bootstrap._oqh
            method_2009: () => unknown;

            // 858 obf: bootstrap._oqg
            setWorldID: (arg0: unknown) => void;

            // 858 obf: bootstrap._oqi
            method_2711: (arg0: unknown) => void;

            // 858 obf: bootstrap._oqm
            method_2713: (arg0: unknown) => void;

            // 858 obf: bootstrap._oqq
            method_2715: (arg0: unknown) => void;

            // 858 obf: bootstrap._oqk
            method_2712: () => unknown;

            // 858 obf: bootstrap._oqo
            method_2714: () => unknown;
        },
        arg2?: WorldLobbyData,
        arg3?: unknown
    ): void {
        field_4907 = arg0;
        field_4911 = (field_4909 as
            | typeof field_4909
            | {
                  // 858 obf: bootstrap._oqf
                  getWorldID: () => unknown;

                  // 858 obf: bootstrap._oqh
                  method_2009: () => unknown;

                  // 858 obf: bootstrap._oqg
                  setWorldID: (arg0: unknown) => void;

                  // 858 obf: bootstrap._oqi
                  method_2711: (arg0: unknown) => void;

                  // 858 obf: bootstrap._oqm
                  method_2713: (arg0: unknown) => void;

                  // 858 obf: bootstrap._oqq
                  method_2715: (arg0: unknown) => void;

                  // 858 obf: bootstrap._oqk
                  method_2712: () => unknown;

                  // 858 obf: bootstrap._oqo
                  method_2714: () => unknown;
              }) = arg1;
        field_4912 = field_4908 = arg2!;
        field_4913 = field_4910 = arg3;
    }

    // 858 obf: bootstrap.ep._mzf
    static getGWCWorld(arg0: number): GWCWorld | undefined {
        return GWCClient.getWorld(arg0);
    }

    // 858 obf: bootstrap.ep._mzg
    static readonly setGWCWorld: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => boolean | undefined = method_4058;

    // 858 obf: bootstrap.ep._mzi
    static setLobby(arg0: string, arg1: unknown, arg2: number, arg3: number): void {
        if (field_4908 === null) {
            field_4908 = (
                WorldLobbyData as ((arg0: {
                    field_2273: unknown;
                    worldId: unknown;
                    port: unknown;
                    securePort: unknown;
                }) => WorldLobbyData) &
                    typeof WorldLobbyData
            )({
                field_2273: arg0,
                worldId: arg1,
                port: arg2,
                securePort: arg3
            });
        } else {
            field_4908.method_2711(arg0);
            (field_4908.setWorldID as ((arg0: typeof arg1) => void) & typeof field_4908.setWorldID)(arg1);
            field_4908.method_2713(arg2);
            field_4908.method_2715(arg3);
        }
    }

    // 858 obf: bootstrap.ep._mzj
    static autoWorld(): void {
        if (field_4914!.getWorldID() !== -1) {
            method_4058(field_4914!.getWorldID(), field_4914!.method_2009(), field_4914!.method_2712(), field_4914!.method_2714());
        }
    }

    // 858 obf: bootstrap.ep._mzk
    static fetchWorldList(): boolean {
        if (field_4915) {
            return false;
        } else if (field_4916 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_4907.connectionManager.getConnection();
            const var2 = var1.createGameMessage(ClientProt.WORLDLIST_FETCH);
            var2.packet.p4(GWCClient.getWorldListLength());
            var1.sendClientMessage(var2);
            field_4915 = true;
            return false;
        }
    }

    // 858 obf: bootstrap.ep._mzl
    static decodeWorldList(arg0: Packet, arg1: unknown): void {
        const var1 = arg0.g1() === 1;
        if (field_4918 === null) {
            field_4918 = new Packet(2e4);
        }
        (field_4918.pArrayBuffer as (arg0: ArrayBuffer, arg1_2: number, arg2: typeof arg1) => void)(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_4918.setPos(0);
            GWCClient.decode(field_4918);
            field_4919 = new Array<{
                // 858 obf: bootstrap._bau
                getPopulation: () => number;

                // 858 obf: bootstrap._baz
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 858 obf: bootstrap.activity
                activity: string;

                // 858 obf: bootstrap._bbf
                isLootshare: () => boolean;

                // 858 obf: bootstrap._bbc
                isQuickchat: () => boolean;

                // 858 obf: bootstrap._bbe
                isPVP: () => boolean;

                // 858 obf: bootstrap._bba
                isMembers: () => boolean;

                // 858 obf: bootstrap._bao
                method_2583: () => number;
            }>(GWCClient.getCount());
            let var2 = 0;
            for (let var3 = GWCClient.getMinWorldID(); var3 <= GWCClient.getMaxWorldID(); var3++) {
                const var4 = GWCClient.getWorld(var3);
                if (var4 !== undefined) {
                    (field_4919[var2++] as
                        | {
                              // 858 obf: bootstrap._bau
                              getPopulation: () => number;

                              // 858 obf: bootstrap._baz
                              getLocationName: () => { localeCompare: (arg0: unknown) => number };
                              // 858 obf: bootstrap.activity
                              activity: string;

                              // 858 obf: bootstrap._bbf
                              isLootshare: () => unknown;

                              // 858 obf: bootstrap._bbc
                              isQuickchat: () => unknown;

                              // 858 obf: bootstrap._bbe
                              isPVP: () => unknown;

                              // 858 obf: bootstrap._bba
                              isMembers: () => unknown;

                              // 858 obf: bootstrap._bao
                              method_2583: () => number;
                          }
                        | typeof var4) = var4;
                }
            }
            field_4915 = false;
            field_4916 = Date.now();
            field_4918 = null;
        }
    }

    // 858 obf: bootstrap.ep._mzm
    static firstWorld(): {
        // 858 obf: bootstrap._bau
        getPopulation: () => number;

        // 858 obf: bootstrap._baz
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 858 obf: bootstrap.activity
        activity: string;

        // 858 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 858 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 858 obf: bootstrap._bbe
        isPVP: () => boolean;

        // 858 obf: bootstrap._bba
        isMembers: () => boolean;

        // 858 obf: bootstrap._bao
        method_2583: () => number;
    } | null {
        field_4920 = 0;
        return method_4056();
    }

    // 858 obf: bootstrap.ep._mzo
    static readonly nextWorld: () => {
        // 858 obf: bootstrap._bau
        getPopulation: () => number;

        // 858 obf: bootstrap._baz
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 858 obf: bootstrap.activity
        activity: string;

        // 858 obf: bootstrap._bbf
        isLootshare: () => boolean;

        // 858 obf: bootstrap._bbc
        isQuickchat: () => boolean;

        // 858 obf: bootstrap._bbe
        isPVP: () => boolean;

        // 858 obf: bootstrap._bba
        isMembers: () => boolean;

        // 858 obf: bootstrap._bao
        method_2583: () => number;
    } | null = method_4056;

    // 858 obf: bootstrap.ep._mzq
    // 858 obf: bootstrap.ep.n
    static listSort(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_4057(0, field_4919.length - 1, arg0, arg1, arg2, arg3);
    }

    // 858 obf: bootstrap.ep._mzr
    // 858 obf: bootstrap.ep.m
    static method_2740(): void {
        field_4905 = WorldLobbyData({
            worldId: field_4909!.getWorldID(),
            field_2273: field_4909!.method_2009(),
            port: field_4909!.method_2712(),
            securePort: field_4909!.method_2714()
        });
    }

    // 858 obf: bootstrap.ep._mzt
    // 858 obf: bootstrap.ep.k
    static method_2741(): void {
        if (field_4905 !== undefined) {
            method_4058(field_4905!.getWorldID(), field_4905!.method_2009(), field_4905!.method_2712(), field_4905!.method_2714());
        }
    }

    // 858 obf: bootstrap.ep._mzu
    // 858 obf: bootstrap.ep.j
    static method_2742(arg0: boolean): void {
        field_4906 = arg0;
    }

    // 858 obf: bootstrap.ep._mzv
    // 858 obf: bootstrap.ep.i
    static method_2743(): boolean {
        return field_4906;
    }
}
