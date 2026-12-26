import type { SkillDefaults } from '../config/defaults/SkillDefaults';
import type { VarTypeList } from '../config/vartype/VarTypeList';
import type { VarBitTypeList } from '../config/vartype/bit/VarBitTypeList';
import type { Packet } from '../../../bytepacking/Packet';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerGroupBanned } from './PlayerGroupBanned';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';

// 858 obf: bootstrap.bej.b
const field_4179 = 1;
// 858 obf: bootstrap.bej.c
const field_4180 = 1;
// 858 obf: bootstrap.bej.a
const field_4181 = 2;
// 858 obf: bootstrap.bej.d
const field_4182 = 4;

// 858 obf: bootstrap.bej
export class PlayerGroup {
    // 858 obf: bootstrap.bej._lyy
    readonly method_2073: () => number;

    // 858 obf: bootstrap.bej._fey
    readonly getDisplayName: () => string;

    // 858 obf: bootstrap.bej._exn
    readonly membersOnly: () => boolean;

    // 858 obf: bootstrap.bej._lyz
    readonly method_2074: () => number;

    // 858 obf: bootstrap.bej._lza
    readonly method_2075: () => VarContainerSparse;

    // 858 obf: bootstrap.bej._bgm
    readonly getMembers: () => PlayerGroupMember[];

    // 858 obf: bootstrap.bej._lzb
    readonly method_2076: () => PlayerGroupBanned[];

    // 858 obf: bootstrap.bej._lzc
    readonly method_2077: () => number;

    // 858 obf: bootstrap.bej._dvr
    readonly method_2078: () => number;

    // 858 obf: bootstrap.bej._lze
    readonly method_2079: () => void;

    // 858 obf: bootstrap.bej._lzf
    readonly method_2080: () => number;

    // 858 obf: bootstrap.bej._lzh
    readonly method_2081: (arg0: number) => PlayerGroupMember | undefined;

    // 858 obf: bootstrap.bej._lzi
    readonly method_2082: (arg0: number) => PlayerGroupBanned | undefined;

    // 858 obf: bootstrap.bej._lzj
    readonly method_2083: (arg0: PlayerGroupMember) => void;

    // 858 obf: bootstrap.bej._lzl
    readonly method_2084: (arg0: number) => void;

    // 858 obf: bootstrap.bej._lzn
    readonly method_2085: (arg0: PlayerGroupBanned) => void;

    // 858 obf: bootstrap.bej._lzp
    readonly method_2086: (arg0: number) => void;

    // 858 obf: bootstrap.bej._lzq
    readonly method_2087: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bej._lzr
    readonly method_2088: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bej._lzt
    readonly method_2089: (arg0: number) => void;

    // 858 obf: bootstrap.bej._lzu
    readonly method_2090: (arg0: number, arg1: boolean) => void;

    // 858 obf: bootstrap.bej._lzw
    readonly method_2091: (arg0: number, arg1: number) => void;

    // 858 obf: bootstrap.bej._lzy
    readonly method_2092: () => void;

    // 858 obf: bootstrap.bej._maa
    readonly method_2093: () => void;

    // 858 obf: bootstrap.bej._mac
    readonly method_2094: (arg0: number, arg1: PlayerGroupMember) => void;

    // 858 obf: bootstrap.bej.decode
    readonly decode: (
        arg0: Packet,
        arg1: {
            // 858 obf: bootstrap._mno
            getVarPlayerTypeList: () => VarTypeList;

            // 858 obf: bootstrap._mnq
            getVarPlayerGroupTypeList: () => VarTypeList;

            // 858 obf: bootstrap._cay
            getSkillDefaults: () => SkillDefaults;
            getVarBitTypeList?: () => VarBitTypeList;
        }
    ) => boolean;

