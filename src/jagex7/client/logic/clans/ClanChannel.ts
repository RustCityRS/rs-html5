import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 822 obf: bootstrap.bok.d
const field_6293 = 3;
// 822 obf: bootstrap.bok.e
const field_6294 = 1;
// 822 obf: bootstrap.bok.c
const field_6295 = 1;
// 822 obf: bootstrap.bok.j
const field_6296 = 2;
// 822 obf: bootstrap.bok.h
const field_6297 = 3;
// 822 obf: bootstrap.bok.m
const field_6298 = 4;
// 822 obf: bootstrap.bok.b
const field_6299 = 5;
// 822 obf: bootstrap.bok.g
const field_6300 = 6;
// 822 obf: bootstrap.bok.i
const field_6301 = 7;
// 822 obf: bootstrap.bok.n
const field_6302 = 8;
// 822 obf: bootstrap.bok.a
const field_6303 = 100;
// 822 obf: bootstrap.bok.k
const field_6304 = 36e5;

// 822 obf: bootstrap.bok
export class ClanChannel {
    // 822 obf: bootstrap.bok._ujd
    readonly method_2190: (arg0: number) => ClanChannelUser;

    // 822 obf: bootstrap.bok._hzk
    readonly method_2185: () => number;

    // 822 obf: bootstrap.bok._ujf
    readonly method_2189: (arg0: number) => number;

    // 822 obf: bootstrap.bok._ujj
    readonly method_3418: () => number;

    // 822 obf: bootstrap.bok._ujk
    readonly method_3419: () => void;

    // 822 obf: bootstrap.bok._ctc
    readonly method_28: () => unknown;

    // 822 obf: bootstrap.bok._ujm
    readonly method_2186: () => boolean;

    // 822 obf: bootstrap.bok._ujn
    readonly method_2184: () => unknown;

    // 822 obf: bootstrap.bok._ujo
    readonly method_2183: () => unknown;

    // 822 obf: bootstrap.bok._ujp
    readonly method_2192: (arg0?: string) => number;

    // 822 obf: bootstrap.bok._ujq
    readonly method_3420: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 822 obf: bootstrap.bok._ujr
    readonly method_3421: (arg0: number) => void;

    // 822 obf: bootstrap.bok._ujt
    readonly method_3422: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 822 obf: bootstrap.bok.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1556 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_3510: number; field_1656: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_2190 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_2185 = () => {
            return var2;
        };
        this.method_2189 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_1656: var1[var1_2].getDisplayName(),
                        field_3510: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_1656.localeCompare(arg1.field_1656);
                });
            }
            return var3[arg0].field_3510;
        };
        this.method_3418 = () => {
            return var4;
        };
        this.method_3419 = () => {
            var4++;
        };
        this.method_28 = () => {
            return var5;
        };
        this.method_2186 = () => {
            return var6;
        };
        this.method_2184 = () => {
            return var7;
        };
        this.method_2183 = () => {
            return var8;
        };
        this.method_2192 = (arg0?: string) => {
            if (arg0 === undefined || arg0 === '') {
                return -1;
            }
            for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                if (var1[var1_2].getDisplayName() === arg0) {
                    return var1_2;
                }
            }
            return -1;
        };
        this.method_3420 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_3421 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_3422 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_7902 = (arg0: Packet): void => {
            let var1_2: boolean;

            const var2_2 = arg0.g1();
            if ((var2_2 & 1) !== 0) {
                {
                    throw new Error();
                }
            }
            if ((var2_2 & 2) === 0) {
                {
                    throw new Error();
                }
            }
            let var3 = 2;
            if ((var2_2 & 4) !== 0) {
                var3 = arg0.g1();
            }
            arg0.method_832();
            const var4_2 = arg0.method_832();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_841();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_131();
            var7 = arg0.method_131();
            var2 = arg0.method_116();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_841();
                const var7_2 = arg0.method_131();
                const var8_2 = arg0.method_116();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_7902(arg0);
    }
}
