import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_114 } from '../../../../unidentified/class_114';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 854 obf: bootstrap.beb
export class VarTypeList {
    // 854 obf: bootstrap.beb._qj
    method_2069: () => number;

    // 854 obf: bootstrap.beb.list
    list: (arg0: number) => class_114 | null;

    // 854 obf: bootstrap.beb._rm
    readonly method_2071: () => void;

    // 854 obf: bootstrap.beb._ro
    readonly method_2072: (arg0: number) => void;

    // 854 obf: bootstrap.beb._uyi
    readonly method_2813: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 854 obf: bootstrap.beb._uyk
    readonly method_2972: (
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
            // 854 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 854 obf: bootstrap._gib
            method_151: (arg0: number) => void;

            // 854 obf: bootstrap._jdn
            method_153: (arg0: unknown) => void;

            // 854 obf: bootstrap._jdp
            method_154: (arg0: unknown) => void;

            // 854 obf: bootstrap._jdy
            method_159: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 854 obf: bootstrap.beb.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._drz
        configGroup: { field_587: unknown; priority: unknown };
        // 854 obf: bootstrap._uyg
        field_3887: unknown;
    }) {
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_3887 === undefined) {
            throw new Error('1838 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown) => { method_404: (arg0: unknown) => number };

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var5: {
            // 854 obf: bootstrap._by
            field_587: unknown;
            // 854 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache<class_114>({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_3887;
        var6 = var4!.method_403(Js5Archive.field_652).method_404(var5.field_587);

        const method_7954 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.field_652, var5.field_587, arg0, Js5FetchPriority.field_463, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_114 as (new (arg0: number, arg1: typeof var3) => class_114) & typeof class_114)(arg0, var3);
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_2069 = () => {
            return var6;
        };
        this.list = method_7954;
        this.method_2071 = () => {
            var7.method_64();
        };
        this.method_2072 = (arg0: number) => {
            var7.method_523(arg0);
        };
        this.method_2813 = (arg0: {
            method_112: () => number;
            g4: () => number;
            method_114: () => Int64Parts;
            method_111: () => unknown;
        }) => {
            const var1 = arg0.method_112();
            const var2 = method_7954(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_2005: { field_1921: unknown } }).field_2005.field_1921;
            if (var4 === BaseVarType.field_1915) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_1916) {
                var3 = arg0.method_114();
            } else if (var4 === BaseVarType.field_1917) {
                var3 = arg0.method_111() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_1918) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_2972 = (
            arg0: {
                // 854 obf: bootstrap.id
                id: number;
                // 854 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 854 obf: bootstrap._gib
                method_151: (arg0: number) => void;

                // 854 obf: bootstrap._jdn
                method_153: (arg0: unknown) => void;

                // 854 obf: bootstrap._jdp
                method_154: (arg0: unknown) => void;

                // 854 obf: bootstrap._jdy
                method_159: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_151(arg0.id);
            const var1 = method_7954(arg0.id);
            const var2 = (var1 as { field_2005: { field_1921: unknown } }).field_2005.field_1921;
            if (var2 === BaseVarType.field_1915) {
                arg1.method_153(arg0.value);
            } else if (var2 === BaseVarType.field_1916) {
                arg1.method_154(arg0.value);
            } else if (var2 === BaseVarType.field_1917) {
                arg1.method_159(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
