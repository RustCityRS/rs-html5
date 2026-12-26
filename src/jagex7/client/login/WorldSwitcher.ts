import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { GWCWorld } from '../../game/shared/framework/gwc/GWCWorld';
import { Packet } from '../../bytepacking/Packet';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GWCClient } from '../../game/shared/framework/gwc/GWCClient';
import { class_21 } from '../../unidentified/class_21';

// 831 obf: bootstrap.brx.b
let method_4980: () => {
    // 831 obf: bootstrap._bbh
    getPopulation: () => number;

    // 831 obf: bootstrap._bbm
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 831 obf: bootstrap.activity
    activity: string;

    // 831 obf: bootstrap._bbs
    isLootshare: () => boolean;

    // 831 obf: bootstrap._bbp
    isQuickchat: () => boolean;

    // 831 obf: bootstrap._bbr
    isPVP: () => boolean;

    // 831 obf: bootstrap._bbn
    isMembers: () => boolean;

    // 831 obf: bootstrap._bbc
    method_3586: () => number;
} | null;
// 831 obf: bootstrap.brx.j
let method_4981: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown) => void;

// 831 obf: bootstrap.brx.i
let field_6501: class_21 | null | undefined;
// 831 obf: bootstrap.brx.s
let field_6502: boolean;

// 831 obf: bootstrap.brx.u
let field_6503: {
    // 831 obf: bootstrap._cms
    field_3318: {
        method_3180: () => ServerConnection;
    };
};
// 831 obf: bootstrap.brx.E
let field_6504: class_21 | null = null;

// 831 obf: bootstrap.brx.q
let field_6505: class_21 | null = null;

// 831 obf: bootstrap.brx.e
let field_6506: class_21 | null = null;

// 831 obf: bootstrap.brx.i
field_6501 = undefined;
// 831 obf: bootstrap.brx.s
field_6502 = false;
// 831 obf: bootstrap.brx.m
let field_6507: {
    // 831 obf: bootstrap._ore
    getWorldID: () => unknown;

    // 831 obf: bootstrap._org
    method_3182: () => unknown;

    // 831 obf: bootstrap._orf
    method_3674: (arg0: unknown) => void;

    // 831 obf: bootstrap._ori
    method_3675: (arg0: unknown) => void;
} | null = null;

// 831 obf: bootstrap.brx.B
let field_6508:
    | {
          // 831 obf: bootstrap._ori
          method_3675: (arg0: unknown) => void;

          // 831 obf: bootstrap._orf
          method_3674: (arg0: unknown) => void;
      }
    | null
    | undefined = null;

// 831 obf: bootstrap.brx.o
let field_6509:
    | {
          // 831 obf: bootstrap._ori
          method_3675: (arg0: unknown) => void;

          // 831 obf: bootstrap._orf
          method_3674: (arg0: unknown) => void;
      }
    | null
    | undefined = null;

// 831 obf: bootstrap.brx.t
let field_6510: class_21 | null = null;

// 831 obf: bootstrap.brx.i
field_6501 = null;
// 831 obf: bootstrap.brx.s
field_6502 = false;
// 831 obf: bootstrap.brx.J
let field_6511 = false;

// 831 obf: bootstrap.brx.g
let field_6512 = 0;

// 831 obf: bootstrap.brx.z
let field_6514: Packet | null = null;
// 831 obf: bootstrap.brx.C
let field_6515 = new Array<{
    // 831 obf: bootstrap._bbh
    getPopulation: () => number;

    // 831 obf: bootstrap._bbm
    getLocationName: () => { localeCompare: (arg0: unknown) => number };
    // 831 obf: bootstrap.activity
    activity: string;

    // 831 obf: bootstrap._bbs
    isLootshare: () => boolean;

    // 831 obf: bootstrap._bbp
    isQuickchat: () => boolean;

    // 831 obf: bootstrap._bbr
    isPVP: () => boolean;

    // 831 obf: bootstrap._bbn
    isMembers: () => boolean;

    // 831 obf: bootstrap._bbc
    method_3586: () => number;
}>(0);
// 831 obf: bootstrap.brx.v
let field_6516 = 999999;

// 831 obf: bootstrap.brx.n
const method_4982 = (arg0: number, arg1: unknown) => {
    if (field_6505 !== null) {
        if (field_6505.getWorldID() === arg0 && field_6505.method_3182 === arg1) {
            return;
        }
        field_6505.method_3674(arg0);
        field_6505.method_3675(arg1);
    } else {
        field_6505 = new class_21({
            worldId: arg0,
            field_4061: arg1,
            method_3673: false
        });
    }
    return true;
};

// 831 obf: bootstrap.brx.b
method_4980 = () => {
    if (field_6516 < field_6515.length) {
        return field_6515[field_6516++];
    }
    return null;
};

