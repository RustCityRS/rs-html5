import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { HeadbarType } from './HeadbarType';

// 858 obf: bootstrap.bjh
export class HeadbarTypeList {
    // 858 obf: bootstrap.bjh._qv
    readonly getJs5ResourceProvider: () => typeof Js5ResourceProvider;

    // 858 obf: bootstrap.bjh.list
    list: (arg0: number) => HeadbarType | null;

    // 858 obf: bootstrap.bjh._dsg
    readonly cacheSprite: (arg0: Texture2D, arg1: number) => void;

    // 858 obf: bootstrap.bjh._dsh
    readonly getCachedSprite: (arg0: number) => unknown;

    // 858 obf: bootstrap.bjh._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.bjh._rg
    readonly cleanCache: (arg0: unknown) => void;

    // 858 obf: bootstrap.bjh.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.js5ResourceProvider === undefined) {
            throw new Error('1526 ');
        }

        this.getJs5ResourceProvider = () => {
            return var1;
        };
        this.list = (arg0: number) => {
            let var1_2 = var4.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1.getFile(
                    Js5Archive.JS5_CONFIG,
                    Js5ConfigGroup_.HEADBARTYPE.groupId,
                    arg0,
                    Js5FetchPriority.SHARED,
                    Js5ConfigGroup_.HEADBARTYPE.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = new HeadbarType({
                    myID: arg0,
                    myList: this
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var4.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        this.cacheSprite = (arg0: Texture2D, arg1: number) => {
            var5.put(arg0, 1, arg1);
        };
        this.getCachedSprite = (arg0: number) => {
            return var5.find(arg0);
        };
        this.resetCache = () => {
            var4.reset();
        };
        this.cleanCache = (arg0: unknown) => {
            var4.clean(arg0 as number);
        };
        const var3 = this.getJs5ResourceProvider;

        const var1 = arg0.js5ResourceProvider;

        const var4 = new LRUCache<HeadbarType>({ cacheSize: 64 });
        const var5 = new LRUCache<Texture2D>({
            cacheSize: 20,

            // 858 obf: bootstrap.bjh._qg
            cacheAddListener(arg0: Texture2D): void {
                arg0.incRefCount();
            },

            // 858 obf: bootstrap.bjh._qh
            cacheRemoveListener(arg0: Texture2D): void {
                arg0.decRefCount();
            }
        });
        const var6 = this.list;
        const var7 = this.cacheSprite;
        const var8 = this.getCachedSprite;
        const var9 = this.resetCache;
        const var10 = this.cleanCache;
    }
}
