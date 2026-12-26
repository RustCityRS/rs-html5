import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 783 obf: bootstrap.bso
export class QuestTypeList {
    // 783 obf: bootstrap.bso._qu
    readonly method_1844: () => typeof Js5ResourceProvider | null;

    // 783 obf: bootstrap.bso._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bso._pw
    readonly method_1838;

    // 783 obf: bootstrap.bso.list
    readonly list: (arg0: number) => {} | null;

    // 783 obf: bootstrap.bso._pr
    readonly method_1835: () => boolean;

    // 783 obf: bootstrap.bso._re
    readonly method_1894: () => void;

    // 783 obf: bootstrap.bso._rf
    readonly method_1895: (arg0: number) => void;

    // 783 obf: bootstrap.bso.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.js5ResourceProvider === null || arg0.field_2052 === undefined) {
            throw new Error('1678 ');
        }

        let var3: {
            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown, arg1: number) => { method_553: () => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_2052;
        var4 = var3!.method_309(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.field_1141.field_634).method_553();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_1844 = () => {
            return var3;
        };
        this.method_1892 = (): number => {
            return var4;
        };
        this.method_1838 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_1141.field_634,
                    arg0,
                    Js5FetchPriority.field_393,
                    Js5ConfigGroup_.field_1141.priority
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
        this.method_1835 = () => {
            return (globalThis as typeof globalThis & { field_2051: boolean }).field_2051;
        };
        this.method_1894 = (): void => {
            var7.method_388();
        };
        this.method_1895 = (arg0: number): void => {
            var7.method_434(arg0);
        };
    }
}
