import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 783 obf: bootstrap.bsf
export interface ConfigTypeList<T> {
    // 783 obf: bootstrap.bsf._qu
    method_1844: () => typeof Js5ResourceProvider;

    // 783 obf: bootstrap.bsf._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bsf.list
    list: (arg0: number) => T | null;

    // 783 obf: bootstrap.bsf._re
    method_1894: () => void;

    // 783 obf: bootstrap.bsf._rf
    method_1895: (arg0: number) => void;
}

// 783 obf: bootstrap.bsf
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 783 obf: bootstrap._qe
    field_650: unknown;
    // 783 obf: bootstrap._qf
    field_604: unknown;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 783 obf: bootstrap._drh
    configGroup: {
        // 783 obf: bootstrap._cg
        field_1122?: number;
        // 783 obf: bootstrap._bx
        field_634: number;
        // 783 obf: bootstrap.priority
        priority: number;
    };
    // 783 obf: bootstrap._dri
    field_3822: (arg0: { myID: number; field_169: ConfigTypeList<T> }) => T;
    // 783 obf: bootstrap._drj
    field_3823?: typeof Js5Archive.JS5_CONFIG;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 783 obf: bootstrap._cg
        field_1122?: number;
        // 783 obf: bootstrap._bx
        field_634: number;
        // 783 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; field_169: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.JS5_CONFIG & { field_1122?: number } = Js5Archive.JS5_CONFIG;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_650 !== undefined && arg0.field_604 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_3822 !== undefined) {
        var1 = arg0.field_650;
        var2 = arg0.field_604;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_3822;
        if (arg0.field_3823 !== undefined) {
            var5 = arg0.field_3823;
        }
        if (var5.field_1122 !== undefined) {
            const var10 = var6.method_309(var5)!.method_553();
            var7 = var10 * Js5ConfigGroup_.method_902(var3.field_1122 ?? 0) + var6.method_309(var5)!.method_310(var10);
        } else {
            var7 = var6.method_309(Js5Archive.JS5_CONFIG)!.method_310(var3.field_634);
        }
    } else {
        throw new Error('997 ');
    }

    const var8: ConfigTypeList<T> = {
        // 783 obf: bootstrap.bsf._qu
        method_1844() {
            return var6;
        },

        // 783 obf: bootstrap.bsf._pu
        method_1892(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_1122 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_903(arg0, var3.field_1122),
                        Js5ConfigGroup_.method_904(arg0, var3.field_1122),
                        Js5FetchPriority.field_393,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_634, arg0, Js5FetchPriority.field_393, var3.priority);
                }
                if (var2 === null) {
                    return null;
                }
                var1 = var4({
                    myID: arg0,
                    field_169: var8
                });
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var9.put(var1, 1, arg0);
            }
            return var1;
        },

        method_1894(): void {
            var9.method_388();
        },

        method_1895(arg0: number): void {
            var9.method_434(arg0);
        }
    };

    return var8;
};
