import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 783 obf: bootstrap.fu.d
const field_5836 = 3;
// 783 obf: bootstrap.fu.e
const field_5837 = 1;
// 783 obf: bootstrap.fu.c
const field_5838 = 1;
// 783 obf: bootstrap.fu.i
const field_5839 = 2;
// 783 obf: bootstrap.fu.g
const field_5840 = 3;
// 783 obf: bootstrap.fu.k
const field_5841 = 4;
// 783 obf: bootstrap.fu.b
const field_5842 = 5;
// 783 obf: bootstrap.fu.f
const field_5843 = 6;
// 783 obf: bootstrap.fu.h
const field_5844 = 7;
// 783 obf: bootstrap.fu.m
const field_5845 = 8;
// 783 obf: bootstrap.fu.a
const field_5846 = 100;
// 783 obf: bootstrap.fu.j
const field_5847 = 36e5;

// 783 obf: bootstrap.fu
export class ClanChannel {
    // 783 obf: bootstrap.fu._tji
    readonly method_2914: (arg0: number) => ClanChannelUser;

    // 783 obf: bootstrap.fu._hsp
    readonly method_2936: () => number;

    // 783 obf: bootstrap.fu._tjk
    readonly method_2937: (arg0: number) => number;

    // 783 obf: bootstrap.fu._tjn
    readonly method_2906: () => number;

    // 783 obf: bootstrap.fu._tjp
    readonly method_2907: () => void;

    // 783 obf: bootstrap.fu._crl
    readonly method_2916: () => unknown;

    // 783 obf: bootstrap.fu._tjr
    readonly method_2919: () => boolean;

    // 783 obf: bootstrap.fu._tjs
    readonly method_2920: () => unknown;

    // 783 obf: bootstrap.fu._tjt
    readonly method_2921: () => unknown;

    // 783 obf: bootstrap.fu._tju
    readonly method_2938: (arg0?: string) => number;

    // 783 obf: bootstrap.fu._tjv
    readonly method_2912: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 783 obf: bootstrap.fu._tjw
    readonly method_2913: (arg0: number) => void;

    // 783 obf: bootstrap.fu._tjy
    readonly method_2904: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 783 obf: bootstrap.fu.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1698 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_3279: number; field_2586: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_2914 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_2936 = () => {
            return var2;
        };
        this.method_2937 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_2586: var1[var1_2].getDisplayName(),
                        field_3279: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_2586.localeCompare(arg1.field_2586);
                });
            }
            return var3[arg0].field_3279;
        };
        this.method_2906 = () => {
            return var4;
        };
        this.method_2907 = () => {
            var4++;
        };
        this.method_2916 = () => {
            return var5;
        };
        this.method_2919 = () => {
            return var6;
        };
        this.method_2920 = () => {
            return var7;
        };
        this.method_2921 = () => {
            return var8;
        };
        this.method_2938 = (arg0?: string) => {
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
        this.method_2912 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_2913 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_2904 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_7623 = (arg0: Packet): void => {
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
            arg0.method_472();
            const var4_2 = arg0.method_472();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_190();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_189();
            var7 = arg0.method_189();
            var2 = arg0.method_171();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_190();
                const var7_2 = arg0.method_189();
                const var8_2 = arg0.method_171();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_7623(arg0);
    }
}
