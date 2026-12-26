import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 783 obf: bootstrap.bcc
export class VarBitTypeList {
    // 783 obf: bootstrap.bcc._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bcc._umq
    readonly field_3908: number[];

    // 783 obf: bootstrap.bcc.list
    readonly list: (arg0: unknown) => {} | null;

    // 783 obf: bootstrap.bcc._re
    readonly method_1894: () => void;

    // 783 obf: bootstrap.bcc._rf
    readonly method_1895: (arg0: unknown) => void;

    // 783 obf: bootstrap.bcc.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._qe
        field_650: unknown;
        // 783 obf: bootstrap._qf
        field_604: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
    }) {
        let var3: {
            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_310: (arg0: number) => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_1892 = () => {
            return var5;
        };
        this.field_3908 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_1166.field_634,
                    arg0,
                    Js5FetchPriority.field_393,
                    Js5ConfigGroup_.field_1166.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new VarBitType({
                    myID: arg0,
                    field_169: this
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
        this.method_1894 = () => {
            var9.method_388();
        };
        this.method_1895 = (arg0: unknown) => {
            var9.method_434(arg0 as number);
        };
        const method_7753 = this.list;
        const method_7754 = this.method_1894;
        const method_7755 = this.method_1895;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_3908[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache({ cacheSize: 128 });
        if (arg0.field_650 === undefined || arg0.field_604 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_2052 === undefined) {
            throw new Error('1744 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_310: (arg0: number) => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_2052;
        var5 = var3!.method_309(Js5Archive.JS5_CONFIG).method_310(Js5ConfigGroup_.field_1166.field_634);
    }
}
