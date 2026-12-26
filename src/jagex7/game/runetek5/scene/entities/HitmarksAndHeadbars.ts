import type { class_9 } from '../../../../unidentified/class_9';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_7 } from '../../../../unidentified/class_7';
import { class_98 } from '../../../../unidentified/class_98';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 789 obf: bootstrap.beu
export class HitmarksAndHeadbars {
    // 789 obf: bootstrap.beu._hk
    field_1481: {
        field_1482: { getGraphicsDefaults: () => { method_1491: () => number }; method_1492: () => number };
        field_1523: { method_1493: (arg0: number, arg1: number) => { method_1494: () => number; method_1489: () => number } };
    };
    // 789 obf: bootstrap.beu._kot
    private readonly field_1524: class_7[];
    // 789 obf: bootstrap.beu._kov
    private nextHitmarkIndex: number;
    // 789 obf: bootstrap.beu._kow
    private readonly field_1525: (LinkedList | undefined)[];

    // 789 obf: bootstrap.beu.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bxb
        field_1482: { getGraphicsDefaults: () => { method_1491: () => number }; method_1492: () => number };
        // 789 obf: bootstrap._ih
        field_1523: { method_1493: (arg0: number, arg1: number) => { method_1494: () => number; method_1489: () => number } };
    });
    // 789 obf: bootstrap.beu.<init>
    constructor(arg0?: {
        // 789 obf: bootstrap._bxb
        field_1482: { getGraphicsDefaults: () => { method_1491: () => number }; method_1492: () => number };
        // 789 obf: bootstrap._ih
        field_1523: { method_1493: (arg0: number, arg1: number) => { method_1494: () => number; method_1489: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('845 ');
        }
        this.field_1481 = arg0;
        this.field_1524 = new Array(this.field_1481.field_1482.getGraphicsDefaults().method_1491());
        this.nextHitmarkIndex = 0;
        this.field_1525 = new Array<LinkedList | undefined>(
            (
                this.field_1481.field_1482.getGraphicsDefaults() as { method_1491: () => number } & { method_1495: () => number }
            ).method_1495()
        );
    }

    // 789 obf: bootstrap.beu._kox
    method_1496(): class_7[] {
        return this.field_1524;
    }

    // 789 obf: bootstrap.beu._koy
    method_1497(): (LinkedList | undefined)[] {
        this.method_1498();
        return this.field_1525;
    }

    // 789 obf: bootstrap.beu._koz
    method_1499(): boolean {
        return this.field_1525[0] !== undefined;
    }

    // 789 obf: bootstrap.beu._kpa
    method_1500(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_1481.field_1482.getGraphicsDefaults().method_1491();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_1524[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_1524[var4].method_1483() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_1510;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_510.field_480, arg0);
            if (var8 !== null) {
                var5 = var8.method_1494();
                var7 = var8.method_1489();
            } else {
                var5 = HitmarkConstants.field_1510;
                var7 = HitmarkConstants.field_1514;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_1510) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_1511) {
                var9 = this.field_1524[0].method_1483();
            } else if (var5 === HitmarkConstants.field_1512) {
                var9 = this.field_1524[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_1511) {
                    if (this.field_1524[var10].method_1483() < var9) {
                        var6 = var10;
                        var9 = this.field_1524[var10].method_1483();
                    }
                } else if (var5 === HitmarkConstants.field_1512) {
                    if (this.field_1524[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_1524[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_1512 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_1524[var12] || this.field_1524[var12].method_1483() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_1524[var6] = new class_7({
            id: arg0,
            param: arg1,
            field_1518: arg4 + var7 + arg5,
            field_1519: arg2,
            field_1520: arg3
        });
    }

    // 789 obf: bootstrap.beu._kpj
    method_1501(
        arg0: {
            // 789 obf: bootstrap._jrc
            field_1318: number;

            // 789 obf: bootstrap._kde
            field_1521: number;

            // 789 obf: bootstrap._kdg
            field_1522: number;

            // 789 obf: bootstrap.duration
            duration: number;

            // 789 obf: bootstrap.type
            type?: class_9;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.method_150(); var4 !== null; var4 = arg1!.method_151()) {
            var3++;
            if ((var4 as typeof var4 & { method_1486: () => unknown }).method_1486() === arg0.field_1318) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 789 obf: bootstrap._jrc
                            field_1318: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_1486: () => unknown }).method_1486() as number) <= arg0.field_1318) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_1481.field_1482.getGraphicsDefaults() as { method_1491: () => number } & { method_1502: () => number }).method_1502()) {
                (arg1!.method_579 as (arg0: unknown) => void)(new class_98(arg0));
            }
        } else {
            (arg1!.method_581 as (arg0: unknown, arg1: typeof var2) => void)(new class_98(arg0), var2);
            if (arg1!.method_527() > (this.field_1481.field_1482.getGraphicsDefaults() as { method_1491: () => number } & { method_1502: () => number }).method_1502()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.method_150());
            }
        }
    }

    // 789 obf: bootstrap.beu._kpk
    method_1503(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_1525.length - 1; var1++) {
            this.field_1525[var1] = this.field_1525[var1 + 1];
        }
        this.field_1525[this.field_1525.length - 1] = undefined;
    }

    // 789 obf: bootstrap.beu._kpm
    method_1504(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_1525.length; var1++) {
            if (this.field_1525[var1] !== undefined && (this.field_1525[var1]!.method_150() as { method_1072: () => { getID: () => unknown } }).method_1072().getID() === arg0) {
                this.method_1503(var1);
                return;
            }
        }
    }

    // 789 obf: bootstrap.beu._kpo
    method_1505(arg0: {
        // 789 obf: bootstrap.id
        id: number;
        // 789 obf: bootstrap.type
        type?: class_9;
        // 789 obf: bootstrap._jrc
        field_1318: number;

        // 789 obf: bootstrap._kde
        field_1521: number;

        // 789 obf: bootstrap._kdg
        field_1522: number;

        // 789 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_1481.field_1523.method_1493(Js5ConfigGroup_.field_532.field_480, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_1223: () => unknown; method_1490: () => unknown } | { method_1494: () => unknown; method_1489: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_1223: () => unknown }).method_1223();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_1525.length; var6++) {
            if (this.field_1525[var6] === undefined) {
                break;
            }
            const existing = (this.field_1525[var6]!.method_150() as { method_1072: () => class_9 }).method_1072();
            if (existing.getID() === arg0.id) {
                this.method_1501(arg0, this.field_1525[var6]);
                return;
            }
            var5++;
            if (existing.method_1490() <= ((var1 as typeof var1 & { method_1490: () => unknown }).method_1490() as number)) {
                var2 = var6;
            }
            if (existing.method_1223() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_1223();
            }
        }
        if (var3 < 0 && var5 >= (this.field_1481.field_1482.getGraphicsDefaults() as { method_1491: () => number } & { method_1495: () => number }).method_1495()) {
            return;
        }
        if (var5 === (this.field_1481.field_1482.getGraphicsDefaults() as { method_1491: () => number } & { method_1495: () => number }).method_1495()) {
            this.method_1503(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_1525.length - 2; var7 > var2; var7--) {
            this.field_1525[var7 + 1] = this.field_1525[var7];
        }
        this.field_1525[var2 + 1] = new LinkedList();
        (this.field_1525[var2 + 1]!.method_579 as (arg0: unknown) => void)(new class_98(arg0));
    }

    // 789 obf: bootstrap.beu._kpp
    method_1498(): void {
        const var1 = this.field_1481.field_1482.method_1492();
        for (let var2 = this.field_1525.length - 1; var2 >= 0; var2--) {
            if (this.field_1525[var2] === undefined) {
                continue;
            }
            let var3 = this.field_1525[var2]!.method_150();
            for (let var4 = this.field_1525[var2]!.method_151(); var4 !== null; var4 = this.field_1525[var2]!.method_151()) {
                if (((var4 as typeof var4 & { method_1486: () => unknown }).method_1486() as number) <= var1) {
                    (this.field_1525[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_1486: () => unknown }).method_1486() as number) + ((var3 as { method_1489: () => unknown }).method_1489() as number) + ((var3 as { method_1072: () => { method_1506: () => unknown } }).method_1072().method_1506() as number) <= var1) {
                (this.field_1525[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_1525[var2]!.method_527() === 0) {
                this.method_1503(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
