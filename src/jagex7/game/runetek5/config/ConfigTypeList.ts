import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 822 obf: bootstrap.ee
export interface ConfigTypeList<T> {
    // 822 obf: bootstrap.ee._qv
    method_1107: () => typeof Js5ResourceProvider;

    // 822 obf: bootstrap.ee._pv
    method_2454: () => number;

    // 822 obf: bootstrap.ee.list
    list: (arg0: number) => T | null;

    // 822 obf: bootstrap.ee._rg
    method_2456: () => void;

    // 822 obf: bootstrap.ee._rh
    method_2457: (arg0: number) => void;
}

// 822 obf: bootstrap.ee
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 822 obf: bootstrap._qg
    field_1364: unknown;
    // 822 obf: bootstrap._qk
    field_1309: unknown;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 822 obf: bootstrap._duj
    configGroup: {
        // 822 obf: bootstrap._cj
        field_620?: number;
        // 822 obf: bootstrap._by
        field_614: number;
        // 822 obf: bootstrap.priority
        priority: number;
    };
    // 822 obf: bootstrap._dul
    field_4167: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    // 822 obf: bootstrap._dun
    field_4168?: typeof Js5Archive.field_565;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 822 obf: bootstrap._cj
        field_620?: number;
        // 822 obf: bootstrap._by
        field_614: number;
        // 822 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.field_565 = Js5Archive.field_565;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_1364 !== undefined && arg0.field_1309 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_4167 !== undefined) {
        var1 = arg0.field_1364;
        var2 = arg0.field_1309;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_4167;
        if (arg0.field_4168 !== undefined) {
            var5 = arg0.field_4168;
        }
        if (var3.field_620 !== undefined) {
            const var10 = var6.method_146(var5)!.method_1286();
            var7 = var10 * Js5ConfigGroup_.method_543(var3.field_620) + var6.method_146(var5)!.method_147(var10);
        } else {
            var7 = var6.method_146(Js5Archive.field_565)!.method_147(var3.field_614);
        }
    } else {
        throw new Error('832 ');
    }

    const var8: ConfigTypeList<T> = {
        // 822 obf: bootstrap.ee._qv
        method_1107() {
            return var6;
        },

        // 822 obf: bootstrap.ee._pv
        method_2454(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_620 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_544(arg0, var3.field_620),
                        Js5ConfigGroup_.method_545(arg0, var3.field_620),
                        Js5FetchPriority.field_191,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_614, arg0, Js5FetchPriority.field_191, var3.priority);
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

        method_2456(): void {
            var9.method_33();
        },

        method_2457(arg0: number): void {
            var9.method_486(arg0);
        }
    };

    return var8;
};
