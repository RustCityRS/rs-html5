import type { class_45 } from '../../../unidentified/class_45';
import type { VarTypeList } from '../config/vartype/VarTypeList';
import type { VarBitTypeList } from '../config/vartype/bit/VarBitTypeList';
import type { Packet } from '../../../bytepacking/Packet';
import { class_77 } from '../../../unidentified/class_77';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';

// 831 obf: bootstrap.be.b
const field_6630 = 1;
// 831 obf: bootstrap.be.c
const field_6631 = 1;
// 831 obf: bootstrap.be.a
const field_6632 = 2;
// 831 obf: bootstrap.be.d
const field_6633 = 4;

// 831 obf: bootstrap.be
export class PlayerGroup {
    // 831 obf: bootstrap.be._mal
    readonly method_3763: () => unknown;

    // 831 obf: bootstrap.be._fiv
    readonly getDisplayName: () => unknown;

    // 831 obf: bootstrap.be._fbf
    readonly method_3286: () => boolean;

    // 831 obf: bootstrap.be._mam
    readonly method_3764: () => unknown;

    // 831 obf: bootstrap.be._mao
    readonly method_3765: () => VarContainerSparse;

    // 831 obf: bootstrap.be._bgo
    readonly method_3534: () => PlayerGroupMember[];

    // 831 obf: bootstrap.be._maq
    readonly method_3766: () => class_77[];

    // 831 obf: bootstrap.be._mas
    readonly method_3767: () => number;

    // 831 obf: bootstrap.be._dyh
    readonly method_3768: () => number;

    // 831 obf: bootstrap.be._mau
    readonly method_3769: () => void;

    // 831 obf: bootstrap.be._mav
    readonly method_3770: () => number;

    // 831 obf: bootstrap.be._maw
    readonly method_2366: (arg0: number) => PlayerGroupMember | undefined;

    // 831 obf: bootstrap.be._may
    readonly method_2367: (arg0: number) => class_77 | undefined;

    // 831 obf: bootstrap.be._maz
    readonly method_3771: (arg0: PlayerGroupMember) => void;

    // 831 obf: bootstrap.be._mbb
    readonly method_3772: (arg0: number) => void;

    // 831 obf: bootstrap.be._mbc
    readonly method_3773: (arg0: class_77) => void;

    // 831 obf: bootstrap.be._mbe
    readonly method_3774: (arg0: number) => void;

    // 831 obf: bootstrap.be._mbf
    readonly method_3775: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.be._mbg
    readonly method_3776: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.be._mbi
    readonly method_3777: (arg0: number) => void;

    // 831 obf: bootstrap.be._mbk
    readonly method_3778: (arg0: number, arg1: boolean) => void;

    // 831 obf: bootstrap.be._mbl
    readonly method_3779: (arg0: number, arg1: number) => void;

    // 831 obf: bootstrap.be._mbm
    readonly method_3780: () => void;

    // 831 obf: bootstrap.be._mbo
    readonly method_3781: () => void;

    // 831 obf: bootstrap.be._mbp
    readonly method_3782: (arg0: number, arg1: PlayerGroupMember) => void;

    // 831 obf: bootstrap.be.decode
    readonly decode: (
        arg0: Packet,
        arg1: {
            // 831 obf: bootstrap._mpa
            method_3295: () => VarTypeList;

            // 831 obf: bootstrap._mpb
            method_3783: () => VarTypeList;

            // 831 obf: bootstrap._caw
            method_3292: () => class_45;
            method_3786?: () => VarBitTypeList;
        }
    ) => boolean;

