import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 854 obf: bootstrap.bfu
export class VarBitTypeList {
    // 854 obf: bootstrap.bfu._qj
    method_2069: () => number;

    // 854 obf: bootstrap.bfu._wbg
    readonly field_3431: number[];

    // 854 obf: bootstrap.bfu.list
    list: (arg0: unknown) => VarBitType | null;

    // 854 obf: bootstrap.bfu._rm
    readonly method_2071: () => void;

    // 854 obf: bootstrap.bfu._ro
    readonly method_2072: (arg0: unknown) => void;

    // 854 obf: bootstrap.bfu.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._qt
        field_1177: unknown;
        // 854 obf: bootstrap._qu
        field_1337: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }) {
        let var3: {
            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown) => { method_404: (arg0: number) => number };

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_2069 = () => {
            return var5;
        };
        this.field_3431 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_652,
                    Js5ConfigGroup_.field_637.field_587,
                    arg0,
                    Js5FetchPriority.field_463,
                    Js5ConfigGroup_.field_637.priority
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
        this.method_2071 = () => {
            var9.method_64();
        };
        this.method_2072 = (arg0: unknown) => {
            var9.method_523(arg0 as number);
        };
        const method_7887 = this.list;
        const method_7888 = this.method_2071;
        const method_7889 = this.method_2072;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_3431[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache<VarBitType>({ cacheSize: 128 });
        if (arg0.field_1177 === undefined || arg0.field_1337 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_1662 === undefined) {
            throw new Error('1881 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown) => { method_404: (arg0: number) => number };

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null;
        var4 = arg0.field_1662;
        var5 = var3!.method_403(Js5Archive.field_652).method_404(Js5ConfigGroup_.field_637.field_587);
    }
}
