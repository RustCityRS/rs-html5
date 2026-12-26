import type { Int64Parts } from '../../../bytepacking/Packet';
import type { Packet } from '../../../bytepacking/Packet';
import { ClanChannelUser } from './ClanChannelUser';

// 789 obf: bootstrap.bly.d
const field_5578 = 3;
// 789 obf: bootstrap.bly.e
const field_5579 = 1;
// 789 obf: bootstrap.bly.c
const field_5580 = 1;
// 789 obf: bootstrap.bly.i
const field_5581 = 2;
// 789 obf: bootstrap.bly.g
const field_5582 = 3;
// 789 obf: bootstrap.bly.k
const field_5583 = 4;
// 789 obf: bootstrap.bly.b
const field_5584 = 5;
// 789 obf: bootstrap.bly.f
const field_5585 = 6;
// 789 obf: bootstrap.bly.h
const field_5586 = 7;
// 789 obf: bootstrap.bly.m
const field_5587 = 8;
// 789 obf: bootstrap.bly.a
const field_5588 = 100;
// 789 obf: bootstrap.bly.j
const field_5589 = 36e5;

// 789 obf: bootstrap.bly
export class ClanChannel {
    // 789 obf: bootstrap.bly._tuk
    readonly method_2318: (arg0: number) => ClanChannelUser;

    // 789 obf: bootstrap.bly._hva
    readonly method_2326: () => number;

    // 789 obf: bootstrap.bly._tum
    readonly method_2327: (arg0: number) => number;

    // 789 obf: bootstrap.bly._tuq
    readonly method_2321: () => number;

    // 789 obf: bootstrap.bly._tur
    readonly method_2322: () => void;

    // 789 obf: bootstrap.bly._csm
    readonly method_2328: () => unknown;

    // 789 obf: bootstrap.bly._tut
    readonly method_2329: () => boolean;

    // 789 obf: bootstrap.bly._tuv
    readonly method_2330: () => unknown;

    // 789 obf: bootstrap.bly._tuw
    readonly method_2331: () => unknown;

    // 789 obf: bootstrap.bly._tux
    readonly method_2332: (arg0?: string) => number;

    // 789 obf: bootstrap.bly._tuy
    readonly method_2315: (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => void;

    // 789 obf: bootstrap.bly._tva
    readonly method_2316: (arg0: number) => void;

    // 789 obf: bootstrap.bly._tvb
    readonly method_2317: (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => void;

    // 789 obf: bootstrap.bly.<init>
    constructor(arg0: Packet) {
        if (arg0 === undefined) {
            throw new Error('1239 ');
        }
        let var1: ClanChannelUser[] = [];
        let var2 = 0;
        let var3: { field_2736: number; field_1709: string }[] | undefined = undefined;
        let var4: number;
        let var5: unknown;
        let var6 = false;
        let var7: unknown;
        let var8: unknown;
        this.method_2318 = (arg0: number) => {
            return var1[arg0];
        };
        this.method_2326 = () => {
            return var2;
        };
        this.method_2327 = (arg0: number) => {
            if (var3 === undefined) {
                var3 = new Array(var2);
                for (let var1_2 = 0; var1_2 < var2; var1_2++) {
                    var3[var1_2] = {
                        field_1709: var1[var1_2].getDisplayName(),
                        field_2736: var1_2
                    };
                }
                var3.sort((arg0, arg1) => {
                    return arg0.field_1709.localeCompare(arg1.field_1709);
                });
            }
            return var3[arg0].field_2736;
        };
        this.method_2321 = () => {
            return var4;
        };
        this.method_2322 = () => {
            var4++;
        };
        this.method_2328 = () => {
            return var5;
        };
        this.method_2329 = () => {
            return var6;
        };
        this.method_2330 = () => {
            return var7;
        };
        this.method_2331 = () => {
            return var8;
        };
        this.method_2332 = (arg0?: string) => {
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
        this.method_2315 = (arg0: string | undefined, arg1: unknown, arg2: number, arg3: Int64Parts) => {
            const var1_2 = new (
                ClanChannelUser as (new (arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: number, arg3_2: typeof arg3) => ClanChannelUser) &
                    typeof ClanChannelUser
            )(arg0, arg1, arg2, arg3);
            var1[var2++] = var1_2;
            var3 = undefined;
        };
        this.method_2316 = (arg0: number) => {
            var2--;
            var1.splice(arg0, 1);
            var3 = undefined;
        };
        this.method_2317 = (arg0: unknown, arg1: boolean, arg2: unknown, arg3: unknown) => {
            var5 = arg0;
            var6 = arg1;
            var7 = arg2;
            var8 = arg3;
        };
        const method_7700 = (arg0: Packet): void => {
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
            arg0.method_295();
            const var4_2 = arg0.method_295();
            var4 = var4_2.high * Math.pow(2, 32) + var4_2.low;
            var5 = arg0.method_305();
            var6 = arg0.g1() === 1;
            var8 = arg0.method_48();
            var7 = arg0.method_48();
            var2 = arg0.method_46();
            var1 = [];
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                const var6_2 = arg0.method_305();
                const var7_2 = arg0.method_48();
                const var8_2 = arg0.method_46();

                if (var3 >= 3) {
                    var1_2 = arg0.g1() === 1;
                } else {
                    var1_2 = false;
                }
                var1[var5_2] = new ClanChannelUser(var6_2, var7_2, var8_2, 0, var1_2);
            }
        };

        method_7700(arg0);
    }
}
