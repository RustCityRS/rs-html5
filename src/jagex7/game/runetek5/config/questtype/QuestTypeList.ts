import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 789 obf: bootstrap.cbn
export class QuestTypeList {
    // 789 obf: bootstrap.cbn._qr
    readonly method_1591: () => typeof Js5ResourceProvider | null;

    // 789 obf: bootstrap.cbn._pu
    method_2435: () => number;

    // 789 obf: bootstrap.cbn._pv
    readonly method_1869;

    // 789 obf: bootstrap.cbn.list
    readonly list: (arg0: number) => {} | null;

    // 789 obf: bootstrap.cbn._ps
    readonly method_2436: () => boolean;

    // 789 obf: bootstrap.cbn._rb
    readonly method_2065: () => void;

    // 789 obf: bootstrap.cbn._rc
    readonly method_2066: (arg0: number) => void;

    // 789 obf: bootstrap.cbn.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === null || arg0.field_1523 === undefined) {
            throw new Error('1219 ');
        }

        let var3: {
            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown, arg1: number) => { method_1162: () => number };

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1523;
        var4 = var3!.method_131(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.field_505.field_480).method_1162();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_1591 = () => {
            return var3;
        };
        this.method_2435 = (): number => {
            return var4;
        };
        this.method_1869 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_505.field_480,
                    arg0,
                    Js5FetchPriority.field_210,
                    Js5ConfigGroup_.field_505.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new (QuestType as (new (arg0_2: typeof arg0, arg1: typeof var6) => QuestType) & typeof QuestType)(arg0, var6);
                if (var2 !== undefined) {
                    (var1 as { decode: (arg0: {}) => void }).decode(var2);
                }
                (var1 as { postDecode: () => void }).postDecode();
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_2436 = () => {
            return (globalThis as typeof globalThis & { field_2949: boolean }).field_2949;
        };
        this.method_2065 = (): void => {
            var7.method_444();
        };
        this.method_2066 = (arg0: number): void => {
            var7.method_588(arg0);
        };
    }
}
