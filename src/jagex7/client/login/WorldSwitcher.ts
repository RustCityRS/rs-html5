import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { class_8 } from '../../unidentified/class_8';

// 783 obf: bootstrap.bra.o
let method_4470: () => {
    // 783 obf: bootstrap._bai
    getPopulation: () => number;

    // 783 obf: bootstrap._bao
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 783 obf: bootstrap.activity
    activity: string;

    // 783 obf: bootstrap._bau
    isLootshare: () => boolean;

    // 783 obf: bootstrap._baq
    isQuickchat: () => boolean;

    // 783 obf: bootstrap._bat
    isPVP: () => boolean;

    // 783 obf: bootstrap._bap
    isMembers: () => boolean;

    // 783 obf: bootstrap._bae
    method_2122: () => number;
} | null;
// 783 obf: bootstrap.bra.d
let method_4471: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// 783 obf: bootstrap.bra.c
let field_5484: class_8 | null | undefined;
// 783 obf: bootstrap.bra.n
let field_5485: boolean;

// 783 obf: bootstrap.bra.z
let field_5486: {
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2171: () => ServerConnection;
    };
};
// 783 obf: bootstrap.bra.G
let field_5487: class_8 | null = null;

// 783 obf: bootstrap.bra.k
let field_5488: class_8 | null = null;

// 783 obf: bootstrap.bra.a
let field_5489: class_8 | null = null;

// 783 obf: bootstrap.bra.c
field_5484 = undefined;
// 783 obf: bootstrap.bra.n
field_5485 = false;
// 783 obf: bootstrap.bra.e
let field_5490: class_8 | null = null;

// 783 obf: bootstrap.bra.E
let field_5491: class_8 | null = null;

// 783 obf: bootstrap.bra.h
let field_5492: class_8 | null = null;

// 783 obf: bootstrap.bra.t
let field_5493: class_8 | null = null;

// 783 obf: bootstrap.bra.c
field_5484 = null;
// 783 obf: bootstrap.bra.n
field_5485 = false;
// 783 obf: bootstrap.bra.I
let field_5494 = false;

// 783 obf: bootstrap.bra.b
let field_5495 = 0;

// 783 obf: bootstrap.bra.C
let field_5497: Packet | null = null;
// 783 obf: bootstrap.bra.F
let field_5498 = new Array<{
    // 783 obf: bootstrap._bai
    getPopulation: () => number;

    // 783 obf: bootstrap._bao
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 783 obf: bootstrap.activity
    activity: string;

    // 783 obf: bootstrap._bau
    isLootshare: () => boolean;

    // 783 obf: bootstrap._baq
    isQuickchat: () => boolean;

    // 783 obf: bootstrap._bat
    isPVP: () => boolean;

    // 783 obf: bootstrap._bap
    isMembers: () => boolean;

    // 783 obf: bootstrap._bae
    method_2122: () => number;
}>(0);
// 783 obf: bootstrap.bra.v
let field_5499 = 999999;

// 783 obf: bootstrap.bra.y
const method_4472 = (arg0: unknown, arg1: unknown) => {
    if (field_5488 !== null) {
        if (field_5488.getWorldID() === arg0 && field_5488.method_1755 === arg1) {
            return;
        }
        (field_5488.method_1756 as ((arg0_2: typeof arg0) => void) & typeof field_5488.method_1756)(arg0);
        (field_5488.method_1757 as ((arg0: typeof arg1) => void) & typeof field_5488.method_1757)(arg1);
    } else {
        field_5488 = (class_8 as ((arg0: { worldId: unknown; field_1730: unknown; method_1754: false }) => class_8) & typeof class_8)({
            worldId: arg0,
            field_1730: arg1,
            method_1754: false
        });
    }
    return true;
};

// 783 obf: bootstrap.bra.o
method_4470 = () => {
    if (field_5499 < field_5498.length) {
        return field_5498[field_5499++];
    }
    return null;
};

