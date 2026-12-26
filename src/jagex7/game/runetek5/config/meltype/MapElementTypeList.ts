import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { MapElementType } from './MapElementType';

// 783 obf: bootstrap.bnb
export class MapElementTypeList {
    // 783 obf: bootstrap.bnb._qu
    readonly method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown } | null;

    // 783 obf: bootstrap.bnb._pw
    readonly method_1838: () => {} | null;

    // 783 obf: bootstrap.bnb._pz
    readonly method_1837: () => {} | null;

    // 783 obf: bootstrap.bnb.list
    readonly list: (arg0: unknown) => {} | null;

    // 783 obf: bootstrap.bnb._drl
    readonly method_1929: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap.bnb._drn
    readonly method_1928: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.bnb._re
    readonly method_1894: () => void;

    // 783 obf: bootstrap.bnb._rf
    readonly method_1895: (arg0: unknown) => void;

    // 783 obf: bootstrap.bnb.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._qk
        field_2053: unknown;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.field_2052 === undefined || arg0.field_2053 === undefined) {
            throw new Error('1710 ');
        }
        let var1: {
            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null = null;
        this.method_1844 = () => {
            return var1;
        };
        this.method_1838 = () => {
            return var4;
        };
        this.method_1837 = () => var5;
        this.list = (arg0: unknown) => {
            let var1_2 = var6.find(arg0 as number);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.field_1142.field_634,
                    arg0,
                    Js5FetchPriority.field_393,
                    Js5ConfigGroup_.field_1142.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new MapElementType({
                    myID: arg0,
                    field_169: this
                });
                if (var2_2 !== undefined) {
                    (var1_2 as { decode: (arg0: {}) => void }).decode(var2_2);
                }
                (var1_2 as { postDecode: () => void }).postDecode();
                (var6.put as ((arg0_2: typeof var1_2, arg1: number, arg2: typeof arg0) => void) & typeof var6.put)(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.method_1929 = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.method_1928 = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.method_1894 = () => {
            var6.method_388();
        };
        this.method_1895 = (arg0: unknown) => {
            var6.method_434(arg0 as number);
        };
        const var3 = this.method_1844;
        let var4: {} | null = null;
        let var5: {} | null = null;

        var1 = arg0.js5ResourceProvider as {
            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown) => unknown;
        } | null;
        var4 = arg0.field_2052;
        var5 = arg0.field_2053;

        const var6 = new LRUCache({ cacheSize: 2048 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 783 obf: bootstrap.bnb._qc
            method_432(arg0: Texture2D): void {
                arg0.method_65();
            },

            // 783 obf: bootstrap.bnb._qd
            method_431(arg0: Texture2D): void {
                arg0.method_66();
            }
        });
        const var8 = this.list;
        const var9 = this.method_1929;
        const var10 = this.method_1928;
        const var11 = this.method_1894;
        const var12 = this.method_1895;
    }
}