    // 831 obf: bootstrap.be.<init>
    constructor() {
        let var1: number;
        let var2: string;
        let var3: boolean;
        let var4: number;
        let var5: VarContainerSparse;
        let var6: PlayerGroupMember[];
        let var7: class_77[];
        let var8 = -1;
        let var9: number;
        let var10: number;
        let var11: number;
        const method_7989 = (): void => {
            let var1 = -1;
            let var2 = -1;
            for (let var3 = 0; var3 < var6.length; var3++) {
                const var4 = var6[var3];
                const var5 = var4.method_2600();
                if (var5 > var1) {
                    var1 = var5;
                    var2 = var3;
                }
            }
            var8 = var2;
        };
        this.method_3763 = () => {
            return var1;
        };
        this.getDisplayName = () => {
            return var2;
        };
        this.method_3286 = () => {
            return var3;
        };
        this.method_3764 = () => {
            return var4;
        };
        this.method_3765 = () => {
            return var5;
        };
        this.method_3534 = () => {
            return var6;
        };
        this.method_3766 = () => {
            return var7;
        };
        this.method_3767 = () => {
            return var8;
        };
        this.method_3768 = () => {
            return var9;
        };
        this.method_3769 = () => {
            var9++;
        };
        this.method_3770 = () => {
            if (var6.length === 0) {
                return PlayerGroupMemberStatus.field_4083;
            }
            const var1 = var6[0].method_1202();
            const selector = var1;
            if (selector === PlayerGroupMemberStatus.field_4085 || selector === PlayerGroupMemberStatus.field_4086) {
                return var1;
            } else {
                for (let var2 = 0; var2 < var6.length; var2++) {
                    const var3 = var6[var2];
                    if (var3.method_1202() === PlayerGroupMemberStatus.field_4083) {
                        return PlayerGroupMemberStatus.field_4083;
                    }
                }
                return PlayerGroupMemberStatus.field_4084;
            }
        };
        this.method_2366 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var6[arg0];
        };
        this.method_2367 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var7[arg0];
        };
        this.method_3771 = (arg0: PlayerGroupMember) => {
            var6.push(arg0);
            method_7989();
        };
        this.method_3772 = (arg0: number) => {
            var6.splice(arg0, 1);
            method_7989();
        };
        this.method_3773 = (arg0: class_77) => {
            var7.push(arg0);
        };
        this.method_3774 = (arg0: number) => {
            var7.splice(arg0, 1);
        };
        this.method_3775 = (arg0: number, arg1: number) => {
            var6[arg0].method_3304(arg1);
            method_7989();
        };
        this.method_3776 = (arg0: number, arg1: number) => {
            const var1 = var6[arg0];
            var1.method_3301(arg1);
            var1.method_3303(true);
        };
        this.method_3777 = (arg0: number) => {
            const var1 = var6[arg0];
            var1.method_3303(false);
        };
        this.method_3778 = (arg0: number, arg1: boolean) => {
            const var1 = var6[arg0];
            var1.method_1962(arg1 ? PlayerGroupMemberStatus.field_4084 : PlayerGroupMemberStatus.field_4083);
        };
        this.method_3779 = (arg0: number, arg1: number) => {
            var6[arg0].method_3265(arg1);
        };
        this.method_3780 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_1962(PlayerGroupMemberStatus.field_4085);
            }
        };
        this.method_3781 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_1962(PlayerGroupMemberStatus.field_4086);
            }
        };
        this.method_3782 = (arg0: number, arg1: PlayerGroupMember) => {
            const var1 = var6[arg0];
            var1.method_3306(arg1);
        };
        this.decode = (
            arg0: Packet,
            arg1: {
                // 831 obf: bootstrap._mpa
                method_3295: () => VarTypeList;

                // 831 obf: bootstrap._mpb
                method_3783: () => VarTypeList;

                // 831 obf: bootstrap._caw
                method_3292: () => class_45;
                method_3786?: () => VarBitTypeList;
            }
        ) => {
            const var1_2 = arg0.g1();
            if (var1_2 <= 0 || var1_2 > field_6630) {
                throw new Error('463 ' + var1_2 + '463 ' + field_6630 + '463 ');
            }
            const var2_2 = arg0.g1();
            var3 = (var2_2 & field_6631) !== 0;
            var9 = arg0.g4();
            arg0.method_226();
            var1 = arg0.method_230();
            var2 = arg0.method_241();
            var4 = arg0.method_227();
            var10 = arg0.g4();
            arg0.method_226();
            var11 = arg0.method_230();
            const var3_2 = arg0.method_226();
            var6 = new Array<PlayerGroupMember>(var3_2);
            for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
                var6[var4_2] = new PlayerGroupMember(arg0, arg1);
            }
            const var5_2 = arg0.method_226();
            var7 = new Array<class_77>(var5_2);
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                var7[var6_2] = new class_77(arg0);
            }
            var5 = VarContainerSparse();
            const var7_2 = arg0.method_226();
            for (let var8 = 0; var8 < var7_2; var8++) {
                const var9_2 = arg1.method_3783().method_3296(arg0);
                if (var9_2 === null) {
                    return false;
                }
                var5.method_1597(var9_2.id, var9_2.value);
            }
            method_7989();
            return true;
        };
    }
}
