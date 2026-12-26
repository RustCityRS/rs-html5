import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 789 obf: bootstrap.brw
export class SeqTypeList {
    // 789 obf: bootstrap.brw._vnr
    readonly method_3716;

    // 789 obf: bootstrap.brw._pu
    method_2435: () => number;

    // 789 obf: bootstrap.brw.list
    readonly list: (arg0: number) => SeqType | null;

    // 789 obf: bootstrap.brw._vnu
    readonly method_3718: (arg0: number) => {} | null;

    // 789 obf: bootstrap.brw._vnv
    readonly method_3717: (arg0: number) => unknown;

    // 789 obf: bootstrap.brw._rb
    method_2065: () => void;

    // 789 obf: bootstrap.brw._rc
    readonly method_2066: (arg0: number) => void;

    // 789 obf: bootstrap.brw.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
        // 789 obf: bootstrap._umu
        field_4014: unknown;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_4014 === undefined) {
            throw new Error('1296 ');
        }
        let var1 = undefined;
        let var2 = undefined;
        let var3: {} | null | undefined = undefined;
        let var4: typeof Js5ResourceProvider | null = null;
        const var5 = null;
        let var6 = 0;
        const var8 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var9 = new LRUCache({ cacheSize: 512 });

        var1 = arg0.field_1294;
        var2 = arg0.field_1269;
        var4 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
        var3 = arg0.field_4014;
        const var10 = var4!.method_131(Js5Archive.field_287)!.method_1162();
        var6 =
            var10 * Js5ConfigGroup_.method_244(Js5ConfigGroup_.field_492.field_486) +
            var4!.method_131(Js5Archive.field_287)!.method_132(var10);

        const method_7852 = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var4, Js5Archive.field_274, Js5Archive.field_273);
                var9.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_4015: unknown }).field_4015 === undefined || (var1 as { field_4015: number }).field_4015 < var2 - 5) {
                if (!(var1 as { method_2051: () => unknown }).method_2051()) {
                    (var1 as { field_4015: number }).field_4015 = var2;
                    return null;
                } else {
                    (var1 as { field_4015: unknown }).field_4015 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        const var7: SeqTypeList = this;
        this.method_3716 = () => {
            return var3;
        };
        this.method_2435 = (): number => {
            return var6;
        };
        this.list = (arg0: number) => {
            let var1 = var8.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(
                    Js5Archive.field_287,
                    Js5ConfigGroup_.method_245(arg0, Js5ConfigGroup_.field_492.field_486),
                    Js5ConfigGroup_.method_246(arg0, Js5ConfigGroup_.field_492.field_486),
                    Js5FetchPriority.field_210,
                    Js5ConfigGroup_.field_492.priority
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
        this.method_3718 = method_7852;
        this.method_3717 = (arg0: number) => {
            const var1 = method_7852(arg0 >>> 16);
            if (var1 !== null) {
                const var2 = (var1 as { method_3719: () => unknown }).method_3719();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };
        this.method_2065 = (): void => {
            var8.method_444();
            var9.method_444();
        };
        this.method_2066 = (arg0: number): void => {
            var8.method_588(arg0 * 10);
            var9.method_588(arg0 * 10);
        };
    }
}
