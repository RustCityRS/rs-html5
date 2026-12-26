import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { WorldLobbyData } from './WorldLobbyData';

// 855 obf: bootstrap.byy.k
let method_5330: () => {
    // 855 obf: bootstrap._ban
    getPopulation: () => number;

    // 855 obf: bootstrap._bav
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 855 obf: bootstrap.activity
    activity: string;

    // 855 obf: bootstrap._bba
    isLootshare: () => boolean;

    // 855 obf: bootstrap._bay
    isQuickchat: () => boolean;

    // 855 obf: bootstrap._baz
    isPVP: () => boolean;

    // 855 obf: bootstrap._baw
    isMembers: () => boolean;

    // 855 obf: bootstrap._bak
    method_3353: () => number;
} | null;
// 855 obf: bootstrap.byy.d
let method_5331: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// Candidate method: _mzo = setLobby

// 855 obf: bootstrap.byy.c
let field_6843: WorldLobbyData | null | undefined;
// 855 obf: bootstrap.byy.j
let field_6844: boolean;

// 855 obf: bootstrap.byy.s
let field_6845: {
    // 855 obf: bootstrap._clt
    field_1579: {
        method_1256: () => ServerConnection;
    };
};
// 855 obf: bootstrap.byy.G
let field_6846: WorldLobbyData | null = null;

// 855 obf: bootstrap.byy.h
let field_6847: WorldLobbyData | null = null;

// 855 obf: bootstrap.byy.a
let field_6848: WorldLobbyData | null | undefined = null;

// 855 obf: bootstrap.byy.c
field_6843 = undefined;
// 855 obf: bootstrap.byy.j
field_6844 = false;
// 855 obf: bootstrap.byy.e
let field_6849: {
    // 855 obf: bootstrap._orm
    getWorldID: () => unknown;

    // 855 obf: bootstrap._orp
    method_3133: () => unknown;

    // 855 obf: bootstrap._oro
    method_3871: (arg0: unknown) => void;

    // 855 obf: bootstrap._orq
    method_3872: (arg0: unknown) => void;

    // 855 obf: bootstrap._ort
    method_3873: (arg0: unknown) => void;

    // 855 obf: bootstrap._orw
    method_3874: (arg0: unknown) => void;

    // 855 obf: bootstrap._orr
    method_3869: () => unknown;

    // 855 obf: bootstrap._orv
    method_3870: () => unknown;
} | null = null;

// 855 obf: bootstrap.byy.B
let field_6850:
    | {
          // 855 obf: bootstrap._orq
          method_3872: (arg0: unknown) => void;

          // 855 obf: bootstrap._oro
          method_3871: (arg0: unknown) => void;

          // 855 obf: bootstrap._ort
          method_3873: (arg0: unknown) => void;

          // 855 obf: bootstrap._orw
          method_3874: (arg0: unknown) => void;
      }
    | null
    | undefined = null;

// 855 obf: bootstrap.byy.C
let field_6851: unknown = null;

// 855 obf: bootstrap.byy.r
let field_6852: WorldLobbyData | null = null;

// 855 obf: bootstrap.byy.c
field_6843 = null;
// 855 obf: bootstrap.byy.j
field_6844 = false;
// 855 obf: bootstrap.byy.J
let field_6853 = false;

// 855 obf: bootstrap.byy.b
let field_6854 = 0;

// 855 obf: bootstrap.byy.z
let field_6856: Packet | null = null;
// 855 obf: bootstrap.byy.D
let field_6857 = new Array<{
    // 855 obf: bootstrap._ban
    getPopulation: () => number;

    // 855 obf: bootstrap._bav
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 855 obf: bootstrap.activity
    activity: string;

    // 855 obf: bootstrap._bba
    isLootshare: () => boolean;

    // 855 obf: bootstrap._bay
    isQuickchat: () => boolean;

    // 855 obf: bootstrap._baz
    isPVP: () => boolean;

    // 855 obf: bootstrap._baw
    isMembers: () => boolean;

    // 855 obf: bootstrap._bak
    method_3353: () => number;
}>(0);
// 855 obf: bootstrap.byy.t
let field_6858 = 999999;

