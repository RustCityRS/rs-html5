import type { Packet } from '../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5Archive } from './Js5Archive';
import { Js5ConfigGroup_ } from './Js5ConfigGroup';

// 855 obf: bootstrap.yl
export interface ConfigTypeList<T> {
    // 855 obf: bootstrap.yl._rc
    method_247: () => typeof Js5ResourceProvider;

    // 855 obf: bootstrap.yl._qd
    method_1357: () => number;

    // 855 obf: bootstrap.yl.list
    list: (arg0: number) => T | null;

    // 855 obf: bootstrap.yl._rh
    method_456: () => void;

    // 855 obf: bootstrap.yl._rj
    method_457: (arg0: number) => void;
}

// 855 obf: bootstrap.yl
export const ConfigTypeList = <T extends { decode(arg0: Packet): void }>(arg0: {
    // 855 obf: bootstrap._qm
    field_1722: unknown;
    // 855 obf: bootstrap._qo
    field_1849: unknown;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: typeof Js5ResourceProvider;
    // 855 obf: bootstrap._dro
    configGroup: {
        // 855 obf: bootstrap._cx
        field_336?: number;
        // 855 obf: bootstrap._cb
        field_330: number;
        // 855 obf: bootstrap.priority
        priority: number;
    };
    // 855 obf: bootstrap._drq
    field_3538: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    // 855 obf: bootstrap._drr
    field_3539?: typeof Js5Archive.field_391;
}) => {
    let var1 = null;
    let var2 = null;
    let var3: {
        // 855 obf: bootstrap._cx
        field_336?: number;
        // 855 obf: bootstrap._cb
        field_330: number;
        // 855 obf: bootstrap.priority
        priority: number;
    };
    let var4: (arg0: { myID: number; myList: ConfigTypeList<T> }) => T;
    let var5: typeof Js5Archive.field_391 = Js5Archive.field_391;
    let var6: typeof Js5ResourceProvider;

    let var7 = 0;

    const var9 = new LRUCache<T>({ cacheSize: 512 });
    if (arg0.field_1722 !== undefined && arg0.field_1849 !== undefined && arg0.js5ResourceProvider !== null && arg0.configGroup !== undefined && arg0.field_3538 !== undefined) {
        var1 = arg0.field_1722;
        var2 = arg0.field_1849;
        var6 = arg0.js5ResourceProvider;
        var3 = arg0.configGroup;
        var4 = arg0.field_3538;
        if (arg0.field_3539 !== undefined) {
            var5 = arg0.field_3539;
        }
        if (var3.field_336 !== undefined) {
            const var10 = var6.method_155(var5)!.method_1591();
            var7 = var10 * Js5ConfigGroup_.method_169(var3.field_336) + var6.method_155(var5)!.method_156(var10);
        } else {
            var7 = var6.method_155(Js5Archive.field_391)!.method_156(var3.field_330);
        }
    } else {
        throw new Error('886 ');
    }

    const var8: ConfigTypeList<T> = {
        // 855 obf: bootstrap.yl._rc
        method_247() {
            return var6;
        },

        // 855 obf: bootstrap.yl._qd
        method_1357(): number {
            return var7;
        },

        list(arg0: number) {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                let var2: Packet | null | undefined;
                if (var3.field_336 !== undefined) {
                    var2 = var6.getFile(
                        var5,
                        Js5ConfigGroup_.method_170(arg0, var3.field_336),
                        Js5ConfigGroup_.method_171(arg0, var3.field_336),
                        Js5FetchPriority.field_324,
                        var3.priority
                    );
                } else {
                    var2 = var6.getFile(var5, var3.field_330, arg0, Js5FetchPriority.field_324, var3.priority);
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

        method_456(): void {
            var9.method_380();
        },

        method_457(arg0: number): void {
            var9.method_454(arg0);
        }
    };

    return var8;
};
