import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { MSIType } from '../game/runetek5/config/msitype/MSIType';

// 780 obf: bootstrap.zh
export class class_171 {
    // 780 obf: bootstrap.zh._qt
    readonly method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 780 obf: bootstrap.zh.list
    readonly list: (arg0: unknown) => {} | null;

    // 780 obf: bootstrap.zh._dsh
    readonly method_2078: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.zh._dsj
    readonly method_2077: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.zh._rd
    readonly method_1807: () => void;

    // 780 obf: bootstrap.zh._re
    readonly method_1808: (arg0: unknown) => void;

    // 780 obf: bootstrap.zh.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('722 ');
        }
        let var1: {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1983 = () => {
            return var1;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var4.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_351.field_327,
                    arg0,
                    Js5FetchPriority.field_574,
                    Js5ConfigGroup_.field_351.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (MSIType as ((arg0: { myID: unknown; field_2127: class_171 }) => MSIType) & typeof MSIType)({
                    myID: arg0,
                    field_2127: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var4.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var4.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_2078 = (arg0: unknown, arg1: unknown) => {
            (var5.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var5.put)(arg0, 1, arg1);
        };
        this.method_2077 = (arg0: unknown) => {
            return var5.find(arg0 as number);
        };
        this.method_1807 = () => {
            var4.method_179();
        };
        this.method_1808 = (arg0: unknown) => {
            var4.method_529(arg0 as number);
        };
        const var3 = this.method_1983;

        var1 = arg0.js5ResourceProvider as {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;

        const var4 = new LRUCache({ cacheSize: 2048 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 780 obf: bootstrap.zh._qd
            method_527(arg0: Texture2D): void {
                arg0.method_574();
            },

            // 780 obf: bootstrap.zh._qe
            method_526(arg0: Texture2D): void {
                arg0.method_582();
            }
        });
        const var6 = this.list;
        const var7 = this.method_2078;
        const var8 = this.method_2077;
        const var9 = this.method_1807;
        const var10 = this.method_1808;
    }
}
