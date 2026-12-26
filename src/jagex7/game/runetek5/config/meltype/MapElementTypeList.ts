import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { MapElementType } from './MapElementType';

// 858 obf: bootstrap.cbl
export class MapElementTypeList {
    // 858 obf: bootstrap.cbl._qv
    readonly getJs5ResourceProvider: () => typeof Js5ResourceProvider;

    // 858 obf: bootstrap.cbl._qd
    readonly getVarTypeProvider: () => typeof ConfigProvider;

    // 858 obf: bootstrap.cbl._qe
    readonly getVarValueProvider: () => {} | null;

    // 858 obf: bootstrap.cbl.list
    list: (arg0: number) => MapElementType | null;

    // 858 obf: bootstrap.cbl._dsg
    readonly cacheSprite: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap.cbl._dsh
    readonly getCachedSprite: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.cbl._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.cbl._rg
    readonly cleanCache: (arg0: unknown) => void;

    // 858 obf: bootstrap.cbl.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
        // 858 obf: bootstrap._qo
        field_1861: PlayerVarDomain | null;
    }) {
        if (arg0.js5ResourceProvider === undefined || arg0.configProvider === undefined || arg0.field_1861 === undefined) {
            throw new Error('1711 ');
        }

        this.getJs5ResourceProvider = () => {
            return var1;
        };
        this.getVarTypeProvider = () => {
            return var4;
        };
        this.getVarValueProvider = () => var5;
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.MELTYPE.groupId,
                    arg0,
                    Js5FetchPriority.SHARED,
                    Js5ConfigGroup_.MELTYPE.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new MapElementType({
                    myID: arg0,
                    myList: this
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var1_2.postDecode();
                var6.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.cacheSprite = (arg0: unknown, arg1: unknown) => {
            (var7.put as ((arg0_2: typeof arg0, arg1_2: number, arg2: typeof arg1) => void) & typeof var7.put)(arg0, 1, arg1);
        };
        this.getCachedSprite = (arg0: unknown) => {
            return var7.find(arg0 as number);
        };
        this.resetCache = () => {
            var6.reset();
        };
        this.cleanCache = (arg0: unknown) => {
            var6.clean(arg0 as number);
        };
        const var3 = this.getJs5ResourceProvider;

        let var5: PlayerVarDomain | null = null;

        const var1 = arg0.js5ResourceProvider;
        const var4 = arg0.configProvider;
        var5 = arg0.field_1861;

        const var6 = new LRUCache<MapElementType>({ cacheSize: 2048 });
        const var7 = new LRUCache<Texture2D>({
            cacheSize: 256,

            // 858 obf: bootstrap.cbl._qg
            cacheAddListener(arg0: Texture2D): void {
                arg0.incRefCount();
            },

            // 858 obf: bootstrap.cbl._qh
            cacheRemoveListener(arg0: Texture2D): void {
                arg0.decRefCount();
            }
        });
        const var8 = this.list;
        const var9 = this.cacheSprite;
        const var10 = this.getCachedSprite;
        const var11 = this.resetCache;
        const var12 = this.cleanCache;
    }
}