    // 858 obf: bootstrap.bej.<init>
    constructor() {
        let var1: number;
        let var2: string;
        let var3: boolean;
        let var4: number;
        let var5: VarContainerSparse;
        let var6: PlayerGroupMember[];
        let var7: PlayerGroupBanned[];
        let var8 = -1;
        let var9: number;
        let var10: number;
        let var11: number;
        const method_6615 = (): void => {
            let var1 = -1;
            let var2 = -1;
            for (let var3 = 0; var3 < var6.length; var3++) {
                const var4 = var6[var3];
                const var5 = var4.getRank();
                if (var5 > var1) {
                    var1 = var5;
                    var2 = var3;
                }
            }
            var8 = var2;
        };
        this.method_2073 = () => {
            return var1;
        };
        this.getDisplayName = () => {
            return var2;
        };
        this.membersOnly = () => {
            return var3;
        };
        this.method_2074 = () => {
            return var4;
        };
        this.method_2075 = () => {
            return var5;
        };
        this.getMembers = () => {
            return var6;
        };
        this.method_2076 = () => {
            return var7;
        };
        this.method_2077 = () => {
            return var8;
        };
        this.method_2078 = () => {
            return var9;
        };
        this.method_2079 = () => {
            var9++;
        };
        this.method_2080 = () => {
            if (var6.length === 0) {
                return PlayerGroupMemberStatus.NOT_READY;
            }
            const var1 = var6[0].getStatus();
            const selector = var1;
            if (selector === PlayerGroupMemberStatus.GAME_LOADING || selector === PlayerGroupMemberStatus.TELEPORTED) {
                return var1;
            } else {
                for (let var2 = 0; var2 < var6.length; var2++) {
                    const var3 = var6[var2];
                    if (var3.getStatus() === PlayerGroupMemberStatus.NOT_READY) {
                        return PlayerGroupMemberStatus.NOT_READY;
                    }
                }
                return PlayerGroupMemberStatus.field_1784;
            }
        };
        this.method_2081 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var6[arg0];
        };
        this.method_2082 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var7[arg0];
        };
        this.method_2083 = (arg0: PlayerGroupMember) => {
            var6.push(arg0);
            method_6615();
        };
        this.method_2084 = (arg0: number) => {
            var6.splice(arg0, 1);
            method_6615();
        };
        this.method_2085 = (arg0: PlayerGroupBanned) => {
            var7.push(arg0);
        };
        this.method_2086 = (arg0: number) => {
            var7.splice(arg0, 1);
        };
        this.method_2087 = (arg0: number, arg1: number) => {
            var6[arg0].method_654(arg1);
            method_6615();
        };
        this.method_2088 = (arg0: number, arg1: number) => {
            const var1 = var6[arg0];
            var1.method_651(arg1);
            var1.method_653(true);
        };
        this.method_2089 = (arg0: number) => {
            const var1 = var6[arg0];
            var1.method_653(false);
        };
        this.method_2090 = (arg0: number, arg1: boolean) => {
            const var1 = var6[arg0];
            var1.method_595(arg1 ? PlayerGroupMemberStatus.field_1784 : PlayerGroupMemberStatus.NOT_READY);
        };
        this.method_2091 = (arg0: number, arg1: number) => {
            var6[arg0].setTeam(arg1);
        };
        this.method_2092 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_595(PlayerGroupMemberStatus.GAME_LOADING);
            }
        };
        this.method_2093 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_595(PlayerGroupMemberStatus.TELEPORTED);
            }
        };
        this.method_2094 = (arg0: number, arg1: PlayerGroupMember) => {
            const var1 = var6[arg0];
            var1.method_656(arg1);
        };
        this.decode = (
            arg0: Packet,
            arg1: {
                // 858 obf: bootstrap._mno
                getVarPlayerTypeList: () => VarTypeList;

                // 858 obf: bootstrap._mnq
                getVarPlayerGroupTypeList: () => VarTypeList;

                // 858 obf: bootstrap._cay
                getSkillDefaults: () => SkillDefaults;
                getVarBitTypeList?: () => VarBitTypeList;
            }
        ) => {
            const var1_2 = arg0.g1();
            if (var1_2 <= 0 || var1_2 > field_4179) {
                throw new Error('1328 ' + var1_2 + '1328 ' + field_4179 + '1328 ');
            }
            const var2_2 = arg0.g1();
            var3 = (var2_2 & field_4180) !== 0;
            var9 = arg0.g4();
            arg0.g2();
            var1 = arg0.g6();
            var2 = arg0.gjstr();
            var4 = arg0.g2s();
            var10 = arg0.g4();
            arg0.g2();
            var11 = arg0.g6();
            const var3_2 = arg0.g2();
            var6 = new Array<PlayerGroupMember>(var3_2);
            for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
                var6[var4_2] = new PlayerGroupMember(arg0, arg1);
            }
            const var5_2 = arg0.g2();
            var7 = new Array<PlayerGroupBanned>(var5_2);
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                var7[var6_2] = new PlayerGroupBanned(arg0);
            }
            var5 = VarContainerSparse();
            const var7_2 = arg0.g2();
            for (let var8 = 0; var8 < var7_2; var8++) {
                const var9_2 = arg1.getVarPlayerGroupTypeList().method_645(arg0);
                if (var9_2 === null) {
                    return false;
                }
                var5.method_641(var9_2.id, var9_2.value);
            }
            method_6615();
            return true;
        };
    }
}
