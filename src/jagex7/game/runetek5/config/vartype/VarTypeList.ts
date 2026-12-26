import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_44 } from '../../../../unidentified/class_44';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 783 obf: bootstrap.xt
export class VarTypeList {
    // 783 obf: bootstrap.xt._pu
    method_1892: () => number;

    // 783 obf: bootstrap.xt.list
    readonly list: (arg0: number) => {} | null;

    // 783 obf: bootstrap.xt._re
    readonly method_1894: () => void;

    // 783 obf: bootstrap.xt._rf
    readonly method_1895: (arg0: number) => void;

    // 783 obf: bootstrap.xt._tln
    readonly method_1908: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 783 obf: bootstrap.xt._tlp
    readonly method_2626: (
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
            // 783 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 783 obf: bootstrap._gbz
            method_456: (arg0: number) => void;

            // 783 obf: bootstrap._isk
            method_458: (arg0: unknown) => void;

            // 783 obf: bootstrap._isl
            method_459: (arg0: unknown) => void;

            // 783 obf: bootstrap._ist
            method_465: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 783 obf: bootstrap.xt.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._drh
        configGroup: { field_634: unknown; priority: unknown };
        // 783 obf: bootstrap._tll
        field_3905: unknown;
    }) {
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_3905 === undefined) {
            throw new Error('1701 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_310: (arg0: unknown) => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var5: {
            // 783 obf: bootstrap._bx
            field_634: unknown;
            // 783 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_3905;
        var6 = var4!.method_309(Js5Archive.JS5_CONFIG).method_310(var5.field_634);

        const method_7740 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.JS5_CONFIG, var5.field_634, arg0, Js5FetchPriority.field_393, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_44 as (new (arg0: number, arg1: typeof var3) => class_44) & typeof class_44)(arg0, var3);
                if (var2 !== undefined) {
                    (var1 as { decode: (arg0: {}) => void }).decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_1892 = () => {
            return var6;
        };
        this.list = method_7740;
        this.method_1894 = () => {
            var7.method_388();
        };
        this.method_1895 = (arg0: number) => {
            var7.method_434(arg0);
        };
        this.method_1908 = (arg0: {
            method_171: () => number;
            g4: () => number;
            method_472: () => Int64Parts;
            method_190: () => unknown;
        }) => {
            const var1 = arg0.method_171();
            const var2 = method_7740(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_1816: { field_1792: unknown } }).field_1816.field_1792;
            if (var4 === BaseVarType.field_1786) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_1787) {
                var3 = arg0.method_472();
            } else if (var4 === BaseVarType.field_1788) {
                var3 = arg0.method_190() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_1789) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_2626 = (
            arg0: {
                // 783 obf: bootstrap.id
                id: number;
                // 783 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 783 obf: bootstrap._gbz
                method_456: (arg0: number) => void;

                // 783 obf: bootstrap._isk
                method_458: (arg0: unknown) => void;

                // 783 obf: bootstrap._isl
                method_459: (arg0: unknown) => void;

                // 783 obf: bootstrap._ist
                method_465: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_456(arg0.id);
            const var1 = method_7740(arg0.id);
            const var2 = (var1 as { field_1816: { field_1792: unknown } }).field_1816.field_1792;
            if (var2 === BaseVarType.field_1786) {
                arg1.method_458(arg0.value);
            } else if (var2 === BaseVarType.field_1787) {
                arg1.method_459(arg0.value);
            } else if (var2 === BaseVarType.field_1788) {
                arg1.method_465(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
