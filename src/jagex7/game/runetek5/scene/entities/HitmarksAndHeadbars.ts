import type { HeadbarType } from '../../config/headbartype/HeadbarType';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_111 } from '../../../../unidentified/class_111';
import { class_109 } from '../../../../unidentified/class_109';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 854 obf: bootstrap.gm
export class HitmarksAndHeadbars {
    // 854 obf: bootstrap.gm._hq
    field_2833: {
        field_2329: { getGraphicsDefaults: () => { method_2933: () => number }; method_2107: () => number };
        field_1662: { method_1522: (arg0: number, arg1: number) => { method_3183: () => number; method_2125: () => number } };
    };
    // 854 obf: bootstrap.gm._kxd
    private readonly field_3936: class_111[];
    // 854 obf: bootstrap.gm._kxf
    private nextHitmarkIndex: number;
    // 854 obf: bootstrap.gm._kxh
    private readonly field_3937: (LinkedList | undefined)[];

    // 854 obf: bootstrap.gm.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bwz
        field_2329: { getGraphicsDefaults: () => { method_2933: () => number }; method_2107: () => number };
        // 854 obf: bootstrap._iv
        field_1662: { method_1522: (arg0: number, arg1: number) => { method_3183: () => number; method_2125: () => number } };
    });
    // 854 obf: bootstrap.gm.<init>
    constructor(arg0?: {
        // 854 obf: bootstrap._bwz
        field_2329: { getGraphicsDefaults: () => { method_2933: () => number }; method_2107: () => number };
        // 854 obf: bootstrap._iv
        field_1662: { method_1522: (arg0: number, arg1: number) => { method_3183: () => number; method_2125: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('1417 ');
        }
        this.field_2833 = arg0;
        this.field_3936 = new Array(this.field_2833.field_2329.getGraphicsDefaults().method_2933());
        this.nextHitmarkIndex = 0;
        this.field_3937 = new Array<LinkedList | undefined>(
            (
                this.field_2833.field_2329.getGraphicsDefaults() as { method_2933: () => number } & { method_2935: () => number }
            ).method_2935()
        );
    }

    // 854 obf: bootstrap.gm._kxj
    method_2122(): class_111[] {
        return this.field_3936;
    }

    // 854 obf: bootstrap.gm._kxl
    method_2138(): (LinkedList | undefined)[] {
        this.method_3807();
        return this.field_3937;
    }

    // 854 obf: bootstrap.gm._kxn
    method_2137(): boolean {
        return this.field_3937[0] !== undefined;
    }

    // 854 obf: bootstrap.gm._kxp
    method_3808(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_2833.field_2329.getGraphicsDefaults().method_2933();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_3936[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_3936[var4].method_1990() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_2308;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_617.field_587, arg0);
            if (var8 !== null) {
                var5 = var8.method_3183();
                var7 = var8.method_2125();
            } else {
                var5 = HitmarkConstants.field_2308;
                var7 = HitmarkConstants.field_2312;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_2308) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_2309) {
                var9 = this.field_3936[0].method_1990();
            } else if (var5 === HitmarkConstants.field_2310) {
                var9 = this.field_3936[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_2309) {
                    if (this.field_3936[var10].method_1990() < var9) {
                        var6 = var10;
                        var9 = this.field_3936[var10].method_1990();
                    }
                } else if (var5 === HitmarkConstants.field_2310) {
                    if (this.field_3936[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_3936[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_2310 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_3936[var12] || this.field_3936[var12].method_1990() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_3936[var6] = new class_111({
            id: arg0,
            param: arg1,
            field_1903: arg4 + var7 + arg5,
            field_1904: arg2,
            field_1905: arg3
        });
    }

    // 854 obf: bootstrap.gm._kya
    method_3809(
        arg0: {
            // 854 obf: bootstrap._jyv
            field_1129: number;

            // 854 obf: bootstrap._kla
            field_3934: number;

            // 854 obf: bootstrap._klc
            field_3935: number;

            // 854 obf: bootstrap.duration
            duration: number;

            // 854 obf: bootstrap.type
            type?: HeadbarType;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.method_517(); var4 !== null; var4 = arg1!.method_518()) {
            var3++;
            if ((var4 as typeof var4 & { method_2146: () => unknown }).method_2146() === arg0.field_1129) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 854 obf: bootstrap._jyv
                            field_1129: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_2146: () => unknown }).method_2146() as number) <= arg0.field_1129) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_2833.field_2329.getGraphicsDefaults() as { method_2933: () => number } & { method_2934: () => number }).method_2934()) {
                (arg1!.method_513 as (arg0: unknown) => void)(new class_109(arg0));
            }
        } else {
            (arg1!.method_515 as (arg0: unknown, arg1: typeof var2) => void)(new class_109(arg0), var2);
            if (arg1!.method_68() > (this.field_2833.field_2329.getGraphicsDefaults() as { method_2933: () => number } & { method_2934: () => number }).method_2934()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.method_517());
            }
        }
    }

    // 854 obf: bootstrap.gm._kyc
    method_3810(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_3937.length - 1; var1++) {
            this.field_3937[var1] = this.field_3937[var1 + 1];
        }
        this.field_3937[this.field_3937.length - 1] = undefined;
    }

    // 854 obf: bootstrap.gm._kye
    method_3811(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_3937.length; var1++) {
            if (this.field_3937[var1] !== undefined && (this.field_3937[var1]!.method_517() as { method_353: () => { getID: () => unknown } }).method_353().getID() === arg0) {
                this.method_3810(var1);
                return;
            }
        }
    }

    // 854 obf: bootstrap.gm._kyf
    method_3812(arg0: {
        // 854 obf: bootstrap.id
        id: number;
        // 854 obf: bootstrap.type
        type?: HeadbarType;
        // 854 obf: bootstrap._jyv
        field_1129: number;

        // 854 obf: bootstrap._kla
        field_3934: number;

        // 854 obf: bootstrap._klc
        field_3935: number;

        // 854 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_2833.field_1662.method_1522(Js5ConfigGroup_.field_639.field_587, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_976: () => unknown; method_3757: () => unknown } | { method_3183: () => unknown; method_2125: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_976: () => unknown }).method_976();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_3937.length; var6++) {
            if (this.field_3937[var6] === undefined) {
                break;
            }
            const existing = (this.field_3937[var6]!.method_517() as { method_353: () => HeadbarType }).method_353();
            if (existing.getID() === arg0.id) {
                this.method_3809(arg0, this.field_3937[var6]);
                return;
            }
            var5++;
            if (existing.method_3757() <= ((var1 as typeof var1 & { method_3757: () => unknown }).method_3757() as number)) {
                var2 = var6;
            }
            if (existing.method_976() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_976();
            }
        }
        if (var3 < 0 && var5 >= (this.field_2833.field_2329.getGraphicsDefaults() as { method_2933: () => number } & { method_2935: () => number }).method_2935()) {
            return;
        }
        if (var5 === (this.field_2833.field_2329.getGraphicsDefaults() as { method_2933: () => number } & { method_2935: () => number }).method_2935()) {
            this.method_3810(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_3937.length - 2; var7 > var2; var7--) {
            this.field_3937[var7 + 1] = this.field_3937[var7];
        }
        this.field_3937[var2 + 1] = new LinkedList();
        (this.field_3937[var2 + 1]!.method_513 as (arg0: unknown) => void)(new class_109(arg0));
    }

    // 854 obf: bootstrap.gm._kyg
    method_3807(): void {
        const var1 = this.field_2833.field_2329.method_2107();
        for (let var2 = this.field_3937.length - 1; var2 >= 0; var2--) {
            if (this.field_3937[var2] === undefined) {
                continue;
            }
            let var3 = this.field_3937[var2]!.method_517();
            for (let var4 = this.field_3937[var2]!.method_518(); var4 !== null; var4 = this.field_3937[var2]!.method_518()) {
                if (((var4 as typeof var4 & { method_2146: () => unknown }).method_2146() as number) <= var1) {
                    (this.field_3937[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_2146: () => unknown }).method_2146() as number) + ((var3 as { method_2125: () => unknown }).method_2125() as number) + ((var3 as { method_353: () => { method_2150: () => unknown } }).method_353().method_2150() as number) <= var1) {
                (this.field_3937[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_3937[var2]!.method_68() === 0) {
                this.method_3810(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
