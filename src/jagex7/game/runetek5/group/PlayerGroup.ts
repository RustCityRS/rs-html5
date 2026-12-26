import type { class_110 } from '../../../unidentified/class_110';
import type { VarTypeList } from '../config/vartype/VarTypeList';
import type { VarBitTypeList } from '../config/vartype/bit/VarBitTypeList';
import type { Packet } from '../../../bytepacking/Packet';
import { class_124 } from '../../../unidentified/class_124';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';

// 855 obf: bootstrap.bdr.b
const field_7033 = 1;
// 855 obf: bootstrap.bdr.c
const field_7034 = 1;
// 855 obf: bootstrap.bdr.a
const field_7035 = 2;
// 855 obf: bootstrap.bdr.d
const field_7036 = 4;

// 855 obf: bootstrap.bdr
export class PlayerGroup {
    // 855 obf: bootstrap.bdr._lzg
    readonly method_3797: () => unknown;

    // 855 obf: bootstrap.bdr._ffa
    readonly getDisplayName: () => unknown;

    // 855 obf: bootstrap.bdr._exg
    readonly method_2795: () => boolean;

    // 855 obf: bootstrap.bdr._lzi
    readonly method_3796: () => unknown;

    // 855 obf: bootstrap.bdr._lzj
    readonly method_3995: () => VarContainerSparse;

    // 855 obf: bootstrap.bdr._bft
    readonly method_3763: () => PlayerGroupMember[];

    // 855 obf: bootstrap.bdr._lzk
    readonly method_3795: () => class_124[];

    // 855 obf: bootstrap.bdr._lzl
    readonly method_3794: () => number;

    // 855 obf: bootstrap.bdr._dux
    readonly method_3997: () => number;

    // 855 obf: bootstrap.bdr._lzm
    readonly method_4000: () => void;

    // 855 obf: bootstrap.bdr._lzn
    readonly method_3798: () => number;

    // 855 obf: bootstrap.bdr._lzo
    readonly method_3747: (arg0: number) => PlayerGroupMember | undefined;

    // 855 obf: bootstrap.bdr._lzp
    readonly method_3748: (arg0: number) => class_124 | undefined;

    // 855 obf: bootstrap.bdr._lzr
    readonly method_3987: (arg0: PlayerGroupMember) => void;

    // 855 obf: bootstrap.bdr._lzt
    readonly method_3988: (arg0: number) => void;

    // 855 obf: bootstrap.bdr._lzu
    readonly method_4001: (arg0: class_124) => void;

    // 855 obf: bootstrap.bdr._lzw
    readonly method_3989: (arg0: number) => void;

    // 855 obf: bootstrap.bdr._lzx
    readonly method_3990: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bdr._lzy
    readonly method_3991: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bdr._maa
    readonly method_3992: (arg0: number) => void;

    // 855 obf: bootstrap.bdr._mac
    readonly method_3993: (arg0: number, arg1: boolean) => void;

    // 855 obf: bootstrap.bdr._mad
    readonly method_3996: (arg0: number, arg1: number) => void;

    // 855 obf: bootstrap.bdr._maf
    readonly method_4002: () => void;

    // 855 obf: bootstrap.bdr._mah
    readonly method_4003: () => void;

    // 855 obf: bootstrap.bdr._mai
    readonly method_3994: (arg0: number, arg1: PlayerGroupMember) => void;

    // 855 obf: bootstrap.bdr.decode
    readonly decode: (
        arg0: Packet,
        arg1: {
            // 855 obf: bootstrap._mnz
            method_3921: () => VarTypeList;

            // 855 obf: bootstrap._moa
            method_3922: () => VarTypeList;

            // 855 obf: bootstrap._bzo
            method_3560: () => class_110;
            method_3920?: () => VarBitTypeList;
        }
    ) => boolean;

