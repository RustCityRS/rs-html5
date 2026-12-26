import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 780 obf: bootstrap.blr.d
const field_5691 = 3;
// 780 obf: bootstrap.blr.e
const field_5692 = 1;
// 780 obf: bootstrap.blr.c
const field_5693 = 1;
// 780 obf: bootstrap.blr.i
const field_5694 = 2;
// 780 obf: bootstrap.blr.g
const field_5695 = 3;
// 780 obf: bootstrap.blr.k
const field_5696 = 4;
// 780 obf: bootstrap.blr.b
const field_5697 = 5;
// 780 obf: bootstrap.blr.f
const field_5698 = 6;
// 780 obf: bootstrap.blr.h
const field_5699 = 7;
// 780 obf: bootstrap.blr.m
const field_5700 = 8;
// 780 obf: bootstrap.blr.a
const field_5701 = 100;
// 780 obf: bootstrap.blr.j
const field_5702 = 36e5;

// 780 obf: bootstrap.blr
export class ClanChannel {
    // 780 obf: bootstrap.blr._tid
    readonly method_2808: (arg0: number) => ClanChannelUser;

    // 780 obf: bootstrap.blr._hti
    readonly method_2809: () => number;

    // 780 obf: bootstrap.blr._tie
    readonly method_2810: (arg0: number) => number;

    // 780 obf: bootstrap.blr._tig
    readonly method_2811: () => number;

    // 780 obf: bootstrap.blr._tii
    readonly method_2812: () => void;

    // 780 obf: bootstrap.blr._crv
    readonly method_2813: () => unknown;

    // 780 obf: bootstrap.blr._tij
    readonly method_2814: () => boolean;

    // 780 obf: bootstrap.blr._til
    readonly method_2815: () => unknown;

    // 780 obf: bootstrap.blr._tin
    readonly method_2816: () => unknown;

    // 780 obf: bootstrap.blr._tio
    readonly method_2817: (arg0?: string) => number;

    // 780 obf: bootstrap.blr._tiq
    readonly method_2818: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 780 obf: bootstrap.blr._tir
    readonly method_2819: (arg0: number) => void;

    // 780 obf: bootstrap.blr._tit
    readonly method_2820: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 780 obf: bootstrap.blr.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1413 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_3148: number; field_3144: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_2808 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_2809 = () => {
            return var2;
        };
        this.method_2810 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_3144: var1[var1_2].getDisplayName(),
                        field_3148: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_3144.localeCompare(arg1.field_3144);
                });
            }
            return var3[arg0].field_3148;
        };
        this.method_2811 = () => {
            return var4;
        };
        this.method_2812 = () => {
            var4++;
        };
        this.method_2813 = () => {
            return var5;
        };
        this.method_2814 = () => {
            return var6;
        };
        this.method_2815 = () => {
            return var7;
        };
        this.method_2816 = () => {
            return var8;
        };
        this.method_2817 = (arg0?: string) => {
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
        this.method_2818 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_2819 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_2820 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_7650 = (arg0: Packet): void => {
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
            arg0.method_305();
            const var4_2 = arg0.method_305();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_315();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_70();
            var7 = arg0.method_70();
            var2 = arg0.method_69();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_315();
                const var7_2 = arg0.method_70();
                const var8_2 = arg0.method_69();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_7650(arg0);
    }
}
