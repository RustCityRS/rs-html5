import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 789 obf: bootstrap.sz
export class VarBitTypeList {
    // 789 obf: bootstrap.sz._pu
    method_2435: () => number;

    // 789 obf: bootstrap.sz._uyu
    readonly field_3885: number[];

    // 789 obf: bootstrap.sz.list
    readonly list: (arg0: unknown) => {} | null;

    // 789 obf: bootstrap.sz._rb
    readonly method_2065: () => void;

    // 789 obf: bootstrap.sz._rc
    readonly method_2066: (arg0: unknown) => void;

    // 789 obf: bootstrap.sz.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._qd
        field_1294: unknown;
        // 789 obf: bootstrap._qf
        field_1269: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
    }) {
        let var3: {
            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown) => { method_132: (arg0: number) => number };

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_2435 = () => {
            return var5;
        };
        this.field_3885 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_530.field_480,
                    arg0,
                    Js5FetchPriority.field_210,
                    Js5ConfigGroup_.field_530.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new VarBitType({
                    myID: arg0,
                    field_1624: this
                });
                if (var2 !== undefined) {
                    if (!(var1 as { decode: (arg0: {}, arg1: {} | null) => unknown }).decode(var2, var4)) {
                        return null;
                    }
                }
                (var9.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof var9.put)(var1, 1, arg0);
            }
            return var1;
        };
        this.method_2065 = () => {
            var9.method_444();
        };
        this.method_2066 = (arg0: unknown) => {
            var9.method_588(arg0 as number);
        };
        const method_7794 = this.list;
        const method_7795 = this.method_2065;
        const method_7796 = this.method_2066;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_3885[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache({ cacheSize: 128 });
        if (arg0.field_1294 === undefined || arg0.field_1269 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_1523 === undefined) {
            throw new Error('1285 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown) => { method_132: (arg0: number) => number };

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_1523;
        var5 = var3!.method_131(Js5Archive.JS5_CONFIG).method_132(Js5ConfigGroup_.field_530.field_480);
    }
}
