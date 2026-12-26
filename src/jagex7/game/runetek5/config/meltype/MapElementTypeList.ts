import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { MapElementType } from './MapElementType';

// 789 obf: bootstrap.nc
export class MapElementTypeList {
    // 789 obf: bootstrap.nc._qr
    readonly method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 789 obf: bootstrap.nc._pv
    readonly method_1869: () => {} | null;

    // 789 obf: bootstrap.nc._pw
    readonly method_1868: () => {} | null;

    // 789 obf: bootstrap.nc.list
    readonly list: (arg0: unknown) => {} | null;

    // 789 obf: bootstrap.nc._dtb
    readonly method_1867: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap.nc._dtc
    readonly method_1866: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.nc._rb
    readonly method_2065: () => void;

    // 789 obf: bootstrap.nc._rc
    readonly method_2066: (arg0: unknown) => void;

    // 789 obf: bootstrap.nc.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._bk
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
        // 789 obf: bootstrap._qj
        field_2225: unknown;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_1523 === undefined || arg0.field_2225 === undefined) {
            throw new Error('1251 ');
        }
        let var1: {
            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1591 = () => {
            return var1;
        };
        this.method_1869 = () => {
            return var4;
        };
        this.method_1868 = () => var5;
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_506.field_480,
                    arg0,
                    Js5FetchPriority.field_210,
                    Js5ConfigGroup_.field_506.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new MapElementType({
                    myID: arg0,
                    field_1624: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var1_2 as { postDecode: () => void }).postDecode();
                (var6.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var6.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_1867 = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.method_1866 = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.method_2065 = () => {
            var6.method_444();
        };
        this.method_2066 = (arg0: unknown) => {
            var6.method_588(arg0 as number);
        };
        const var3 = this.method_1591;
        let var4: {} | null = null;
        let var5: {} | null = null;

        var1 = arg0.js5ResourceProvider as {
            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_1523;
        var5 = arg0.field_2225;

        const var6 = new LRUCache({ cacheSize: 2048 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 789 obf: bootstrap.nc._qb
            method_586(arg0: Texture2D): void {
                arg0.method_166();
            },

            // 789 obf: bootstrap.nc._qc
            method_585(arg0: Texture2D): void {
                arg0.method_167();
            }
        });
        const var8 = this.list;
        const var9 = this.method_1867;
        const var10 = this.method_1866;
        const var11 = this.method_2065;
        const var12 = this.method_2066;
    }
}
