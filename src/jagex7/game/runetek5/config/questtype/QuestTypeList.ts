import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { QuestType } from './QuestType';

// 858 obf: bootstrap.lv
export class QuestTypeList {
    // 858 obf: bootstrap.lv._qv
    readonly getJs5ResourceProvider: () => typeof Js5ResourceProvider | null;

    // 858 obf: bootstrap.lv._qb
    readonly method_642: () => number;

    // 858 obf: bootstrap.lv._qd
    readonly getVarTypeProvider;

    // 858 obf: bootstrap.lv.list
    list: (arg0: number) => QuestType | null;

    // 858 obf: bootstrap.lv._qa
    readonly getAllowMembers: () => boolean;

    // 858 obf: bootstrap.lv._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.lv._rg
    readonly cleanCache: (arg0: number) => void;

    // 858 obf: bootstrap.lv.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === null || arg0.configProvider === undefined) {
            throw new Error('1679 ');
        }

        let var3: {
            // 858 obf: bootstrap._qia
            getIndex: (arg0: unknown, arg1: number) => { getHighestGroupId: () => number };

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: number) => Packet | null | undefined;
        } | null = null;
        let var4 = 0;
        let var5: typeof ConfigProvider | null = null;
        let var7: LRUCache<QuestType>;

        (var3 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configProvider;
        var4 = var3!.getIndex(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.QUESTTYPE.groupId).getHighestGroupId();
        var7 = new LRUCache<QuestType>({ cacheSize: var4 });

        const var6: QuestTypeList = this;
        this.getJs5ResourceProvider = () => {
            return var3;
        };
        this.method_642 = (): number => {
            return var4;
        };
        this.getVarTypeProvider = () => {
            return var5;
        };
        this.list = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.QUESTTYPE.groupId,
                    arg0,
                    Js5FetchPriority.SHARED,
                    Js5ConfigGroup_.QUESTTYPE.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new (QuestType as (new (arg0_2: typeof arg0, arg1: typeof var6) => QuestType) & typeof QuestType)(arg0, var6);
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var1.postDecode();
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.getAllowMembers = () => {
            return (globalThis as typeof globalThis & { field_1860: boolean }).field_1860;
        };
        this.resetCache = (): void => {
            var7.reset();
        };
        this.cleanCache = (arg0: number): void => {
            var7.clean(arg0);
        };
    }
}
