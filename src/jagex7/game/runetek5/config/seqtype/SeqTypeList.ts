import type { SeqGroupTypeList } from './SeqGroupTypeList';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 855 obf: bootstrap.xk
export class SeqTypeList {
    // 855 obf: bootstrap.xk._wqr
    readonly method_3653;

    // 855 obf: bootstrap.xk._qd
    method_1357: () => number;

    // 855 obf: bootstrap.xk.list
    list: (arg0: number) => SeqType | null;

    // 855 obf: bootstrap.xk._wqu
    readonly method_3655: (arg0: number) => {} | null;

    // 855 obf: bootstrap.xk._wqv
    readonly method_3654: (arg0: number) => unknown;

    // 855 obf: bootstrap.xk._rh
    readonly method_456: () => void;

    // 855 obf: bootstrap.xk._rj
    readonly method_457: (arg0: number) => void;

    // 855 obf: bootstrap.xk.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._vow
        field_3698: SeqGroupTypeList;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_3698 === undefined) {
            throw new Error('1683 ');
        }
        let method_7943: (arg0: number) => {} | null;

        let var4: {} | null | undefined = undefined;
        let var5: typeof Js5ResourceProvider | null = null;
        const var6 = null;
        let var7 = 0;
        const var9 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var10 = new LRUCache({ cacheSize: 512 });

        var5 = arg0.js5ResourceProvider;
        var4 = arg0.field_3698;
        const var11 = var5.method_155(Js5Archive.field_403)!.method_1591();
        var7 =
            var11 * Js5ConfigGroup_.method_169(Js5ConfigGroup_.field_342.field_336) +
            var5.method_155(Js5Archive.field_403)!.method_156(var11);

        const var8: SeqTypeList = this;
        this.method_3653 = () => {
            return var4;
        };
        this.method_1357 = (): number => {
            return var7;
        };
        this.list = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                const var2 = var5.getFile(
                    Js5Archive.field_403,
                    Js5ConfigGroup_.method_170(arg0, Js5ConfigGroup_.field_342.field_336),
                    Js5ConfigGroup_.method_171(arg0, Js5ConfigGroup_.field_342.field_336),
                    Js5FetchPriority.field_324,
                    Js5ConfigGroup_.field_342.priority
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

        method_7943 = (arg0: number) => {
            let var1 = var10.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var5, Js5Archive.field_390, Js5Archive.field_389);
                var10.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_3699: unknown }).field_3699 === undefined || (var1 as { field_3699: number }).field_3699 < var2 - 5) {
                if (!(var1 as { method_2680: () => unknown }).method_2680()) {
                    (var1 as { field_3699: number }).field_3699 = var2;
                    return null;
                } else {
                    (var1 as { field_3699: unknown }).field_3699 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        this.method_3655 = method_7943;
        this.method_3654 = (arg0: number) => {
            const var1_2 = method_7943(arg0 >>> 16);
            if (var1_2 !== null) {
                const var2 = (var1_2 as { method_3652: () => unknown }).method_3652();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };

        this.method_456 = (): void => {
            var9.method_380();
            var10.method_380();
        };
        this.method_457 = (arg0: number): void => {
            var9.method_454(arg0 * 10);
            var10.method_454(arg0 * 10);
        };
    }
}
