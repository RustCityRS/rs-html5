import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet, Int64Parts } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { BaseVarType } from './BaseVarType';
import { VarType } from './VarType';

// 858 obf: bootstrap.bae
export class VarTypeList {
    // 858 obf: bootstrap.bae._qb
    readonly method_642: () => number;

    // 858 obf: bootstrap.bae.list
    list: (arg0: number) => VarType | null;

    // 858 obf: bootstrap.bae._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.bae._rg
    readonly cleanCache: (arg0: number) => void;

    // 858 obf: bootstrap.bae._uwq
    readonly method_645: (arg0: Packet) => { id: number; value: number | Int64Parts | string } | null;

    // 858 obf: bootstrap.bae._uwr
    readonly method_2813: (
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
            // 858 obf: bootstrap.value
            value: number;
        },
        arg1: {
            // 858 obf: bootstrap._ggs
            p2: (arg0: number) => void;

            // 858 obf: bootstrap._jdn
            p4: (arg0: number) => void;

            // 858 obf: bootstrap._jdp
            p8: (arg0: number) => void;

            // 858 obf: bootstrap._jdx
            pjstr: (arg0: number, arg1: boolean) => void;
        }
    ) => void;

    // 858 obf: bootstrap.bae.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._dsd
        configGroup: { groupId: unknown; priority: unknown };
        // 858 obf: bootstrap._uwp
        domain$2: unknown;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === null || arg0.configGroup === undefined || arg0.domain$2 === undefined) {
            throw new Error('1702 ');
        }

        let var3: {} | null = null;
        let var4: {
            // 858 obf: bootstrap._qia
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: unknown) => number };

            // 858 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var5: {
            // 858 obf: bootstrap._ca
            groupId: unknown;
            // 858 obf: bootstrap.priority
            priority: unknown;
        };
        let var6 = 0;
        const var7 = new LRUCache<VarType>({ cacheSize: 1024 });

        (var4 as typeof Js5ResourceProvider | {} | null | undefined) = arg0.js5ResourceProvider;
        var5 = arg0.configGroup;
        var3 = arg0.domain$2;
        var6 = var4!.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(var5.groupId);

        const method_6735 = (arg0: number) => {
            let var1 = var7.find(arg0);
            if (var1 === null) {
                const var2 = var4!.getFile(Js5Archive.JS5_CONFIG, var5.groupId, arg0, Js5FetchPriority.SHARED, var5.priority);
                if (var2 === null) {
                    return null;
                }
                var1 = new (VarType as (new (arg0: number, arg1: typeof var3) => VarType) & typeof VarType)(arg0, var3);
                if (var2 !== undefined) {
                    var1.decode(var2);
                }
                var7.put(var1, 1, arg0);
            }
            return var1;
        };
        this.method_642 = () => {
            return var6;
        };
        this.list = method_6735;
        this.resetCache = () => {
            var7.reset();
        };
        this.cleanCache = (arg0: number) => {
            var7.clean(arg0);
        };
        this.method_645 = (arg0: Packet) => {
            const var1 = arg0.g2();
            const var2 = method_6735(var1);
            if (var2 === null) {
                return null;
            }
            let var3: number | Int64Parts | string;
            const var4 = (var2 as { scriptVarType: { baseVarType: unknown } }).scriptVarType.baseVarType;
            if (var4 === BaseVarType.INTEGER) {
                var3 = arg0.g4();
            } else if (var4 === BaseVarType.LONG) {
                var3 = arg0.g8();
            } else if (var4 === BaseVarType.STRING) {
                var3 = arg0.gjstr();
            } else if (var4 === BaseVarType.COORDFINE) {
                throw new Error();
            } else {
                throw new Error();
            }

            return {
                id: var1,
                value: var3
            };
        };
        this.method_2813 = (
            arg0: {
                // 858 obf: bootstrap.id
                id: number;
                // 858 obf: bootstrap.value
                value: number;
            },
            arg1: {
                // 858 obf: bootstrap._ggs
                p2: (arg0: number) => void;

                // 858 obf: bootstrap._jdn
                p4: (arg0: number) => void;

                // 858 obf: bootstrap._jdp
                p8: (arg0: number) => void;

                // 858 obf: bootstrap._jdx
                pjstr: (arg0: number, arg1: boolean) => void;
            }
        ) => {
            arg1.p2(arg0.id);
            const var1 = method_6735(arg0.id);
            const var2 = (var1 as { scriptVarType: { baseVarType: unknown } }).scriptVarType.baseVarType;
            if (var2 === BaseVarType.INTEGER) {
                arg1.p4(arg0.value);
            } else if (var2 === BaseVarType.LONG) {
                arg1.p8(arg0.value);
            } else if (var2 === BaseVarType.STRING) {
                arg1.pjstr(arg0.value, true);
            } else {
                throw new Error();
            }
        };
    }
}
