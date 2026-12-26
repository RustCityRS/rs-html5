import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { class_49 } from '../../unidentified/class_49';

// 789 obf: bootstrap.bji.b
let method_5193: () => {
    // 789 obf: bootstrap._bac
    getPopulation: () => number;

    // 789 obf: bootstrap._bah
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 789 obf: bootstrap.activity
    activity: string;

    // 789 obf: bootstrap._bam
    isLootshare: () => boolean;

    // 789 obf: bootstrap._bak
    isQuickchat: () => boolean;

    // 789 obf: bootstrap._bal
    isPVP: () => boolean;

    // 789 obf: bootstrap._baj
    isMembers: () => boolean;

    // 789 obf: bootstrap._zw
    method_3856: () => number;
} | null;
// 789 obf: bootstrap.bji.j
let method_5194: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// 789 obf: bootstrap.bji.i
let field_6659: class_49 | null | undefined;
// 789 obf: bootstrap.bji.r
let field_6660: boolean;

// 789 obf: bootstrap.bji.x
let field_6661: {
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2227: () => ServerConnection;
    };
};
// 789 obf: bootstrap.bji.F
let field_6662: class_49 | null = null;

// 789 obf: bootstrap.bji.q
let field_6663: class_49 | null = null;

// 789 obf: bootstrap.bji.e
let field_6664: class_49 | null = null;

// 789 obf: bootstrap.bji.i
field_6659 = undefined;
// 789 obf: bootstrap.bji.r
field_6660 = false;
// 789 obf: bootstrap.bji.k
let field_6665: class_49 | null = null;

// 789 obf: bootstrap.bji.A
let field_6666: class_49 | null = null;

// 789 obf: bootstrap.bji.o
let field_6667: class_49 | null = null;

// 789 obf: bootstrap.bji.s
let field_6668: class_49 | null = null;

// 789 obf: bootstrap.bji.i
field_6659 = null;
// 789 obf: bootstrap.bji.r
field_6660 = false;
// 789 obf: bootstrap.bji.I
let field_6669 = false;

// 789 obf: bootstrap.bji.g
let field_6670 = 0;

// 789 obf: bootstrap.bji.z
let field_6672: Packet | null = null;
// 789 obf: bootstrap.bji.D
let field_6673 = new Array<{
    // 789 obf: bootstrap._bac
    getPopulation: () => number;

    // 789 obf: bootstrap._bah
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 789 obf: bootstrap.activity
    activity: string;

    // 789 obf: bootstrap._bam
    isLootshare: () => boolean;

    // 789 obf: bootstrap._bak
    isQuickchat: () => boolean;

    // 789 obf: bootstrap._bal
    isPVP: () => boolean;

    // 789 obf: bootstrap._baj
    isMembers: () => boolean;

    // 789 obf: bootstrap._zw
    method_3856: () => number;
}>(0);
// 789 obf: bootstrap.bji.t
let field_6674 = 999999;

// 789 obf: bootstrap.bji.m
const method_5195 = (arg0: unknown, arg1: unknown) => {
    if (field_6663 !== null) {
        if (field_6663.getWorldID() === arg0 && field_6663.method_2206 === arg1) {
            return;
        }
        (field_6663.method_2207 as ((arg0_2: typeof arg0) => void) & typeof field_6663.method_2207)(arg0);
        (field_6663.method_2208 as ((arg0: typeof arg1) => void) & typeof field_6663.method_2208)(arg1);
    } else {
        field_6663 = (class_49 as ((arg0: { worldId: unknown; field_2441: unknown; method_2205: false }) => class_49) & typeof class_49)({
            worldId: arg0,
            field_2441: arg1,
            method_2205: false
        });
    }
    return true;
};

// 789 obf: bootstrap.bji.b
method_5193 = () => {
    if (field_6674 < field_6673.length) {
        return field_6673[field_6674++];
    }
    return null;
};

