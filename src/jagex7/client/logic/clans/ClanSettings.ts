import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { class_75 } from '../../../unidentified/class_75';

// 789 obf: bootstrap.tn
export interface ClanSettings {
    // 789 obf: bootstrap.tn._uns
    field_2737: number;
    // 789 obf: bootstrap.tn._unt
    field_2738: number;
    // 789 obf: bootstrap.tn._unu
    field_2739: number;
    // 789 obf: bootstrap.tn._unw
    field_2740: number;
    // 789 obf: bootstrap.tn._unx
    field_2741: number;
    // 789 obf: bootstrap.tn._uny
    field_2742: number;
    // 789 obf: bootstrap.tn._unz
    field_2743: number;
    // 789 obf: bootstrap.tn._uoa
    field_2744: number;
    // 789 obf: bootstrap.tn._uoc
    field_2745: number;
    // 789 obf: bootstrap.tn._uod
    field_2746: number;
    // 789 obf: bootstrap.tn._uoe
    field_2747: number;
    // 789 obf: bootstrap.tn._uof
    field_2748: number;

    // 789 obf: bootstrap.tn._tuq
    method_2321: () => number;

    // 789 obf: bootstrap.tn._tur
    method_2322: () => void;

    // 789 obf: bootstrap.tn._csm
    method_2328: () => unknown;

    // 789 obf: bootstrap.tn._uog
    method_2333: () => number;

    // 789 obf: bootstrap.tn._uoh
    method_2334: () => number;

    // 789 obf: bootstrap.tn._tut
    method_2329: () => boolean;

    // 789 obf: bootstrap.tn._tuv
    method_2330: () => unknown;

    // 789 obf: bootstrap.tn._tuw
    method_2331: () => unknown;

    // 789 obf: bootstrap.tn._uoi
    method_2335: () => unknown;

    // 789 obf: bootstrap.tn._uoj
    method_2336: () => unknown;

    // 789 obf: bootstrap.tn._uol
    method_2337: () => number;

    // 789 obf: bootstrap.tn._uom
    method_2338: (arg0: number) => string | undefined;

    // 789 obf: bootstrap.tn._uoo
    method_2339: (arg0: number) => number;

    // 789 obf: bootstrap.tn._uop
    method_2340: (arg0: number) => number;

    // 789 obf: bootstrap.tn._uor
    method_2341: (arg0: number, arg1: number, arg2: number) => number;

    // 789 obf: bootstrap.tn._uos
    method_2342: (arg0: number) => number;

    // 789 obf: bootstrap.tn._uou
    method_2343: (arg0: number) => boolean;

    // 789 obf: bootstrap.tn._uow
    method_2344: () => number;

    // 789 obf: bootstrap.tn._uox
    method_2345: () => number;

    // 789 obf: bootstrap.tn._uoz
    method_2346: () => number;

    // 789 obf: bootstrap.tn._upa
    method_2347: (arg0: number) => string | undefined;

    // 789 obf: bootstrap.tn._upb
    method_2348: (arg0?: string) => number;

    // 789 obf: bootstrap.tn._upd
    method_2349: (arg0: string, arg1: number) => void;

    // 789 obf: bootstrap.tn._upf
    method_2350: (arg0: number) => void;

    // 789 obf: bootstrap.tn._uph
    method_2351: (arg0?: string) => void;

    // 789 obf: bootstrap.tn._upi
    method_2352: (arg0: number) => void;

    // 789 obf: bootstrap.tn._upk
    method_2353: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.tn._upl
    method_2354: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap.tn._upm
    method_2355: (arg0: number, arg1: boolean) => void;

    // 789 obf: bootstrap.tn._upn
    method_2356: (arg0: unknown, arg1: number) => void;

