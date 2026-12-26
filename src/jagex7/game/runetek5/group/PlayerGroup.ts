import type { class_125 } from '../../../unidentified/class_125';
import type { VarTypeList } from '../config/vartype/VarTypeList';
import type { VarBitTypeList } from '../config/vartype/bit/VarBitTypeList';
import type { Packet } from '../../../bytepacking/Packet';
import { class_78 } from '../../../unidentified/class_78';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';

// 854 obf: bootstrap.btl.b
const field_6028 = 1;
// 854 obf: bootstrap.btl.c
const field_6029 = 1;
// 854 obf: bootstrap.btl.a
const field_6030 = 2;
// 854 obf: bootstrap.btl.d
const field_6031 = 4;

// 854 obf: bootstrap.btl
export class PlayerGroup {
    // 854 obf: bootstrap.btl._lzf
    readonly method_2846: () => unknown;

    // 854 obf: bootstrap.btl._ffs
    readonly getDisplayName: () => unknown;

    // 854 obf: bootstrap.btl._eyd
    readonly method_2803: () => boolean;

    // 854 obf: bootstrap.btl._lzh
    readonly method_2847: () => unknown;

    // 854 obf: bootstrap.btl._lzi
    readonly method_2836: () => VarContainerSparse;

    // 854 obf: bootstrap.btl._bfu
    readonly method_2848: () => PlayerGroupMember[];

    // 854 obf: bootstrap.btl._lzk
    readonly method_2849: () => class_78[];

    // 854 obf: bootstrap.btl._lzl
    readonly method_2850: () => number;

    // 854 obf: bootstrap.btl._dvr
    readonly method_2838: () => number;

    // 854 obf: bootstrap.btl._lzm
    readonly method_2842: () => void;

    // 854 obf: bootstrap.btl._lzo
    readonly method_2851: () => number;

    // 854 obf: bootstrap.btl._lzp
    readonly method_2787: (arg0: number) => PlayerGroupMember | undefined;

    // 854 obf: bootstrap.btl._lzq
    readonly method_2788: (arg0: number) => class_78 | undefined;

    // 854 obf: bootstrap.btl._lzs
    readonly method_2827: (arg0: PlayerGroupMember) => void;

    // 854 obf: bootstrap.btl._lzu
    readonly method_2828: (arg0: number) => void;

    // 854 obf: bootstrap.btl._lzv
    readonly method_2843: (arg0: class_78) => void;

    // 854 obf: bootstrap.btl._lzw
    readonly method_2829: (arg0: number) => void;

    // 854 obf: bootstrap.btl._lzy
    readonly method_2830: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.btl._lzz
    readonly method_2831: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.btl._mab
    readonly method_2832: (arg0: number) => void;

    // 854 obf: bootstrap.btl._mac
    readonly method_2833: (arg0: number, arg1: boolean) => void;

    // 854 obf: bootstrap.btl._mad
    readonly method_2837: (arg0: number, arg1: number) => void;

    // 854 obf: bootstrap.btl._mae
    readonly method_2844: () => void;

    // 854 obf: bootstrap.btl._maf
    readonly method_2845: () => void;

    // 854 obf: bootstrap.btl._mah
    readonly method_2834: (arg0: number, arg1: PlayerGroupMember) => void;

    // 854 obf: bootstrap.btl.decode
    readonly decode: (
        arg0: Packet,
        arg1: {
            // 854 obf: bootstrap._mno
            method_2812: () => VarTypeList;

            // 854 obf: bootstrap._mnq
            method_2835: () => VarTypeList;

            // 854 obf: bootstrap._cab
            method_2809: () => class_125;
            method_2841?: () => VarBitTypeList;
        }
    ) => boolean;

