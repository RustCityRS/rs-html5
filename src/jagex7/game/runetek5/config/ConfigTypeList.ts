import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 854 obf: bootstrap.sh
export interface ConfigTypeList<T> {
    // 854 obf: bootstrap.sh._rg
    method_2026: () => typeof Js5ResourceProvider;

    // 854 obf: bootstrap.sh._qj
    method_2069: () => number;

    // 854 obf: bootstrap.sh.list
    list: (arg0: number) => T | null;

    // 854 obf: bootstrap.sh._rm
    method_2071: () => void;

    // 854 obf: bootstrap.sh._ro
    method_2072: (arg0: number) => void;
}

// 854 obf: bootstrap.sh
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 854 obf: bootstrap._qt
    field_1177: unknown;
    // 854 obf: bootstrap._qu
    field_1337: unknown;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 854 obf: bootstrap._drz
    configGroup: {
        // 854 obf: bootstrap._cj
        field_593?: number;
        // 854 obf: bootstrap._by
        field_587: number;
        // 854 obf: bootstrap.priority
        priority: number;
    };
    // 854 obf: bootstrap._dsb
    field_3926: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    // 854 obf: bootstrap._dsc
    field_3927?: typeof Js5Archive.field_652;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 854 obf: bootstrap._cj
        field_593?: number;
        // 854 obf: bootstrap._by
        field_587: number;
        // 854 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.field_652 = Js5Archive.field_652;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_1177 !== undefined && arg0.field_1337 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_3926 !== undefined) {
        var1 = arg0.field_1177;
        var2 = arg0.field_1337;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_3926;
        if (arg0.field_3927 !== undefined) {
            var5 = arg0.field_3927;
        }
        if (var3.field_593 !== undefined) {
            const var10 = var6.method_403(var5)!.method_1007();
            var7 = var10 * Js5ConfigGroup_.method_525(var3.field_593) + var6.method_403(var5)!.method_404(var10);
        } else {
            var7 = var6.method_403(Js5Archive.field_652)!.method_404(var3.field_587);
        }
    } else {
        throw new Error('1095 ');
    }

    const var8: ConfigTypeList<T> = {
        // 854 obf: bootstrap.sh._rg
        method_2026() {
            return var6;
        },

        // 854 obf: bootstrap.sh._qj
        method_2069(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_593 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_526(arg0, var3.field_593),
                        Js5ConfigGroup_.method_527(arg0, var3.field_593),
                        Js5FetchPriority.field_463,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_587, arg0, Js5FetchPriority.field_463, var3.priority);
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

        method_2071(): void {
            var9.method_64();
        },

        method_2072(arg0: number): void {
            var9.method_523(arg0);
        }
    };

    return var8;
};
