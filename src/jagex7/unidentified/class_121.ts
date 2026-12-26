import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { MSIType } from '../game/runetek5/config/msitype/MSIType';

// 783 obf: bootstrap.ic
export class class_121 {
    // 783 obf: bootstrap.ic._qu
    readonly method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 783 obf: bootstrap.ic.list
    readonly list: (arg0: unknown) => {} | null;

    // 783 obf: bootstrap.ic._drl
    readonly method_1929: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.ic._drn
    readonly method_1928: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.ic._re
    readonly method_1894: () => void;

    // 783 obf: bootstrap.ic._rf
    readonly method_1895: (arg0: unknown) => void;

    // 783 obf: bootstrap.ic.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('998 ');
        }
        let var1: {
            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1844 = () => {
            return var1;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var4.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_1140.field_634,
                    arg0,
                    Js5FetchPriority.field_393,
                    Js5ConfigGroup_.field_1140.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (MSIType as ((arg0: { myID: unknown; field_169: class_121 }) => MSIType) & typeof MSIType)({
                    myID: arg0,
                    field_169: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var4.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var4.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_1929 = (arg0: unknown, arg1: unknown) => {
            (var5.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var5.put)(arg0, 1, arg1);
        };
        this.method_1928 = (arg0: unknown) => {
            return var5.find(arg0 as number);
        };
        this.method_1894 = () => {
            var4.method_388();
        };
        this.method_1895 = (arg0: unknown) => {
            var4.method_434(arg0 as number);
        };
        const var3 = this.method_1844;

        var1 = arg0.js5ResourceProvider as {
            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;

        const var4 = new LRUCache({ cacheSize: 2048 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 783 obf: bootstrap.ic._qc
            method_432(arg0: Texture2D): void {
                arg0.method_65();
            },

            // 783 obf: bootstrap.ic._qd
            method_431(arg0: Texture2D): void {
                arg0.method_66();
            }
        });
        const var6 = this.list;
        const var7 = this.method_1929;
        const var8 = this.method_1928;
        const var9 = this.method_1894;
        const var10 = this.method_1895;
    }
}
