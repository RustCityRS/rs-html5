import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { MSIType } from '../game/runetek5/config/msitype/MSIType';

// 831 obf: bootstrap.zy
export class class_140 {
    // 831 obf: bootstrap.zy._rj
    readonly method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 831 obf: bootstrap.zy.list
    list: (arg0: unknown) => {} | null;

    // 831 obf: bootstrap.zy._duq
    readonly method_2000: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.zy._dur
    readonly method_1996: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.zy._ru
    readonly method_1987: () => void;

    // 831 obf: bootstrap.zy._rv
    readonly method_1988: (arg0: unknown) => void;

    // 831 obf: bootstrap.zy.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('96 ');
        }
        let var1: {
            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1583 = () => {
            return var1;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var4.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_1060,
                    Js5ConfigGroup_.field_1291.field_1267,
                    arg0,
                    Js5FetchPriority.field_1050,
                    Js5ConfigGroup_.field_1291.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (MSIType as ((arg0: { myID: unknown; myList: class_140 }) => MSIType) & typeof MSIType)({
                    myID: arg0,
                    myList: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var4.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var4.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_2000 = (arg0: unknown, arg1: unknown) => {
            (var5.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var5.put)(arg0, 1, arg1);
        };
        this.method_1996 = (arg0: unknown) => {
            return var5.find(arg0 as number);
        };
        this.method_1987 = () => {
            var4.method_154();
        };
        this.method_1988 = (arg0: unknown) => {
            var4.method_160(arg0 as number);
        };
        const var3 = this.method_1583;

        var1 = arg0.js5ResourceProvider as {
            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;

        const var4 = new LRUCache({ cacheSize: 2048 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 831 obf: bootstrap.zy._qr
            method_158(arg0: Texture2D): void {
                arg0.method_417();
            },

            // 831 obf: bootstrap.zy._qs
            method_157(arg0: Texture2D): void {
                arg0.method_418();
            }
        });
        const var6 = this.list;
        const var7 = this.method_2000;
        const var8 = this.method_1996;
        const var9 = this.method_1987;
        const var10 = this.method_1988;
    }
}
