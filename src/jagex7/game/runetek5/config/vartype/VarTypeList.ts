import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { class_87 } from '../../../../unidentified/class_87';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';

// 855 obf: bootstrap.nc
export class VarTypeList {
    // 855 obf: bootstrap.nc._qd
    method_1357: () => number;

    // 855 obf: bootstrap.nc.list
    list: (arg0: number) => class_87 | null;

    // 855 obf: bootstrap.nc._rh
    readonly method_456: () => void;

    // 855 obf: bootstrap.nc._rj
    readonly method_457: (arg0: number) => void;

    // 855 obf: bootstrap.nc._uyb
    readonly method_3639: (arg0: Packet) => { id: number; value: number | Int64Parts } | null;

    // 855 obf: bootstrap.nc._uyd
    readonly method_3541: (
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
            // 855 obf: bootstrap.value
            value: unknown;
        },
        arg1: {
            // 855 obf: bootstrap._ghs
            method_178: (arg0: number) => void;

            // 855 obf: bootstrap._jdn
            method_188: (arg0: unknown) => void;

            // 855 obf: bootstrap._jdp
            method_637: (arg0: unknown) => void;

            // 855 obf: bootstrap._jdy
            method_643: (arg0: unknown, arg1: boolean) => void;
        }
    ) => void;

    // 855 obf: bootstrap.nc.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._dro
        configGroup: { field_330: unknown; priority: unknown };
        // 855 obf: bootstrap._uxz
        field_4015: unknown;
    }) {
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.field_4015 === undefined) {
            throw new Error('1629 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown) => { method_156: (arg0: unknown) => number };

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var5: {
            // 855 obf: bootstrap._cb
            field_330: unknown;
            // 855 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache<class_87>({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.field_4015;
        var6 = var4!.method_155(Js5Archive.field_391).method_156(var5.field_330);

        const method_7972 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.field_391, var5.field_330, arg0, Js5FetchPriority.field_324, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (class_87 as (new (arg0: number, arg1: typeof var3) => class_87) & typeof class_87)(arg0, var3);
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_1357 = () => {
            return var6;
        };
        this.list = method_7972;
        this.method_456 = () => {
            var7.method_380();
        };
        this.method_457 = (arg0: number) => {
            var7.method_454(arg0);
        };
        this.method_3639 = (arg0: {
            method_142: () => number;
            g4: () => number;
            method_651: () => Int64Parts;
            method_661: () => unknown;
        }) => {
            const var1 = arg0.method_142();
            const var2 = method_7972(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts;
            const var4 = (var2 as { field_2255: { field_2169: unknown } }).field_2255.field_2169;
            if (var4 === BaseVarType.field_2143) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.field_2144) {
                var3 = arg0.method_651();
            } else if (var4 === BaseVarType.field_2145) {
                var3 = arg0.method_661() as number | Int64Parts;
            } else if (var4 === BaseVarType.field_2146) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_3541 = (
            arg0: {
                // 855 obf: bootstrap.id
                id: number;
                // 855 obf: bootstrap.value
                value: unknown;
            },
            arg1: {
                // 855 obf: bootstrap._ghs
                method_178: (arg0: number) => void;

                // 855 obf: bootstrap._jdn
                method_188: (arg0: unknown) => void;

                // 855 obf: bootstrap._jdp
                method_637: (arg0: unknown) => void;

                // 855 obf: bootstrap._jdy
                method_643: (arg0: unknown, arg1: boolean) => void;
            }
        ) => {
            arg1.method_178(arg0.id);
            const var1 = method_7972(arg0.id);
            const var2 = (var1 as { field_2255: { field_2169: unknown } }).field_2255.field_2169;
            if (var2 === BaseVarType.field_2143) {
                arg1.method_188(arg0.value);
            } else if (var2 === BaseVarType.field_2144) {
                arg1.method_637(arg0.value);
            } else if (var2 === BaseVarType.field_2145) {
                arg1.method_643(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