// 789 obf: bootstrap.bji.j
method_5194 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_6673[var1];
        field_6673[var1] = field_6673[arg1];
        field_6673[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_5197(field_6673[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_6673[var4];
                field_6673[var4] = field_6673[var2];
                field_6673[var2++] = var5;
                continue;
            }
        }
        field_6673[arg1] = field_6673[var2];
        field_6673[var2] = var3;
        method_5194(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_5194(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 789 obf: bootstrap.bji.u
const method_5197 = (
    arg0: {
        // 789 obf: bootstrap._bac
        getPopulation: () => number;

        // 789 obf: bootstrap._bah
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 789 obf: bootstrap.activity
        activity: string;

        // 789 obf: bootstrap._bam
        isLootshare: () => boolean;

        // 789 obf: bootstrap._bak
        isQuickchat: () => boolean;

        // 789 obf: bootstrap._bal
        isPVP: () => boolean;

        // 789 obf: bootstrap._baj
        isMembers: () => boolean;

        // 789 obf: bootstrap._zw
        method_3856: () => number;
    },
    arg1: {
        // 789 obf: bootstrap._bac
        getPopulation: () => number;

        // 789 obf: bootstrap._bah
        getLocationName: () => unknown;
        // 789 obf: bootstrap.activity
        activity: string;

        // 789 obf: bootstrap._bam
        isLootshare: () => boolean;

        // 789 obf: bootstrap._bak
        isQuickchat: () => boolean;

        // 789 obf: bootstrap._bal
        isPVP: () => boolean;

        // 789 obf: bootstrap._baj
        isMembers: () => boolean;

        // 789 obf: bootstrap._zw
        method_3856: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_5198(arg0, arg1, arg2, arg3);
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
    const var2 = method_5198(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 789 obf: bootstrap.bji.G
const method_5198 = (
    arg0: {
        // 789 obf: bootstrap._bac
        getPopulation: () => number;

        // 789 obf: bootstrap._bah
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 789 obf: bootstrap.activity
        activity: string;

        // 789 obf: bootstrap._bam
        isLootshare: () => boolean;

        // 789 obf: bootstrap._bak
        isQuickchat: () => boolean;

        // 789 obf: bootstrap._bal
        isPVP: () => boolean;

        // 789 obf: bootstrap._baj
        isMembers: () => boolean;

        // 789 obf: bootstrap._zw
        method_3856: () => number;
    },
    arg1: {
        // 789 obf: bootstrap._bac
        getPopulation: () => number;

        // 789 obf: bootstrap._bah
        getLocationName: () => unknown;
        // 789 obf: bootstrap.activity
        activity: string;

        // 789 obf: bootstrap._bam
        isLootshare: () => boolean;

        // 789 obf: bootstrap._bak
        isQuickchat: () => boolean;

        // 789 obf: bootstrap._bal
        isPVP: () => boolean;

        // 789 obf: bootstrap._baj
        isMembers: () => boolean;

        // 789 obf: bootstrap._zw
        method_3856: () => number;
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
    return arg0.method_3856() - arg1.method_3856();
};

// 789 obf: bootstrap.bji.y
// 789 obf: bootstrap.bji
export class WorldSwitcher_ {
    private constructor() {}

    // 789 obf: bootstrap.bji._mop
    static method_2221(): class_49 | null {
        return field_6662;
    }

    // 789 obf: bootstrap.bji._mor
    static method_2220(): class_49 | null {
        return field_6663;
    }

    // 789 obf: bootstrap.bji._mot
    static method_3921(): class_49 | null {
        return field_6664;
    }

    // 789 obf: bootstrap.bji._mov
    static method_2224(): class_49 | null {
        return field_6665;
    }

    // 789 obf: bootstrap.bji._mox
    static method_3922(): class_49 | null {
        return field_6666;
    }

    // 789 obf: bootstrap.bji._moz
    static method_3923(): class_49 | null {
        return field_6667;
    }

    // 789 obf: bootstrap.bji._mpa
    static method_2223(arg0: class_49): void {
        field_6668 = arg0;
    }

    // 789 obf: bootstrap.bji._mpb
    static method_2222(): class_49 | null {
        return field_6668;
    }

    // 789 obf: bootstrap.bji._mpd
    static method_3924(): boolean {
        return field_6669;
    }

    // 789 obf: bootstrap.bji._mpf
    static method_3925(): number {
        return field_6670;
    }

    // 789 obf: bootstrap.bji._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._clq
            field_2370: {
                method_2227: () => ServerConnection;
            };
        },
        arg1: class_49,
        arg2: class_49,
        arg3: class_49
    ): void {
        field_6661 = arg0;
        field_6665 = field_6663 = arg1;
        field_6666 = field_6662 = arg2;
        field_6667 = field_6664 = arg3;
    }

    // 789 obf: bootstrap.bji._mpl
    static method_3852(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1397(arg0);
    }

    // 789 obf: bootstrap.bji._mpm
    static readonly method_3858: (arg0: number, arg1: string) => boolean | undefined = method_5195;

    // 789 obf: bootstrap.bji._mpn
    static method_3926(arg0: string, arg1: number): void {
        if (field_6662 === null) {
            field_6662 = class_49({
                field_2441: arg0,
                worldId: arg1,
                method_2205: true
            });
        } else {
            field_6662.method_2208(arg0);
            field_6662.method_2207(arg1);
        }
    }

    // 789 obf: bootstrap.bji._mpp
    static method_3927(arg0: string, arg1: number): void {
        if (field_6664 === null) {
            field_6664 = class_49({
                field_2441: arg0,
                worldId: arg1,
                method_2205: true
            });
        } else {
            field_6664.method_2208(arg0);
            field_6664.method_2207(arg1);
        }
    }

    // 789 obf: bootstrap.bji._mpr
    static method_2225(): void {
        if (field_6668!.getWorldID() !== -1) {
            method_5195(field_6668!.getWorldID(), field_6668!.method_2206());
        }
    }

    // 789 obf: bootstrap.bji._mps
    static method_3853(): boolean {
        if (field_6669) {
            return false;
        } else if (field_6670 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_6661.field_2370.method_2227();
            const var2 = var1.method_2082(ClientProt.field_2358);
            var2.packet.method_196(GWCClient.method_3920());
            var1.method_2083(var2);
            field_6669 = true;
            return false;
        }
    }

    // 789 obf: bootstrap.bji._mpt
    static method_3928(arg0: Packet, arg1: number): void {
        const var1 = arg0.g1() === 1;
        if (field_6672 === null) {
            field_6672 = new Packet(2e4);
        }
        field_6672.method_289(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_6672.setPos(0);
            GWCClient.decode(field_6672);
            field_6673 = new Array<{
                // 789 obf: bootstrap._bac
                getPopulation: () => number;

                // 789 obf: bootstrap._bah
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 789 obf: bootstrap.activity
                activity: string;

                // 789 obf: bootstrap._bam
                isLootshare: () => boolean;

                // 789 obf: bootstrap._bak
                isQuickchat: () => boolean;

                // 789 obf: bootstrap._bal
                isPVP: () => boolean;

                // 789 obf: bootstrap._baj
                isMembers: () => boolean;

                // 789 obf: bootstrap._zw
                method_3856: () => number;
            }>(GWCClient.method_3919());
            let var2 = 0;
            for (let var3 = GWCClient.method_3917(); var3 <= GWCClient.method_3918(); var3++) {
                const var4 = GWCClient.method_1397(var3);
                if (var4 !== undefined) {
                    (field_6673[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_6669 = false;
            field_6670 = Date.now();
            field_6672 = null;
        }
    }

    // 789 obf: bootstrap.bji._mpu
    static method_3855(): {
        // 789 obf: bootstrap._bac
        getPopulation: () => number;

        // 789 obf: bootstrap._bah
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 789 obf: bootstrap.activity
        activity: string;

        // 789 obf: bootstrap._bam
        isLootshare: () => boolean;

        // 789 obf: bootstrap._bak
        isQuickchat: () => boolean;

        // 789 obf: bootstrap._bal
        isPVP: () => boolean;

        // 789 obf: bootstrap._baj
        isMembers: () => boolean;

        // 789 obf: bootstrap._zw
        method_3856: () => number;
    } | null {
        field_6674 = 0;
        return method_5193();
    }

    // 789 obf: bootstrap.bji._mpv
    static readonly method_3857: () => {
        // 789 obf: bootstrap._bac
        getPopulation: () => number;

        // 789 obf: bootstrap._bah
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 789 obf: bootstrap.activity
        activity: string;

        // 789 obf: bootstrap._bam
        isLootshare: () => boolean;

        // 789 obf: bootstrap._bak
        isQuickchat: () => boolean;

        // 789 obf: bootstrap._bal
        isPVP: () => boolean;

        // 789 obf: bootstrap._baj
        isMembers: () => boolean;

        // 789 obf: bootstrap._zw
        method_3856: () => number;
    } | null = method_5193;

    // 789 obf: bootstrap.bji._mpx
    // 789 obf: bootstrap.bji.a
    static method_3854(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_5194(0, field_6673.length - 1, arg0, arg1, arg2, arg3);
    }

    // 789 obf: bootstrap.bji._mpz
    // 789 obf: bootstrap.bji.H
    static method_3929(): void {
        field_6659 = class_49({
            worldId: field_6663!.getWorldID(),
            field_2441: field_6663!.method_2206(),
            method_2205: false
        });
    }

    // 789 obf: bootstrap.bji._mqa
    // 789 obf: bootstrap.bji.E
    static method_2219(): void {
        if (field_6659 !== undefined) {
            method_5195(field_6659!.getWorldID(), field_6659!.method_2206());
        }
    }

    // 789 obf: bootstrap.bji._mqc
    // 789 obf: bootstrap.bji.C
    static method_3930(arg0: boolean): void {
        field_6660 = arg0;
    }

    // 789 obf: bootstrap.bji._mqd
    // 789 obf: bootstrap.bji.B
    static method_2218(): boolean {
        return field_6660;
    }
}
