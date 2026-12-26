import type { Js5ArchiveSettings } from '../../../../../js5/Js5ArchiveSettings';
import type { Language } from '../../../../../constants/Language';
import type { ModeGame } from '../../../../../constants/ModeGame';
import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 858 obf: bootstrap.ban
export class VarBitTypeList {
    // 858 obf: bootstrap.ban._qb
    readonly method_642: () => number;

    // 858 obf: bootstrap.ban._wab
    readonly BIT_RANGE: number[];

    // 858 obf: bootstrap.ban.list
    list: (arg0: number) => VarBitType | null;

    // 858 obf: bootstrap.ban._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.ban._rg
    readonly cleanCache: (arg0: unknown) => void;

    // 858 obf: bootstrap.ban.<init>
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
        let var3: {
            // 858 obf: bootstrap._qia
            getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

            // 858 obf: bootstrap.getFile
            getFile: (
                arg0: Js5ArchiveSettings,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number | undefined
            ) => Packet | null | undefined;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_642 = () => {
            return var5;
        };
        this.BIT_RANGE = new Array<number>(32);
        this.list = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.VAR_BIT.groupId,
                    arg0,
                    Js5FetchPriority.SHARED,
                    Js5ConfigGroup_.VAR_BIT.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new VarBitType({
                    myID: arg0,
                    myList: this
                });
                if (var2 !== undefined) {
                    if (!var1.decode(var2, var4)) {
                        return null;
                    }
                }
                var9.put(var1, 1, arg0);
            }
            return var1;
        };
        this.resetCache = () => {
            var9.reset();
        };
        this.cleanCache = (arg0: unknown) => {
            var9.clean(arg0 as number);
        };
        const method_6727 = this.list;
        const method_6728 = this.resetCache;
        const method_6729 = this.cleanCache;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.BIT_RANGE[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache<VarBitType>({ cacheSize: 128 });
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === undefined || arg0.configProvider === undefined) {
            throw new Error('1747 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 858 obf: bootstrap._qia
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null;
        var4 = arg0.configProvider;
        var5 = var3!.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(Js5ConfigGroup_.VAR_BIT.groupId);
    }
}