    // 854 obf: bootstrap.btl.<init>
    constructor() {
        let var1: number;
        let var2: string;
        let var3: boolean;
        let var4: number;
        let var5: VarContainerSparse;
        let var6: PlayerGroupMember[];
        let var7: class_78[];
        let var8 = -1;
        let var9: number;
        let var10: number;
        let var11: number;
        const method_7880 = (): void => {
            let var1 = -1;
            let var2 = -1;
            for (let var3 = 0; var3 < var6.length; var3++) {
                const var4 = var6[var3];
                const var5 = var4.method_2821();
                if (var5 > var1) {
                    var1 = var5;
                    var2 = var3;
                }
            }
            var8 = var2;
        };
        this.method_2846 = () => {
            return var1;
        };
        this.getDisplayName = () => {
            return var2;
        };
        this.method_2803 = () => {
            return var3;
        };
        this.method_2847 = () => {
            return var4;
        };
        this.method_2836 = () => {
            return var5;
        };
        this.method_2848 = () => {
            return var6;
        };
        this.method_2849 = () => {
            return var7;
        };
        this.method_2850 = () => {
            return var8;
        };
        this.method_2838 = () => {
            return var9;
        };
        this.method_2842 = () => {
            var9++;
        };
        this.method_2851 = () => {
            if (var6.length === 0) {
                return PlayerGroupMemberStatus.field_3309;
            }
            const var1 = var6[0].method_974();
            const selector = var1;
            if (selector === PlayerGroupMemberStatus.field_3311 || selector === PlayerGroupMemberStatus.field_3312) {
                return var1;
            } else {
                for (let var2 = 0; var2 < var6.length; var2++) {
                    const var3 = var6[var2];
                    if (var3.method_974() === PlayerGroupMemberStatus.field_3309) {
                        return PlayerGroupMemberStatus.field_3309;
                    }
                }
                return PlayerGroupMemberStatus.field_3310;
            }
        };
        this.method_2787 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var6[arg0];
        };
        this.method_2788 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var7[arg0];
        };
        this.method_2827 = (arg0: PlayerGroupMember) => {
            var6.push(arg0);
            method_7880();
        };
        this.method_2828 = (arg0: number) => {
            var6.splice(arg0, 1);
            method_7880();
        };
        this.method_2843 = (arg0: class_78) => {
            var7.push(arg0);
        };
        this.method_2829 = (arg0: number) => {
            var7.splice(arg0, 1);
        };
        this.method_2830 = (arg0: number, arg1: number) => {
            var6[arg0].method_2822(arg1);
            method_7880();
        };
        this.method_2831 = (arg0: number, arg1: number) => {
            const var1 = var6[arg0];
            var1.method_2818(arg1);
            var1.method_2820(true);
        };
        this.method_2832 = (arg0: number) => {
            const var1 = var6[arg0];
            var1.method_2820(false);
        };
        this.method_2833 = (arg0: number, arg1: boolean) => {
            const var1 = var6[arg0];
            var1.method_973(arg1 ? PlayerGroupMemberStatus.field_3310 : PlayerGroupMemberStatus.field_3309);
        };
        this.method_2837 = (arg0: number, arg1: number) => {
            var6[arg0].method_2823(arg1);
        };
        this.method_2844 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_973(PlayerGroupMemberStatus.field_3311);
            }
        };
        this.method_2845 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_973(PlayerGroupMemberStatus.field_3312);
            }
        };
        this.method_2834 = (arg0: number, arg1: PlayerGroupMember) => {
            const var1 = var6[arg0];
            var1.method_2825(arg1);
        };
        this.decode = (
            arg0: Packet,
            arg1: {
                // 854 obf: bootstrap._mno
                method_2812: () => VarTypeList;

                // 854 obf: bootstrap._mnq
                method_2835: () => VarTypeList;

                // 854 obf: bootstrap._cab
                method_2809: () => class_125;
                method_2841?: () => VarBitTypeList;
            }
        ) => {
            const var1_2 = arg0.g1();
            if (var1_2 <= 0 || var1_2 > field_6028) {
                throw new Error('1464 ' + var1_2 + '1464 ' + field_6028 + '1464 ');
            }
            const var2_2 = arg0.g1();
            var3 = (var2_2 & field_6029) !== 0;
            var9 = arg0.g4();
            arg0.method_112();
            var1 = arg0.method_166();
            var2 = arg0.method_111();
            var4 = arg0.method_163();
            var10 = arg0.g4();
            arg0.method_112();
            var11 = arg0.method_166();
            const var3_2 = arg0.method_112();
            var6 = new Array<PlayerGroupMember>(var3_2);
            for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
                var6[var4_2] = new PlayerGroupMember(arg0, arg1);
            }
            const var5_2 = arg0.method_112();
            var7 = new Array<class_78>(var5_2);
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                var7[var6_2] = new class_78(arg0);
            }
            var5 = VarContainerSparse();
            const var7_2 = arg0.method_112();
            for (let var8 = 0; var8 < var7_2; var8++) {
                const var9_2 = arg1.method_2835().method_2813(arg0);
                if (var9_2 === null) {
                    return false;
                }
                var5.method_2795(var9_2.id, var9_2.value);
            }
            method_7880();
            return true;
        };
    }
}