// 831 obf: bootstrap.brx.j
method_4981 = (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: number, arg5: unknown): void => {
    if (arg0 < arg1) {
        const var1 = Math.floor((arg0 + arg1) / 2);
        let var2 = arg0;
        const var3 = field_6515[var1];
        field_6515[var1] = field_6515[arg1];
        field_6515[arg1] = var3;
        for (let var4 = arg0; var4 < arg1; var4++) {
            if (method_4984(field_6515[var4], var3, arg2, arg3, arg4, arg5) <= 0) {
                const var5 = field_6515[var4];
                field_6515[var4] = field_6515[var2];
                field_6515[var2++] = var5;
                continue;
            }
        }
        field_6515[arg1] = field_6515[var2];
        field_6515[var2] = var3;
        method_4981(arg0, var2 - 1, arg2, arg3, arg4, arg5);
        method_4981(var2 + 1, arg1, arg2, arg3, arg4, arg5);
    }
};

// 831 obf: bootstrap.brx.x
const method_4984 = (
    arg0: {
        // 831 obf: bootstrap._bbh
        getPopulation: () => number;

        // 831 obf: bootstrap._bbm
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 831 obf: bootstrap.activity
        activity: string;

        // 831 obf: bootstrap._bbs
        isLootshare: () => boolean;

        // 831 obf: bootstrap._bbp
        isQuickchat: () => boolean;

        // 831 obf: bootstrap._bbr
        isPVP: () => boolean;

        // 831 obf: bootstrap._bbn
        isMembers: () => boolean;

        // 831 obf: bootstrap._bbc
        method_3586: () => number;
    },
    arg1: {
        // 831 obf: bootstrap._bbh
        getPopulation: () => number;

        // 831 obf: bootstrap._bbm
        getLocationName: () => unknown;
        // 831 obf: bootstrap.activity
        activity: string;

        // 831 obf: bootstrap._bbs
        isLootshare: () => boolean;

        // 831 obf: bootstrap._bbp
        isQuickchat: () => boolean;

        // 831 obf: bootstrap._bbr
        isPVP: () => boolean;

        // 831 obf: bootstrap._bbn
        isMembers: () => boolean;

        // 831 obf: bootstrap._bbc
        method_3586: () => number;
    },
    arg2: number,
    arg3: unknown,
    arg4: number,
    arg5: unknown
) => {
    const var1 = method_4985(arg0, arg1, arg2, arg3);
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
    const var2 = method_4985(arg0, arg1, arg4, arg5);
    if (arg5) {
        return -var2;
    } else {
        return var2;
    }
};

