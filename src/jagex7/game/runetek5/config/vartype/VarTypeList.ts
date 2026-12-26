import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_75 } from '../../../../unidentified/class_75';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 831 obf: bootstrap.byi
export class VarTypeList {
    // 831 obf: bootstrap.byi._qk
    method_1985: () => number;

    // 831 obf: bootstrap.byi.list
    list: (arg0: number) => class_75 | null;

    // 831 obf: bootstrap.byi._ru
    readonly method_1987: () => void;

    // 831 obf: bootstrap.byi._rv
    readonly method_1988: (arg0: number) => void;

    // 831 obf: bootstrap.byi._uvp
    readonly method_3296: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 831 obf: bootstrap.byi._uvr
    readonly method_3881: (
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
            // 831 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 831 obf: bootstrap._gjz
            method_212: (arg0: number) => void;

            // 831 obf: bootstrap._jfw
            method_214: (arg0: unknown) => void;

            // 831 obf: bootstrap._jfx
            method_215: (arg0: unknown) => void;

            // 831 obf: bootstrap._jgh
            method_221: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 831 obf: bootstrap.byi.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._dul
        configGroup: { field_1267: unknown; priority: unknown };
        // 831 obf: bootstrap._uvo
        field_4303: unknown;
    }) {
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_4303 === undefined) {
            throw new Error('821 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown) => { method_670: (arg0: unknown) => number };

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var5: {
            // 831 obf: bootstrap._bz
            field_1267: unknown;
            // 831 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache<class_75>({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_4303;
        var6 = var4!.method_669(Js5Archive.field_1060).method_670(var5.field_1267);

        const method_8019 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.field_1060, var5.field_1267, arg0, Js5FetchPriority.field_1050, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_75 as (new (arg0: number, arg1: typeof var3) => class_75) & typeof class_75)(arg0, var3);
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_1985 = () => {
            return var6;
        };
        this.list = method_8019;
        this.method_1987 = () => {
            var7.method_154();
        };
        this.method_1988 = (arg0: number) => {
            var7.method_160(arg0);
        };
        this.method_3296 = (arg0: {
            method_226: () => number;
            g4: () => number;
            method_231: () => Int64Parts;
            method_241: () => unknown;
        }) => {
            const var1 = arg0.method_226();
            const var2 = method_8019(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_2126: { field_1998: unknown } }).field_2126.field_1998;
            if (var4 === BaseVarType.field_1992) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_1993) {
                var3 = arg0.method_231();
            } else if (var4 === BaseVarType.field_1994) {
                var3 = arg0.method_241() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_1995) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_3881 = (
            arg0: {
                // 831 obf: bootstrap.id
                id: number;
                // 831 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 831 obf: bootstrap._gjz
                method_212: (arg0: number) => void;

                // 831 obf: bootstrap._jfw
                method_214: (arg0: unknown) => void;

                // 831 obf: bootstrap._jfx
                method_215: (arg0: unknown) => void;

                // 831 obf: bootstrap._jgh
                method_221: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_212(arg0.id);
            const var1 = method_8019(arg0.id);
            const var2 = (var1 as { field_2126: { field_1998: unknown } }).field_2126.field_1998;
            if (var2 === BaseVarType.field_1992) {
                arg1.method_214(arg0.value);
            } else if (var2 === BaseVarType.field_1993) {
                arg1.method_215(arg0.value);
            } else if (var2 === BaseVarType.field_1994) {
                arg1.method_221(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
