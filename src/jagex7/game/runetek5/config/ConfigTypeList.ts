import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 780 obf: bootstrap.ul
export interface ConfigTypeList<T> {
    // 780 obf: bootstrap.ul._qt
    method_1983: () => typeof Js5ResourceProvider;

    // 780 obf: bootstrap.ul._pv
    method_1806: () => number;

    // 780 obf: bootstrap.ul.list
    list: (arg0: number) => T | null;

    // 780 obf: bootstrap.ul._rd
    method_1807: () => void;

    // 780 obf: bootstrap.ul._re
    method_1808: (arg0: number) => void;
}

// 780 obf: bootstrap.ul
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 780 obf: bootstrap._qf
    field_766: unknown;
    // 780 obf: bootstrap._qg
    field_729: unknown;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 780 obf: bootstrap._dsd
    configGroup: {
        // 780 obf: bootstrap._cq
        field_333?: number;
        // 780 obf: bootstrap._cd
        field_327: number;
        // 780 obf: bootstrap.priority
        priority: number;
    };
    // 780 obf: bootstrap._dse
    field_2848: (arg0: { myID: number; field_2127: ConfigTypeList<T> }) => T;
    // 780 obf: bootstrap._dsg
    field_2849?: typeof Js5Archive.JS5_CONFIG;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 780 obf: bootstrap._cq
        field_333?: number;
        // 780 obf: bootstrap._cd
        field_327: number;
        // 780 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; field_2127: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.JS5_CONFIG & { field_333?: number } = Js5Archive.JS5_CONFIG;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_766 !== undefined && arg0.field_729 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_2848 !== undefined) {
        var1 = arg0.field_766;
        var2 = arg0.field_729;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_2848;
        if (arg0.field_2849 !== undefined) {
            var5 = arg0.field_2849;
        }
        if (var5.field_333 !== undefined) {
            const var10 = var6.method_537(var5)!.method_490();
            var7 = var10 * Js5ConfigGroup_.method_165(var3.field_333 ?? 0) + var6.method_537(var5)!.method_492(var10);
        } else {
            var7 = var6.method_537(Js5Archive.JS5_CONFIG)!.method_492(var3.field_327);
        }
    } else {
        throw new Error('721 ');
    }

    const var8: ConfigTypeList<T> = {
        // 780 obf: bootstrap.ul._qt
        method_1983() {
            return var6;
        },

        // 780 obf: bootstrap.ul._pv
        method_1806(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_333 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_166(arg0, var3.field_333),
                        Js5ConfigGroup_.method_167(arg0, var3.field_333),
                        Js5FetchPriority.field_574,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_327, arg0, Js5FetchPriority.field_574, var3.priority);
                }
                if (var2 === null) {
                    return null;
                }
                var1 = var4({
                    myID: arg0,
                    field_2127: var8
                });
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var9.put(var1, 1, arg0);
            }
            return var1;
        },

        method_1807(): void {
            var9.method_179();
        },

        method_1808(arg0: number): void {
            var9.method_529(arg0);
        }
    };

    return var8;
};
