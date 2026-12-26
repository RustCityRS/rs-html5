import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 831 obf: bootstrap.xj
export class QuestTypeList {
    // 831 obf: bootstrap.xj._rj
    readonly method_1583: () => typeof Js5ResourceProvider | null;

    // 831 obf: bootstrap.xj._qk
    method_1985: () => number;

    // 831 obf: bootstrap.xj._ql
    readonly method_1998;

    // 831 obf: bootstrap.xj.list
    list: (arg0: number) => {} | null;

    // 831 obf: bootstrap.xj._qj
    readonly method_2619: () => boolean;

    // 831 obf: bootstrap.xj._ru
    readonly method_1987: () => void;

    // 831 obf: bootstrap.xj._rv
    readonly method_1988: (arg0: number) => void;

    // 831 obf: bootstrap.xj.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.js5ResourceProvider === null || arg0.field_1946 === undefined) {
            throw new Error('798 ');
        }

        let var3: {
            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown, arg1: number) => { method_1151: () => number };

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1946;
        var4 = var3!.method_669(Js5Archive.field_1060, Js5ConfigGroup_.field_1292.field_1267).method_1151();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_1583 = () => {
            return var3;
        };
        this.method_1985 = (): number => {
            return var4;
        };
        this.method_1998 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_1060,
                    Js5ConfigGroup_.field_1292.field_1267,
                    arg0,
                    Js5FetchPriority.field_1050,
                    Js5ConfigGroup_.field_1292.priority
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
        this.method_2619 = () => {
            return (globalThis as typeof globalThis & { field_3139: boolean }).field_3139;
        };
        this.method_1987 = (): void => {
            var7.method_154();
        };
        this.method_1988 = (arg0: number): void => {
            var7.method_160(arg0);
        };
    }
}
