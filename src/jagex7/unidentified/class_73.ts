import type { ConfigProvider } from '../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { HitmarkType } from '../game/runetek5/config/hitmarktype/HitmarkType';

// 854 obf: bootstrap.bye
export class class_73 {
    // 854 obf: bootstrap.bye._rg
    readonly method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 854 obf: bootstrap.bye._qm
    readonly method_2019: () => {} | null;

    // 854 obf: bootstrap.bye._ql
    readonly method_2020: () => {} | null;

    // 854 obf: bootstrap.bye.list
    list: (arg0: unknown) => {} | null;

    // 854 obf: bootstrap.bye._dse
    readonly method_2439: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap.bye._dsg
    readonly method_2438: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.bye._rm
    readonly method_2071: () => void;

    // 854 obf: bootstrap.bye._ro
    readonly method_2072: (arg0: unknown) => void;

    // 854 obf: bootstrap.bye.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 854 obf: bootstrap._ra
        field_2245: unknown;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_2245 === undefined || arg0.field_1662 === undefined) {
            throw new Error('1770 ');
        }
        let var1: {
            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_2026 = () => {
            return var1;
        };
        this.method_2019 = () => var4;
        this.method_2020 = () => {
            return var5;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_652,
                    Js5ConfigGroup_.field_617.field_587,
                    arg0,
                    Js5FetchPriority.field_463,
                    Js5ConfigGroup_.field_617.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (HitmarkType as ((arg0: { myID: unknown; myList: class_73 }) => HitmarkType) & typeof HitmarkType)({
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
        this.method_2439 = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.method_2438 = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.method_2071 = () => {
            var6.method_64();
        };
        this.method_2072 = (arg0: unknown) => {
            var6.method_523(arg0 as number);
        };
        const var3 = this.method_2026;
        let var4: {} | null = null;
        let var5: {} | null = null;

        var1 = arg0.js5ResourceProvider as {
            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_2245;
        var5 = arg0.field_1662;

        const var6 = new LRUCache({ cacheSize: 64 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 20,

            // 854 obf: bootstrap.bye._qq
            method_521(arg0: Texture2D): void {
                arg0.method_129();
            },

            // 854 obf: bootstrap.bye._qr
            method_520(arg0: Texture2D): void {
                arg0.method_128();
            }
        });
        const var8 = this.list;
        const var9 = this.method_2439;
        const var10 = this.method_2438;
        const var11 = this.method_2071;
        const var12 = this.method_2072;
    }
}
