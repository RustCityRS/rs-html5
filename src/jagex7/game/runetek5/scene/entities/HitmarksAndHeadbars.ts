import type { class_117 } from '../../../../unidentified/class_117';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_106 } from '../../../../unidentified/class_106';
import { class_123 } from '../../../../unidentified/class_123';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 780 obf: bootstrap.zc
export class HitmarksAndHeadbars {
    // 780 obf: bootstrap.zc._hd
    field_1457: {
        field_1459: { getGraphicsDefaults: () => { method_2973: () => number }; method_1480: () => number };
        field_1427: { method_1446: (arg0: number, arg1: number) => { method_2141: () => number; method_2138: () => number } };
    };
    // 780 obf: bootstrap.zc._klh
    private readonly field_3308: class_106[];
    // 780 obf: bootstrap.zc._kli
    private nextHitmarkIndex: number;
    // 780 obf: bootstrap.zc._klk
    private readonly field_3309: (LinkedList | undefined)[];

    // 780 obf: bootstrap.zc.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bwp
        field_1459: { getGraphicsDefaults: () => { method_2973: () => number }; method_1480: () => number };
        // 780 obf: bootstrap._ib
        field_1427: { method_1446: (arg0: number, arg1: number) => { method_2141: () => number; method_2138: () => number } };
    });
    // 780 obf: bootstrap.zc.<init>
    constructor(arg0?: {
        // 780 obf: bootstrap._bwp
        field_1459: { getGraphicsDefaults: () => { method_2973: () => number }; method_1480: () => number };
        // 780 obf: bootstrap._ib
        field_1427: { method_1446: (arg0: number, arg1: number) => { method_2141: () => number; method_2138: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('1030 ');
        }
        this.field_1457 = arg0;
        this.field_3308 = new Array(this.field_1457.field_1459.getGraphicsDefaults().method_2973());
        this.nextHitmarkIndex = 0;
        this.field_3309 = new Array<LinkedList | undefined>(
            (
                this.field_1457.field_1459.getGraphicsDefaults() as { method_2973: () => number } & { method_2974: () => number }
            ).method_2974()
        );
    }

    // 780 obf: bootstrap.zc._klm
    method_2975(): class_106[] {
        return this.field_3308;
    }

    // 780 obf: bootstrap.zc._klo
    method_2976(): (LinkedList | undefined)[] {
        this.method_2977();
        return this.field_3309;
    }

    // 780 obf: bootstrap.zc._klp
    method_2978(): boolean {
        return this.field_3309[0] !== undefined;
    }

    // 780 obf: bootstrap.zc._klq
    method_2979(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_1457.field_1459.getGraphicsDefaults().method_2973();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_3308[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_3308[var4].method_2964() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_2743;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_357.field_327, arg0);
            if (var8 !== null) {
                var5 = var8.method_2141();
                var7 = var8.method_2138();
            } else {
                var5 = HitmarkConstants.field_2743;
                var7 = HitmarkConstants.field_2747;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_2743) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_2744) {
                var9 = this.field_3308[0].method_2964();
            } else if (var5 === HitmarkConstants.field_2745) {
                var9 = this.field_3308[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_2744) {
                    if (this.field_3308[var10].method_2964() < var9) {
                        var6 = var10;
                        var9 = this.field_3308[var10].method_2964();
                    }
                } else if (var5 === HitmarkConstants.field_2745) {
                    if (this.field_3308[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_3308[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_2745 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_3308[var12] || this.field_3308[var12].method_2964() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_3308[var6] = new class_106({
            id: arg0,
            param: arg1,
            field_3300: arg4 + var7 + arg5,
            field_3301: arg2,
            field_3302: arg3
        });
    }

    // 780 obf: bootstrap.zc._kmc
    method_2980(
        arg0: {
            // 780 obf: bootstrap._jzp
            field_3305: number;

            // 780 obf: bootstrap._jzq
            field_3306: number;

            // 780 obf: bootstrap._jzr
            field_3307: number;

            // 780 obf: bootstrap.duration
            duration: number;

            // 780 obf: bootstrap.type
            type?: class_117;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.method_382(); var4 !== null; var4 = arg1!.method_383()) {
            var3++;
            if ((var4 as typeof var4 & { method_2970: () => unknown }).method_2970() === arg0.field_3305) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 780 obf: bootstrap._jzp
                            field_3305: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_2970: () => unknown }).method_2970() as number) <= arg0.field_3305) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_1457.field_1459.getGraphicsDefaults() as { method_2973: () => number } & { method_2981: () => number }).method_2981()) {
                (arg1!.method_520 as (arg0: unknown) => void)(new class_123(arg0));
            }
        } else {
            (arg1!.method_522 as (arg0: unknown, arg1: typeof var2) => void)(new class_123(arg0), var2);
            if (arg1!.method_515() > (this.field_1457.field_1459.getGraphicsDefaults() as { method_2973: () => number } & { method_2981: () => number }).method_2981()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.method_382());
            }
        }
    }

    // 780 obf: bootstrap.zc._kme
    method_2982(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_3309.length - 1; var1++) {
            this.field_3309[var1] = this.field_3309[var1 + 1];
        }
        this.field_3309[this.field_3309.length - 1] = undefined;
    }

    // 780 obf: bootstrap.zc._kmg
    method_2983(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_3309.length; var1++) {
            if (this.field_3309[var1] !== undefined && (this.field_3309[var1]!.method_382() as { method_1099: () => { getID: () => unknown } }).method_1099().getID() === arg0) {
                this.method_2982(var1);
                return;
            }
        }
    }

    // 780 obf: bootstrap.zc._kmh
    method_2984(arg0: {
        // 780 obf: bootstrap.id
        id: number;
        // 780 obf: bootstrap.type
        type?: class_117;
        // 780 obf: bootstrap._jzp
        field_3305: number;

        // 780 obf: bootstrap._jzq
        field_3306: number;

        // 780 obf: bootstrap._jzr
        field_3307: number;

        // 780 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_1457.field_1427.method_1446(Js5ConfigGroup_.field_379.field_327, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_1142: () => unknown; method_2079: () => unknown } | { method_2141: () => unknown; method_2138: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_1142: () => unknown }).method_1142();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_3309.length; var6++) {
            if (this.field_3309[var6] === undefined) {
                break;
            }
            const existing = (this.field_3309[var6]!.method_382() as { method_1099: () => class_117 }).method_1099();
            if (existing.getID() === arg0.id) {
                this.method_2980(arg0, this.field_3309[var6]);
                return;
            }
            var5++;
            if (existing.method_2079() <= ((var1 as typeof var1 & { method_2079: () => unknown }).method_2079() as number)) {
                var2 = var6;
            }
            if (existing.method_1142() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_1142();
            }
        }
        if (var3 < 0 && var5 >= (this.field_1457.field_1459.getGraphicsDefaults() as { method_2973: () => number } & { method_2974: () => number }).method_2974()) {
            return;
        }
        if (var5 === (this.field_1457.field_1459.getGraphicsDefaults() as { method_2973: () => number } & { method_2974: () => number }).method_2974()) {
            this.method_2982(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_3309.length - 2; var7 > var2; var7--) {
            this.field_3309[var7 + 1] = this.field_3309[var7];
        }
        this.field_3309[var2 + 1] = new LinkedList();
        (this.field_3309[var2 + 1]!.method_520 as (arg0: unknown) => void)(new class_123(arg0));
    }

    // 780 obf: bootstrap.zc._kmi
    method_2977(): void {
        const var1 = this.field_1457.field_1459.method_1480();
        for (let var2 = this.field_3309.length - 1; var2 >= 0; var2--) {
            if (this.field_3309[var2] === undefined) {
                continue;
            }
            let var3 = this.field_3309[var2]!.method_382();
            for (let var4 = this.field_3309[var2]!.method_383(); var4 !== null; var4 = this.field_3309[var2]!.method_383()) {
                if (((var4 as typeof var4 & { method_2970: () => unknown }).method_2970() as number) <= var1) {
                    (this.field_3309[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_2970: () => unknown }).method_2970() as number) + ((var3 as { method_2138: () => unknown }).method_2138() as number) + ((var3 as { method_1099: () => { method_2082: () => unknown } }).method_1099().method_2082() as number) <= var1) {
                (this.field_3309[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_3309[var2]!.method_515() === 0) {
                this.method_2982(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