// 783 obf: bootstrap.bra.d
method_4471 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_5498[var1];
        field_5498[var1] = field_5498[arg1];
        field_5498[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_4474(field_5498[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_5498[var4];
                field_5498[var4] = field_5498[var2];
                field_5498[var2++] = var5;
                continue;
            }
        }
        field_5498[arg1] = field_5498[var2];
        field_5498[var2] = var3;
        method_4471(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_4471(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 783 obf: bootstrap.bra.x
const method_4474 = (
    arg0: {
        // 783 obf: bootstrap._bai
        getPopulation: () => number;

        // 783 obf: bootstrap._bao
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 783 obf: bootstrap.activity
        activity: string;

        // 783 obf: bootstrap._bau
        isLootshare: () => boolean;

        // 783 obf: bootstrap._baq
        isQuickchat: () => boolean;

        // 783 obf: bootstrap._bat
        isPVP: () => boolean;

        // 783 obf: bootstrap._bap
        isMembers: () => boolean;

        // 783 obf: bootstrap._bae
        method_2122: () => number;
    },
    arg1: {
        // 783 obf: bootstrap._bai
        getPopulation: () => number;

        // 783 obf: bootstrap._bao
        getLocationName: () => unknown;
        // 783 obf: bootstrap.activity
        activity: string;

        // 783 obf: bootstrap._bau
        isLootshare: () => boolean;

        // 783 obf: bootstrap._baq
        isQuickchat: () => boolean;

        // 783 obf: bootstrap._bat
        isPVP: () => boolean;

        // 783 obf: bootstrap._bap
        isMembers: () => boolean;

        // 783 obf: bootstrap._bae
        method_2122: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_4475(arg0, arg1, arg2, arg3);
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
    const var2 = method_4475(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 783 obf: bootstrap.bra.H
const method_4475 = (
    arg0: {
        // 783 obf: bootstrap._bai
        getPopulation: () => number;

        // 783 obf: bootstrap._bao
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 783 obf: bootstrap.activity
        activity: string;

        // 783 obf: bootstrap._bau
        isLootshare: () => boolean;

        // 783 obf: bootstrap._baq
        isQuickchat: () => boolean;

        // 783 obf: bootstrap._bat
        isPVP: () => boolean;

        // 783 obf: bootstrap._bap
        isMembers: () => boolean;

        // 783 obf: bootstrap._bae
        method_2122: () => number;
    },
    arg1: {
        // 783 obf: bootstrap._bai
        getPopulation: () => number;

        // 783 obf: bootstrap._bao
        getLocationName: () => unknown;
        // 783 obf: bootstrap.activity
        activity: string;

        // 783 obf: bootstrap._bau
        isLootshare: () => boolean;

        // 783 obf: bootstrap._baq
        isQuickchat: () => boolean;

        // 783 obf: bootstrap._bat
        isPVP: () => boolean;

        // 783 obf: bootstrap._bap
        isMembers: () => boolean;

        // 783 obf: bootstrap._bae
        method_2122: () => number;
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
    return arg0.method_2122() - arg1.method_2122();
};

// 783 obf: bootstrap.bra.B
// 783 obf: bootstrap.bra
export class WorldSwitcher {
    private constructor() {}

    // 783 obf: bootstrap.bra._mjn
    static method_2174(): class_8 | null {
        return field_5487;
    }

    // 783 obf: bootstrap.bra._mjp
    static method_2175(): class_8 | null {
        return field_5488;
    }

    // 783 obf: bootstrap.bra._mjr
    static method_2176(): class_8 | null {
        return field_5489;
    }

    // 783 obf: bootstrap.bra._mjt
    static method_2177(): class_8 | null {
        return field_5490;
    }

    // 783 obf: bootstrap.bra._mju
    static method_2178(): class_8 | null {
        return field_5491;
    }

    // 783 obf: bootstrap.bra._mjv
    static method_2179(): class_8 | null {
        return field_5492;
    }

    // 783 obf: bootstrap.bra._mjx
    static method_2180(arg0: class_8): void {
        field_5493 = arg0;
    }

    // 783 obf: bootstrap.bra._mjy
    static method_2181(): class_8 | null {
        return field_5493;
    }

    // 783 obf: bootstrap.bra._mjz
    static method_2182(): boolean {
        return field_5494;
    }

    // 783 obf: bootstrap.bra._mka
    static method_2183(): number {
        return field_5495;
    }

    // 783 obf: bootstrap.bra._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._clb
            field_2649: {
                method_2171: () => ServerConnection;
            };
        },
        arg1: class_8,
        arg2: class_8,
        arg3: class_8
    ): void {
        field_5486 = arg0;
        field_5490 = field_5488 = arg1;
        field_5491 = field_5487 = arg2;
        field_5492 = field_5489 = arg3;
    }

    // 783 obf: bootstrap.bra._mkf
    static method_2184(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1632(arg0);
    }

    // 783 obf: bootstrap.bra._mkg
    static readonly method_2185: (arg0: number, arg1: string) => boolean | undefined = method_4472;

    // 783 obf: bootstrap.bra._mkh
    static method_2186(arg0: string, arg1: number): void {
        if (field_5487 === null) {
            field_5487 = class_8({
                field_1730: arg0,
                worldId: arg1,
                method_1754: true
            });
        } else {
            field_5487.method_1757(arg0);
            field_5487.method_1756(arg1);
        }
    }

    // 783 obf: bootstrap.bra._mki
    static method_2187(arg0: string, arg1: number): void {
        if (field_5489 === null) {
            field_5489 = class_8({
                field_1730: arg0,
                worldId: arg1,
                method_1754: true
            });
        } else {
            field_5489.method_1757(arg0);
            field_5489.method_1756(arg1);
        }
    }

    // 783 obf: bootstrap.bra._mkk
    static method_2188(): void {
        if (field_5493!.getWorldID() !== -1) {
            method_4472(field_5493!.getWorldID(), field_5493!.method_1755());
        }
    }

    // 783 obf: bootstrap.bra._mkl
    static method_2189(): boolean {
        if (field_5494) {
            return false;
        } else if (field_5495 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_5486.field_2649.method_2171();
            const var2 = var1.method_2172(ClientProt.field_2474);
            var2.packet.method_458(GWCClient.method_2142());
            var1.method_2173(var2);
            field_5494 = true;
            return false;
        }
    }

    // 783 obf: bootstrap.bra._mkm
    static method_2190(arg0: Packet, arg1: number): void {
        const var1 = arg0.g1() === 1;
        if (field_5497 === null) {
            field_5497 = new Packet(2e4);
        }
        field_5497.method_467(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_5497.setPos(0);
            GWCClient.decode(field_5497);
            field_5498 = new Array<{
                // 783 obf: bootstrap._bai
                getPopulation: () => number;

                // 783 obf: bootstrap._bao
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 783 obf: bootstrap.activity
                activity: string;

                // 783 obf: bootstrap._bau
                isLootshare: () => boolean;

                // 783 obf: bootstrap._baq
                isQuickchat: () => boolean;

                // 783 obf: bootstrap._bat
                isPVP: () => boolean;

                // 783 obf: bootstrap._bap
                isMembers: () => boolean;

                // 783 obf: bootstrap._bae
                method_2122: () => number;
            }>(GWCClient.method_2141());
            let var2 = 0;
            for (let var3 = GWCClient.method_2139(); var3 <= GWCClient.method_2140(); var3++) {
                const var4 = GWCClient.method_1632(var3);
                if (var4 !== undefined) {
                    (field_5498[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_5494 = false;
            field_5495 = Date.now();
            field_5497 = null;
        }
    }

    // 783 obf: bootstrap.bra._mko
    static method_2191(): {
        // 783 obf: bootstrap._bai
        getPopulation: () => number;

        // 783 obf: bootstrap._bao
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 783 obf: bootstrap.activity
        activity: string;

        // 783 obf: bootstrap._bau
        isLootshare: () => boolean;

        // 783 obf: bootstrap._baq
        isQuickchat: () => boolean;

        // 783 obf: bootstrap._bat
        isPVP: () => boolean;

        // 783 obf: bootstrap._bap
        isMembers: () => boolean;

        // 783 obf: bootstrap._bae
        method_2122: () => number;
    } | null {
        field_5499 = 0;
        return method_4470();
    }

    // 783 obf: bootstrap.bra._mkp
    static readonly method_2192: () => {
        // 783 obf: bootstrap._bai
        getPopulation: () => number;

        // 783 obf: bootstrap._bao
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 783 obf: bootstrap.activity
        activity: string;

        // 783 obf: bootstrap._bau
        isLootshare: () => boolean;

        // 783 obf: bootstrap._baq
        isQuickchat: () => boolean;

        // 783 obf: bootstrap._bat
        isPVP: () => boolean;

        // 783 obf: bootstrap._bap
        isMembers: () => boolean;

        // 783 obf: bootstrap._bae
        method_2122: () => number;
    } | null = method_4470;

    // 783 obf: bootstrap.bra._mkr
    // 783 obf: bootstrap.bra.m
    static method_2193(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_4471(0, field_5498.length - 1, arg0, arg1, arg2, arg3);
    }

    // 783 obf: bootstrap.bra._mkt
    // 783 obf: bootstrap.bra.j
    static method_2194(): void {
        field_5484 = class_8({
            worldId: field_5488!.getWorldID(),
            field_1730: field_5488!.method_1755(),
            method_1754: false
        });
    }

    // 783 obf: bootstrap.bra._mku
    // 783 obf: bootstrap.bra.i
    static method_2195(): void {
        if (field_5484 !== undefined) {
            method_4472(field_5484!.getWorldID(), field_5484!.method_1755());
        }
    }

    // 783 obf: bootstrap.bra._mkw
    // 783 obf: bootstrap.bra.g
    static method_2196(arg0: boolean): void {
        field_5485 = arg0;
    }

    // 783 obf: bootstrap.bra._mky
    // 783 obf: bootstrap.bra.f
    static method_2197(): boolean {
        return field_5485;
    }
}
