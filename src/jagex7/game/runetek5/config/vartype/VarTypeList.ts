import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_72 } from '../../../../unidentified/class_72';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 789 obf: bootstrap.vd
export class VarTypeList {
    // 789 obf: bootstrap.vd._pu
    method_2435: () => number;

    // 789 obf: bootstrap.vd.list
    readonly list: (arg0: number) => {} | null;

    // 789 obf: bootstrap.vd._rb
    readonly method_2065: () => void;

    // 789 obf: bootstrap.vd._rc
    readonly method_2066: (arg0: number) => void;

    // 789 obf: bootstrap.vd._two
    readonly method_2239: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 789 obf: bootstrap.vd._twq
    readonly method_2754: (
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
            // 789 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 789 obf: bootstrap._gfe
            method_186: (arg0: number) => void;

            // 789 obf: bootstrap._iuv
            method_196: (arg0: unknown) => void;

            // 789 obf: bootstrap._iux
            method_281: (arg0: unknown) => void;

            // 789 obf: bootstrap._ive
            method_287: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 789 obf: bootstrap.vd.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._dsv
        configGroup: { field_480: unknown; priority: unknown };
        // 789 obf: bootstrap._twn
        field_3999: unknown;
    }) {
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_3999 === undefined) {
            throw new Error('1242 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown) => { method_132: (arg0: unknown) => number };

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var5: {
            // 789 obf: bootstrap._ca
            field_480: unknown;
            // 789 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_3999;
        var6 = var4!.method_131(Js5Archive.JS5_CONFIG).method_132(var5.field_480);

        const method_7828 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.JS5_CONFIG, var5.field_480, arg0, Js5FetchPriority.field_210, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_72 as (new (arg0: number, arg1: typeof var3) => class_72) & typeof class_72)(arg0, var3);
                if (var2 !== undefined) {
                    (var1 as { decode: (arg0: {}) => void }).decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_2435 = () => {
            return var6;
        };
        this.list = method_7828;
        this.method_2065 = () => {
            var7.method_444();
        };
        this.method_2066 = (arg0: number) => {
            var7.method_588(arg0);
        };
        this.method_2239 = (arg0: {
            method_46: () => number;
            g4: () => number;
            method_295: () => Int64Parts;
            method_305: () => unknown;
        }) => {
            const var1 = arg0.method_46();
            const var2 = method_7828(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_1755: { field_1599: unknown } }).field_1755.field_1599;
            if (var4 === BaseVarType.field_1593) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_1594) {
                var3 = arg0.method_295();
            } else if (var4 === BaseVarType.field_1595) {
                var3 = arg0.method_305() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_1596) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_2754 = (
            arg0: {
                // 789 obf: bootstrap.id
                id: number;
                // 789 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 789 obf: bootstrap._gfe
                method_186: (arg0: number) => void;

                // 789 obf: bootstrap._iuv
                method_196: (arg0: unknown) => void;

                // 789 obf: bootstrap._iux
                method_281: (arg0: unknown) => void;

                // 789 obf: bootstrap._ive
                method_287: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_186(arg0.id);
            const var1 = method_7828(arg0.id);
            const var2 = (var1 as { field_1755: { field_1599: unknown } }).field_1755.field_1599;
            if (var2 === BaseVarType.field_1593) {
                arg1.method_196(arg0.value);
            } else if (var2 === BaseVarType.field_1594) {
                arg1.method_281(arg0.value);
            } else if (var2 === BaseVarType.field_1595) {
                arg1.method_287(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
