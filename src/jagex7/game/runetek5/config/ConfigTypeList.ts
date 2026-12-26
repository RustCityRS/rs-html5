import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 789 obf: bootstrap.rm
export interface ConfigTypeList<T> {
    // 789 obf: bootstrap.rm._qr
    method_1591: () => typeof Js5ResourceProvider;

    // 789 obf: bootstrap.rm._pu
    method_2435: () => number;

    // 789 obf: bootstrap.rm.list
    list: (arg0: number) => T | null;

    // 789 obf: bootstrap.rm._rb
    method_2065: () => void;

    // 789 obf: bootstrap.rm._rc
    method_2066: (arg0: number) => void;
}

// 789 obf: bootstrap.rm
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 789 obf: bootstrap._qd
    field_1294: unknown;
    // 789 obf: bootstrap._qf
    field_1269: unknown;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 789 obf: bootstrap._dsv
    configGroup: {
        // 789 obf: bootstrap._cq
        field_486?: number;
        // 789 obf: bootstrap._ca
        field_480: number;
        // 789 obf: bootstrap.priority
        priority: number;
    };
    // 789 obf: bootstrap._dsx
    field_3952: (arg0: { myID: number; field_1624: ConfigTypeList<T> }) => T;
    // 789 obf: bootstrap._dsz
    field_3953?: typeof Js5Archive.JS5_CONFIG;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 789 obf: bootstrap._cq
        field_486?: number;
        // 789 obf: bootstrap._ca
        field_480: number;
        // 789 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; field_1624: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.JS5_CONFIG & { field_486?: number } = Js5Archive.JS5_CONFIG;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_1294 !== undefined && arg0.field_1269 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_3952 !== undefined) {
        var1 = arg0.field_1294;
        var2 = arg0.field_1269;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_3952;
        if (arg0.field_3953 !== undefined) {
            var5 = arg0.field_3953;
        }
        if (var5.field_486 !== undefined) {
            const var10 = var6.method_131(var5)!.method_1162();
            var7 = var10 * Js5ConfigGroup_.method_244(var3.field_486 ?? 0) + var6.method_131(var5)!.method_132(var10);
        } else {
            var7 = var6.method_131(Js5Archive.JS5_CONFIG)!.method_132(var3.field_480);
        }
    } else {
        throw new Error('535 ');
    }

    const var8: ConfigTypeList<T> = {
        // 789 obf: bootstrap.rm._qr
        method_1591() {
            return var6;
        },

        // 789 obf: bootstrap.rm._pu
        method_2435(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_486 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_245(arg0, var3.field_486),
                        Js5ConfigGroup_.method_246(arg0, var3.field_486),
                        Js5FetchPriority.field_210,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_480, arg0, Js5FetchPriority.field_210, var3.priority);
                }
                if (var2 === null) {
                    return null;
                }
                var1 = var4({
                    myID: arg0,
                    field_1624: var8
                });
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var9.put(var1, 1, arg0);
            }
            return var1;
        },

        method_2065(): void {
            var9.method_444();
        },

        method_2066(arg0: number): void {
            var9.method_588(arg0);
        }
    };

    return var8;
};
