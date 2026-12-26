import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { EnumType } from './EnumType';

// 858 obf: bootstrap.bbi
export class EnumTypeList {
    readonly #field_3: typeof Js5ResourceProvider | null;
    readonly #field_4: number;
    readonly #field_6;

    // 858 obf: bootstrap.bbi.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === null) {
            throw new Error('986 ');
        }

        this.#field_6 = new LRUCache<EnumType>({ cacheSize: 128 });

        this.#field_3 = arg0.js5ResourceProvider;
        const var7 = this.#field_3.getIndex(Js5Archive.JS5_CONFIG_ENUM)!.getHighestGroupId();
        this.#field_4 =
            var7 * Js5ConfigGroup_.getGroupSize(Js5ConfigGroup_.ENUMTYPE.fileBits) +
            this.#field_3.getIndex(Js5Archive.JS5_CONFIG_ENUM)!.getGroupFileArrayLength(var7);
    }

    // 858 obf: bootstrap.bbi._qb
    method_642(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bbi.list
    list(arg0: number): EnumType | null {
        let var1 = this.#field_6.find(arg0);
        if (var1 === null) {
            const var2 = this.#field_3!.getFile(
                Js5Archive.JS5_CONFIG_ENUM,
                Js5ConfigGroup_.getClientGroupID(arg0, Js5ConfigGroup_.ENUMTYPE.fileBits),
                Js5ConfigGroup_.getClientFileID(arg0, Js5ConfigGroup_.ENUMTYPE.fileBits),
                Js5FetchPriority.SHARED,
                Js5ConfigGroup_.ENUMTYPE.priority
            );
            if (var2 === null) {
                return null;
            }
            var1 = new EnumType({
                myID: arg0,
                myList: this
            });
            if (var2 !== undefined) {
                var1.decode(var2);
            }
            this.#field_6.put(var1, 1, arg0);
        }
        return var1;
    }

    // 858 obf: bootstrap.bbi._rf
    resetCache(): void {
        this.#field_6.reset();
    }

    // 858 obf: bootstrap.bbi._rg
    cleanCache(arg0: number): void {
        this.#field_6.clean(arg0);
    }
}
