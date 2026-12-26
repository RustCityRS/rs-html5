import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { MapElementType } from './MapElementType';

// 780 obf: bootstrap.hz
export class MapElementTypeList {
    // 780 obf: bootstrap.hz._qt
    readonly method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 780 obf: bootstrap.hz._pw
    readonly method_1920: () => {} | null;

    // 780 obf: bootstrap.hz._pz
    readonly method_1919: () => {} | null;

    // 780 obf: bootstrap.hz.list
    readonly list: (arg0: unknown) => {} | null;

    // 780 obf: bootstrap.hz._dsh
    readonly method_2078: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap.hz._dsj
    readonly method_2077: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.hz._rd
    readonly method_1807: () => void;

    // 780 obf: bootstrap.hz._re
    readonly method_1808: (arg0: unknown) => void;

    // 780 obf: bootstrap.hz.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._bo
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
        // 780 obf: bootstrap._ql
        field_2652: unknown;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_1427 === undefined || arg0.field_2652 === undefined) {
            throw new Error('1425 ');
        }
        let var1: {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1983 = () => {
            return var1;
        };
        this.method_1920 = () => {
            return var4;
        };
        this.method_1919 = () => var5;
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_353.field_327,
                    arg0,
                    Js5FetchPriority.field_574,
                    Js5ConfigGroup_.field_353.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new MapElementType({
                    myID: arg0,
                    field_2127: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var1_2 as { postDecode: () => void }).postDecode();
                (var6.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var6.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_2078 = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.method_2077 = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.method_1807 = () => {
            var6.method_179();
        };
        this.method_1808 = (arg0: unknown) => {
            var6.method_529(arg0 as number);
        };
        const var3 = this.method_1983;
        let var4: {} | null = null;
        let var5: {} | null = null;

        var1 = arg0.js5ResourceProvider as {
            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_1427;
        var5 = arg0.field_2652;

        const var6 = new LRUCache({ cacheSize: 2048 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 780 obf: bootstrap.hz._qd
            method_527(arg0: Texture2D): void {
                arg0.method_574();
            },

            // 780 obf: bootstrap.hz._qe
            method_526(arg0: Texture2D): void {
                arg0.method_582();
            }
        });
        const var8 = this.list;
        const var9 = this.method_2078;
        const var10 = this.method_2077;
        const var11 = this.method_1807;
        const var12 = this.method_1808;
    }
}
