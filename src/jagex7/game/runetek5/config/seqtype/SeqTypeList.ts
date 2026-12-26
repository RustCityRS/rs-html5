import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 780 obf: bootstrap.wa
export class SeqTypeList {
    // 780 obf: bootstrap.wa._uzy
    readonly method_1793;

    // 780 obf: bootstrap.wa._pv
    method_1806: () => number;

    // 780 obf: bootstrap.wa.list
    readonly list: (arg0: number) => SeqType | null;

    // 780 obf: bootstrap.wa._vac
    readonly method_1795: (arg0: number) => {} | null;

    // 780 obf: bootstrap.wa._vad
    readonly method_1794: (arg0: number) => unknown;

    // 780 obf: bootstrap.wa._rd
    method_1807: () => void;

    // 780 obf: bootstrap.wa._re
    readonly method_1808: (arg0: number) => void;

    // 780 obf: bootstrap.wa.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
        // 780 obf: bootstrap._uaj
        field_2310: unknown;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_2310 === undefined) {
            throw new Error('1470 ');
        }
        let var1 = undefined;
        let var2 = undefined;
        let var3: {} | null | undefined = undefined;
        let var4: typeof Js5ResourceProvider | null = null;
        const var5 = null;
        let var6 = 0;
        const var8 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var9 = new LRUCache({ cacheSize: 512 });

        var1 = arg0.field_766;
        var2 = arg0.field_729;
        var4 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
        var3 = arg0.field_2310;
        const var10 = var4!.method_537(Js5Archive.field_886)!.method_490();
        var6 =
            var10 * Js5ConfigGroup_.method_165(Js5ConfigGroup_.field_339.field_333) +
            var4!.method_537(Js5Archive.field_886)!.method_492(var10);

        const method_7550 = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var4, Js5Archive.field_873, Js5Archive.field_872);
                var9.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_2311: unknown }).field_2311 === undefined || (var1 as { field_2311: number }).field_2311 < var2 - 5) {
                if (!(var1 as { method_1791: () => unknown }).method_1791()) {
                    (var1 as { field_2311: number }).field_2311 = var2;
                    return null;
                } else {
                    (var1 as { field_2311: unknown }).field_2311 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        const var7: SeqTypeList = this;
        this.method_1793 = () => {
            return var3;
        };
        this.method_1806 = (): number => {
            return var6;
        };
        this.list = (arg0: number) => {
            let var1 = var8.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(
                    Js5Archive.field_886,
                    Js5ConfigGroup_.method_166(arg0, Js5ConfigGroup_.field_339.field_333),
                    Js5ConfigGroup_.method_167(arg0, Js5ConfigGroup_.field_339.field_333),
                    Js5FetchPriority.field_574,
                    Js5ConfigGroup_.field_339.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new (SeqType as (new (arg0_2: typeof arg0, arg1: typeof var7) => SeqType) & typeof SeqType)(arg0, var7);
                if (var2 !== undefined) {
                    const var3 = var1.decode(var2);
                    if (var3 === null) {
                        return null;
                    }
                }
                var1.postDecode();
                var8.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_1795 = method_7550;
        this.method_1794 = (arg0: number) => {
            const var1 = method_7550(arg0 >>> 16);
            if (var1 !== null) {
                const var2 = (var1 as { method_1790: () => unknown }).method_1790();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };
        this.method_1807 = (): void => {
            var8.method_179();
            var9.method_179();
        };
        this.method_1808 = (arg0: number): void => {
            var8.method_529(arg0 * 10);
            var9.method_529(arg0 * 10);
        };
    }
}
