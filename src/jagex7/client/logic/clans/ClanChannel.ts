import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 854 obf: bootstrap.bwc.d
const field_6838 = 3;
// 854 obf: bootstrap.bwc.e
const field_6839 = 1;
// 854 obf: bootstrap.bwc.c
const field_6840 = 1;
// 854 obf: bootstrap.bwc.j
const field_6841 = 2;
// 854 obf: bootstrap.bwc.h
const field_6842 = 3;
// 854 obf: bootstrap.bwc.m
const field_6843 = 4;
// 854 obf: bootstrap.bwc.b
const field_6844 = 5;
// 854 obf: bootstrap.bwc.g
const field_6845 = 6;
// 854 obf: bootstrap.bwc.i
const field_6846 = 7;
// 854 obf: bootstrap.bwc.n
const field_6847 = 8;
// 854 obf: bootstrap.bwc.a
const field_6848 = 100;
// 854 obf: bootstrap.bwc.k
const field_6849 = 36e5;

// 854 obf: bootstrap.bwc
export class ClanChannel {
    // 854 obf: bootstrap.bwc._uwc
    readonly method_106: (arg0: number) => ClanChannelUser;

    // 854 obf: bootstrap.bwc._icz
    readonly method_2785: () => number;

    // 854 obf: bootstrap.bwc._uwe
    readonly method_3199: (arg0: number) => number;

    // 854 obf: bootstrap.bwc._uwh
    readonly method_109: () => number;

    // 854 obf: bootstrap.bwc._uwi
    readonly method_110: () => void;

    // 854 obf: bootstrap.bwc._cth
    readonly method_2344: () => unknown;

    // 854 obf: bootstrap.bwc._uwk
    readonly method_3198: () => boolean;

    // 854 obf: bootstrap.bwc._uwm
    readonly method_3197: () => unknown;

    // 854 obf: bootstrap.bwc._uwo
    readonly method_3196: () => unknown;

    // 854 obf: bootstrap.bwc._uwq
    readonly method_3200: (arg0?: string) => number;

    // 854 obf: bootstrap.bwc._uwr
    readonly method_103: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 854 obf: bootstrap.bwc._uwt
    readonly method_104: (arg0: number) => void;

    // 854 obf: bootstrap.bwc._uwu
    readonly method_105: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 854 obf: bootstrap.bwc.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1835 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_3649: number; field_59: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_106 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_2785 = () => {
            return var2;
        };
        this.method_3199 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_59: var1[var1_2].getDisplayName(),
                        field_3649: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_59.localeCompare(arg1.field_59);
                });
            }
            return var3[arg0].field_3649;
        };
        this.method_109 = () => {
            return var4;
        };
        this.method_110 = () => {
            var4++;
        };
        this.method_2344 = () => {
            return var5;
        };
        this.method_3198 = () => {
            return var6;
        };
        this.method_3197 = () => {
            return var7;
        };
        this.method_3196 = () => {
            return var8;
        };
        this.method_3200 = (arg0?: string) => {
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
        this.method_103 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_104 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_105 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_8018 = (arg0: Packet): void => {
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
            arg0.method_114();
            const var4_2 = arg0.method_114();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_111();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_113();
            var7 = arg0.method_113();
            var2 = arg0.method_112();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_111();
                const var7_2 = arg0.method_113();
                const var8_2 = arg0.method_112();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_8018(arg0);
    }
}