// 855 obf: bootstrap.byy.u
const method_5332 = (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => {
    if (field_6847 !== null) {
        if (field_6847.getWorldID() === arg0 && field_6847.method_3133() === arg1) {
            return;
        }
        field_6847.method_3871(arg0);
        field_6847.method_3872(arg1);
        field_6847.method_3873(arg2);
        field_6847.method_3874(arg3);
    } else {
        field_6847 = new WorldLobbyData({
            worldId: arg0,
            field_3992: arg1,
            field_3993: arg2,
            field_3994: arg3
        });
    }
    return true;
};

// 855 obf: bootstrap.byy.k
method_5330 = () => {
    if (field_6858 < field_6857.length) {
        return field_6857[field_6858++];
    }
    return null;
};

// 855 obf: bootstrap.byy.d
method_5331 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_6857[var1];
        field_6857[var1] = field_6857[arg1];
        field_6857[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_5334(field_6857[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_6857[var4];
                field_6857[var4] = field_6857[var2];
                field_6857[var2++] = var5;
                continue;
            }
        }
        field_6857[arg1] = field_6857[var2];
        field_6857[var2] = var3;
        method_5331(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_5331(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 855 obf: bootstrap.byy.v
const method_5334 = (
    arg0: {
        // 855 obf: bootstrap._ban
        getPopulation: () => number;

        // 855 obf: bootstrap._bav
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 855 obf: bootstrap.activity
        activity: string;

        // 855 obf: bootstrap._bba
        isLootshare: () => boolean;

        // 855 obf: bootstrap._bay
        isQuickchat: () => boolean;

        // 855 obf: bootstrap._baz
        isPVP: () => boolean;

        // 855 obf: bootstrap._baw
        isMembers: () => boolean;

        // 855 obf: bootstrap._bak
        method_3353: () => number;
    },
    arg1: {
        // 855 obf: bootstrap._ban
        getPopulation: () => number;

        // 855 obf: bootstrap._bav
        getLocationName: () => unknown;
        // 855 obf: bootstrap.activity
        activity: string;

        // 855 obf: bootstrap._bba
        isLootshare: () => boolean;

        // 855 obf: bootstrap._bay
        isQuickchat: () => boolean;

        // 855 obf: bootstrap._baz
        isPVP: () => boolean;

        // 855 obf: bootstrap._baw
        isMembers: () => boolean;

        // 855 obf: bootstrap._bak
        method_3353: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_5335(arg0, arg1, arg2, arg3);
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
    const var2 = method_5335(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 855 obf: bootstrap.byy.I
const method_5335 = (
    arg0: {
        // 855 obf: bootstrap._ban
        getPopulation: () => number;

        // 855 obf: bootstrap._bav
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 855 obf: bootstrap.activity
        activity: string;

        // 855 obf: bootstrap._bba
        isLootshare: () => boolean;

        // 855 obf: bootstrap._bay
        isQuickchat: () => boolean;

        // 855 obf: bootstrap._baz
        isPVP: () => boolean;

        // 855 obf: bootstrap._baw
        isMembers: () => boolean;

        // 855 obf: bootstrap._bak
        method_3353: () => number;
    },
    arg1: {
        // 855 obf: bootstrap._ban
        getPopulation: () => number;

        // 855 obf: bootstrap._bav
        getLocationName: () => unknown;
        // 855 obf: bootstrap.activity
        activity: string;

        // 855 obf: bootstrap._bba
        isLootshare: () => boolean;

        // 855 obf: bootstrap._bay
        isQuickchat: () => boolean;

        // 855 obf: bootstrap._baz
        isPVP: () => boolean;

        // 855 obf: bootstrap._baw
        isMembers: () => boolean;

        // 855 obf: bootstrap._bak
        method_3353: () => number;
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
    return arg0.method_3353() - arg1.method_3353();
};

// 855 obf: bootstrap.byy.y
// 855 obf: bootstrap.byy
export class WorldSwitcher_ {
    private constructor() {}

    // 855 obf: bootstrap.byy._myr
    static method_3132(): WorldLobbyData | null {
        return field_6846;
    }

    // 855 obf: bootstrap.byy._myt
    static method_2440(): WorldLobbyData | null {
        return field_6847;
    }

    // 855 obf: bootstrap.byy._myu
    static method_3969(): WorldLobbyData | null | undefined {
        return field_6848;
    }

    // 855 obf: bootstrap.byy._myw
    static method_2288(): {
        // 855 obf: bootstrap._orm
        getWorldID: () => unknown;

        // 855 obf: bootstrap._orp
        method_3133: () => unknown;

        // 855 obf: bootstrap._oro
        method_3871: (arg0: unknown) => void;

        // 855 obf: bootstrap._orq
        method_3872: (arg0: unknown) => void;

        // 855 obf: bootstrap._ort
        method_3873: (arg0: unknown) => void;

        // 855 obf: bootstrap._orw
        method_3874: (arg0: unknown) => void;

        // 855 obf: bootstrap._orr
        method_3869: () => unknown;

        // 855 obf: bootstrap._orv
        method_3870: () => unknown;
    } | null {
        return field_6849;
    }

    // 855 obf: bootstrap.byy._myx
    static method_3970():
        | {
              // 855 obf: bootstrap._orq
              method_3872: (arg0: unknown) => void;

              // 855 obf: bootstrap._oro
              method_3871: (arg0: number) => void;

              // 855 obf: bootstrap._ort
              method_3873: (arg0: unknown) => void;

              // 855 obf: bootstrap._orw
              method_3874: (arg0: unknown) => void;
          }
        | null
        | undefined {
        return field_6850;
    }

    // 855 obf: bootstrap.byy._myy
    static method_3971(): unknown {
        return field_6851;
    }

    // 855 obf: bootstrap.byy._myz
    static method_3879(arg0: WorldLobbyData): void {
        field_6852 = arg0;
    }

    // 855 obf: bootstrap.byy._mzb
    static method_3878(): WorldLobbyData | null {
        return field_6852;
    }

    // 855 obf: bootstrap.byy._mzc
    static method_3972(): boolean {
        return field_6853;
    }

    // 855 obf: bootstrap.byy._mze
    static method_3973(): number {
        return field_6854;
    }

    // 855 obf: bootstrap.byy._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._clt
            field_1579: {
                method_1256: () => ServerConnection;
            };
        },
        arg1: {
            // 855 obf: bootstrap._orm
            getWorldID: () => unknown;

            // 855 obf: bootstrap._orp
            method_3133: () => unknown;

            // 855 obf: bootstrap._oro
            method_3871: (arg0: unknown) => void;

            // 855 obf: bootstrap._orq
            method_3872: (arg0: unknown) => void;

            // 855 obf: bootstrap._ort
            method_3873: (arg0: unknown) => void;

            // 855 obf: bootstrap._orw
            method_3874: (arg0: unknown) => void;

            // 855 obf: bootstrap._orr
            method_3869: () => unknown;

            // 855 obf: bootstrap._orv
            method_3870: () => unknown;
        },
        arg2?: {
            // 855 obf: bootstrap._orq
            method_3872: (arg0: unknown) => void;

            // 855 obf: bootstrap._oro
            method_3871: (arg0: unknown) => void;

            // 855 obf: bootstrap._ort
            method_3873: (arg0: unknown) => void;

            // 855 obf: bootstrap._orw
            method_3874: (arg0: unknown) => void;
        },
        arg3?: WorldLobbyData
    ): void {
        field_6845 = arg0;
        field_6849 = (field_6847 as
            | typeof field_6847
            | {
                  // 855 obf: bootstrap._orm
                  getWorldID: () => unknown;

                  // 855 obf: bootstrap._orp
                  method_3133: () => unknown;

                  // 855 obf: bootstrap._oro
                  method_3871: (arg0: unknown) => void;

                  // 855 obf: bootstrap._orq
                  method_3872: (arg0: unknown) => void;

                  // 855 obf: bootstrap._ort
                  method_3873: (arg0: unknown) => void;

                  // 855 obf: bootstrap._orw
                  method_3874: (arg0: unknown) => void;

                  // 855 obf: bootstrap._orr
                  method_3869: () => unknown;

                  // 855 obf: bootstrap._orv
                  method_3870: () => unknown;
              }) = arg1;
        field_6850 = (field_6846 as
            | typeof field_6846
            | {
                  // 855 obf: bootstrap._orq
                  method_3872: (arg0: unknown) => void;

                  // 855 obf: bootstrap._oro
                  method_3871: (arg0: unknown) => void;

                  // 855 obf: bootstrap._ort
                  method_3873: (arg0: unknown) => void;

                  // 855 obf: bootstrap._orw
                  method_3874: (arg0: unknown) => void;
              }) = arg2!;
        field_6851 = field_6848 = arg3;
    }

    // 855 obf: bootstrap.byy._mzl
    static method_3801(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1814(arg0);
    }

    // 855 obf: bootstrap.byy._mzn
    static readonly method_3624: (arg0: number, arg1: string, arg2: number, arg3: number) => boolean | undefined = method_5332;

    // 855 obf: bootstrap.byy._mzo
    static method_3580(arg0: string, arg1: number, arg2: number, arg3: number): void {
        if (field_6846 === null) {
            field_6846 = new WorldLobbyData({
                field_3992: arg0,
                worldId: arg1,
                field_3993: arg2,
                field_3994: arg3
            });
        } else {
            field_6846.method_3872(arg0);
            field_6846.method_3871(arg1);
            field_6846.method_3873(arg2);
            field_6846.method_3874(arg3);
        }
    }

    // 855 obf: bootstrap.byy._mzq
    static method_3806(): void {
        if (field_6852!.getWorldID() !== -1) {
            method_5332(field_6852!.getWorldID(), field_6852!.method_3133(), field_6852!.method_3869(), field_6852!.method_3870());
        }
    }

    // 855 obf: bootstrap.byy._mzr
    static method_3802(): boolean {
        if (field_6853) {
            return false;
        } else if (field_6854 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_6845.field_1579.method_1256();
            const var2 = var1.method_1157(ClientProt.field_1542);
            var2.packet.method_188(GWCClient.method_3968());
            var1.method_1156(var2);
            field_6853 = true;
            return false;
        }
    }

    // 855 obf: bootstrap.byy._mzs
    static method_3347(arg0: Packet, arg1: number): void {
        const var1 = arg0.g1() === 1;
        if (field_6856 === null) {
            field_6856 = new (Packet as typeof Packet & (new (arg0: number) => Packet | null))(2e4);
        }
        field_6856!.pArrayBuffer(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_6856!.setPos(0);
            GWCClient.decode(field_6856!);
            field_6857 = new Array<{
                // 855 obf: bootstrap._ban
                getPopulation: () => number;

                // 855 obf: bootstrap._bav
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 855 obf: bootstrap.activity
                activity: string;

                // 855 obf: bootstrap._bba
                isLootshare: () => boolean;

                // 855 obf: bootstrap._bay
                isQuickchat: () => boolean;

                // 855 obf: bootstrap._baz
                isPVP: () => boolean;

                // 855 obf: bootstrap._baw
                isMembers: () => boolean;

                // 855 obf: bootstrap._bak
                method_3353: () => number;
            }>(GWCClient.method_3967());
            let var2 = 0;
            for (let var3 = GWCClient.method_3965(); var3 <= GWCClient.method_3966(); var3++) {
                const var4 = GWCClient.method_1814(var3);
                if (var4 !== undefined) {
                    (field_6857[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_6853 = false;
            field_6854 = Date.now();
            field_6856 = null;
        }
    }

    // 855 obf: bootstrap.byy._mzt
    static method_3804(): {
        // 855 obf: bootstrap._ban
        getPopulation: () => number;

        // 855 obf: bootstrap._bav
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 855 obf: bootstrap.activity
        activity: string;

        // 855 obf: bootstrap._bba
        isLootshare: () => boolean;

        // 855 obf: bootstrap._bay
        isQuickchat: () => boolean;

        // 855 obf: bootstrap._baz
        isPVP: () => boolean;

        // 855 obf: bootstrap._baw
        isMembers: () => boolean;

        // 855 obf: bootstrap._bak
        method_3353: () => number;
    } | null {
        field_6858 = 0;
        return method_5330();
    }

    // 855 obf: bootstrap.byy._mzv
    static readonly method_3805: () => {
        // 855 obf: bootstrap._ban
        getPopulation: () => number;

        // 855 obf: bootstrap._bav
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 855 obf: bootstrap.activity
        activity: string;

        // 855 obf: bootstrap._bba
        isLootshare: () => boolean;

        // 855 obf: bootstrap._bay
        isQuickchat: () => boolean;

        // 855 obf: bootstrap._baz
        isPVP: () => boolean;

        // 855 obf: bootstrap._baw
        isMembers: () => boolean;

        // 855 obf: bootstrap._bak
        method_3353: () => number;
    } | null = method_5330;

    // 855 obf: bootstrap.byy._mzx
    // 855 obf: bootstrap.byy.i
    static method_3803(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_5331(0, field_6857.length - 1, arg0, arg1, arg2, arg3);
    }

    // 855 obf: bootstrap.byy._mzy
    // 855 obf: bootstrap.byy.g
    static method_3623(): void {
        field_6843 = new WorldLobbyData({
            worldId: field_6847!.getWorldID(),
            field_3992: field_6847!.method_3133(),
            field_3993: field_6847!.method_3869(),
            field_3994: field_6847!.method_3870()
        });
    }

    // 855 obf: bootstrap.byy._naa
    // 855 obf: bootstrap.byy.H
    static method_3877(): void {
        if (field_6843 !== undefined) {
            method_5332(field_6843!.getWorldID(), field_6843!.method_3133(), field_6843!.method_3869(), field_6843!.method_3870());
        }
    }

    // 855 obf: bootstrap.byy._nac
    // 855 obf: bootstrap.byy.F
    static method_3622(arg0: boolean): void {
        field_6844 = arg0;
    }

    // 855 obf: bootstrap.byy._nad
    // 855 obf: bootstrap.byy.E
    static method_3876(): boolean {
        return field_6844;
    }
}
