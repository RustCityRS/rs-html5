import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 855 obf: bootstrap.bvi.d
const field_6193 = 3;
// 855 obf: bootstrap.bvi.e
const field_6194 = 1;
// 855 obf: bootstrap.bvi.c
const field_6195 = 1;
// 855 obf: bootstrap.bvi.j
const field_6196 = 2;
// 855 obf: bootstrap.bvi.h
const field_6197 = 3;
// 855 obf: bootstrap.bvi.m
const field_6198 = 4;
// 855 obf: bootstrap.bvi.b
const field_6199 = 5;
// 855 obf: bootstrap.bvi.g
const field_6200 = 6;
// 855 obf: bootstrap.bvi.i
const field_6201 = 7;
// 855 obf: bootstrap.bvi.n
const field_6202 = 8;
// 855 obf: bootstrap.bvi.a
const field_6203 = 100;
// 855 obf: bootstrap.bvi.k
const field_6204 = 36e5;

// 855 obf: bootstrap.bvi
export class ClanChannel {
    // 855 obf: bootstrap.bvi._uwa
    readonly method_3500: (arg0: number) => ClanChannelUser;

    // 855 obf: bootstrap.bvi._idi
    readonly method_3506: () => number;

    // 855 obf: bootstrap.bvi._uwb
    readonly method_3507: (arg0: number) => number;

    // 855 obf: bootstrap.bvi._uwe
    readonly method_3453: () => number;

    // 855 obf: bootstrap.bvi._uwg
    readonly method_3454: () => void;

    // 855 obf: bootstrap.bvi._csu
    readonly method_2424: () => unknown;

    // 855 obf: bootstrap.bvi._uwh
    readonly method_3457: () => boolean;

    // 855 obf: bootstrap.bvi._uwi
    readonly method_3458: () => unknown;

    // 855 obf: bootstrap.bvi._uwk
    readonly method_3459: () => unknown;

    // 855 obf: bootstrap.bvi._uwm
    readonly method_3508: (arg0?: string) => number;

    // 855 obf: bootstrap.bvi._uwn
    readonly method_3498: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 855 obf: bootstrap.bvi._uwo
    readonly method_3499: (arg0: number) => void;

    // 855 obf: bootstrap.bvi._uwq
    readonly method_3482: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 855 obf: bootstrap.bvi.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1626 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_3577: number; field_2734: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_3500 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_3506 = () => {
            return var2;
        };
        this.method_3507 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_2734: var1[var1_2].getDisplayName(),
                        field_3577: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_2734.localeCompare(arg1.field_2734);
                });
            }
            return var3[arg0].field_3577;
        };
        this.method_3453 = () => {
            return var4;
        };
        this.method_3454 = () => {
            var4++;
        };
        this.method_2424 = () => {
            return var5;
        };
        this.method_3457 = () => {
            return var6;
        };
        this.method_3458 = () => {
            return var7;
        };
        this.method_3459 = () => {
            return var8;
        };
        this.method_3508 = (arg0?: string) => {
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
        this.method_3498 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_3499 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_3482 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_7933 = (arg0: Packet): void => {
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
            arg0.method_651();
            const var4_2 = arg0.method_651();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_661();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_145();
            var7 = arg0.method_145();
            var2 = arg0.method_142();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_661();
                const var7_2 = arg0.method_145();
                const var8_2 = arg0.method_142();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_7933(arg0);
    }
}
