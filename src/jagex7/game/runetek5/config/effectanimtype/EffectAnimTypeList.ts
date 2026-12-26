import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { EffectAnimType } from './EffectAnimType';

// 858 obf: bootstrap.bxo
export class EffectAnimTypeList {
    // 858 obf: bootstrap.bxo._qv
    readonly getJs5ResourceProvider;

    // 858 obf: bootstrap.bxo._qb
    readonly method_642: () => number;

    // 858 obf: bootstrap.bxo._dzg
    readonly getModelCache: () => LRUCache;

    // 858 obf: bootstrap.bxo._dzh
    readonly getUnlitModelCache: () => LRUCache;

    // 858 obf: bootstrap.bxo.list
    list;

    // 858 obf: bootstrap.bxo._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.bxo._rg
    readonly cleanCache: (arg0: unknown) => void;

    // 858 obf: bootstrap.bxo.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: EffectAnimTypeList = this;
        this.getJs5ResourceProvider = () => {
            return var1;
        };
        let var4 = 0;
        this.method_642 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider;
            const var5 = var1.getIndex(Js5Archive.JS5_CONFIG_SPOT)!.getHighestGroupId();
            var4 =
                var5 * Js5ConfigGroup_.getGroupSize(Js5ConfigGroup_.SPOTTYPE.fileBits) +
                var1.getIndex(Js5Archive.JS5_CONFIG_SPOT)!.getGroupFileArrayLength(var5);
        } else {
            throw new Error('979 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 858 obf: bootstrap.bxo._qg
            cacheAddListener(arg0: ModelRT7): void {
                arg0.incRefCount();
            },

            // 858 obf: bootstrap.bxo._qh
            cacheRemoveListener(arg0: ModelRT7): void {
                arg0.decRefCount();
            }
        });
        this.getModelCache = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 858 obf: bootstrap.bxo._dzh
        this.getUnlitModelCache = () => {
            return var8;
        };
        // 858 obf: bootstrap.bxo.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1.getFile(
                    Js5Archive.JS5_CONFIG_SPOT,
                    Js5ConfigGroup_.getClientGroupID(arg0, Js5ConfigGroup_.SPOTTYPE.fileBits),
                    Js5ConfigGroup_.getClientFileID(arg0, Js5ConfigGroup_.SPOTTYPE.fileBits),
                    Js5FetchPriority.SHARED,
                    Js5ConfigGroup_.SPOTTYPE.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (
                    EffectAnimType as ((arg0: { myID: unknown; myList: EffectAnimTypeList }) => EffectAnimType) & typeof EffectAnimType
                )({
                    myID: arg0,
                    myList: var2
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var6.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        // 858 obf: bootstrap.bxo._rf
        this.resetCache = (): void => {
            var6.reset();
        };
        this.cleanCache = (arg0: unknown): void => {
            var6.clean(arg0 as number);
        };
    }
}
