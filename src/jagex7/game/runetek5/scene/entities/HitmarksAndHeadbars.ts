import type { HeadbarType } from '../../config/headbartype/HeadbarType';
import { LinkedList } from '../../../../datastructure/LinkedList';
import { class_116 } from '../../../../unidentified/class_116';
import { class_81 } from '../../../../unidentified/class_81';
import { Js5ConfigGroup_ } from '../../config/Js5ConfigGroup';
import { HitmarkConstants } from '../../config/hitmarktype/HitmarkConstants';

// 855 obf: bootstrap.bir
export class HitmarksAndHeadbars {
    // 855 obf: bootstrap.bir._hn
    field_3189: {
        field_1322: { getGraphicsDefaults: () => { method_2936: () => number }; method_2287: () => number };
        field_1634: { method_1317: (arg0: number, arg1: number) => { method_2937: () => number; method_2927: () => number } };
    };
    // 855 obf: bootstrap.bir._kxt
    private readonly field_3190: class_81[];
    // 855 obf: bootstrap.bir._kxv
    private nextHitmarkIndex: number;
    // 855 obf: bootstrap.bir._kxx
    private readonly field_3191: (LinkedList | undefined)[];

    // 855 obf: bootstrap.bir.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bwq
        field_1322: { getGraphicsDefaults: () => { method_2936: () => number }; method_2287: () => number };
        // 855 obf: bootstrap._il
        field_1634: { method_1317: (arg0: number, arg1: number) => { method_2937: () => number; method_2927: () => number } };
    });
    // 855 obf: bootstrap.bir.<init>
    constructor(arg0?: {
        // 855 obf: bootstrap._bwq
        field_1322: { getGraphicsDefaults: () => { method_2936: () => number }; method_2287: () => number };
        // 855 obf: bootstrap._il
        field_1634: { method_1317: (arg0: number, arg1: number) => { method_2937: () => number; method_2927: () => number } };
    }) {
        if (arg0 === undefined) {
            throw new Error('1208 ');
        }
        this.field_3189 = arg0;
        this.field_3190 = new Array(this.field_3189.field_1322.getGraphicsDefaults().method_2936());
        this.nextHitmarkIndex = 0;
        this.field_3191 = new Array<LinkedList | undefined>(
            (
                this.field_3189.field_1322.getGraphicsDefaults() as { method_2936: () => number } & { method_2938: () => number }
            ).method_2938()
        );
    }

    // 855 obf: bootstrap.bir._kxy
    method_2939(): class_81[] {
        return this.field_3190;
    }

    // 855 obf: bootstrap.bir._kya
    method_2940(): (LinkedList | undefined)[] {
        this.method_2941();
        return this.field_3191;
    }

    // 855 obf: bootstrap.bir._kyb
    method_2942(): boolean {
        return this.field_3191[0] !== undefined;
    }

    // 855 obf: bootstrap.bir._kyd
    method_2943(arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number): undefined {
        let var1 = true;
        let var2 = true;
        const var3 = this.field_3189.field_1322.getGraphicsDefaults().method_2936();
        for (let var4 = 0; var4 < var3; var4++) {
            if (!this.field_3190[var4]) {
                var2 = false;
                continue;
            }
            if (this.field_3190[var4].method_2933() > arg4) {
                var1 = false;
            } else {
                var2 = false;
            }
        }
        let var5 = HitmarkConstants.field_3176;
        let var6 = -1;
        let var7 = 0;
        if (arg0 >= 0) {
            const var8 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_360.field_330, arg0);
            if (var8 !== null) {
                var5 = var8.method_2937();
                var7 = var8.method_2927();
            } else {
                var5 = HitmarkConstants.field_3176;
                var7 = HitmarkConstants.field_3180;
            }
        }
        if (var2) {
            if (var3 === 0 || var5 === HitmarkConstants.field_3176) {
                return;
            }
            var6 = 0;
            let var9 = 0;
            if (var5 === HitmarkConstants.field_3177) {
                var9 = this.field_3190[0].method_2933();
            } else if (var5 === HitmarkConstants.field_3178) {
                var9 = this.field_3190[0].getParam();
            }

            for (let var10 = 1; var10 < var3; var10++) {
                if (var5 === HitmarkConstants.field_3177) {
                    if (this.field_3190[var10].method_2933() < var9) {
                        var6 = var10;
                        var9 = this.field_3190[var10].method_2933();
                    }
                } else if (var5 === HitmarkConstants.field_3178) {
                    if (this.field_3190[var10].getParam() < var9) {
                        var6 = var10;
                        var9 = this.field_3190[var10].getParam();
                    }
                }
            }
            if (var5 === HitmarkConstants.field_3178 && var9 >= arg1) {
                return;
            }
        } else {
            if (var1) {
                this.nextHitmarkIndex = 0;
            }
            for (let var11 = 0; var11 < var3; var11++) {
                const var12 = this.nextHitmarkIndex;
                this.nextHitmarkIndex = (this.nextHitmarkIndex + 1) % var3;
                if (!this.field_3190[var12] || this.field_3190[var12].method_2933() <= arg4) {
                    var6 = var12;
                    break;
                }
            }
        }
        if (var6 < 0) {
            return;
        }
        this.field_3190[var6] = new class_81({
            id: arg0,
            param: arg1,
            field_3173: arg4 + var7 + arg5,
            field_3174: arg2,
            field_3175: arg3
        });
    }

    // 855 obf: bootstrap.bir._kyo
    method_2944(
        arg0: {
            // 855 obf: bootstrap._jzh
            field_1663: number;

            // 855 obf: bootstrap._klu
            field_3167: number;

            // 855 obf: bootstrap._klw
            field_3168: number;

            // 855 obf: bootstrap.duration
            duration: number;

            // 855 obf: bootstrap.type
            type?: HeadbarType;
        },
        arg1: LinkedList | undefined
    ): undefined {
        const var1 = null;
        let var2: {} | null | undefined = null;
        let var3 = 0;
        for (let var4 = arg1!.getFirst(); var4 !== null; var4 = arg1!.getNext()) {
            var3++;
            if ((var4 as typeof var4 & { method_2924: () => unknown }).method_2924() === arg0.field_1663) {
                (
                    var4 as typeof var4 & {
                        replace: (arg0: {
                            // 855 obf: bootstrap._jzh
                            field_1663: unknown;
                        }) => void;
                    }
                ).replace(arg0);
                return;
            }
            if (((var4 as typeof var4 & { method_2924: () => unknown }).method_2924() as number) <= arg0.field_1663) {
                var2 = var4;
            }
        }
        if (var2 === null) {
            if (var3 < (this.field_3189.field_1322.getGraphicsDefaults() as { method_2936: () => number } & { method_2945: () => number }).method_2945()) {
                (arg1!.method_445 as (arg0: unknown) => void)(new class_116(arg0));
            }
        } else {
            (arg1!.method_447 as (arg0: unknown, arg1: typeof var2) => void)(new class_116(arg0), var2);
            if (arg1!.method_449() > (this.field_3189.field_1322.getGraphicsDefaults() as { method_2936: () => number } & { method_2945: () => number }).method_2945()) {
                (arg1!.unlink as (arg0: unknown) => void)(arg1!.getFirst());
            }
        }
    }

    // 855 obf: bootstrap.bir._kyp
    method_2946(arg0: number): void {
        for (let var1 = arg0; var1 < this.field_3191.length - 1; var1++) {
            this.field_3191[var1] = this.field_3191[var1 + 1];
        }
        this.field_3191[this.field_3191.length - 1] = undefined;
    }

    // 855 obf: bootstrap.bir._kyq
    method_2947(arg0: number): undefined {
        for (let var1 = 0; var1 < this.field_3191.length; var1++) {
            if (this.field_3191[var1] !== undefined && (this.field_3191[var1]!.getFirst() as { method_1145: () => { getID: () => unknown } }).method_1145().getID() === arg0) {
                this.method_2946(var1);
                return;
            }
        }
    }

    // 855 obf: bootstrap.bir._kyr
    method_2948(arg0: {
        // 855 obf: bootstrap.id
        id: number;
        // 855 obf: bootstrap.type
        type?: HeadbarType;
        // 855 obf: bootstrap._jzh
        field_1663: number;

        // 855 obf: bootstrap._klu
        field_3167: number;

        // 855 obf: bootstrap._klw
        field_3168: number;

        // 855 obf: bootstrap.duration
        duration: number;
    }): undefined {
        const var1 = this.field_3189.field_1634.method_1317(Js5ConfigGroup_.field_382.field_330, arg0.id);
        if (var1 === null) {
            return;
        }
        (arg0.type as
            { method_235: () => unknown; method_234: () => unknown } | { method_2937: () => unknown; method_2927: () => number }) = var1;
        let var2 = -1;
        let var3 = -1;
        let var4 = (var1 as typeof var1 & { method_235: () => unknown }).method_235();
        let var5 = 0;
        for (let var6 = 0; var6 < this.field_3191.length; var6++) {
            if (this.field_3191[var6] === undefined) {
                break;
            }
            const existing = (this.field_3191[var6]!.getFirst() as { method_1145: () => HeadbarType }).method_1145();
            if (existing.getID() === arg0.id) {
                this.method_2944(arg0, this.field_3191[var6]);
                return;
            }
            var5++;
            if (existing.method_234() <= ((var1 as typeof var1 & { method_234: () => unknown }).method_234() as number)) {
                var2 = var6;
            }
            if (existing.method_235() > (var4 as number)) {
                var3 = var6;
                var4 = existing.method_235();
            }
        }
        if (var3 < 0 && var5 >= (this.field_3189.field_1322.getGraphicsDefaults() as { method_2936: () => number } & { method_2938: () => number }).method_2938()) {
            return;
        }
        if (var5 === (this.field_3189.field_1322.getGraphicsDefaults() as { method_2936: () => number } & { method_2938: () => number }).method_2938()) {
            this.method_2946(var3);
            if (var3 <= var2) {
                var2--;
            }
        }
        for (let var7 = this.field_3191.length - 2; var7 > var2; var7--) {
            this.field_3191[var7 + 1] = this.field_3191[var7];
        }
        this.field_3191[var2 + 1] = new LinkedList();
        (this.field_3191[var2 + 1]!.method_445 as (arg0: unknown) => void)(new class_116(arg0));
    }

    // 855 obf: bootstrap.bir._kyt
    method_2941(): void {
        const var1 = this.field_3189.field_1322.method_2287();
        for (let var2 = this.field_3191.length - 1; var2 >= 0; var2--) {
            if (this.field_3191[var2] === undefined) {
                continue;
            }
            let var3 = this.field_3191[var2]!.getFirst();
            for (let var4 = this.field_3191[var2]!.getNext(); var4 !== null; var4 = this.field_3191[var2]!.getNext()) {
                if (((var4 as typeof var4 & { method_2924: () => unknown }).method_2924() as number) <= var1) {
                    (this.field_3191[var2]!.unlink as (arg0: typeof var3) => void)(var3);
                    var3 = var4;
                } else {
                    break;
                }
            }
            if (((var3 as { method_2924: () => unknown }).method_2924() as number) + ((var3 as { method_2927: () => unknown }).method_2927() as number) + ((var3 as { method_1145: () => { method_238: () => unknown } }).method_1145().method_238() as number) <= var1) {
                (this.field_3191[var2]!.unlink as (arg0: typeof var3) => void)(var3);
            }
            if (this.field_3191[var2]!.method_449() === 0) {
                this.method_2946(var2);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
