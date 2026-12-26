import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { class_68 } from '../../unidentified/class_68';

// 780 obf: bootstrap.hn.F
let method_4754: () => {
    // 780 obf: bootstrap._bap
    getPopulation: () => number;

    // 780 obf: bootstrap._bax
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 780 obf: bootstrap.activity
    activity: string;

    // 780 obf: bootstrap._bbd
    isLootshare: () => boolean;

    // 780 obf: bootstrap._bbb
    isQuickchat: () => boolean;

    // 780 obf: bootstrap._bbc
    isPVP: () => boolean;

    // 780 obf: bootstrap._baz
    isMembers: () => boolean;

    // 780 obf: bootstrap._bak
    method_3520: () => number;
} | null;
// 780 obf: bootstrap.hn.g
let method_4755: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// 780 obf: bootstrap.hn.f
let field_6221: class_68 | null | undefined;
// 780 obf: bootstrap.hn.n
let field_6222: boolean;

// 780 obf: bootstrap.hn.x
let field_6223: {
    // 780 obf: bootstrap._clm
    field_2013: {
        method_3200: () => ServerConnection;
    };
};
// 780 obf: bootstrap.hn.B
let field_6224: class_68 | null = null;

// 780 obf: bootstrap.hn.m
let field_6225: class_68 | null = null;

// 780 obf: bootstrap.hn.d
let field_6226: class_68 | null = null;

// 780 obf: bootstrap.hn.f
field_6221 = undefined;
// 780 obf: bootstrap.hn.n
field_6222 = false;
// 780 obf: bootstrap.hn.h
let field_6227: class_68 | null = null;

// 780 obf: bootstrap.hn.u
let field_6228: class_68 | null = null;

// 780 obf: bootstrap.hn.k
let field_6229: class_68 | null = null;

// 780 obf: bootstrap.hn.o
let field_6230: class_68 | null = null;

// 780 obf: bootstrap.hn.f
field_6221 = null;
// 780 obf: bootstrap.hn.n
field_6222 = false;
// 780 obf: bootstrap.hn.H
let field_6231 = false;

// 780 obf: bootstrap.hn.e
let field_6232 = 0;

// 780 obf: bootstrap.hn.t
let field_6234: Packet | null = null;
// 780 obf: bootstrap.hn.v
let field_6235 = new Array<{
    // 780 obf: bootstrap._bap
    getPopulation: () => number;

    // 780 obf: bootstrap._bax
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 780 obf: bootstrap.activity
    activity: string;

    // 780 obf: bootstrap._bbd
    isLootshare: () => boolean;

    // 780 obf: bootstrap._bbb
    isQuickchat: () => boolean;

    // 780 obf: bootstrap._bbc
    isPVP: () => boolean;

    // 780 obf: bootstrap._baz
    isMembers: () => boolean;

    // 780 obf: bootstrap._bak
    method_3520: () => number;
}>(0);
// 780 obf: bootstrap.hn.p
let field_6236 = 999999;

// 780 obf: bootstrap.hn.i
const method_4756 = (arg0: unknown, arg1: unknown) => {
    if (field_6225 !== null) {
        if (field_6225.getWorldID() === arg0 && field_6225.method_3308 === arg1) {
            return;
        }
        (field_6225.method_3309 as ((arg0_2: typeof arg0) => void) & typeof field_6225.method_3309)(arg0);
        (field_6225.method_3310 as ((arg0: typeof arg1) => void) & typeof field_6225.method_3310)(arg1);
    } else {
        field_6225 = (class_68 as ((arg0: { worldId: unknown; field_3655: unknown; method_3307: false }) => class_68) & typeof class_68)({
            worldId: arg0,
            field_3655: arg1,
            method_3307: false
        });
    }
    return true;
};

// 780 obf: bootstrap.hn.F
method_4754 = () => {
    if (field_6236 < field_6235.length) {
        return field_6235[field_6236++];
    }
    return null;
};

