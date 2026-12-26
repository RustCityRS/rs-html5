import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 855 obf: bootstrap.ccm
export class QuestTypeList {
    // 855 obf: bootstrap.ccm._rc
    readonly method_247: () => typeof Js5ResourceProvider | null;

    // 855 obf: bootstrap.ccm._qd
    method_1357: () => number;

    // 855 obf: bootstrap.ccm._qe
    readonly method_1977;

    // 855 obf: bootstrap.ccm.list
    list: (arg0: number) => {} | null;

    // 855 obf: bootstrap.ccm._qb
    readonly method_1975: () => boolean;

    // 855 obf: bootstrap.ccm._rh
    readonly method_456: () => void;

    // 855 obf: bootstrap.ccm._rj
    readonly method_457: (arg0: number) => void;

    // 855 obf: bootstrap.ccm.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.js5ResourceProvider === null || arg0.field_1634 === undefined) {
            throw new Error('1606 ');
        }

        let var3: {
            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown, arg1: number) => { method_1591: () => number };

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: {} | null = null;
        let var7: LRUCache;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.field_1634;
        var4 = var3!.method_155(Js5Archive.field_391, Js5ConfigGroup_.field_355.field_330).method_1591();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.method_247 = () => {
            return var3;
        };
        this.method_1357 = (): number => {
            return var4;
        };
        this.method_1977 = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_391,
                    Js5ConfigGroup_.field_355.field_330,
                    arg0,
                    Js5FetchPriority.field_324,
                    Js5ConfigGroup_.field_355.priority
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
        this.method_1975 = () => {
            return (globalThis as typeof globalThis & { field_2305: boolean }).field_2305;
        };
        this.method_456 = (): void => {
            var7.method_380();
        };
        this.method_457 = (arg0: number): void => {
            var7.method_454(arg0);
        };
    }
}
