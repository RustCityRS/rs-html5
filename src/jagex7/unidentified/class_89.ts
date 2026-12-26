import type { Packet } from '../bytepacking/Packet';
import type { class_65 } from './class_65';
import type { ModelRT7 } from '../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { LRUCache } from '../datastructure/LRUCache';
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../game/runetek5/config/Js5ConfigGroup';
import { EffectAnimType } from '../game/runetek5/config/effectanimtype/EffectAnimType';

// 855 obf: bootstrap.kj
export class class_89 {
    // 855 obf: bootstrap.kj._rc
    readonly method_247;

    // 855 obf: bootstrap.kj._qd
    method_1357: () => number;

    // 855 obf: bootstrap.kj._dyo
    readonly method_3444: () => LRUCache;

    // 855 obf: bootstrap.kj._dyq
    readonly method_3445: () => LRUCache;

    // 855 obf: bootstrap.kj.list
    list;

    // 855 obf: bootstrap.kj._rh
    method_456: () => void;

    // 855 obf: bootstrap.kj._rj
    readonly method_457: (arg0: unknown) => void;

    // 855 obf: bootstrap.kj.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }) {
        let var1: typeof Js5ResourceProvider | null = null;
        const var2: class_89 = this;
        this.method_247 = () => {
            return var1;
        };
        let var4 = 0;
        this.method_1357 = (): number => {
            return var4;
        };
        if (arg0.js5ResourceProvider !== undefined) {
            var1 = arg0.js5ResourceProvider as typeof Js5ResourceProvider | null;
            const var5 = var1!.method_155(Js5Archive.field_404)!.method_1591();
            var4 =
                var5 * Js5ConfigGroup_.method_169(Js5ConfigGroup_.field_343.field_336) +
                var1!.method_155(Js5Archive.field_404)!.method_156(var5);
        } else {
            throw new Error('906 ');
        }
        const var6 = new LRUCache<EffectAnimType>({ cacheSize: 64 });
        const var7 = new LRUCache<ModelRT7>({
            cacheSize: 50,

            // 855 obf: bootstrap.kj._qk
            method_452(arg0: ModelRT7): void {
                arg0.method_90();
            },

            // 855 obf: bootstrap.kj._ql
            method_451(arg0: ModelRT7): void {
                arg0.method_91();
            }
        });
        this.method_3444 = () => {
            return var7;
        };
        const var8 = new LRUCache({ cacheSize: 5 });
        // 855 obf: bootstrap.kj._dyq
        this.method_3445 = () => {
            return var8;
        };
        // 855 obf: bootstrap.kj.list
        this.list = (arg0: number) => {
            let var1_2 = var6.find(arg0);
            if (var1_2 === null) {
                const var2_2 = var1!.getFile(
                    Js5Archive.field_404,
                    Js5ConfigGroup_.method_170(arg0, Js5ConfigGroup_.field_343.field_336),
                    Js5ConfigGroup_.method_171(arg0, Js5ConfigGroup_.field_343.field_336),
                    Js5FetchPriority.field_324,
                    Js5ConfigGroup_.field_343.priority
                );
                if (var2_2 === null) {
                    return null;
                }
                var1_2 = (EffectAnimType as ((arg0: { myID: unknown; myList: class_89 }) => EffectAnimType) & typeof EffectAnimType)({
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
        // 855 obf: bootstrap.kj._rh
        this.method_456 = (): void => {
            var6.method_380();
        };
        this.method_457 = (arg0: unknown): void => {
            var6.method_454(arg0 as number);
        };
    }
}