// 780 obf: bootstrap.hn.g
method_4755 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_6235[var1];
        field_6235[var1] = field_6235[arg1];
        field_6235[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_4758(field_6235[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_6235[var4];
                field_6235[var4] = field_6235[var2];
                field_6235[var2++] = var5;
                continue;
            }
        }
        field_6235[arg1] = field_6235[var2];
        field_6235[var2] = var3;
        method_4755(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_4755(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 780 obf: bootstrap.hn.q
const method_4758 = (
    arg0: {
        // 780 obf: bootstrap._bap
        getPopulation: () => number;

        // 780 obf: bootstrap._bax
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 780 obf: bootstrap.activity
        activity: string;

        // 780 obf: bootstrap._bbd
        isLootshare: () => boolean;

        // 780 obf: bootstrap._bbb
        isQuickchat: () => boolean;

        // 780 obf: bootstrap._bbc
        isPVP: () => boolean;

        // 780 obf: bootstrap._baz
        isMembers: () => boolean;

        // 780 obf: bootstrap._bak
        method_3520: () => number;
    },
    arg1: {
        // 780 obf: bootstrap._bap
        getPopulation: () => number;

        // 780 obf: bootstrap._bax
        getLocationName: () => unknown;
        // 780 obf: bootstrap.activity
        activity: string;

        // 780 obf: bootstrap._bbd
        isLootshare: () => boolean;

        // 780 obf: bootstrap._bbb
        isQuickchat: () => boolean;

        // 780 obf: bootstrap._bbc
        isPVP: () => boolean;

        // 780 obf: bootstrap._baz
        isMembers: () => boolean;

        // 780 obf: bootstrap._bak
        method_3520: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_4759(arg0, arg1, arg2, arg3);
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
    const var2 = method_4759(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 780 obf: bootstrap.hn.D
const method_4759 = (
    arg0: {
        // 780 obf: bootstrap._bap
        getPopulation: () => number;

        // 780 obf: bootstrap._bax
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 780 obf: bootstrap.activity
        activity: string;

        // 780 obf: bootstrap._bbd
        isLootshare: () => boolean;

        // 780 obf: bootstrap._bbb
        isQuickchat: () => boolean;

        // 780 obf: bootstrap._bbc
        isPVP: () => boolean;

        // 780 obf: bootstrap._baz
        isMembers: () => boolean;

        // 780 obf: bootstrap._bak
        method_3520: () => number;
    },
    arg1: {
        // 780 obf: bootstrap._bap
        getPopulation: () => number;

        // 780 obf: bootstrap._bax
        getLocationName: () => unknown;
        // 780 obf: bootstrap.activity
        activity: string;

        // 780 obf: bootstrap._bbd
        isLootshare: () => boolean;

        // 780 obf: bootstrap._bbb
        isQuickchat: () => boolean;

        // 780 obf: bootstrap._bbc
        isPVP: () => boolean;

        // 780 obf: bootstrap._baz
        isMembers: () => boolean;

        // 780 obf: bootstrap._bak
        method_3520: () => number;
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
    return arg0.method_3520() - arg1.method_3520();
};

// 780 obf: bootstrap.hn.s
// 780 obf: bootstrap.hn
export class WorldSwitcher {
    private constructor() {}

    // 780 obf: bootstrap.hn._mkb
    static method_3321(): class_68 | null {
        return field_6224;
    }

    // 780 obf: bootstrap.hn._mkd
    static method_3320(): class_68 | null {
        return field_6225;
    }

    // 780 obf: bootstrap.hn._mkf
    static method_3541(): class_68 | null {
        return field_6226;
    }

    // 780 obf: bootstrap.hn._mkg
    static method_3324(): class_68 | null {
        return field_6227;
    }

    // 780 obf: bootstrap.hn._mkh
    static method_3542(): class_68 | null {
        return field_6228;
    }

    // 780 obf: bootstrap.hn._mkj
    static method_3543(): class_68 | null {
        return field_6229;
    }

    // 780 obf: bootstrap.hn._mkk
    static method_3323(arg0: class_68): void {
        field_6230 = arg0;
    }

    // 780 obf: bootstrap.hn._mkm
    static method_3322(): class_68 | null {
        return field_6230;
    }

    // 780 obf: bootstrap.hn._mko
    static method_3544(): boolean {
        return field_6231;
    }

    // 780 obf: bootstrap.hn._mkq
    static method_3545(): number {
        return field_6232;
    }

    // 780 obf: bootstrap.hn._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._clm
            field_2013: {
                method_3200: () => ServerConnection;
            };
        },
        arg1: class_68,
        arg2: class_68,
        arg3: class_68
    ): void {
        field_6223 = arg0;
        field_6227 = field_6225 = arg1;
        field_6228 = field_6224 = arg2;
        field_6229 = field_6226 = arg3;
    }

    // 780 obf: bootstrap.hn._mkw
    static method_3546(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1398(arg0);
    }

    // 780 obf: bootstrap.hn._mky
    static readonly method_3437: (arg0: number, arg1: string) => boolean | undefined = method_4756;

    // 780 obf: bootstrap.hn._mla
    static method_3547(arg0: string, arg1: number): void {
        if (field_6224 === null) {
            field_6224 = class_68({
                field_3655: arg0,
                worldId: arg1,
                method_3307: true
            });
        } else {
            field_6224.method_3310(arg0);
            field_6224.method_3309(arg1);
        }
    }

    // 780 obf: bootstrap.hn._mlb
    static method_3548(arg0: string, arg1: number): void {
        if (field_6226 === null) {
            field_6226 = class_68({
                field_3655: arg0,
                worldId: arg1,
                method_3307: true
            });
        } else {
            field_6226.method_3310(arg0);
            field_6226.method_3309(arg1);
        }
    }

    // 780 obf: bootstrap.hn._mlc
    static method_3325(): void {
        if (field_6230!.getWorldID() !== -1) {
            method_4756(field_6230!.getWorldID(), field_6230!.method_3308());
        }
    }

    // 780 obf: bootstrap.hn._mle
    static method_3549(): boolean {
        if (field_6231) {
            return false;
        } else if (field_6232 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_6223.field_2013.method_3200();
            const var2 = var1.method_1557(ClientProt.field_1832);
            var2.packet.method_290(GWCClient.method_3540());
            var1.method_1558(var2);
            field_6231 = true;
            return false;
        }
    }

    // 780 obf: bootstrap.hn._mlg
    static method_3451(arg0: Packet, arg1: number): void {
        const var1 = arg0.g1() === 1;
        if (field_6234 === null) {
            field_6234 = new Packet(2e4);
        }
        field_6234.method_299(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_6234.setPos(0);
            GWCClient.decode(field_6234);
            field_6235 = new Array<{
                // 780 obf: bootstrap._bap
                getPopulation: () => number;

                // 780 obf: bootstrap._bax
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 780 obf: bootstrap.activity
                activity: string;

                // 780 obf: bootstrap._bbd
                isLootshare: () => boolean;

                // 780 obf: bootstrap._bbb
                isQuickchat: () => boolean;

                // 780 obf: bootstrap._bbc
                isPVP: () => boolean;

                // 780 obf: bootstrap._baz
                isMembers: () => boolean;

                // 780 obf: bootstrap._bak
                method_3520: () => number;
            }>(GWCClient.method_3539());
            let var2 = 0;
            for (let var3 = GWCClient.method_3537(); var3 <= GWCClient.method_3538(); var3++) {
                const var4 = GWCClient.method_1398(var3);
                if (var4 !== undefined) {
                    (field_6235[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_6231 = false;
            field_6232 = Date.now();
            field_6234 = null;
        }
    }

    // 780 obf: bootstrap.hn._mlh
    static method_3550(): {
        // 780 obf: bootstrap._bap
        getPopulation: () => number;

        // 780 obf: bootstrap._bax
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 780 obf: bootstrap.activity
        activity: string;

        // 780 obf: bootstrap._bbd
        isLootshare: () => boolean;

        // 780 obf: bootstrap._bbb
        isQuickchat: () => boolean;

        // 780 obf: bootstrap._bbc
        isPVP: () => boolean;

        // 780 obf: bootstrap._baz
        isMembers: () => boolean;

        // 780 obf: bootstrap._bak
        method_3520: () => number;
    } | null {
        field_6236 = 0;
        return method_4754();
    }

    // 780 obf: bootstrap.hn._mli
    static readonly method_3551: () => {
        // 780 obf: bootstrap._bap
        getPopulation: () => number;

        // 780 obf: bootstrap._bax
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 780 obf: bootstrap.activity
        activity: string;

        // 780 obf: bootstrap._bbd
        isLootshare: () => boolean;

        // 780 obf: bootstrap._bbb
        isQuickchat: () => boolean;

        // 780 obf: bootstrap._bbc
        isPVP: () => boolean;

        // 780 obf: bootstrap._baz
        isMembers: () => boolean;

        // 780 obf: bootstrap._bak
        method_3520: () => number;
    } | null = method_4754;

    // 780 obf: bootstrap.hn._mlj
    // 780 obf: bootstrap.hn.E
    static method_3552(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_4755(0, field_6235.length - 1, arg0, arg1, arg2, arg3);
    }

    // 780 obf: bootstrap.hn._mlk
    // 780 obf: bootstrap.hn.C
    static method_3436(): void {
        field_6221 = class_68({
            worldId: field_6225!.getWorldID(),
            field_3655: field_6225!.method_3308(),
            method_3307: false
        });
    }

    // 780 obf: bootstrap.hn._mll
    // 780 obf: bootstrap.hn.A
    static method_3319(): void {
        if (field_6221 !== undefined) {
            method_4756(field_6221!.getWorldID(), field_6221!.method_3308());
        }
    }

    // 780 obf: bootstrap.hn._mln
    // 780 obf: bootstrap.hn.z
    static method_3435(arg0: boolean): void {
        field_6222 = arg0;
    }

    // 780 obf: bootstrap.hn._mlo
    // 780 obf: bootstrap.hn.y
    static method_3318(): boolean {
        return field_6222;
    }
}
