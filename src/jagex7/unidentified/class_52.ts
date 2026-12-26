import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { class_142 } from './class_142';

// 789 obf: bootstrap.bkv
export class class_52 {
    // 789 obf: bootstrap.bkv._qr
    readonly method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 789 obf: bootstrap.bkv.list
    readonly list: (arg0: unknown) => {} | null;

    // 789 obf: bootstrap.bkv._dtb
    readonly method_1867: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.bkv._dtc
    readonly method_1866: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bkv._rb
    readonly method_2065: () => void;

    // 789 obf: bootstrap.bkv._rc
    readonly method_2066: (arg0: unknown) => void;

    // 789 obf: bootstrap.bkv.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('1184 ');
        }
        let var1: {
            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1591 = () => {
            return var1;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var4.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_510.field_480,
                    arg0,
                    Js5FetchPriority.field_210,
                    Js5ConfigGroup_.field_510.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (class_142 as ((arg0: { myID: unknown; field_1624: class_52 }) => class_142) & typeof class_142)({
                    myID: arg0,
                    field_1624: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var4.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var4.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_1867 = (arg0: unknown, arg1: unknown) => {
            (var5.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var5.put)(arg0, 1, arg1);
        };
        this.method_1866 = (arg0: unknown) => {
            return var5.find(arg0 as number);
        };
        this.method_2065 = () => {
            var4.method_444();
        };
        this.method_2066 = (arg0: unknown) => {
            var4.method_588(arg0 as number);
        };
        const var3 = this.method_1591;

        var1 = arg0.js5ResourceProvider as {
            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;

        const var4 = new LRUCache({ cacheSize: 64 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 20,

            // 789 obf: bootstrap.bkv._qb
            method_586(arg0: Texture2D): void {
                arg0.method_166();
            },

            // 789 obf: bootstrap.bkv._qc
            method_585(arg0: Texture2D): void {
                arg0.method_167();
            }
        });
        const var6 = this.list;
        const var7 = this.method_1867;
        const var8 = this.method_1866;
        const var9 = this.method_2065;
        const var10 = this.method_2066;
    }
}
