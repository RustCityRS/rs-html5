import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 822 obf: bootstrap.buo
export class QuestTypeList {
    // 822 obf: bootstrap.buo._qv
    readonly method_1107: () => typeof Js5ResourceProvider | null;

    // 822 obf: bootstrap.buo._pv
    method_2454: () => number;

    // 822 obf: bootstrap.buo._pw
    readonly method_2416;

    // 822 obf: bootstrap.buo.list
    list: (arg0: number) => {} | null;

    // 822 obf: bootstrap.buo._pu
    readonly method_2413: () => boolean;

    // 822 obf: bootstrap.buo._rg
    readonly method_2456: () => void;

    // 822 obf: bootstrap.buo._rh
    readonly method_2457: (arg0: number) => void;

    // 822 obf: bootstrap.buo.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.js5ResourceProvider === null || arg0.field_1488 === undefined) {
            throw new Error('1536 ');
        }

        let var3: {
            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown, arg1: number) => { method_1286: () => number };

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1488;
        var4 = var3!.method_146(Js5Archive.field_565, Js5ConfigGroup_.field_639.field_614).method_1286();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_1107 = () => {
            return var3;
        };
        this.method_2454 = (): number => {
            return var4;
        };
        this.method_2416 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_565,
                    Js5ConfigGroup_.field_639.field_614,
                    arg0,
                    Js5FetchPriority.field_191,
                    Js5ConfigGroup_.field_639.priority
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
        this.method_2413 = () => {
            return (globalThis as typeof globalThis & { field_2966: boolean }).field_2966;
        };
        this.method_2456 = (): void => {
            var7.method_33();
        };
        this.method_2457 = (arg0: number): void => {
            var7.method_486(arg0);
        };
    }
}
