import type { HeadbarType } from '../../config/headbartype/HeadbarType';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_23 } from '../../../../unidentified/class_23';
import { class_28 } from '../../../../unidentified/class_28';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 831 obf: bootstrap.de
export class HitmarksAndHeadbars {
    // 831 obf: bootstrap.de._hn
    field_2118: {
        field_2119: { getGraphicsDefaults: () => { method_1606: () => number }; method_1607: () => number };
        field_1946: { method_1483: (arg0: number, arg1: number) => { method_1608: () => number; method_1604: () => number } };
    };
    // 831 obf: bootstrap.de._kyu
    private readonly field_2147: class_23[];
    // 831 obf: bootstrap.de._kyw
    private nextHitmarkIndex: number;
    // 831 obf: bootstrap.de._kyx
    private readonly field_2148: (LinkedList | undefined)[];

    // 831 obf: bootstrap.de.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bxs
        field_2119: { getGraphicsDefaults: () => { method_1606: () => number }; method_1607: () => number };
        // 831 obf: bootstrap._il
        field_1946: { method_1483: (arg0: number, arg1: number) => { method_1608: () => number; method_1604: () => number } };
    });
    // 831 obf: bootstrap.de.<init>
    constructor(arg0?: {
        // 831 obf: bootstrap._bxs
        field_2119: { getGraphicsDefaults: () => { method_1606: () => number }; method_1607: () => number };
        // 831 obf: bootstrap._il
        field_1946: { method_1483: (arg0: number, arg1: number) => { method_1608: () => number; method_1604: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('416 ');
        }
        this.field_2118 = arg0;
        this.field_2147 = new Array(this.field_2118.field_2119.getGraphicsDefaults().method_1606());
        this.nextHitmarkIndex = 0;
        this.field_2148 = new Array<LinkedList | undefined>(
            (
                this.field_2118.field_2119.getGraphicsDefaults() as { method_1606: () => number } & { method_1609: () => number }
            ).method_1609()
        );
    }

    // 831 obf: bootstrap.de._kyz
    method_1610(): class_23[] {
        return this.field_2147;
    }

    // 831 obf: bootstrap.de._kzb
    method_1611(): (LinkedList | undefined)[] {
        this.method_1612();
        return this.field_2148;
    }

    // 831 obf: bootstrap.de._kzd
    method_1613(): boolean {
        return this.field_2148[0] !== undefined;
    }

    // 831 obf: bootstrap.de._kze
    method_1614(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_2118.field_2119.getGraphicsDefaults().method_1606();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_2147[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_2147[var4].method_1598() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_2137;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1297.field_1267, arg0);
            if (var8 !== null) {
                var5 = var8.method_1608();
                var7 = var8.method_1604();
            } else {
                var5 = HitmarkConstants.field_2137;
                var7 = HitmarkConstants.field_2141;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_2137) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_2138) {
                var9 = this.field_2147[0].method_1598();
            } else if (var5 === HitmarkConstants.field_2139) {
                var9 = this.field_2147[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_2138) {
                    if (this.field_2147[var10].method_1598() < var9) {
                        var6 = var10;
                        var9 = this.field_2147[var10].method_1598();
                    }
                } else if (var5 === HitmarkConstants.field_2139) {
                    if (this.field_2147[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_2147[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_2139 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_2147[var12] || this.field_2147[var12].method_1598() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_2147[var6] = new class_23({
            id: arg0,
            param: arg1,
            field_2134: arg4 + var7 + arg5,
            field_2135: arg2,
            field_2136: arg3
        });
    }

    // 831 obf: bootstrap.de._kzp
    method_1615(
        arg0: {
            // 831 obf: bootstrap._kbj
            field_1748: number;

            // 831 obf: bootstrap._knp
            field_2145: number;

            // 831 obf: bootstrap._knq
            field_2146: number;

            // 831 obf: bootstrap.duration
            duration: number;

            // 831 obf: bootstrap.type
            type?: HeadbarType;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.getFirst(); var4 !== null; var4 = arg1!.getNext()) {
            var3++;
            if ((var4 as typeof var4 & { method_1601: () => unknown }).method_1601() === arg0.field_1748) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 831 obf: bootstrap._kbj
                            field_1748: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_1601: () => unknown }).method_1601() as number) <= arg0.field_1748) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_2118.field_2119.getGraphicsDefaults() as { method_1606: () => number } & { method_1616: () => number }).method_1616()) {
                (arg1!.method_150 as (arg0: unknown) => void)(new class_28(arg0));
            }
        } else {
            (arg1!.method_152 as (arg0: unknown, arg1: typeof var2) => void)(new class_28(arg0), var2);
            if (arg1!.method_155() > (this.field_2118.field_2119.getGraphicsDefaults() as { method_1606: () => number } & { method_1616: () => number }).method_1616()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.getFirst());
            }
        }
    }

    // 831 obf: bootstrap.de._kzq
    method_1617(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_2148.length - 1; var1++) {
            this.field_2148[var1] = this.field_2148[var1 + 1];
        }
        this.field_2148[this.field_2148.length - 1] = undefined;
    }

    // 831 obf: bootstrap.de._kzr
    method_1618(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_2148.length; var1++) {
            if (this.field_2148[var1] !== undefined && (this.field_2148[var1]!.getFirst() as { method_1163: () => { getID: () => unknown } }).method_1163().getID() === arg0) {
                this.method_1617(var1);
                return;
            }
        }
    }

    // 831 obf: bootstrap.de._kzs
    method_1619(arg0: {
        // 831 obf: bootstrap.id
        id: number;
        // 831 obf: bootstrap.type
        type?: HeadbarType;
        // 831 obf: bootstrap._kbj
        field_1748: number;

        // 831 obf: bootstrap._knp
        field_2145: number;

        // 831 obf: bootstrap._knq
        field_2146: number;

        // 831 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_2118.field_1946.method_1483(Js5ConfigGroup_.field_1319.field_1267, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_1227: () => unknown; method_1605: () => unknown } | { method_1608: () => unknown; method_1604: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_1227: () => unknown }).method_1227();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_2148.length; var6++) {
            if (this.field_2148[var6] === undefined) {
                break;
            }
            const existing = (this.field_2148[var6]!.getFirst() as { method_1163: () => HeadbarType }).method_1163();
            if (existing.getID() === arg0.id) {
                this.method_1615(arg0, this.field_2148[var6]);
                return;
            }
            var5++;
            if (existing.method_1605() <= ((var1 as typeof var1 & { method_1605: () => unknown }).method_1605() as number)) {
                var2 = var6;
            }
            if (existing.method_1227() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_1227();
            }
        }
        if (var3 < 0 && var5 >= (this.field_2118.field_2119.getGraphicsDefaults() as { method_1606: () => number } & { method_1609: () => number }).method_1609()) {
            return;
        }
        if (var5 === (this.field_2118.field_2119.getGraphicsDefaults() as { method_1606: () => number } & { method_1609: () => number }).method_1609()) {
            this.method_1617(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_2148.length - 2; var7 > var2; var7--) {
            this.field_2148[var7 + 1] = this.field_2148[var7];
        }
        this.field_2148[var2 + 1] = new LinkedList();
        (this.field_2148[var2 + 1]!.method_150 as (arg0: unknown) => void)(new class_28(arg0));
    }

    // 831 obf: bootstrap.de._kzt
    method_1612(): void {
        const var1 = this.field_2118.field_2119.method_1607();
        for (let var2 = this.field_2148.length - 1; var2 >= 0; var2--) {
            if (this.field_2148[var2] === undefined) {
                continue;
            }
            let var3 = this.field_2148[var2]!.getFirst();
            for (let var4 = this.field_2148[var2]!.getNext(); var4 !== null; var4 = this.field_2148[var2]!.getNext()) {
                if (((var4 as typeof var4 & { method_1601: () => unknown }).method_1601() as number) <= var1) {
                    (this.field_2148[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_1601: () => unknown }).method_1601() as number) + ((var3 as { method_1604: () => unknown }).method_1604() as number) + ((var3 as { method_1163: () => { method_1620: () => unknown } }).method_1163().method_1620() as number) <= var1) {
                (this.field_2148[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_2148[var2]!.method_155() === 0) {
                this.method_1617(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
