import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 858 obf: bootstrap.nu
export interface ConfigTypeList<T> {
    // 858 obf: bootstrap.nu._qv
    getJs5ResourceProvider: () => typeof Js5ResourceProvider;

    // 858 obf: bootstrap.nu._qb
    method_642: () => number;

    // 858 obf: bootstrap.nu.list
    list: (arg0: number) => T | null;

    // 858 obf: bootstrap.nu._rf
    resetCache: () => void;

    // 858 obf: bootstrap.nu._rg
    cleanCache: (arg0: number) => void;
}

// 858 obf: bootstrap.nu
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 858 obf: bootstrap._qj
    modeGame: unknown;
    // 858 obf: bootstrap._qk
    field_1079: unknown;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 858 obf: bootstrap._dsd
    configGroup: {
        // 858 obf: bootstrap._cq
        fileBits?: number;
        // 858 obf: bootstrap._ca
        groupId: number;
        // 858 obf: bootstrap.priority
        priority: number;
    };
    // 858 obf: bootstrap._dse
    configTypeConstructor: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    // 858 obf: bootstrap._dsf
    field_2448?: typeof Js5Archive.JS5_CONFIG;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 858 obf: bootstrap._cq
        fileBits?: number;
        // 858 obf: bootstrap._ca
        groupId: number;
        // 858 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.JS5_CONFIG = Js5Archive.JS5_CONFIG;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.modeGame !== undefined && arg0.field_1079 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.configTypeConstructor !== undefined) {
        var1 = arg0.modeGame;
        var2 = arg0.field_1079;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.configTypeConstructor;
        if (arg0.field_2448 !== undefined) {
            var5 = arg0.field_2448;
        }
        if (var3.fileBits !== undefined) {
            const var10 = var6.getIndex(var5)!.getHighestGroupId();
            var7 = var10 * Js5ConfigGroup_.getGroupSize(var3.fileBits) + var6.getIndex(var5)!.getGroupFileArrayLength(var10);
        } else {
            var7 = var6.getIndex(Js5Archive.JS5_CONFIG)!.getGroupFileArrayLength(var3.groupId);
        }
    } else {
        throw new Error('959 ');
    }

    const var8: ConfigTypeList<T> = {
        // 858 obf: bootstrap.nu._qv
        getJs5ResourceProvider() {
            return var6;
        },

        // 858 obf: bootstrap.nu._qb
        method_642(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.fileBits !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.getClientGroupID(arg0, var3.fileBits),
                        Js5ConfigGroup_.getClientFileID(arg0, var3.fileBits),
                        Js5FetchPriority.SHARED,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.groupId, arg0, Js5FetchPriority.SHARED, var3.priority);
                }
                if (var2 === null) {
                    return null;
                }
                var1 = var4({
                    myID: arg0,
                    myList: var8
                });
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var9.put(var1, 1, arg0);
            }
            return var1;
        },

        resetCache(): void {
            var9.reset();
        },

        cleanCache(arg0: number): void {
            var9.clean(arg0);
        }
    };

    return var8;
};
