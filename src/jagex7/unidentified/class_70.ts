import type { ConfigProvider } from '../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import type { Texture2D } from '../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { HitmarkType } from '../game/runetek5/config/hitmarktype/HitmarkType';

// 831 obf: bootstrap.bym
export class class_70 {
    // 831 obf: bootstrap.bym._rj
    readonly method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 831 obf: bootstrap.bym._qm
    readonly method_1997: () => {} | null;

    // 831 obf: bootstrap.bym._ql
    readonly method_1998: () => {} | null;

    // 831 obf: bootstrap.bym.list
    list: (arg0: unknown) => {} | null;

    // 831 obf: bootstrap.bym._duq
    readonly method_2000: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap.bym._dur
    readonly method_1996: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bym._ru
    readonly method_1987: () => void;

    // 831 obf: bootstrap.bym._rv
    readonly method_1988: (arg0: unknown) => void;

    // 831 obf: bootstrap.bym.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 831 obf: bootstrap._rc
        field_2470: unknown;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_2470 === undefined || arg0.field_1946 === undefined) {
            throw new Error('763 ');
        }
        let var1: {
            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1583 = () => {
            return var1;
        };
        this.method_1997 = () => var4;
        this.method_1998 = () => {
            return var5;
        };
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_1060,
                    Js5ConfigGroup_.field_1297.field_1267,
                    arg0,
                    Js5FetchPriority.field_1050,
                    Js5ConfigGroup_.field_1297.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (HitmarkType as ((arg0: { myID: unknown; myList: class_70 }) => HitmarkType) & typeof HitmarkType)({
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
        this.method_2000 = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.method_1996 = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.method_1987 = () => {
            var6.method_154();
        };
        this.method_1988 = (arg0: unknown) => {
            var6.method_160(arg0 as number);
        };
        const var3 = this.method_1583;
        let var4: {} | null = null;
        let var5: {} | null = null;

        var1 = arg0.js5ResourceProvider as {
            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_2470;
        var5 = arg0.field_1946;

        const var6 = new LRUCache({ cacheSize: 64 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 20,

            // 831 obf: bootstrap.bym._qr
            method_158(arg0: Texture2D): void {
                arg0.method_417();
            },

            // 831 obf: bootstrap.bym._qs
            method_157(arg0: Texture2D): void {
                arg0.method_418();
            }
        });
        const var8 = this.list;
        const var9 = this.method_2000;
        const var10 = this.method_1996;
        const var11 = this.method_1987;
        const var12 = this.method_1988;
    }
}
