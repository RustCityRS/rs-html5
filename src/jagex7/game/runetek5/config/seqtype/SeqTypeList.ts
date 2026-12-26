import type { SeqGroupTypeList } from './SeqGroupTypeList';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 831 obf: bootstrap.pr
export class SeqTypeList {
    // 831 obf: bootstrap.pr._wmx
    readonly method_2660;

    // 831 obf: bootstrap.pr._qk
    method_1985: () => number;

    // 831 obf: bootstrap.pr.list
    list: (arg0: number) => SeqType | null;

    // 831 obf: bootstrap.pr._wna
    readonly method_2662: (arg0: number) => {} | null;

    // 831 obf: bootstrap.pr._wnc
    readonly method_2661: (arg0: number) => unknown;

    // 831 obf: bootstrap.pr._ru
    readonly method_1987: () => void;

    // 831 obf: bootstrap.pr._rv
    readonly method_1988: (arg0: number) => void;

    // 831 obf: bootstrap.pr.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._vmo
        field_3136: SeqGroupTypeList;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_3136 === undefined) {
            throw new Error('875 ');
        }
        let method_7871: (arg0: number) => {} | null;

        let var4: {} | null | undefined = undefined;
        let var5: typeof Js5ResourceProvider | null = null;
        const var6 = null;
        let var7 = 0;
        const var9 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var10 = new LRUCache({ cacheSize: 512 });

        var5 = arg0.js5ResourceProvider;
        var4 = arg0.field_3136;
        const var11 = var5.method_669(Js5Archive.field_1073)!.method_1151();
        var7 =
            var11 * Js5ConfigGroup_.method_795(Js5ConfigGroup_.field_1279.field_1273) +
            var5.method_669(Js5Archive.field_1073)!.method_670(var11);

        const var8: SeqTypeList = this;
        this.method_2660 = () => {
            return var4;
        };
        this.method_1985 = (): number => {
            return var7;
        };
        this.list = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                const var2 = var5.getFile(
                    Js5Archive.field_1073,
                    Js5ConfigGroup_.method_796(arg0, Js5ConfigGroup_.field_1279.field_1273),
                    Js5ConfigGroup_.method_797(arg0, Js5ConfigGroup_.field_1279.field_1273),
                    Js5FetchPriority.field_1050,
                    Js5ConfigGroup_.field_1279.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new (SeqType as (new (arg0_2: typeof arg0, arg1: typeof var8) => SeqType) & typeof SeqType)(arg0, var8);
                if (var2 !== undefined) {
                    const var3 = var1.decode(var2);
                    if (var3 === null) {
                        return null;
                    }
                }
                var1.postDecode();
                var9.put(var1, 1, arg0);
            }
            return var1;
        };

        method_7871 = (arg0: number) => {
            let var1 = var10.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var5, Js5Archive.field_1059, Js5Archive.field_1058);
                var10.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_3137: unknown }).field_3137 === undefined || (var1 as { field_3137: number }).field_3137 < var2 - 5) {
                if (!(var1 as { method_1906: () => unknown }).method_1906()) {
                    (var1 as { field_3137: number }).field_3137 = var2;
                    return null;
                } else {
                    (var1 as { field_3137: unknown }).field_3137 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        this.method_2662 = method_7871;
        this.method_2661 = (arg0: number) => {
            const var1_2 = method_7871(arg0 >>> 16);
            if (var1_2 !== null) {
                const var2 = (var1_2 as { method_2663: () => unknown }).method_2663();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };

        this.method_1987 = (): void => {
            var9.method_154();
            var10.method_154();
        };
        this.method_1988 = (arg0: number): void => {
            var9.method_160(arg0 * 10);
            var10.method_160(arg0 * 10);
        };
    }
}
