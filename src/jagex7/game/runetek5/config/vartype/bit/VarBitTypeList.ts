import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 822 obf: bootstrap.bmy
export class VarBitTypeList {
    // 822 obf: bootstrap.bmy._pv
    method_2454: () => number;

    // 822 obf: bootstrap.bmy._vog
    readonly field_3511: number[];

    // 822 obf: bootstrap.bmy.list
    list: (arg0: unknown) => {} | null;

    // 822 obf: bootstrap.bmy._rg
    readonly method_2456: () => void;

    // 822 obf: bootstrap.bmy._rh
    readonly method_2457: (arg0: unknown) => void;

    // 822 obf: bootstrap.bmy.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._qg
        field_1364: unknown;
        // 822 obf: bootstrap._qk
        field_1309: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
    }) {
        let var3: {
            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown) => { method_147: (arg0: number) => number };

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_2454 = () => {
            return var5;
        };
        this.field_3511 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_565,
                    Js5ConfigGroup_.field_664.field_614,
                    arg0,
                    Js5FetchPriority.field_191,
                    Js5ConfigGroup_.field_664.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new VarBitType({
                    myID: arg0,
                    myList: this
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
        this.method_2456 = () => {
            var9.method_33();
        };
        this.method_2457 = (arg0: unknown) => {
            var9.method_486(arg0 as number);
        };
        const method_7981 = this.list;
        const method_7982 = this.method_2456;
        const method_7983 = this.method_2457;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_3511[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache({ cacheSize: 128 });
        if (arg0.field_1364 === undefined || arg0.field_1309 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_1488 === undefined) {
            throw new Error('1602 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown) => { method_147: (arg0: number) => number };

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_1488;
        var5 = var3!.method_146(Js5Archive.field_565).method_147(Js5ConfigGroup_.field_664.field_614);
    }
}