// 831 obf: bootstrap.brx.G
const method_4985 = (
    arg0: {
        // 831 obf: bootstrap._bbh
        getPopulation: () => number;

        // 831 obf: bootstrap._bbm
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 831 obf: bootstrap.activity
        activity: string;

        // 831 obf: bootstrap._bbs
        isLootshare: () => boolean;

        // 831 obf: bootstrap._bbp
        isQuickchat: () => boolean;

        // 831 obf: bootstrap._bbr
        isPVP: () => boolean;

        // 831 obf: bootstrap._bbn
        isMembers: () => boolean;

        // 831 obf: bootstrap._bbc
        method_3586: () => number;
    },
    arg1: {
        // 831 obf: bootstrap._bbh
        getPopulation: () => number;

        // 831 obf: bootstrap._bbm
        getLocationName: () => unknown;
        // 831 obf: bootstrap.activity
        activity: string;

        // 831 obf: bootstrap._bbs
        isLootshare: () => boolean;

        // 831 obf: bootstrap._bbp
        isQuickchat: () => boolean;

        // 831 obf: bootstrap._bbr
        isPVP: () => boolean;

        // 831 obf: bootstrap._bbn
        isMembers: () => boolean;

        // 831 obf: bootstrap._bbc
        method_3586: () => number;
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
    return arg0.method_3586() - arg1.method_3586();
};

// 831 obf: bootstrap.brx.y
// 831 obf: bootstrap.brx
export class WorldSwitcher_ {
    private constructor() {}

    // 831 obf: bootstrap.brx._naf
    static method_3181(): class_21 | null {
        return field_6504;
    }

    // 831 obf: bootstrap.brx._nag
    static method_2076(): class_21 | null {
        return field_6505;
    }

    // 831 obf: bootstrap.brx._nai
    static method_3677(): class_21 | null {
        return field_6506;
    }

    // 831 obf: bootstrap.brx._naj
    static method_2567(): {
        // 831 obf: bootstrap._ore
        getWorldID: () => unknown;

        // 831 obf: bootstrap._org
        method_3182: () => unknown;

        // 831 obf: bootstrap._orf
        method_3674: (arg0: unknown) => void;

        // 831 obf: bootstrap._ori
        method_3675: (arg0: unknown) => void;
    } | null {
        return field_6507;
    }

    // 831 obf: bootstrap.brx._nak
    static method_3678():
        | {
              // 831 obf: bootstrap._ori
              method_3675: (arg0: unknown) => void;

              // 831 obf: bootstrap._orf
              method_3674: (arg0: number) => void;
          }
        | null
        | undefined {
        return field_6508;
    }

    // 831 obf: bootstrap.brx._nam
    static method_3679():
        | {
              // 831 obf: bootstrap._ori
              method_3675: (arg0: unknown) => void;

              // 831 obf: bootstrap._orf
              method_3674: (arg0: number) => void;
          }
        | null
        | undefined {
        return field_6509;
    }

    // 831 obf: bootstrap.brx._nan
    static method_3680(arg0: class_21): void {
        field_6510 = arg0;
    }

    // 831 obf: bootstrap.brx._nao
    static method_3681(): class_21 | null {
        return field_6510;
    }

    // 831 obf: bootstrap.brx._naq
    static method_3682(): boolean {
        return field_6511;
    }

    // 831 obf: bootstrap.brx._nas
    static method_3683(): number {
        return field_6512;
    }

    // 831 obf: bootstrap.brx._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._cms
            field_3318: {
                method_3180: () => ServerConnection;
            };
        },
        arg1: {
            // 831 obf: bootstrap._ore
            getWorldID: () => unknown;

            // 831 obf: bootstrap._org
            method_3182: () => unknown;

            // 831 obf: bootstrap._orf
            method_3674: (arg0: unknown) => void;

            // 831 obf: bootstrap._ori
            method_3675: (arg0: unknown) => void;
        },
        arg2?: {
            // 831 obf: bootstrap._ori
            method_3675: (arg0: unknown) => void;

            // 831 obf: bootstrap._orf
            method_3674: (arg0: unknown) => void;
        },
        arg3?: {
            // 831 obf: bootstrap._ori
            method_3675: (arg0: unknown) => void;

            // 831 obf: bootstrap._orf
            method_3674: (arg0: unknown) => void;
        }
    ): void {
        field_6503 = arg0;
        field_6507 = (field_6505 as
            | typeof field_6505
            | {
                  // 831 obf: bootstrap._ore
                  getWorldID: () => unknown;

                  // 831 obf: bootstrap._org
                  method_3182: () => unknown;

                  // 831 obf: bootstrap._orf
                  method_3674: (arg0: unknown) => void;

                  // 831 obf: bootstrap._ori
                  method_3675: (arg0: unknown) => void;
              }) = arg1;
        field_6508 = (field_6504 as
            | typeof field_6504
            | {
                  // 831 obf: bootstrap._ori
                  method_3675: (arg0: unknown) => void;

                  // 831 obf: bootstrap._orf
                  method_3674: (arg0: unknown) => void;
              }) = arg2!;
        field_6509 = (field_6506 as
            | typeof field_6506
            | {
                  // 831 obf: bootstrap._ori
                  method_3675: (arg0: unknown) => void;

                  // 831 obf: bootstrap._orf
                  method_3674: (arg0: unknown) => void;
              }) = arg3!;
    }

    // 831 obf: bootstrap.brx._nay
    static method_3582(arg0: number): GWCWorld | undefined {
        return GWCClient.method_1641(arg0);
    }

    // 831 obf: bootstrap.brx._nba
    static readonly method_3589: (arg0: number, arg1: string) => boolean | undefined = method_4982;

    // 831 obf: bootstrap.brx._nbc
    static method_3684(arg0: string, arg1: number): void {
        if (field_6504 === null) {
            field_6504 = new class_21({
                field_4061: arg0,
                worldId: arg1,
                method_3673: true
            });
        } else {
            field_6504.method_3675(arg0);
            field_6504.method_3674(arg1);
        }
    }

    // 831 obf: bootstrap.brx._nbe
    static method_3685(arg0: string, arg1: number): void {
        if (field_6506 === null) {
            field_6506 = new class_21({
                field_4061: arg0,
                worldId: arg1,
                method_3673: true
            });
        } else {
            field_6506.method_3675(arg0);
            field_6506.method_3674(arg1);
        }
    }

    // 831 obf: bootstrap.brx._nbg
    static method_3588(): void {
        if (field_6510!.getWorldID() !== -1) {
            method_4982(field_6510!.getWorldID(), field_6510!.method_3182());
        }
    }

    // 831 obf: bootstrap.brx._nbh
    static method_3583(): boolean {
        if (field_6511) {
            return false;
        } else if (field_6512 > Date.now() - 1e3) {
            return true;
        } else {
            const var1 = field_6503.field_3318.method_3180();
            const var2 = var1.method_2384(ClientProt.field_3304);
            var2.packet.method_214(GWCClient.method_3672());
            var1.method_2385(var2);
            field_6511 = true;
            return false;
        }
    }

    // 831 obf: bootstrap.brx._nbj
    static method_3686(arg0: Packet, arg1: unknown): void {
        const var1 = arg0.g1() === 1;
        if (field_6514 === null) {
            field_6514 = new Packet(2e4);
        }
        (field_6514.pArrayBuffer as (arg0: ArrayBuffer, arg1_2: unknown, arg2: typeof arg1) => void)(arg0.getData(), arg0.getPos(), arg1);
        if (var1) {
            field_6514.setPos(0);
            GWCClient.decode(field_6514);
            field_6515 = new Array<{
                // 831 obf: bootstrap._bbh
                getPopulation: () => number;

                // 831 obf: bootstrap._bbm
                getLocationName: () => { localeCompare: (arg0: unknown) => number };
                // 831 obf: bootstrap.activity
                activity: string;

                // 831 obf: bootstrap._bbs
                isLootshare: () => boolean;

                // 831 obf: bootstrap._bbp
                isQuickchat: () => boolean;

                // 831 obf: bootstrap._bbr
                isPVP: () => boolean;

                // 831 obf: bootstrap._bbn
                isMembers: () => boolean;

                // 831 obf: bootstrap._bbc
                method_3586: () => number;
            }>(GWCClient.method_3671());
            let var2 = 0;
            for (let var3 = GWCClient.method_3669(); var3 <= GWCClient.method_3670(); var3++) {
                const var4 = GWCClient.method_1641(var3);
                if (var4 !== undefined) {
                    (field_6515[var2++] as GWCWorld | typeof var4) = var4;
                }
            }
            field_6511 = false;
            field_6512 = Date.now();
            field_6514 = null;
        }
    }

    // 831 obf: bootstrap.brx._nbk
    static method_3585(): {
        // 831 obf: bootstrap._bbh
        getPopulation: () => number;

        // 831 obf: bootstrap._bbm
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 831 obf: bootstrap.activity
        activity: string;

        // 831 obf: bootstrap._bbs
        isLootshare: () => boolean;

        // 831 obf: bootstrap._bbp
        isQuickchat: () => boolean;

        // 831 obf: bootstrap._bbr
        isPVP: () => boolean;

        // 831 obf: bootstrap._bbn
        isMembers: () => boolean;

        // 831 obf: bootstrap._bbc
        method_3586: () => number;
    } | null {
        field_6516 = 0;
        return method_4980();
    }

    // 831 obf: bootstrap.brx._nbl
    static readonly method_3587: () => {
        // 831 obf: bootstrap._bbh
        getPopulation: () => number;

        // 831 obf: bootstrap._bbm
        getLocationName: () => { localeCompare: (arg0: unknown) => number };
        // 831 obf: bootstrap.activity
        activity: string;

        // 831 obf: bootstrap._bbs
        isLootshare: () => boolean;

        // 831 obf: bootstrap._bbp
        isQuickchat: () => boolean;

        // 831 obf: bootstrap._bbr
        isPVP: () => boolean;

        // 831 obf: bootstrap._bbn
        isMembers: () => boolean;

        // 831 obf: bootstrap._bbc
        method_3586: () => number;
    } | null = method_4980;

    // 831 obf: bootstrap.brx._nbn
    // 831 obf: bootstrap.brx.a
    static method_3584(arg0: number, arg1: unknown, arg2: number, arg3: unknown): void {
        method_4981(0, field_6515.length - 1, arg0, arg1, arg2, arg3);
    }

    // 831 obf: bootstrap.brx._nbo
    // 831 obf: bootstrap.brx.I
    static method_3687(): void {
        field_6501 = new class_21({
            worldId: field_6505!.getWorldID(),
            field_4061: field_6505!.method_3182(),
            method_3673: false
        });
    }

    // 831 obf: bootstrap.brx._nbp
    // 831 obf: bootstrap.brx.H
    static method_3688(): void {
        if (field_6501 !== undefined) {
            method_4982(field_6501!.getWorldID(), field_6501!.method_3182());
        }
    }

    // 831 obf: bootstrap.brx._nbr
    // 831 obf: bootstrap.brx.F
    static method_3689(arg0: boolean): void {
        field_6502 = arg0;
    }

    // 831 obf: bootstrap.brx._nbt
    // 831 obf: bootstrap.brx.D
    static method_3690(): boolean {
        return field_6502;
    }
}
