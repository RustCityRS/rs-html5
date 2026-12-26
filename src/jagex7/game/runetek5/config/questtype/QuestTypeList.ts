import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 780 obf: bootstrap.baq
export class QuestTypeList {
    // 780 obf: bootstrap.baq._qt
    readonly method_1983: () => typeof Js5ResourceProvider | null;

    // 780 obf: bootstrap.baq._pv
    method_1806: () => number;

    // 780 obf: bootstrap.baq._pw
    readonly method_1920;

    // 780 obf: bootstrap.baq.list
    readonly list: (arg0: number) => {} | null;

    // 780 obf: bootstrap.baq._pu
    readonly method_1918: () => boolean;

    // 780 obf: bootstrap.baq._rd
    readonly method_1807: () => void;

    // 780 obf: bootstrap.baq._re
    readonly method_1808: (arg0: number) => void;

    // 780 obf: bootstrap.baq.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === null || arg0.field_1427 === undefined) {
            throw new Error('1393 ');
        }

        let var3: {
            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown, arg1: number) => { method_490: () => number };

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1427;
        var4 = var3!.method_537(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.field_352.field_327).method_490();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_1983 = () => {
            return var3;
        };
        this.method_1806 = (): number => {
            return var4;
        };
        this.method_1920 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_352.field_327,
                    arg0,
                    Js5FetchPriority.field_574,
                    Js5ConfigGroup_.field_352.priority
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
        this.method_1918 = () => {
            return (globalThis as typeof globalThis & { field_2651: boolean }).field_2651;
        };
        this.method_1807 = (): void => {
            var7.method_179();
        };
        this.method_1808 = (arg0: number): void => {
            var7.method_529(arg0);
        };
    }
}
