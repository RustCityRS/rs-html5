import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { MapElementType } from './MapElementType';

// 855 obf: bootstrap.bxi
export class MapElementTypeList {
    // 855 obf: bootstrap.bxi._rc
    readonly method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 855 obf: bootstrap.bxi._qe
    readonly method_1977: () => {} | null;

    // 855 obf: bootstrap.bxi._qg
    readonly method_1976: () => {} | null;

    // 855 obf: bootstrap.bxi.list
    list: (arg0: unknown) => {} | null;

    // 855 obf: bootstrap.bxi._drt
    readonly method_248: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap.bxi._drv
    readonly method_246: (arg0: unknown) => unknown;

    // 855 obf: bootstrap.bxi._rh
    readonly method_456: () => void;

    // 855 obf: bootstrap.bxi._rj
    readonly method_457: (arg0: unknown) => void;

    // 855 obf: bootstrap.bxi.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
        // 855 obf: bootstrap._qs
        field_2306: unknown;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_1634 === undefined || arg0.field_2306 === undefined) {
            throw new Error('1638 ');
        }
        let var1: {
            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_247 = () => {
            return var1;
        };
        this.method_1977 = () => {
            return var4;
        };
        this.method_1976 = () => var5;
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_391,
                    Js5ConfigGroup_.field_356.field_330,
                    arg0,
                    Js5FetchPriority.field_324,
                    Js5ConfigGroup_.field_356.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new MapElementType({
                    myID: arg0,
                    myList: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var1_2 as { postDecode: () => void }).postDecode();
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
        var4 = arg0.field_1634;
        var5 = arg0.field_2306;

        const var6 = new LRUCache({ cacheSize: 2048 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 855 obf: bootstrap.bxi._qk
            method_452(arg0: Texture2D): void {
                arg0.method_90();
            },

            // 855 obf: bootstrap.bxi._ql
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