    // 789 obf: bootstrap.tn._tvb
    method_2317: (arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 789 obf: bootstrap.tn._upp
    method_2357: (arg0: number, arg1: number) => void;

    // 789 obf: bootstrap.tn._upq
    method_2358: (arg0: number, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap.tn._lff
    method_1643: (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;

        // 789 obf: bootstrap._itm
        method_1641: () => number;
    }) => number | Int64Parts;

    // 789 obf: bootstrap.tn._lfm
    method_1647: (arg0: {
        // 789 obf: bootstrap._hf
        method_1639: (arg0: number | Int64Parts) => number;

        // 789 obf: bootstrap._gz
        method_1640: () => { getID: () => number; method_1641: () => number };
    }) => unknown;
}

// 789 obf: bootstrap.tn.c
const field_5590 = 500;
// 789 obf: bootstrap.tn.a
const field_5591 = 100;
// 789 obf: bootstrap.tn.b
const field_5592 = 6;

// 789 obf: bootstrap.tn
export const ClanSettings = (arg0?: Packet) => {
    let method_7713: () => void;

    let var3 = 0;

    let var4: unknown = undefined;

    let var5 = 0;

    let var6 = 0;

    let var7: boolean;

    let var8: unknown;

    let var9: unknown;

    let var10: unknown;

    let var11: unknown;

    let var12 = 0;

    let var13: (string | undefined)[] = [];

    let var14: number[] = [];

    let var15: { field_2736: number; field_1709: string | undefined }[] | undefined = undefined;

    let var16: number[] = [];

    let var17: number[] = [];

    let var18: boolean[] = [];

    let var19 = -1;

    let var20 = -1;

    let var21 = 0;

    let var22: (string | undefined)[] = [];

    let var23: (number | Int64Parts)[] = [];

    const var2 = {
        field_2737: 127,
        field_2738: 126,
        field_2739: 125,
        field_2740: 100,
        field_2741: 6,
        field_2742: 5,
        field_2743: 4,
        field_2744: 3,
        field_2745: 2,
        field_2746: 1,
        field_2747: 0,
        field_2748: -1,

        // 789 obf: bootstrap.tn._tuq
        method_2321(): number {
            return var3;
        },

        // 789 obf: bootstrap.tn._tur
        method_2322(): void {
            var3++;
        },

        method_2328: () => var4,

        method_2333(): number {
            return var5;
        },

        method_2334(): number {
            return var6;
        },

        method_2329: (): boolean => var7,

        method_2330: () => var8,

        method_2331: () => var9,

        method_2335: () => var10,

        method_2336: () => var11,

        method_2337: (): number => var12,

        method_2338: (arg0: number) => var13[arg0],

        method_2339: (arg0: number): number => var14[arg0],

        method_2340(arg0: number): number {
            if (var15 === undefined) {
                var15 = new Array<{ field_2736: number; field_1709: string | undefined }>(var12);
                for (let var1 = 0; var1 < var12; var1++) {
                    var15[var1] = {
                        field_1709: var13[var1],
                        field_2736: var1
                    };
                }
                (
                    var15.sort as ((
                        arg0: (
                            arg0: {
                                // 789 obf: bootstrap._bdm
                                field_1709: { localeCompare: (arg0: unknown) => unknown };
                            },
                            arg1: {
                                // 789 obf: bootstrap._bdm
                                field_1709: unknown;
                            }
                        ) => unknown
                    ) => { field_2736: number; field_1709: string | undefined }[]) &
                        typeof var15.sort
                )((arg0, arg1) => {
                    return arg0.field_1709.localeCompare(arg1.field_1709);
                });
            }
            return var15[arg0].field_2736;
        },

        method_2341(arg0: number, arg1: number, arg2: number): number {
            const var1 = arg2 === 31 ? -1 : (1 << (arg2 + 1)) - 1;
            return (var16[arg0] & var1) >>> arg1;
        },

        method_2342: (arg0: number): number => var17[arg0],

        method_2343: (arg0: number): boolean => var18[arg0],

        method_2344: (): number => var19,

        method_2345: (): number => var20,

        method_2346: (): number => var21,

        method_2347: (arg0: number) => var22[arg0],

        method_2348(arg0?: string): number {
            if (arg0 === undefined || arg0 === '') {
                return -1;
            }
            for (let var1 = 0; var1 < var12; var1++) {
                if (var13[var1] === arg0) {
                    return var1;
                }
            }
            return -1;
        },

        method_2349(arg0: string, arg1: number): void {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var13[var12] = arg0;
            if (var19 === -1) {
                var19 = var12;
                var14[var12] = class_75.field_2509;
            } else {
                var14[var12] = class_75.field_2725;
            }
            var16[var12] = 0;
            var17[var12] = arg1;
            var18[var12] = false;
            var12++;
            var15 = undefined;
        },

        method_2350(arg0: number): void {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var12--;
            var15 = undefined;
            var13.splice(arg0, 1);
            var14.splice(arg0, 1);
            var16.splice(arg0, 1);
            var17.splice(arg0, 1);
            var18.splice(arg0, 1);
            method_7713();
        },

        method_2351(arg0?: string): void {
            if (arg0 === undefined || arg0 === '') {
                throw new Error();
            }
            var22[var21] = arg0;
            var21++;
        },

        method_2352(arg0: number): void {
            if (arg0 < 0 || arg0 >= var21) {
                throw new Error();
            }
            var21--;
            var22.splice(arg0, 1);
        },

        method_2353(arg0: number, arg1: number): void {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var14[arg0] = arg1;
            method_7713();
        },

        method_2354(arg0: number, arg1: number, arg2: number, arg3: number) {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            const var1 = (1 << arg2) - 1;
            const var2 = arg3 === 31 ? 0xffffffff : (1 << (arg3 + 1)) - 1;
            const var3 = var2 ^ var1;
            arg1 <<= arg2;
            arg1 &= var3;
            let var4 = var16[arg0];
            if ((var4 & var3) === arg1) {
                return;
            }
            var4 &= ~var3;
            var16[arg0] = var4 | arg1;
        },

        method_2355(arg0: number, arg1: boolean): void {
            if (arg0 < 0 || arg0 >= var12) {
                throw new Error();
            }
            var18[arg0] = arg1;
        },

        method_2356(arg0: unknown, arg1: number): void {
            var4 = arg0;
            var6 = arg1;
        },

        method_2317(arg0: boolean, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void {
            var7 = arg0;
            var8 = arg1;
            var9 = arg2;
            var10 = arg3;
            var11 = arg4;
        },

        method_2357(arg0: number, arg1: number): void {
            var23[arg0] = arg1;
        },

        method_2358(arg0: number, arg1: number, arg2: number, arg3: number): void {
            const var1 = (1 << arg2) - 1;
            const var2 = arg3 === 31 ? 0xffffffff : (1 << (arg3 + 1)) - 1;
            const var3 = var2 ^ var1;
            arg1 <<= arg2;
            arg1 &= var3;
            let var4 = var23[arg0];
            if (var4 === undefined) {
                var4 = 0;
            }
            (var4 as number) &= ~var3;
            var23[arg0] = (var4 as number) | arg1;
        }
    } as ClanSettings;

    method_7713 = () => {
        if (var12 === 0) {
            var19 = -1;
            var20 = -1;
            return;
        }
        var19 = -1;
        var20 = -1;
        let var1 = 0;
        let var2 = var14[0];
        for (let var3 = 1; var3 < var12; var3++) {
            if (var14[var3] > var2) {
                if (var2 === class_75.field_2717) {
                    var20 = var1;
                }
                var1 = var3;
                var2 = var14[var3];
            } else if (var20 === -1 && var14[var3] === class_75.field_2717) {
                var20 = var3;
            }
        }
        var19 = var1;
        if (var19 !== -1) {
            var14[var19] = class_75.field_2509;
        }
    };

    const method_7714 = (arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._ivt
        g4: () => number;

        // 789 obf: bootstrap._ivq
        method_46: () => number;

        // 789 obf: bootstrap._iwq
        method_305: () => unknown;

        // 789 obf: bootstrap._ivp
        method_48: () => number;

        // 789 obf: bootstrap._ivy
        method_295: () => Int64Parts;
    }): void => {
        let var1_2: number | Int64Parts | undefined;

        const var2 = arg0.g1();
        if (var2 < 1 || var2 > field_5592) {
            {
                throw new Error();
            }
        }
        const var3_2 = arg0.g1();
        if ((var3_2 & 1) !== 0) {
            {
                throw new Error();
            }
        }
        if ((var3_2 & 2) === 0) {
            {
                throw new Error();
            }
        }
        var3 = arg0.g4();
        var5 = arg0.g4();
        if (var2 <= 3 && var5 !== 0) {
            var5 += 16912800;
        }
        var12 = arg0.method_46();
        var21 = arg0.g1();
        var4 = arg0.method_305();
        if (var2 >= 4) {
            var6 = arg0.g4();
        } else {
            var6 = 0;
        }
        var7 = arg0.g1() === 1;
        var8 = arg0.method_48();
        var9 = arg0.method_48();
        var10 = arg0.method_48();
        var11 = arg0.method_48();
        if (var12 > 0) {
            var13 = new Array<string | undefined>(var12);
            var14 = new Array<number>(var12);
            var16 = new Array<number>(var12);
            var17 = new Array<number>(var12);
            var18 = new Array<boolean>(var12);
            for (let var4_2 = 0; var4_2 < var12; var4_2++) {
                var13[var4_2] = arg0.method_305() as string | undefined;
                if (var13[var4_2] === '') {
                    var13[var4_2] = undefined;
                }
                var14[var4_2] = arg0.method_48();
                if (var2 >= 2) {
                    var16[var4_2] = arg0.g4();
                } else {
                    var16[var4_2] = 0;
                }
                if (var2 >= 5) {
                    var17[var4_2] = arg0.method_46();
                } else {
                    var17[var4_2] = 0;
                }
                if (var2 >= 6) {
                    var18[var4_2] = arg0.g1() === 1;
                } else {
                    var18[var4_2] = false;
                }
            }
            method_7713();
        }
        if (var21 > 0) {
            var22 = new Array<string | undefined>(var21);
            for (let var5_2 = 0; var5_2 < var21; var5_2++) {
                var22[var5_2] = arg0.method_305() as string | undefined;
                if (var22[var5_2] === '') {
                    var22[var5_2] = undefined;
                }
            }
        }
        if (var2 >= 3) {
            let var6_2 = arg0.method_46();
            if (var6_2 > 0) {
                var23 = [];
                while (var6_2-- > 0) {
                    const var7_2 = arg0.g4();
                    const var8_2 = var7_2 & 0x3fffffff;
                    const var9_2 = var7_2 >>> 30;

                    if (var9_2 === 0) {
                        var1_2 = arg0.g4();
                    } else if (var9_2 === 1) {
                        var1_2 = arg0.method_295();
                    } else if (var9_2 === 2) {
                        var1_2 = arg0.method_305() as number | Int64Parts;
                    }

                    var23[var8_2] = var1_2!;
                }
            }
        }
    };
    if (arg0 !== undefined) {
        method_7714(arg0);
    } else {
        throw new Error('1277 ');
    }
    const method_7715 = (arg0: {
        // 789 obf: bootstrap._ber
        getID: () => number;

        // 789 obf: bootstrap._itm
        method_1641: () => number;
    }) => {
        if (var23[arg0.getID()] === undefined) {
            return arg0.method_1641();
        }
        return var23[arg0.getID()];
    };
    var2.method_1643 = method_7715;
    const method_7716 = (arg0: {
        // 789 obf: bootstrap._hf
        method_1639: (arg0: number | Int64Parts) => number;

        // 789 obf: bootstrap._gz
        method_1640: () => { getID: () => number; method_1641: () => number };
    }) => arg0.method_1639(method_7715(arg0.method_1640()));
    var2.method_1647 = method_7716;
    return var2;
};
