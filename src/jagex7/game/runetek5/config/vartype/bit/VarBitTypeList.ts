import type { Js5ResourceProvider } from '../../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';
import { VarBitType } from './VarBitType';

// 855 obf: bootstrap.kl
export class VarBitTypeList {
    // 855 obf: bootstrap.kl._qd
    method_1357: () => number;

    // 855 obf: bootstrap.kl._wal
    readonly field_3465: number[];

    // 855 obf: bootstrap.kl.list
    list: (arg0: unknown) => VarBitType | null;

    // 855 obf: bootstrap.kl._rh
    readonly method_456: () => void;

    // 855 obf: bootstrap.kl._rj
    readonly method_457: (arg0: unknown) => void;

    // 855 obf: bootstrap.kl.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._qm
        field_1722: unknown;
        // 855 obf: bootstrap._qo
        field_1849: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }) {
        let var3: {
            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown) => { method_156: (arg0: number) => number };

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null = null;
        let var4: typeof ConfigProvider;
        let var5 = 0;
        this.method_1357 = () => {
            return var5;
        };
        this.field_3465 = new Array<number>(32);
        this.list = (arg0: unknown) => {
            let var1 = var9.find(arg0 as number);
            if (var1 === null) {
                const var2 = var3!.getFile(
                    Js5Archive.field_391,
                    Js5ConfigGroup_.field_380.field_330,
                    arg0,
                    Js5FetchPriority.field_324,
                    Js5ConfigGroup_.field_380.priority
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
        this.method_456 = () => {
            var9.method_380();
        };
        this.method_457 = (arg0: unknown) => {
            var9.method_454(arg0 as number);
        };
        const method_7982 = this.list;
        const method_7983 = this.method_456;
        const method_7984 = this.method_457;
        let var7 = 2;
        for (let var8 = 0; var8 < 32; var8++) {
            this.field_3465[var8] = var7 - 1;
            var7 += var7;
        }
        const var9 = new LRUCache<VarBitType>({ cacheSize: 128 });
        if (arg0.field_1722 === undefined || arg0.field_1849 === undefined || arg0.js5ResourceProvider === undefined || arg0.field_1634 === undefined) {
            throw new Error('1672 ');
        }

        var3 = arg0.js5ResourceProvider as {
            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown) => { method_156: (arg0: number) => number };

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => Packet | null | undefined;
        } | null;
        var4 = arg0.field_1634;
        var5 = var3!.method_155(Js5Archive.field_391).method_156(Js5ConfigGroup_.field_380.field_330);
    }
}
