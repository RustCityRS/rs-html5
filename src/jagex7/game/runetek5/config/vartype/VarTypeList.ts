import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_156 } from '../../../../unidentified/class_156';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 780 obf: bootstrap.jb
export class VarTypeList {
    // 780 obf: bootstrap.jb._pv
    method_1806: () => number;

    // 780 obf: bootstrap.jb.list
    readonly list: (arg0: number) => {} | null;

    // 780 obf: bootstrap.jb._rd
    readonly method_1807: () => void;

    // 780 obf: bootstrap.jb._re
    readonly method_1808: (arg0: number) => void;

    // 780 obf: bootstrap.jb._tkn
    readonly method_2194: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 780 obf: bootstrap.jb._tkp
    readonly method_2195: (
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
            // 780 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 780 obf: bootstrap._gcf
            method_288: (arg0: number) => void;

            // 780 obf: bootstrap._isr
            method_290: (arg0: unknown) => void;

            // 780 obf: bootstrap._ist
            method_291: (arg0: unknown) => void;

            // 780 obf: bootstrap._itc
            method_297: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 780 obf: bootstrap.jb.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._dsd
        configGroup: { field_327: unknown; priority: unknown };
        // 780 obf: bootstrap._tkl
        field_2817: unknown;
    }) {
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_2817 === undefined) {
            throw new Error('1416 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown) => { method_492: (arg0: unknown) => number };

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var5: {
            // 780 obf: bootstrap._cd
            field_327: unknown;
            // 780 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_2817;
        var6 = var4!.method_537(Js5Archive.JS5_CONFIG).method_492(var5.field_327);

        const method_7611 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.JS5_CONFIG, var5.field_327, arg0, Js5FetchPriority.field_574, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_156 as (new (arg0: number, arg1: typeof var3) => class_156) & typeof class_156)(arg0, var3);
                if (var2 !== undefined) {
                    (var1 as { decode: (arg0: {}) => void }).decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_1806 = () => {
            return var6;
        };
        this.list = method_7611;
        this.method_1807 = () => {
            var7.method_179();
        };
        this.method_1808 = (arg0: number) => {
            var7.method_529(arg0);
        };
        this.method_2194 = (arg0: {
            method_69: () => number;
            g4: () => number;
            method_305: () => Int64Parts;
            method_315: () => unknown;
        }) => {
            const var1 = arg0.method_69();
            const var2 = method_7611(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_2564: { field_2543: unknown } }).field_2564.field_2543;
            if (var4 === BaseVarType.field_2537) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_2538) {
                var3 = arg0.method_305();
            } else if (var4 === BaseVarType.field_2539) {
                var3 = arg0.method_315() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_2540) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_2195 = (
            arg0: {
                // 780 obf: bootstrap.id
                id: number;
                // 780 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 780 obf: bootstrap._gcf
                method_288: (arg0: number) => void;

                // 780 obf: bootstrap._isr
                method_290: (arg0: unknown) => void;

                // 780 obf: bootstrap._ist
                method_291: (arg0: unknown) => void;

                // 780 obf: bootstrap._itc
                method_297: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_288(arg0.id);
            const var1 = method_7611(arg0.id);
            const var2 = (var1 as { field_2564: { field_2543: unknown } }).field_2564.field_2543;
            if (var2 === BaseVarType.field_2537) {
                arg1.method_290(arg0.value);
            } else if (var2 === BaseVarType.field_2538) {
                arg1.method_291(arg0.value);
            } else if (var2 === BaseVarType.field_2539) {
                arg1.method_297(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
