import type { ConfigProvider } from '../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { HitmarkType } from '../game/runetek5/config/hitmarktype/HitmarkType';

// 855 obf: bootstrap.bga
export class class_16 {
    // 855 obf: bootstrap.bga._rc
    readonly method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 855 obf: bootstrap.bga._qg
    readonly method_1976: () => {} | null;

    // 855 obf: bootstrap.bga._qe
    readonly method_1977: () => {} | null;

    // 855 obf: bootstrap.bga.list
    list: (arg0: unknown) => {} | null;

    // 855 obf: bootstrap.bga._drt
    readonly method_248: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.bga._drv
    readonly method_246: (arg0: unknown) => unknown;

    // 855 obf: bootstrap.bga._rh
    readonly method_456: () => void;

    // 855 obf: bootstrap.bga._rj
    readonly method_457: (arg0: unknown) => void;

    // 855 obf: bootstrap.bga.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._qs
        field_2306: unknown;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_2306 === undefined || arg0.field_1634 === undefined) {
            throw new Error('1561 ');
        }
        let var1: {
            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_247 = () => {
            return var1;
        };
        this.method_1976 = () => var4;
        this.method_1977 = () => {
            return var5;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_391,
                    Js5ConfigGroup_.field_360.field_330,
                    arg0,
                    Js5FetchPriority.field_324,
                    Js5ConfigGroup_.field_360.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (HitmarkType as ((arg0: { myID: unknown; myList: class_16 }) => HitmarkType) & typeof HitmarkType)({
                    myID: arg0,
                    myList: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var6.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var6.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_248 = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.method_246 = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.method_456 = () => {
            var6.method_380();
        };
        this.method_457 = (arg0: unknown) => {
            var6.method_454(arg0 as number);
        };
        const var3 = this.method_247;
        let var4: {} | null = null;
        let var5: {} | null = null;

        var1 = arg0.js5ResourceProvider as {
            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_2306;
        var5 = arg0.field_1634;

        const var6 = new LRUCache({ cacheSize: 64 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 20,

            // 855 obf: bootstrap.bga._qk
            method_452(arg0: Texture2D): void {
                arg0.method_90();
            },

            // 855 obf: bootstrap.bga._ql
            method_451(arg0: Texture2D): void {
                arg0.method_91();
            }
        });
        const var8 = this.list;
        const var9 = this.method_248;
        const var10 = this.method_246;
        const var11 = this.method_456;
        const var12 = this.method_457;
    }
}
