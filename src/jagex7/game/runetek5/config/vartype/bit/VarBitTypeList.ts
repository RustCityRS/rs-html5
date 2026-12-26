import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 831 obf: bootstrap.bhd
export class VarBitTypeList {
    // 831 obf: bootstrap.bhd._qk
    method_1985: () => number;

    // 831 obf: bootstrap.bhd._vyg
    readonly field_3138: number[];

    // 831 obf: bootstrap.bhd.list
    list: (arg0: unknown) => VarBitType | null;

    // 831 obf: bootstrap.bhd._ru
    readonly method_1987: () => void;

    // 831 obf: bootstrap.bhd._rv
    readonly method_1988: (arg0: unknown) => void;

    // 831 obf: bootstrap.bhd.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._qu
        field_1611: unknown;
        // 831 obf: bootstrap._qv
        field_1551: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
    }) {
        let var3: {
            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown) => { method_670: (arg0: number) => number };

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_1985 = () => {
            return var5;
        };
        this.field_3138 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_1060,
                    Js5ConfigGroup_.field_1317.field_1267,
                    arg0,
                    Js5FetchPriority.field_1050,
                    Js5ConfigGroup_.field_1317.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new VarBitType({
                    myID: arg0,
                    myList: this
                });
                if (var2 !== undefined) {
                    if (!var1.decode(var2, var4)) {
                        return null;
                    }
                }
                (var9.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof var9.put)(var1, 1, arg0);
            }
            return var1;
        };
        this.method_1987 = () => {
            var9.method_154();
        };
        this.method_1988 = (arg0: unknown) => {
            var9.method_160(arg0 as number);
        };
        const method_7875 = this.list;
        const method_7876 = this.method_1987;
        const method_7877 = this.method_1988;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_3138[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache<VarBitType>({ cacheSize: 128 });
        if (arg0.field_1611 === undefined || arg0.field_1551 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_1946 === undefined) {
            throw new Error('864 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown) => { method_670: (arg0: number) => number };

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null;
        var4 = arg0.field_1946;
        var5 = var3!.method_669(Js5Archive.field_1060).method_670(Js5ConfigGroup_.field_1317.field_1267);
    }
}
