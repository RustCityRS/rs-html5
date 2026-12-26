import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqGroupType } from './SeqGroupType';

// 858 obf: bootstrap.bgm
export class SeqGroupTypeList {
    readonly #field_3: {
        // 858 obf: bootstrap._qia
        getIndex: (arg0: unknown, arg1: number) => { getHighestGroupId: () => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
    } | null = null;
    readonly #field_4: number;
    readonly #field_6;

    // 858 obf: bootstrap.bgm.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('1394 ');
        }

        this.#field_6 = new LRUCache<SeqGroupType>({ cacheSize: 64 });

        (this.#field_3 as
            | {
                  // 858 obf: bootstrap._qia
                  getIndex: (arg0: unknown, arg1: number) => { getHighestGroupId: () => number };

                  // 858 obf: bootstrap.getFile
                  getFile: (arg0: unknown, arg1: number, arg2: unknown, arg3: number) => Packet | null | undefined;
              }
            | {}
            | null
            | undefined) = arg0.js5ResourceProvider;
        this.#field_4 = this.#field_3!.getIndex(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.SEQGROUPTYPE.groupId).getHighestGroupId();
    }

    // 858 obf: bootstrap.bgm._qb
    method_642(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bgm.list
    list(arg0: number): SeqGroupType | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(Js5Archive.JS5_CONFIG, Js5ConfigGroup_.SEQGROUPTYPE.groupId, arg0, Js5FetchPriority.SHARED);
            if (var2 === null) {
                return null;
            }
            var1 = new SeqGroupType(arg0, this);
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 858 obf: bootstrap.bgm._rf
    resetCache(): void {
        this.#field_6.reset();
    }

    // 858 obf: bootstrap.bgm._rg
    cleanCache(arg0: number): void {
        this.#field_6.clean(arg0 * 10);
    }
}
