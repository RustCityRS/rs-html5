import type { Packet } from '../bytepacking/Packet';
import type { class_136 } from './class_136';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 783 obf: bootstrap.bga
export class class_21 {
    // 783 obf: bootstrap.bga._qu
    readonly method_1844;

    // 783 obf: bootstrap.bga._pu
    method_1892: () => number;

    // 783 obf: bootstrap.bga._dxb
    readonly method_3282: () => LRUCache;

    // 783 obf: bootstrap.bga._dxd
    readonly method_3283: () => LRUCache;

    // 783 obf: bootstrap.bga.list
    readonly list;

    // 783 obf: bootstrap.bga._re
    method_1894: () => void;

    // 783 obf: bootstrap.bga._rf
    readonly method_1895: (arg0: unknown) => void;

    // 783 obf: bootstrap.bga.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_21 = this;
        this.method_1844 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_1892 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_309(Js5Archive.field_1007)!.method_553();
            var4 =
                var5 * Js5ConfigGroup_.method_902(Js5ConfigGroup_.field_1129.field_1122) +
                var1!.method_309(Js5Archive.field_1007)!.method_310(var5);
        } else {
            throw new Error('1010 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 783 obf: bootstrap.bga._qc
            method_432(arg0: ModelRT7): void {
                arg0.method_65();
            },

            // 783 obf: bootstrap.bga._qd
            method_431(arg0: ModelRT7): void {
                arg0.method_66();
            }
        });
        this.method_3282 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 783 obf: bootstrap.bga._dxd
        this.method_3283 = () => {
            return var8;
        };
        // 783 obf: bootstrap.bga.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_1007,
                    Js5ConfigGroup_.method_903(arg0, Js5ConfigGroup_.field_1129.field_1122),
                    Js5ConfigGroup_.method_904(arg0, Js5ConfigGroup_.field_1129.field_1122),
                    Js5FetchPriority.field_393,
                    Js5ConfigGroup_.field_1129.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; field_169: class_21 }) => EffectAnimType) & typeof EffectAnimType)({
                    myID: arg0,
                    field_169: var2
                });
                if (var2_2 !== undefined) {
                    var1_2.decode(var2_2);
                }
                var6.put(var1_2, 1, arg0);
            }
            return var1_2;
        };
        // 783 obf: bootstrap.bga._re
        this.method_1894 = (): void => {
            var6.method_388();
        };
        this.method_1895 = (arg0: unknown): void => {
            var6.method_434(arg0 as number);
        };
    }
}
