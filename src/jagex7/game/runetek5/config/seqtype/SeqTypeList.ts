import type { SeqGroupTypeList } from './SeqGroupTypeList';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 854 obf: bootstrap.btt
export class SeqTypeList {
    // 854 obf: bootstrap.btt._wqx
    readonly method_3249;

    // 854 obf: bootstrap.btt._qj
    method_2069: () => number;

    // 854 obf: bootstrap.btt.list
    list: (arg0: number) => SeqType | null;

    // 854 obf: bootstrap.btt._wqz
    readonly method_3251: (arg0: number) => {} | null;

    // 854 obf: bootstrap.btt._wra
    readonly method_3250: (arg0: number) => unknown;

    // 854 obf: bootstrap.btt._rm
    readonly method_2071: () => void;

    // 854 obf: bootstrap.btt._ro
    readonly method_2072: (arg0: number) => void;

    // 854 obf: bootstrap.btt.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._vpe
        field_3924: SeqGroupTypeList;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_3924 === undefined) {
            throw new Error('1892 ');
        }
        let method_7987: (arg0: number) => {} | null;

        let var4: {} | null | undefined = undefined;
        let var5: typeof Js5ResourceProvider | null = null;
        const var6 = null;
        let var7 = 0;
        const var9 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var10 = new LRUCache({ cacheSize: 512 });

        var5 = arg0.js5ResourceProvider;
        var4 = arg0.field_3924;
        const var11 = var5.method_403(Js5Archive.field_664)!.method_1007();
        var7 =
            var11 * Js5ConfigGroup_.method_525(Js5ConfigGroup_.field_599.field_593) +
            var5.method_403(Js5Archive.field_664)!.method_404(var11);

        const var8: SeqTypeList = this;
        this.method_3249 = () => {
            return var4;
        };
        this.method_2069 = (): number => {
            return var7;
        };
        this.list = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                const var2 = var5.getFile(
                    Js5Archive.field_664,
                    Js5ConfigGroup_.method_526(arg0, Js5ConfigGroup_.field_599.field_593),
                    Js5ConfigGroup_.method_527(arg0, Js5ConfigGroup_.field_599.field_593),
                    Js5FetchPriority.field_463,
                    Js5ConfigGroup_.field_599.priority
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

        method_7987 = (arg0: number) => {
            let var1 = var10.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var5, Js5Archive.field_651, Js5Archive.field_650);
                var10.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_3925: unknown }).field_3925 === undefined || (var1 as { field_3925: number }).field_3925 < var2 - 5) {
                if (!(var1 as { method_1528: () => unknown }).method_1528()) {
                    (var1 as { field_3925: number }).field_3925 = var2;
                    return null;
                } else {
                    (var1 as { field_3925: unknown }).field_3925 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        this.method_3251 = method_7987;
        this.method_3250 = (arg0: number) => {
            const var1_2 = method_7987(arg0 >>> 16);
            if (var1_2 !== null) {
                const var2 = (var1_2 as { method_2325: () => unknown }).method_2325();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };

        this.method_2071 = (): void => {
            var9.method_64();
            var10.method_64();
        };
        this.method_2072 = (arg0: number): void => {
            var9.method_523(arg0 * 10);
            var10.method_523(arg0 * 10);
        };
    }
}
