import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 831 obf: bootstrap.bqg
export interface ConfigTypeList<T> {
    // 831 obf: bootstrap.bqg._rj
    method_1583: () => typeof Js5ResourceProvider;

    // 831 obf: bootstrap.bqg._qk
    method_1985: () => number;

    // 831 obf: bootstrap.bqg.list
    list: (arg0: number) => T | null;

    // 831 obf: bootstrap.bqg._ru
    method_1987: () => void;

    // 831 obf: bootstrap.bqg._rv
    method_1988: (arg0: number) => void;
}

// 831 obf: bootstrap.bqg
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 831 obf: bootstrap._qu
    field_1611: unknown;
    // 831 obf: bootstrap._qv
    field_1551: unknown;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 831 obf: bootstrap._dul
    configGroup: {
        // 831 obf: bootstrap._cv
        field_1273?: number;
        // 831 obf: bootstrap._bz
        field_1267: number;
        // 831 obf: bootstrap.priority
        priority: number;
    };
    // 831 obf: bootstrap._dun
    field_4304: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    // 831 obf: bootstrap._duo
    field_4305?: typeof Js5Archive.field_1060;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 831 obf: bootstrap._cv
        field_1273?: number;
        // 831 obf: bootstrap._bz
        field_1267: number;
        // 831 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.field_1060 = Js5Archive.field_1060;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_1611 !== undefined && arg0.field_1551 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_4304 !== undefined) {
        var1 = arg0.field_1611;
        var2 = arg0.field_1551;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_4304;
        if (arg0.field_4305 !== undefined) {
            var5 = arg0.field_4305;
        }
        if (var3.field_1273 !== undefined) {
            const var10 = var6.method_669(var5)!.method_1151();
            var7 = var10 * Js5ConfigGroup_.method_795(var3.field_1273) + var6.method_669(var5)!.method_670(var10);
        } else {
            var7 = var6.method_669(Js5Archive.field_1060)!.method_670(var3.field_1267);
        }
    } else {
        throw new Error('95 ');
    }

    const var8: ConfigTypeList<T> = {
        // 831 obf: bootstrap.bqg._rj
        method_1583() {
            return var6;
        },

        // 831 obf: bootstrap.bqg._qk
        method_1985(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_1273 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_796(arg0, var3.field_1273),
                        Js5ConfigGroup_.method_797(arg0, var3.field_1273),
                        Js5FetchPriority.field_1050,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_1267, arg0, Js5FetchPriority.field_1050, var3.priority);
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

        method_1987(): void {
            var9.method_154();
        },

        method_1988(arg0: number): void {
            var9.method_160(arg0);
        }
    };

    return var8;
};
