import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { MSIType } from '../game/runetek5/config/msitype/MSIType';

// 854 obf: bootstrap.brw
export class class_49 {
    // 854 obf: bootstrap.brw._rg
    readonly method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 854 obf: bootstrap.brw.list
    list: (arg0: unknown) => {} | null;

    // 854 obf: bootstrap.brw._dse
    readonly method_2439: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.brw._dsg
    readonly method_2438: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.brw._rm
    readonly method_2071: () => void;

    // 854 obf: bootstrap.brw._ro
    readonly method_2072: (arg0: unknown) => void;

    // 854 obf: bootstrap.brw.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('1096 ');
        }
        let var1: {
            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_2026 = () => {
            return var1;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var4.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_652,
                    Js5ConfigGroup_.field_611.field_587,
                    arg0,
                    Js5FetchPriority.field_463,
                    Js5ConfigGroup_.field_611.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (MSIType as ((arg0: { myID: unknown; myList: class_49 }) => MSIType) & typeof MSIType)({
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
        this.method_2439 = (arg0: unknown, arg1: unknown) => {
            (var5.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var5.put)(arg0, 1, arg1);
        };
        this.method_2438 = (arg0: unknown) => {
            return var5.find(arg0 as number);
        };
        this.method_2071 = () => {
            var4.method_64();
        };
        this.method_2072 = (arg0: unknown) => {
            var4.method_523(arg0 as number);
        };
        const var3 = this.method_2026;

        var1 = arg0.js5ResourceProvider as {
            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;

        const var4 = new LRUCache({ cacheSize: 2048 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 854 obf: bootstrap.brw._qq
            method_521(arg0: Texture2D): void {
                arg0.method_129();
            },

            // 854 obf: bootstrap.brw._qr
            method_520(arg0: Texture2D): void {
                arg0.method_128();
            }
        });
        const var6 = this.list;
        const var7 = this.method_2439;
        const var8 = this.method_2438;
        const var9 = this.method_2071;
        const var10 = this.method_2072;
    }
}
