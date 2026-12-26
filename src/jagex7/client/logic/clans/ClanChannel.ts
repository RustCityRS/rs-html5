import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 831 obf: bootstrap.bnl.d
const field_6421 = 3;
// 831 obf: bootstrap.bnl.e
const field_6422 = 1;
// 831 obf: bootstrap.bnl.c
const field_6423 = 1;
// 831 obf: bootstrap.bnl.j
const field_6424 = 2;
// 831 obf: bootstrap.bnl.h
const field_6425 = 3;
// 831 obf: bootstrap.bnl.m
const field_6426 = 4;
// 831 obf: bootstrap.bnl.b
const field_6427 = 5;
// 831 obf: bootstrap.bnl.g
const field_6428 = 6;
// 831 obf: bootstrap.bnl.i
const field_6429 = 7;
// 831 obf: bootstrap.bnl.n
const field_6430 = 8;
// 831 obf: bootstrap.bnl.a
const field_6431 = 100;
// 831 obf: bootstrap.bnl.k
const field_6432 = 36e5;

// 831 obf: bootstrap.bnl
export class ClanChannel {
    // 831 obf: bootstrap.bnl._utk
    readonly method_2365: (arg0: number) => ClanChannelUser;

    // 831 obf: bootstrap.bnl._ife
    readonly method_2362: () => number;

    // 831 obf: bootstrap.bnl._utm
    readonly method_3594: (arg0: number) => number;

    // 831 obf: bootstrap.bnl._utp
    readonly method_2127: () => number;

    // 831 obf: bootstrap.bnl._utr
    readonly method_2128: () => void;

    // 831 obf: bootstrap.bnl._ctu
    readonly method_2059: () => unknown;

    // 831 obf: bootstrap.bnl._uts
    readonly method_2131: () => boolean;

    // 831 obf: bootstrap.bnl._utt
    readonly method_2132: () => unknown;

    // 831 obf: bootstrap.bnl._utv
    readonly method_2133: () => unknown;

    // 831 obf: bootstrap.bnl._utw
    readonly method_3595: (arg0?: string) => number;

    // 831 obf: bootstrap.bnl._utx
    readonly method_2937: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 831 obf: bootstrap.bnl._uty
    readonly method_2938: (arg0: number) => void;

    // 831 obf: bootstrap.bnl._uua
    readonly method_2156: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 831 obf: bootstrap.bnl.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('818 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_2722: number; field_2258: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_2365 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_2362 = () => {
            return var2;
        };
        this.method_3594 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_2258: var1[var1_2].getDisplayName(),
                        field_2722: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_2258.localeCompare(arg1.field_2258);
                });
            }
            return var3[arg0].field_2722;
        };
        this.method_2127 = () => {
            return var4;
        };
        this.method_2128 = () => {
            var4++;
        };
        this.method_2059 = () => {
            return var5;
        };
        this.method_2131 = () => {
            return var6;
        };
        this.method_2132 = () => {
            return var7;
        };
        this.method_2133 = () => {
            return var8;
        };
        this.method_3595 = (arg0?: string) => {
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
        this.method_2937 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_2938 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_2156 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_7981 = (arg0: Packet): void => {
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
            arg0.method_231();
            const var4_2 = arg0.method_231();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_241();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_225();
            var7 = arg0.method_225();
            var2 = arg0.method_226();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_241();
                const var7_2 = arg0.method_225();
                const var8_2 = arg0.method_226();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_7981(arg0);
    }
}
