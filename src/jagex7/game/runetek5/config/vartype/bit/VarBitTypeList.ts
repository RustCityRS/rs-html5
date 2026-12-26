import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 780 obf: bootstrap.byx
export class VarBitTypeList {
    // 780 obf: bootstrap.byx._pv
    method_1806: () => number;

    // 780 obf: bootstrap.byx._ulv
    readonly field_2843: number[];

    // 780 obf: bootstrap.byx.list
    readonly list: (arg0: unknown) => {} | null;

    // 780 obf: bootstrap.byx._rd
    readonly method_1807: () => void;

    // 780 obf: bootstrap.byx._re
    readonly method_1808: (arg0: unknown) => void;

    // 780 obf: bootstrap.byx.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._qf
        field_766: unknown;
        // 780 obf: bootstrap._qg
        field_729: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
    }) {
        let var3: {
            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown) => { method_492: (arg0: number) => number };

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_1806 = () => {
            return var5;
        };
        this.field_2843 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_377.field_327,
                    arg0,
                    Js5FetchPriority.field_574,
                    Js5ConfigGroup_.field_377.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new VarBitType({
                    myID: arg0,
                    field_2127: this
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
        this.method_1807 = () => {
            var9.method_179();
        };
        this.method_1808 = (arg0: unknown) => {
            var9.method_529(arg0 as number);
        };
        const method_7615 = this.list;
        const method_7616 = this.method_1807;
        const method_7617 = this.method_1808;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_2843[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache({ cacheSize: 128 });
        if (arg0.field_766 === undefined || arg0.field_729 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_1427 === undefined) {
            throw new Error('1459 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown) => { method_492: (arg0: number) => number };

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_1427;
        var5 = var3!.method_537(Js5Archive.JS5_CONFIG).method_492(Js5ConfigGroup_.field_377.field_327);
    }
}
