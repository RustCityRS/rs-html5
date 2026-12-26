import type { class_168 } from '../../../../unidentified/class_168';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_118 } from '../../../../unidentified/class_118';
import { class_169 } from '../../../../unidentified/class_169';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 783 obf: bootstrap.ra
export class HitmarksAndHeadbars {
    // 783 obf: bootstrap.ra._hk
    field_2814: {
        field_1693: { getGraphicsDefaults: () => { method_2316: () => number }; method_1746: () => number };
        field_2052: { method_2019: (arg0: number, arg1: number) => { method_1937: () => number; method_1933: () => number } };
    };
    // 783 obf: bootstrap.ra._kks
    private readonly field_2825: class_169[];
    // 783 obf: bootstrap.ra._kku
    private nextHitmarkIndex: number;
    // 783 obf: bootstrap.ra._kkw
    private readonly field_2826: (LinkedList | undefined)[];

    // 783 obf: bootstrap.ra.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bwm
        field_1693: { getGraphicsDefaults: () => { method_2316: () => number }; method_1746: () => number };
        // 783 obf: bootstrap._ie
        field_2052: { method_2019: (arg0: number, arg1: number) => { method_1937: () => number; method_1933: () => number } };
    });
    // 783 obf: bootstrap.ra.<init>
    constructor(arg0?: {
        // 783 obf: bootstrap._bwm
        field_1693: { getGraphicsDefaults: () => { method_2316: () => number }; method_1746: () => number };
        // 783 obf: bootstrap._ie
        field_2052: { method_2019: (arg0: number, arg1: number) => { method_1937: () => number; method_1933: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('1307 ');
        }
        this.field_2814 = arg0;
        this.field_2825 = new Array(this.field_2814.field_1693.getGraphicsDefaults().method_2316());
        this.nextHitmarkIndex = 0;
        this.field_2826 = new Array<LinkedList | undefined>(
            (
                this.field_2814.field_1693.getGraphicsDefaults() as { method_2316: () => number } & { method_2317: () => number }
            ).method_2317()
        );
    }

    // 783 obf: bootstrap.ra._kkx
    method_2291(): class_169[] {
        return this.field_2825;
    }

    // 783 obf: bootstrap.ra._kky
    method_2296(): (LinkedList | undefined)[] {
        this.method_2318();
        return this.field_2826;
    }

    // 783 obf: bootstrap.ra._kkz
    method_2295(): boolean {
        return this.field_2826[0] !== undefined;
    }

    // 783 obf: bootstrap.ra._kla
    method_2319(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_2814.field_1693.getGraphicsDefaults().method_2316();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_2825[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_2825[var4].method_2292() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_2057;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1146.field_634, arg0);
            if (var8 !== null) {
                var5 = var8.method_1937();
                var7 = var8.method_1933();
            } else {
                var5 = HitmarkConstants.field_2057;
                var7 = HitmarkConstants.field_2061;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_2057) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_2058) {
                var9 = this.field_2825[0].method_2292();
            } else if (var5 === HitmarkConstants.field_2059) {
                var9 = this.field_2825[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_2058) {
                    if (this.field_2825[var10].method_2292() < var9) {
                        var6 = var10;
                        var9 = this.field_2825[var10].method_2292();
                    }
                } else if (var5 === HitmarkConstants.field_2059) {
                    if (this.field_2825[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_2825[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_2059 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_2825[var12] || this.field_2825[var12].method_2292() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_2825[var6] = new class_169({
            id: arg0,
            param: arg1,
            field_2822: arg4 + var7 + arg5,
            field_2823: arg2,
            field_2824: arg3
        });
    }

    // 783 obf: bootstrap.ra._kll
    method_2320(
        arg0: {
            // 783 obf: bootstrap._joj
            field_1439: number;

            // 783 obf: bootstrap._jzy
            field_2816: number;

            // 783 obf: bootstrap._jzz
            field_2817: number;

            // 783 obf: bootstrap.duration
            duration: number;

            // 783 obf: bootstrap.type
            type?: class_168;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.method_386(); var4 !== null; var4 = arg1!.method_387()) {
            var3++;
            if ((var4 as typeof var4 & { method_2301: () => unknown }).method_2301() === arg0.field_1439) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 783 obf: bootstrap._joj
                            field_1439: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_2301: () => unknown }).method_2301() as number) <= arg0.field_1439) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_2814.field_1693.getGraphicsDefaults() as { method_2316: () => number } & { method_2321: () => number }).method_2321()) {
                (arg1!.method_425 as (arg0: unknown) => void)(new class_118(arg0));
            }
        } else {
            (arg1!.method_427 as (arg0: unknown, arg1: typeof var2) => void)(new class_118(arg0), var2);
            if (arg1!.method_429() > (this.field_2814.field_1693.getGraphicsDefaults() as { method_2316: () => number } & { method_2321: () => number }).method_2321()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.method_386());
            }
        }
    }

    // 783 obf: bootstrap.ra._klm
    method_2322(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_2826.length - 1; var1++) {
            this.field_2826[var1] = this.field_2826[var1 + 1];
        }
        this.field_2826[this.field_2826.length - 1] = undefined;
    }

    // 783 obf: bootstrap.ra._kln
    method_2323(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_2826.length; var1++) {
            if (this.field_2826[var1] !== undefined && (this.field_2826[var1]!.method_386() as { method_199: () => { getID: () => unknown } }).method_199().getID() === arg0) {
                this.method_2322(var1);
                return;
            }
        }
    }

    // 783 obf: bootstrap.ra._klp
    method_2324(arg0: {
        // 783 obf: bootstrap.id
        id: number;
        // 783 obf: bootstrap.type
        type?: class_168;
        // 783 obf: bootstrap._joj
        field_1439: number;

        // 783 obf: bootstrap._jzy
        field_2816: number;

        // 783 obf: bootstrap._jzz
        field_2817: number;

        // 783 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_2814.field_2052.method_2019(Js5ConfigGroup_.field_1168.field_634, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_1353: () => unknown; method_2315: () => unknown } | { method_1937: () => unknown; method_1933: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_1353: () => unknown }).method_1353();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_2826.length; var6++) {
            if (this.field_2826[var6] === undefined) {
                break;
            }
            const existing = (this.field_2826[var6]!.method_386() as { method_199: () => class_168 }).method_199();
            if (existing.getID() === arg0.id) {
                this.method_2320(arg0, this.field_2826[var6]);
                return;
            }
            var5++;
            if (existing.method_2315() <= ((var1 as typeof var1 & { method_2315: () => unknown }).method_2315() as number)) {
                var2 = var6;
            }
            if (existing.method_1353() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_1353();
            }
        }
        if (var3 < 0 && var5 >= (this.field_2814.field_1693.getGraphicsDefaults() as { method_2316: () => number } & { method_2317: () => number }).method_2317()) {
            return;
        }
        if (var5 === (this.field_2814.field_1693.getGraphicsDefaults() as { method_2316: () => number } & { method_2317: () => number }).method_2317()) {
            this.method_2322(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_2826.length - 2; var7 > var2; var7--) {
            this.field_2826[var7 + 1] = this.field_2826[var7];
        }
        this.field_2826[var2 + 1] = new LinkedList();
        (this.field_2826[var2 + 1]!.method_425 as (arg0: unknown) => void)(new class_118(arg0));
    }

    // 783 obf: bootstrap.ra._klq
    method_2318(): void {
        const var1 = this.field_2814.field_1693.method_1746();
        for (let var2 = this.field_2826.length - 1; var2 >= 0; var2--) {
            if (this.field_2826[var2] === undefined) {
                continue;
            }
            let var3 = this.field_2826[var2]!.method_386();
            for (let var4 = this.field_2826[var2]!.method_387(); var4 !== null; var4 = this.field_2826[var2]!.method_387()) {
                if (((var4 as typeof var4 & { method_2301: () => unknown }).method_2301() as number) <= var1) {
                    (this.field_2826[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_2301: () => unknown }).method_2301() as number) + ((var3 as { method_1933: () => unknown }).method_1933() as number) + ((var3 as { method_199: () => { method_2305: () => unknown } }).method_199().method_2305() as number) <= var1) {
                (this.field_2826[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_2826[var2]!.method_429() === 0) {
                this.method_2322(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
