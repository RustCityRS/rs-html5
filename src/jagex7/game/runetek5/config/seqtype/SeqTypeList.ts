import type { SeqGroupTypeList } from './SeqGroupTypeList';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 822 obf: bootstrap.sm
export class SeqTypeList {
    // 822 obf: bootstrap.sm._wdf
    readonly method_3712;

    // 822 obf: bootstrap.sm._pv
    method_2454: () => number;

    // 822 obf: bootstrap.sm.list
    list: (arg0: number) => SeqType | null;

    // 822 obf: bootstrap.sm._wdj
    readonly method_3714: (arg0: number) => {} | null;

    // 822 obf: bootstrap.sm._wdl
    readonly method_3713: (arg0: number) => unknown;

    // 822 obf: bootstrap.sm._rg
    readonly method_2456: () => void;

    // 822 obf: bootstrap.sm._rh
    readonly method_2457: (arg0: number) => void;

    // 822 obf: bootstrap.sm.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._vcg
        field_4074: SeqGroupTypeList;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_4074 === undefined) {
            throw new Error('1613 ');
        }
        let method_7985: (arg0: number) => {} | null;

        let var4: {} | null | undefined = undefined;
        let var5: typeof Js5ResourceProvider | null = null;
        const var6 = null;
        let var7 = 0;
        const var9 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var10 = new LRUCache({ cacheSize: 512 });

        var5 = arg0.js5ResourceProvider;
        var4 = arg0.field_4074;
        const var11 = var5.method_146(Js5Archive.field_578)!.method_1286();
        var7 =
            var11 * Js5ConfigGroup_.method_543(Js5ConfigGroup_.field_626.field_620) +
            var5.method_146(Js5Archive.field_578)!.method_147(var11);

        const var8: SeqTypeList = this;
        this.method_3712 = () => {
            return var4;
        };
        this.method_2454 = (): number => {
            return var7;
        };
        this.list = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                const var2 = var5.getFile(
                    Js5Archive.field_578,
                    Js5ConfigGroup_.method_544(arg0, Js5ConfigGroup_.field_626.field_620),
                    Js5ConfigGroup_.method_545(arg0, Js5ConfigGroup_.field_626.field_620),
                    Js5FetchPriority.field_191,
                    Js5ConfigGroup_.field_626.priority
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

        method_7985 = (arg0: number) => {
            let var1 = var10.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var5, Js5Archive.field_564, Js5Archive.field_563);
                var10.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_4075: unknown }).field_4075 === undefined || (var1 as { field_4075: number }).field_4075 < var2 - 5) {
                if (!(var1 as { method_2250: () => unknown }).method_2250()) {
                    (var1 as { field_4075: number }).field_4075 = var2;
                    return null;
                } else {
                    (var1 as { field_4075: unknown }).field_4075 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        this.method_3714 = method_7985;
        this.method_3713 = (arg0: number) => {
            const var1_2 = method_7985(arg0 >>> 16);
            if (var1_2 !== null) {
                const var2 = (var1_2 as { method_3715: () => unknown }).method_3715();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };

        this.method_2456 = (): void => {
            var9.method_33();
            var10.method_33();
        };
        this.method_2457 = (arg0: number): void => {
            var9.method_486(arg0 * 10);
            var10.method_486(arg0 * 10);
        };
    }
}
