import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_144 } from '../../../../unidentified/class_144';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 822 obf: bootstrap.we
export class VarTypeList {
    // 822 obf: bootstrap.we._pv
    method_2454: () => number;

    // 822 obf: bootstrap.we.list
    list: (arg0: number) => {} | null;

    // 822 obf: bootstrap.we._rg
    readonly method_2456: () => void;

    // 822 obf: bootstrap.we._rh
    readonly method_2457: (arg0: number) => void;

    // 822 obf: bootstrap.we._ulf
    readonly method_3244: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 822 obf: bootstrap.we._ulg
    readonly method_2989: (
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
            // 822 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 822 obf: bootstrap._giy
            method_118: (arg0: number) => void;

            // 822 obf: bootstrap._izy
            method_120: (arg0: unknown) => void;

            // 822 obf: bootstrap._izz
            method_820: (arg0: unknown) => void;

            // 822 obf: bootstrap._jag
            method_825: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 822 obf: bootstrap.we.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._duj
        configGroup: { field_614: unknown; priority: unknown };
        // 822 obf: bootstrap._uld
        field_4078: unknown;
    }) {
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_4078 === undefined) {
            throw new Error('1559 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown) => { method_147: (arg0: unknown) => number };

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var5: {
            // 822 obf: bootstrap._by
            field_614: unknown;
            // 822 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_4078;
        var6 = var4!.method_146(Js5Archive.field_565).method_147(var5.field_614);

        const method_7989 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.field_565, var5.field_614, arg0, Js5FetchPriority.field_191, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_144 as (new (arg0: number, arg1: typeof var3) => class_144) & typeof class_144)(arg0, var3);
                if (var2 !== undefined) {
                    (var1 as { decode: (arg0: {}) => void }).decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_2454 = () => {
            return var6;
        };
        this.list = method_7989;
        this.method_2456 = () => {
            var7.method_33();
        };
        this.method_2457 = (arg0: number) => {
            var7.method_486(arg0);
        };
        this.method_3244 = (arg0: {
            method_116: () => number;
            g4: () => number;
            method_832: () => Int64Parts;
            method_841: () => unknown;
        }) => {
            const var1 = arg0.method_116();
            const var2 = method_7989(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_1552: { field_1528: unknown } }).field_1552.field_1528;
            if (var4 === BaseVarType.field_1522) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_1523) {
                var3 = arg0.method_832();
            } else if (var4 === BaseVarType.field_1524) {
                var3 = arg0.method_841() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_1525) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_2989 = (
            arg0: {
                // 822 obf: bootstrap.id
                id: number;
                // 822 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 822 obf: bootstrap._giy
                method_118: (arg0: number) => void;

                // 822 obf: bootstrap._izy
                method_120: (arg0: unknown) => void;

                // 822 obf: bootstrap._izz
                method_820: (arg0: unknown) => void;

                // 822 obf: bootstrap._jag
                method_825: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_118(arg0.id);
            const var1 = method_7989(arg0.id);
            const var2 = (var1 as { field_1552: { field_1528: unknown } }).field_1552.field_1528;
            if (var2 === BaseVarType.field_1522) {
                arg1.method_120(arg0.value);
            } else if (var2 === BaseVarType.field_1523) {
                arg1.method_820(arg0.value);
            } else if (var2 === BaseVarType.field_1524) {
                arg1.method_825(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