    // 855 obf: bootstrap.bdr.<init>
    constructor() {
        let var1: number;
        let var2: string;
        let var3: boolean;
        let var4: number;
        let var5: VarContainerSparse;
        let var6: PlayerGroupMember[];
        let var7: class_124[];
        let var8 = -1;
        let var9: number;
        let var10: number;
        let var11: number;
        const method_8040 = (): void => {
            let var1 = -1;
            let var2 = -1;
            for (let var3 = 0; var3 < var6.length; var3++) {
                const var4 = var6[var3];
                const var5 = var4.method_3503();
                if (var5 > var1) {
                    var1 = var5;
                    var2 = var3;
                }
            }
            var8 = var2;
        };
        this.method_3797 = () => {
            return var1;
        };
        this.getDisplayName = () => {
            return var2;
        };
        this.method_2795 = () => {
            return var3;
        };
        this.method_3796 = () => {
            return var4;
        };
        this.method_3995 = () => {
            return var5;
        };
        this.method_3763 = () => {
            return var6;
        };
        this.method_3795 = () => {
            return var7;
        };
        this.method_3794 = () => {
            return var8;
        };
        this.method_3997 = () => {
            return var9;
        };
        this.method_4000 = () => {
            var9++;
        };
        this.method_3798 = () => {
            if (var6.length === 0) {
                return PlayerGroupMemberStatus.field_3126;
            }
            const var1 = var6[0].method_1507();
            const selector = var1;
            if (selector === PlayerGroupMemberStatus.field_3128 || selector === PlayerGroupMemberStatus.field_3129) {
                return var1;
            } else {
                for (let var2 = 0; var2 < var6.length; var2++) {
                    const var3 = var6[var2];
                    if (var3.method_1507() === PlayerGroupMemberStatus.field_3126) {
                        return PlayerGroupMemberStatus.field_3126;
                    }
                }
                return PlayerGroupMemberStatus.field_3127;
            }
        };
        this.method_3747 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var6[arg0];
        };
        this.method_3748 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var7[arg0];
        };
        this.method_3987 = (arg0: PlayerGroupMember) => {
            var6.push(arg0);
            method_8040();
        };
        this.method_3988 = (arg0: number) => {
            var6.splice(arg0, 1);
            method_8040();
        };
        this.method_4001 = (arg0: class_124) => {
            var7.push(arg0);
        };
        this.method_3989 = (arg0: number) => {
            var7.splice(arg0, 1);
        };
        this.method_3990 = (arg0: number, arg1: number) => {
            var6[arg0].method_3985(arg1);
            method_8040();
        };
        this.method_3991 = (arg0: number, arg1: number) => {
            const var1 = var6[arg0];
            var1.method_3983(arg1);
            var1.method_3984(true);
        };
        this.method_3992 = (arg0: number) => {
            const var1 = var6[arg0];
            var1.method_3984(false);
        };
        this.method_3993 = (arg0: number, arg1: boolean) => {
            const var1 = var6[arg0];
            var1.method_1786(arg1 ? PlayerGroupMemberStatus.field_3127 : PlayerGroupMemberStatus.field_3126);
        };
        this.method_3996 = (arg0: number, arg1: number) => {
            var6[arg0].method_3431(arg1);
        };
        this.method_4002 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_1786(PlayerGroupMemberStatus.field_3128);
            }
        };
        this.method_4003 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_1786(PlayerGroupMemberStatus.field_3129);
            }
        };
        this.method_3994 = (arg0: number, arg1: PlayerGroupMember) => {
            const var1 = var6[arg0];
            var1.method_3986(arg1);
        };
        this.decode = (
            arg0: Packet,
            arg1: {
                // 855 obf: bootstrap._mnz
                method_3921: () => VarTypeList;

                // 855 obf: bootstrap._moa
                method_3922: () => VarTypeList;

                // 855 obf: bootstrap._bzo
                method_3560: () => class_110;
                method_3920?: () => VarBitTypeList;
            }
        ) => {
            const var1_2 = arg0.g1();
            if (var1_2 <= 0 || var1_2 > field_7033) {
                throw new Error('1255 ' + var1_2 + '1255 ' + field_7033 + '1255 ');
            }
            const var2_2 = arg0.g1();
            var3 = (var2_2 & field_7034) !== 0;
            var9 = arg0.g4();
            arg0.method_142();
            var1 = arg0.method_650();
            var2 = arg0.method_661();
            var4 = arg0.method_647();
            var10 = arg0.g4();
            arg0.method_142();
            var11 = arg0.method_650();
            const var3_2 = arg0.method_142();
            var6 = new Array<PlayerGroupMember>(var3_2);
            for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
                var6[var4_2] = new PlayerGroupMember(arg0, arg1);
            }
            const var5_2 = arg0.method_142();
            var7 = new Array<class_124>(var5_2);
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                var7[var6_2] = new class_124(arg0);
            }
            var5 = VarContainerSparse();
            const var7_2 = arg0.method_142();
            for (let var8 = 0; var8 < var7_2; var8++) {
                const var9_2 = arg1.method_3922().method_3639(arg0);
                if (var9_2 === null) {
                    return false;
                }
                var5.method_2919(var9_2.id, var9_2.value);
            }
            method_8040();
            return true;
        };
    }
}
