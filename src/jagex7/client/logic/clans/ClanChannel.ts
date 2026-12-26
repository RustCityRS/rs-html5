import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 858 obf: bootstrap.ma.d
const field_4745 = 3;
// 858 obf: bootstrap.ma.e
const field_4746 = 1;
// 858 obf: bootstrap.ma.c
const field_4747 = 1;
// 858 obf: bootstrap.ma.j
const field_4748 = 2;
// 858 obf: bootstrap.ma.h
const field_4749 = 3;
// 858 obf: bootstrap.ma.m
const field_4750 = 4;
// 858 obf: bootstrap.ma.b
const field_4751 = 5;
// 858 obf: bootstrap.ma.g
const field_4752 = 6;
// 858 obf: bootstrap.ma.i
const field_4753 = 7;
// 858 obf: bootstrap.ma.n
const field_4754 = 8;
// 858 obf: bootstrap.ma.a
const field_4755 = 100;
// 858 obf: bootstrap.ma.k
const field_4756 = 36e5;

// 858 obf: bootstrap.ma
export class ClanChannel {
    // 858 obf: bootstrap.ma._uul
    readonly getUser: (arg0: number) => ClanChannelUser;

    // 858 obf: bootstrap.ma._icx
    readonly getUserCount: () => number;

    // 858 obf: bootstrap.ma._uun
    readonly getSortedUserSlot: (arg0: number) => number;

    // 858 obf: bootstrap.ma._uuq
    readonly method_2119: () => number;

    // 858 obf: bootstrap.ma._uur
    readonly method_2120: () => void;

    // 858 obf: bootstrap.ma._ctp
    readonly getClanName: () => string;

    // 858 obf: bootstrap.ma._uut
    readonly getAllowUnaffined: () => boolean;

    // 858 obf: bootstrap.ma._uuu
    readonly getRankTalk: () => number;

    // 858 obf: bootstrap.ma._uuv
    readonly getRankKick: () => number;

    // 858 obf: bootstrap.ma._uuw
    readonly getUserSlot: (arg0?: string) => number;

    // 858 obf: bootstrap.ma._uux
    readonly method_2671: (arg0: string | undefined, arg1: number, arg2: number, arg3: Int64Parts) => void;

    // 858 obf: bootstrap.ma._uuz
    readonly method_2672: (arg0: number) => void;

    // 858 obf: bootstrap.ma._uva
    readonly method_2131: (arg0: string, arg1: boolean, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap.ma.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1699 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_1835: number; field_1587: string }[] | undefined = undefined;
        let var4: number;
        let var5: string;
        let var6 = false;
        let var7: number;
        let var8: number;
        this.getUser = (arg0: number) => {
            return var1[arg0];
        };
        this.getUserCount = () => {
            return var2;
        };
        this.getSortedUserSlot = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_1587: var1[var1_2].getDisplayName(),
                        field_1835: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_1587.localeCompare(arg1.field_1587);
                });
            }
            return var3[arg0].field_1835;
        };
        this.method_2119 = () => {
            return var4;
        };
        this.method_2120 = () => {
            var4++;
        };
        this.getClanName = () => {
            return var5;
        };
        this.getAllowUnaffined = () => {
            return var6;
        };
        this.getRankTalk = () => {
            return var7;
        };
        this.getRankKick = () => {
            return var8;
        };
        this.getUserSlot = (arg0?: string) => {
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
        this.method_2671 = (arg0: string | undefined, arg1: number, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_2672 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_2131 = (arg0: string, arg1: boolean, arg2: number, arg3: number) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_6667 = (arg0: Packet): void => {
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
            arg0.g8();
            const var4_2 = arg0.g8();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.gjstr();
            var6 = arg0.g1() === 1;
            var8 = arg0.g1s();
            var7 = arg0.g1s();
            var2 = arg0.g2();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.gjstr();
                const var7_2 = arg0.g1s();
                const var8_2 = arg0.g2();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_6667(arg0);
    }
}
