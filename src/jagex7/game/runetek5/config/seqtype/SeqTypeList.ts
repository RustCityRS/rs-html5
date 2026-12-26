import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import type { SeqGroupTypeList } from './SeqGroupTypeList';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup_ } from '../Js5ConfigGroup';
import { SeqType } from './SeqType';

// 858 obf: bootstrap.hm
export class SeqTypeList {
    // 858 obf: bootstrap.hm._wqb
    readonly getSeqGroupTypeList;

    // 858 obf: bootstrap.hm._qb
    readonly method_642: () => number;

    // 858 obf: bootstrap.hm.list
    list: (arg0: number) => SeqType | null;

    // 858 obf: bootstrap.hm._wqf
    readonly method_616: (arg0: number) => {} | null;

    // 858 obf: bootstrap.hm._wqg
    readonly method_615: (arg0: number) => unknown;

    // 858 obf: bootstrap.hm._rf
    readonly resetCache: () => void;

    // 858 obf: bootstrap.hm._rg
    readonly cleanCache: (arg0: number) => void;

    // 858 obf: bootstrap.hm.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._qj
        modeGame: ModeGame | null | undefined;
        // 858 obf: bootstrap._qk
        field_1079: Language | null | undefined;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: typeof Js5ResourceProvider;
        // 858 obf: bootstrap._vob
        seqGroupTypeList: SeqGroupTypeList;
    }) {
        if (arg0.modeGame === undefined || arg0.field_1079 === undefined || arg0.js5ResourceProvider === undefined || arg0.seqGroupTypeList === undefined) {
            throw new Error('1758 ');
        }
        let method_6701: (arg0: number) => {} | null;

        let var4: SeqGroupTypeList | null | undefined = undefined;
        let var5: typeof Js5ResourceProvider | null = null;
        const var6 = null;
        let var7 = 0;
        const var9 = new LRUCache<SeqType>({ cacheSize: 512 });
        const var10 = new LRUCache({ cacheSize: 512 });

        var5 = arg0.js5ResourceProvider;
        var4 = arg0.seqGroupTypeList;
        const var11 = var5.getIndex(Js5Archive.JS5_CONFIG_SEQ)!.getHighestGroupId();
        var7 =
            var11 * Js5ConfigGroup_.getGroupSize(Js5ConfigGroup_.SEQTYPE.fileBits) +
            var5.getIndex(Js5Archive.JS5_CONFIG_SEQ)!.getGroupFileArrayLength(var11);

        const var8: SeqTypeList = this;
        this.getSeqGroupTypeList = () => {
            return var4;
        };
        this.method_642 = (): number => {
            return var7;
        };
        this.list = (arg0: number) => {
            let var1 = var9.find(arg0);
            if (var1 === null) {
                const var2 = var5.getFile(
                    Js5Archive.JS5_CONFIG_SEQ,
                    Js5ConfigGroup_.getClientGroupID(arg0, Js5ConfigGroup_.SEQTYPE.fileBits),
                    Js5ConfigGroup_.getClientFileID(arg0, Js5ConfigGroup_.SEQTYPE.fileBits),
                    Js5FetchPriority.SHARED,
                    Js5ConfigGroup_.SEQTYPE.priority
                );
                if (var2 === null) {
                    return null;
                }
                var1 = new SeqType(arg0, var8);
                if (var2 !== undefined) {
                    const var3 = var1.decode(var2);
                    if (var3 === null) {
                        return null;
                    }
                }
                var1.postDecode();
                var9.put(var1, 1, arg0);
            }
            return var1;
        };

        method_6701 = (arg0: number) => {
            let var1 = var10.find(arg0);
            if (var1 === null) {
                var1 = new AnimFrameset(arg0, var5, Js5Archive.JS5_BASES, Js5Archive.JS5_ANIMS);
                var10.put(var1, 1, arg0);
            }
            const var2 = Date.now();
            if ((var1 as { field_2336: unknown }).field_2336 === undefined || (var1 as { field_2336: number }).field_2336 < var2 - 5) {
                if (!(var1 as { method_699: () => unknown }).method_699()) {
                    (var1 as { field_2336: number }).field_2336 = var2;
                    return null;
                } else {
                    (var1 as { field_2336: unknown }).field_2336 = undefined;
                    return var1;
                }
            } else {
                return null;
            }
        };
        this.method_616 = method_6701;
        this.method_615 = (arg0: number) => {
            const var1_2 = method_6701(arg0 >>> 16);
            if (var1_2 !== null) {
                const var2 = (var1_2 as { method_619: () => unknown }).method_619();
                return (var2 as unknown[])[arg0 & 65535];
            } else {
                return null;
            }
        };

        this.resetCache = (): void => {
            var9.reset();
            var10.reset();
        };
        this.cleanCache = (arg0: number): void => {
            var9.clean(arg0 * 10);
            var10.clean(arg0 * 10);
        };
    }
}
