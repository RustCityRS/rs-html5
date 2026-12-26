import type { HeadbarType } from '../../config/headbartype/HeadbarType';
import type { HitmarkType } from '../../config/hitmarktype/HitmarkType';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';
import { Headbar } from './Headbar';
import { Hitmark } from './Hitmark';

// 858 obf: bootstrap.bba
export class HitmarksAndHeadbars {
    // 858 obf: bootstrap.bba._hf
    field_1686: {
        field_1434: { getGraphicsDefaults: () => { method_1827: () => number }; method_1634: () => number };
        configProvider: { getConfigType: (arg0: number, arg1: number) => HitmarkType };
    };
    // 858 obf: bootstrap.bba._kxi
    private readonly hitmarks: Hitmark[];
    // 858 obf: bootstrap.bba._kxk
    private nextHitmarkIndex: number;
    // 858 obf: bootstrap.bba._kxl
    private readonly field_1687: (LinkedList | undefined)[];

    // 858 obf: bootstrap.bba.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bxu
        field_1434: { getGraphicsDefaults: () => { method_1827: () => number }; method_1634: () => number };
        // 858 obf: bootstrap._ib
        configProvider: { getConfigType: (arg0: number, arg1: number) => HitmarkType };
    });
    // 858 obf: bootstrap.bba.<init>
    constructor(arg0?: {
        // 858 obf: bootstrap._bxu
        field_1434: { getGraphicsDefaults: () => { method_1827: () => number }; method_1634: () => number };
        // 858 obf: bootstrap._ib
        configProvider: { getConfigType: (arg0: number, arg1: number) => HitmarkType };
    }) {
        if (arg0 === undefined) {
            throw new Error('1281 ');
        }
        this.field_1686 = arg0;
        this.hitmarks = new Array(this.field_1686.field_1434.getGraphicsDefaults().method_1827());
        this.nextHitmarkIndex = 0;
        this.field_1687 = new Array<LinkedList | undefined>(
            (
                this.field_1686.field_1434.getGraphicsDefaults() as { method_1827: () => number } & { method_1828: () => number }
            ).method_1828()
        );
    }

    // 858 obf: bootstrap.bba._kxn
    method_1829(): Hitmark[] {
        return this.hitmarks;
    }

    // 858 obf: bootstrap.bba._kxo
    method_1830(): (LinkedList | undefined)[] {
        this.updateHeadbarQueues();
        return this.field_1687;
    }

    // 858 obf: bootstrap.bba._kxp
    method_1831(): boolean {
        return this.field_1687[0] !== undefined;
    }

    // 858 obf: bootstrap.bba._kxq
    method_1832(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_1686.field_1434.getGraphicsDefaults().method_1827();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.hitmarks[var4]) {
                var2 = false;
                continue;
            }
            if (this.hitmarks[var4].method_1818() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_1681;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.HITMARKTYPE.groupId, arg0);
            if (var8 !== null) {
                var5 = var8.getReplaceMode();
                var7 = var8.getStickTime$0();
            } else {
                var5 = HitmarkConstants.field_1681;
                var7 = HitmarkConstants.DEFAULT_HITMARK_DURATION;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_1681) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.REPLACE_EARLIEST_EXPIRY) {
                var9 = this.hitmarks[0].method_1818();
            } else if (var5 === HitmarkConstants.REPLACE_LOWEST_VALUE) {
                var9 = this.hitmarks[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.REPLACE_EARLIEST_EXPIRY) {
                    if (this.hitmarks[var10].method_1818() < var9) {
                        var6 = var10;
                        var9 = this.hitmarks[var10].method_1818();
                    }
                } else if (var5 === HitmarkConstants.REPLACE_LOWEST_VALUE) {
                    if (this.hitmarks[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.hitmarks[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.REPLACE_LOWEST_VALUE && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.hitmarks[var12] || this.hitmarks[var12].method_1818() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.hitmarks[var6] = new Hitmark({
            id: arg0,
            param: arg1,
            expiryTime: arg4 + var7 + arg5,
            secondaryHitmarkId: arg2,
            secondaryHitmarkParam: arg3
        });
    }

    // 858 obf: bootstrap.bba._kxy
    method_1833(
        arg0: {
            // 858 obf: bootstrap._jzl
            field_811: number;

            // 858 obf: bootstrap._kln
            field_1674: number;

            // 858 obf: bootstrap._klo
            field_1675: number;

            // 858 obf: bootstrap.duration
            duration: number;

            // 858 obf: bootstrap.type
            type?: HeadbarType;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.getFirst(); var4 !== null; var4 = arg1!.getNext()) {
            var3++;
            if ((var4 as typeof var4 & { method_1815: () => unknown }).method_1815() === arg0.field_811) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 858 obf: bootstrap._jzl
                            field_811: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_1815: () => unknown }).method_1815() as number) <= arg0.field_811) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_1686.field_1434.getGraphicsDefaults() as { method_1827: () => number } & { method_1834: () => number }).method_1834()) {
                (arg1!.addFirst as (arg0: unknown) => void)(new Headbar(arg0));
            }
        } else {
            (arg1!.addBefore as (arg0: unknown, arg1: typeof var2) => void)(new Headbar(arg0), var2);
            if (arg1!.getLength() > (this.field_1686.field_1434.getGraphicsDefaults() as { method_1827: () => number } & { method_1834: () => number }).method_1834()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.getFirst());
            }
        }
    }

    // 858 obf: bootstrap.bba._kxz
    method_1835(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_1687.length - 1; var1++) {
            this.field_1687[var1] = this.field_1687[var1 + 1];
        }
        this.field_1687[this.field_1687.length - 1] = undefined;
    }

    // 858 obf: bootstrap.bba._kyb
    clearHeadbar(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_1687.length; var1++) {
            if (this.field_1687[var1] !== undefined && (this.field_1687[var1]!.getFirst() as { method_33: () => { getID: () => unknown } }).method_33().getID() === arg0) {
                this.method_1835(var1);
                return;
            }
        }
    }

    // 858 obf: bootstrap.bba._kyc
    method_1836(arg0: {
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap.type
        type?: HeadbarType;
        // 858 obf: bootstrap._jzl
        field_811: number;

        // 858 obf: bootstrap._kln
        field_1674: number;

        // 858 obf: bootstrap._klo
        field_1675: number;

        // 858 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_1686.configProvider.getConfigType(Js5ConfigGroup_.HEADBARTYPE.groupId, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            | { getPriority: () => unknown; getShowPriority: () => unknown }
            | { getReplaceMode: () => unknown; getStickTime$0: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { getPriority: () => unknown }).getPriority();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_1687.length; var6++) {
            if (this.field_1687[var6] === undefined) {
                break;
            }
            const existing = (this.field_1687[var6]!.getFirst() as { method_33: () => HeadbarType }).method_33();
            if (existing.getID() === arg0.id) {
                this.method_1833(arg0, this.field_1687[var6]);
                return;
            }
            var5++;
            if (existing.getShowPriority() <= ((var1 as typeof var1 & { getShowPriority: () => unknown }).getShowPriority() as number)) {
                var2 = var6;
            }
            if (existing.getPriority() > (var4 as number)) {
                var3 = var6;
                var4 = existing.getPriority();
            }
        }
        if (var3 < 0 && var5 >= (this.field_1686.field_1434.getGraphicsDefaults() as { method_1827: () => number } & { method_1828: () => number }).method_1828()) {
            return;
        }
        if (var5 === (this.field_1686.field_1434.getGraphicsDefaults() as { method_1827: () => number } & { method_1828: () => number }).method_1828()) {
            this.method_1835(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_1687.length - 2; var7 > var2; var7--) {
            this.field_1687[var7 + 1] = this.field_1687[var7];
        }
        this.field_1687[var2 + 1] = new LinkedList();
        (this.field_1687[var2 + 1]!.addFirst as (arg0: unknown) => void)(new Headbar(arg0));
    }

    // 858 obf: bootstrap.bba._kye
    updateHeadbarQueues(): void {
        const var1 = this.field_1686.field_1434.method_1634();
        for (let var2 = this.field_1687.length - 1; var2 >= 0; var2--) {
            if (this.field_1687[var2] === undefined) {
                continue;
            }
            let var3 = this.field_1687[var2]!.getFirst();
            for (let var4 = this.field_1687[var2]!.getNext(); var4 !== null; var4 = this.field_1687[var2]!.getNext()) {
                if (((var4 as typeof var4 & { method_1815: () => unknown }).method_1815() as number) <= var1) {
                    (this.field_1687[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_1815: () => unknown }).method_1815() as number) + ((var3 as { getStickTime$0: () => unknown }).getStickTime$0() as number) + ((var3 as { method_33: () => { getStickTime$1: () => unknown } }).method_33().getStickTime$1() as number) <= var1) {
                (this.field_1687[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_1687[var2]!.getLength() === 0) {
                this.method_1835(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
