import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 854 obf: bootstrap.bof
export class QuestTypeList {
    // 854 obf: bootstrap.bof._rg
    readonly method_2026: () => typeof Js5ResourceProvider | null;

    // 854 obf: bootstrap.bof._qj
    method_2069: () => number;

    // 854 obf: bootstrap.bof._ql
    readonly method_2020;

    // 854 obf: bootstrap.bof.list
    list: (arg0: number) => {} | null;

    // 854 obf: bootstrap.bof._qh
    readonly method_2017: () => boolean;

    // 854 obf: bootstrap.bof._rm
    readonly method_2071: () => void;

    // 854 obf: bootstrap.bof._ro
    readonly method_2072: (arg0: number) => void;

    // 854 obf: bootstrap.bof.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.js5ResourceProvider === null || arg0.field_1662 === undefined) {
            throw new Error('1815 ');
        }

        let var3: {
            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown, arg1: number) => { method_1007: () => number };

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1662;
        var4 = var3!.method_403(Js5Archive.field_652, Js5ConfigGroup_.field_612.field_587).method_1007();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_2026 = () => {
            return var3;
        };
        this.method_2069 = (): number => {
            return var4;
        };
        this.method_2020 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_652,
                    Js5ConfigGroup_.field_612.field_587,
                    arg0,
                    Js5FetchPriority.field_463,
                    Js5ConfigGroup_.field_612.priority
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
        this.method_2017 = () => {
            return (globalThis as typeof globalThis & { field_2244: boolean }).field_2244;
        };
        this.method_2071 = (): void => {
            var7.method_64();
        };
        this.method_2072 = (arg0: number): void => {
            var7.method_523(arg0);
        };
    }
}
