import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { HeadbarType } from '../game/runetek5/config/headbartype/HeadbarType';

// 822 obf: bootstrap.gf
export class class_103 {
    // 822 obf: bootstrap.gf._qv
    readonly method_1107: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 822 obf: bootstrap.gf.list
    list: (arg0: unknown) => {} | null;

    // 822 obf: bootstrap.gf._duq
    readonly method_3729: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap.gf._dur
    readonly method_3728: (arg0: unknown) => unknown;

    // 822 obf: bootstrap.gf._rg
    readonly method_2456: () => void;

    // 822 obf: bootstrap.gf._rh
    readonly method_2457: (arg0: unknown) => void;

    // 822 obf: bootstrap.gf.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('1394 ');
        }
        let var1: {
            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1107 = () => {
            return var1;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var4.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_565,
                    Js5ConfigGroup_.field_666.field_614,
                    arg0,
                    Js5FetchPriority.field_191,
                    Js5ConfigGroup_.field_666.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new HeadbarType({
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
        this.method_3729 = (arg0: unknown, arg1: unknown) => {
            (var5.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var5.put)(arg0, 1, arg1);
        };
        this.method_3728 = (arg0: unknown) => {
            return var5.find(arg0 as number);
        };
        this.method_2456 = () => {
            var4.method_33();
        };
        this.method_2457 = (arg0: unknown) => {
            var4.method_486(arg0 as number);
        };
        const var3 = this.method_1107;

        var1 = arg0.js5ResourceProvider as {
            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;

        const var4 = new LRUCache({ cacheSize: 64 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 20,

            // 822 obf: bootstrap.gf._qd
            method_484(arg0: Texture2D): void {
                arg0.method_155();
            },

            // 822 obf: bootstrap.gf._qe
            method_483(arg0: Texture2D): void {
                arg0.method_156();
            }
        });
        const var6 = this.list;
        const var7 = this.method_3729;
        const var8 = this.method_3728;
        const var9 = this.method_2456;
        const var10 = this.method_2457;
    }
}
