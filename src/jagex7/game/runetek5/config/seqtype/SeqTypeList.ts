import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 783 obf: bootstrap.bbu
export class SeqTypeList {
    // 783 obf: bootstrap.bbu._vbf
    readonly method_3744;

    // 783 obf: bootstrap.bbu._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bbu.list
    readonly list: (arg0: number) => SeqType | null;

    // 783 obf: bootstrap.bbu._vbi
    readonly method_3746: (arg0: number) => {} | null;

    // 783 obf: bootstrap.bbu._vbk
    readonly method_3745: (arg0: number) => unknown;

    // 783 obf: bootstrap.bbu._re
    method_1894: () => void;

    // 783 obf: bootstrap.bbu._rf
    readonly method_1895: (arg0: number) => void;

    // 783 obf: bootstrap.bbu.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
        // 783 obf: bootstrap._ubu
        field_3906: unknown;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_3906 === undefined) {
            throw new Error('1755 ');
        }
        let var1 = undefined;
        let var2 = undefined;
        let var3: {} | null | undefined = undefined;
        let var4: typeof Js5ResourceProvider | null = null;
        const var5 = null;
        let var6 = 0;
        const var8 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var9 = new LRUCache({ cacheSize: 512 });

        var1 = arg0.field_650;
        var2 = arg0.field_604;
        var4 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
        var3 = arg0.field_3906;
        const var10 = var4!.method_309(Js5Archive.field_1006)!.method_553();
        var6 =
            var10 * Js5ConfigGroup_.method_902(Js5ConfigGroup_.field_1128.field_1122) +
            var4!.method_309(Js5Archive.field_1006)!.method_310(var10);

        const method_7745 = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var4, Js5Archive.field_993, Js5Archive.field_992);
                var9.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_3907: unknown }).field_3907 === undefined || (var1 as { field_3907: number }).field_3907 < var2 - 5) {
                if (!(var1 as { method_3065: () => unknown }).method_3065()) {
                    (var1 as { field_3907: number }).field_3907 = var2;
                    return null;
                } else {
                    (var1 as { field_3907: unknown }).field_3907 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        const var7: SeqTypeList = this;
        this.method_3744 = () => {
            return var3;
        };
        this.method_1892 = (): number => {
            return var6;
        };
        this.list = (arg0: number) => {
            let var1 = var8.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(
                    Js5Archive.field_1006,
                    Js5ConfigGroup_.method_903(arg0, Js5ConfigGroup_.field_1128.field_1122),
                    Js5ConfigGroup_.method_904(arg0, Js5ConfigGroup_.field_1128.field_1122),
                    Js5FetchPriority.field_393,
                    Js5ConfigGroup_.field_1128.priority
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
        this.method_3746 = method_7745;
        this.method_3745 = (arg0: number) => {
            const var1 = method_7745(arg0 >>> 16);
            if (var1 !== null) {
                const var2 = (var1 as { method_3678: () => unknown }).method_3678();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };
        this.method_1894 = (): void => {
            var8.method_388();
            var9.method_388();
        };
        this.method_1895 = (arg0: number): void => {
            var8.method_434(arg0 * 10);
            var9.method_434(arg0 * 10);
        };
    }
}
