import type { HeadbarType } from '../../config/headbartype/HeadbarType';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_62 } from '../../../../unidentified/class_62';
import { class_28 } from '../../../../unidentified/class_28';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 822 obf: bootstrap.bjy
export class HitmarksAndHeadbars {
    // 822 obf: bootstrap.bjy._hn
    field_1611: {
        field_1612: { getGraphicsDefaults: () => { method_1680: () => number }; method_1681: () => number };
        field_1488: { method_1505: (arg0: number, arg1: number) => { method_1682: () => number; method_1621: () => number } };
    };
    // 822 obf: bootstrap.bjy._kst
    private readonly field_1642: class_28[];
    // 822 obf: bootstrap.bjy._ksv
    private nextHitmarkIndex: number;
    // 822 obf: bootstrap.bjy._ksx
    private readonly field_1643: (LinkedList | undefined)[];

    // 822 obf: bootstrap.bjy.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bwx
        field_1612: { getGraphicsDefaults: () => { method_1680: () => number }; method_1681: () => number };
        // 822 obf: bootstrap._ir
        field_1488: { method_1505: (arg0: number, arg1: number) => { method_1682: () => number; method_1621: () => number } };
    });
    // 822 obf: bootstrap.bjy.<init>
    constructor(arg0?: {
        // 822 obf: bootstrap._bwx
        field_1612: { getGraphicsDefaults: () => { method_1680: () => number }; method_1681: () => number };
        // 822 obf: bootstrap._ir
        field_1488: { method_1505: (arg0: number, arg1: number) => { method_1682: () => number; method_1621: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('1153 ');
        }
        this.field_1611 = arg0;
        this.field_1642 = new Array(this.field_1611.field_1612.getGraphicsDefaults().method_1680());
        this.nextHitmarkIndex = 0;
        this.field_1643 = new Array<LinkedList | undefined>(
            (
                this.field_1611.field_1612.getGraphicsDefaults() as { method_1680: () => number } & { method_1683: () => number }
            ).method_1683()
        );
    }

    // 822 obf: bootstrap.bjy._ksz
    method_1684(): class_28[] {
        return this.field_1642;
    }

    // 822 obf: bootstrap.bjy._kta
    method_1685(): (LinkedList | undefined)[] {
        this.method_1686();
        return this.field_1643;
    }

    // 822 obf: bootstrap.bjy._ktc
    method_1687(): boolean {
        return this.field_1643[0] !== undefined;
    }

    // 822 obf: bootstrap.bjy._ktd
    method_1688(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_1611.field_1612.getGraphicsDefaults().method_1680();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_1642[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_1642[var4].method_1676() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_1628;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_644.field_614, arg0);
            if (var8 !== null) {
                var5 = var8.method_1682();
                var7 = var8.method_1621();
            } else {
                var5 = HitmarkConstants.field_1628;
                var7 = HitmarkConstants.field_1632;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_1628) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_1629) {
                var9 = this.field_1642[0].method_1676();
            } else if (var5 === HitmarkConstants.field_1630) {
                var9 = this.field_1642[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_1629) {
                    if (this.field_1642[var10].method_1676() < var9) {
                        var6 = var10;
                        var9 = this.field_1642[var10].method_1676();
                    }
                } else if (var5 === HitmarkConstants.field_1630) {
                    if (this.field_1642[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_1642[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_1630 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_1642[var12] || this.field_1642[var12].method_1676() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_1642[var6] = new class_28({
            id: arg0,
            param: arg1,
            field_1639: arg4 + var7 + arg5,
            field_1640: arg2,
            field_1641: arg3
        });
    }

    // 822 obf: bootstrap.bjy._ktm
    method_1689(
        arg0: {
            // 822 obf: bootstrap._jvq
            field_1345: number;

            // 822 obf: bootstrap._khg
            field_1593: number;

            // 822 obf: bootstrap._khh
            field_1594: number;

            // 822 obf: bootstrap.duration
            duration: number;

            // 822 obf: bootstrap.type
            type?: HeadbarType;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.method_474(); var4 !== null; var4 = arg1!.method_475()) {
            var3++;
            if ((var4 as typeof var4 & { method_1618: () => unknown }).method_1618() === arg0.field_1345) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 822 obf: bootstrap._jvq
                            field_1345: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_1618: () => unknown }).method_1618() as number) <= arg0.field_1345) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_1611.field_1612.getGraphicsDefaults() as { method_1680: () => number } & { method_1690: () => number }).method_1690()) {
                (arg1!.method_477 as (arg0: unknown) => void)(new class_62(arg0));
            }
        } else {
            (arg1!.method_479 as (arg0: unknown, arg1: typeof var2) => void)(new class_62(arg0), var2);
            if (arg1!.method_481() > (this.field_1611.field_1612.getGraphicsDefaults() as { method_1680: () => number } & { method_1690: () => number }).method_1690()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.method_474());
            }
        }
    }

    // 822 obf: bootstrap.bjy._kto
    method_1691(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_1643.length - 1; var1++) {
            this.field_1643[var1] = this.field_1643[var1 + 1];
        }
        this.field_1643[this.field_1643.length - 1] = undefined;
    }

    // 822 obf: bootstrap.bjy._ktq
    method_1692(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_1643.length; var1++) {
            if (this.field_1643[var1] !== undefined && (this.field_1643[var1]!.method_474() as { method_24: () => { getID: () => unknown } }).method_24().getID() === arg0) {
                this.method_1691(var1);
                return;
            }
        }
    }

    // 822 obf: bootstrap.bjy._ktr
    method_1693(arg0: {
        // 822 obf: bootstrap.id
        id: number;
        // 822 obf: bootstrap.type
        type?: HeadbarType;
        // 822 obf: bootstrap._jvq
        field_1345: number;

        // 822 obf: bootstrap._khg
        field_1593: number;

        // 822 obf: bootstrap._khh
        field_1594: number;

        // 822 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_1611.field_1488.method_1505(Js5ConfigGroup_.field_666.field_614, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_1058: () => unknown; method_1679: () => unknown } | { method_1682: () => unknown; method_1621: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_1058: () => unknown }).method_1058();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_1643.length; var6++) {
            if (this.field_1643[var6] === undefined) {
                break;
            }
            const existing = (this.field_1643[var6]!.method_474() as { method_24: () => HeadbarType }).method_24();
            if (existing.getID() === arg0.id) {
                this.method_1689(arg0, this.field_1643[var6]);
                return;
            }
            var5++;
            if (existing.method_1679() <= ((var1 as typeof var1 & { method_1679: () => unknown }).method_1679() as number)) {
                var2 = var6;
            }
            if (existing.method_1058() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_1058();
            }
        }
        if (var3 < 0 && var5 >= (this.field_1611.field_1612.getGraphicsDefaults() as { method_1680: () => number } & { method_1683: () => number }).method_1683()) {
            return;
        }
        if (var5 === (this.field_1611.field_1612.getGraphicsDefaults() as { method_1680: () => number } & { method_1683: () => number }).method_1683()) {
            this.method_1691(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_1643.length - 2; var7 > var2; var7--) {
            this.field_1643[var7 + 1] = this.field_1643[var7];
        }
        this.field_1643[var2 + 1] = new LinkedList();
        (this.field_1643[var2 + 1]!.method_477 as (arg0: unknown) => void)(new class_62(arg0));
    }

    // 822 obf: bootstrap.bjy._ktt
    method_1686(): void {
        const var1 = this.field_1611.field_1612.method_1681();
        for (let var2 = this.field_1643.length - 1; var2 >= 0; var2--) {
            if (this.field_1643[var2] === undefined) {
                continue;
            }
            let var3 = this.field_1643[var2]!.method_474();
            for (let var4 = this.field_1643[var2]!.method_475(); var4 !== null; var4 = this.field_1643[var2]!.method_475()) {
                if (((var4 as typeof var4 & { method_1618: () => unknown }).method_1618() as number) <= var1) {
                    (this.field_1643[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_1618: () => unknown }).method_1618() as number) + ((var3 as { method_1621: () => unknown }).method_1621() as number) + ((var3 as { method_24: () => { method_1694: () => unknown } }).method_24().method_1694() as number) <= var1) {
                (this.field_1643[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_1643[var2]!.method_481() === 0) {
                this.method_1691(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
