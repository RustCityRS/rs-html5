import type { class_2 } from '../../../unidentified/class_2';
import type { VarTypeList } from '../config/vartype/VarTypeList';
import type { Packet } from '../../../bytepacking/Packet';
import { class_74 } from '../../../unidentified/class_74';
import { class_114 } from '../../../unidentified/class_114';
import { class_85 } from '../../../unidentified/class_85';
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';

// 822 obf: bootstrap.but.b
const field_6792 = 1;
// 822 obf: bootstrap.but.c
const field_6793 = 1;
// 822 obf: bootstrap.but.a
const field_6794 = 2;
// 822 obf: bootstrap.but.d
const field_6795 = 4;

// 822 obf: bootstrap.but
export class PlayerGroup {
    // 822 obf: bootstrap.but._luf
    readonly method_3944: () => unknown;

    // 822 obf: bootstrap.but._fif
    readonly getDisplayName: () => unknown;

    // 822 obf: bootstrap.but._faz
    readonly method_2289: () => boolean;

    // 822 obf: bootstrap.but._luh
    readonly method_3943: () => unknown;

    // 822 obf: bootstrap.but._luj
    readonly method_3962: () => class_74;

    // 822 obf: bootstrap.but._bfz
    readonly method_3605: () => class_114[];

    // 822 obf: bootstrap.but._luk
    readonly method_3942: () => class_85[];

    // 822 obf: bootstrap.but._lul
    readonly method_3941: () => number;

    // 822 obf: bootstrap.but._dyc
    readonly method_2958: () => number;

    // 822 obf: bootstrap.but._lun
    readonly method_2961: () => void;

    // 822 obf: bootstrap.but._lup
    readonly method_3945: () => number;

    // 822 obf: bootstrap.but._luq
    readonly method_3939: (arg0: number) => class_114 | undefined;

    // 822 obf: bootstrap.but._lur
    readonly method_3940: (arg0: number) => class_85 | undefined;

    // 822 obf: bootstrap.but._lus
    readonly method_2950: (arg0: class_114) => void;

    // 822 obf: bootstrap.but._luu
    readonly method_2951: (arg0: number) => void;

    // 822 obf: bootstrap.but._luw
    readonly method_2962: (arg0: class_85) => void;

    // 822 obf: bootstrap.but._lux
    readonly method_2952: (arg0: number) => void;

    // 822 obf: bootstrap.but._luy
    readonly method_2953: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.but._lva
    readonly method_2954: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.but._lvc
    readonly method_2955: (arg0: number) => void;

    // 822 obf: bootstrap.but._lvd
    readonly method_2963: (arg0: number, arg1: boolean) => void;

    // 822 obf: bootstrap.but._lvf
    readonly method_2957: (arg0: number, arg1: number) => void;

    // 822 obf: bootstrap.but._lvg
    readonly method_2964: () => void;

    // 822 obf: bootstrap.but._lvh
    readonly method_2965: () => void;

    // 822 obf: bootstrap.but._lvi
    readonly method_2956: (arg0: number, arg1: class_114) => void;

    // 822 obf: bootstrap.but.decode
    readonly decode: (
        arg0: Packet,
        arg1: {
            // 822 obf: bootstrap._mja
            method_3964: () => VarTypeList;

            // 822 obf: bootstrap._mjc
            method_3963: () => VarTypeList;

            // 822 obf: bootstrap._cae
            method_2936: () => class_2;
        }
    ) => boolean;

    // 822 obf: bootstrap.but.<init>
    constructor() {
        let var1: number;
        let var2: string;
        let var3: boolean;
        let var4: number;
        let var5: class_74;
        let var6: class_114[];
        let var7: class_85[];
        let var8 = -1;
        let var9: number;
        let var10: number;
        let var11: number;
        const method_8002 = (): void => {
            let var1 = -1;
            let var2 = -1;
            for (let var3 = 0; var3 < var6.length; var3++) {
                const var4 = var6[var3];
                const var5 = var4.method_2191();
                if (var5 > var1) {
                    var1 = var5;
                    var2 = var3;
                }
            }
            var8 = var2;
        };
        this.method_3944 = () => {
            return var1;
        };
        this.getDisplayName = () => {
            return var2;
        };
        this.method_2289 = () => {
            return var3;
        };
        this.method_3943 = () => {
            return var4;
        };
        this.method_3962 = () => {
            return var5;
        };
        this.method_3605 = () => {
            return var6;
        };
        this.method_3942 = () => {
            return var7;
        };
        this.method_3941 = () => {
            return var8;
        };
        this.method_2958 = () => {
            return var9;
        };
        this.method_2961 = () => {
            var9++;
        };
        this.method_3945 = () => {
            if (var6.length === 0) {
                return PlayerGroupMemberStatus.field_3378;
            }
            const var1 = var6[0].method_1420();
            const selector = var1;
            if (selector === PlayerGroupMemberStatus.field_3380 || selector === PlayerGroupMemberStatus.field_3381) {
                return var1;
            } else {
                for (let var2 = 0; var2 < var6.length; var2++) {
                    const var3 = var6[var2];
                    if (var3.method_1420() === PlayerGroupMemberStatus.field_3378) {
                        return PlayerGroupMemberStatus.field_3378;
                    }
                }
                return PlayerGroupMemberStatus.field_3379;
            }
        };
        this.method_3939 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var6[arg0];
        };
        this.method_3940 = (arg0: number) => {
            if (arg0 === -1) {
                return undefined;
            }
            return var7[arg0];
        };
        this.method_2950 = (arg0: class_114) => {
            var6.push(arg0);
            method_8002();
        };
        this.method_2951 = (arg0: number) => {
            var6.splice(arg0, 1);
            method_8002();
        };
        this.method_2962 = (arg0: class_85) => {
            var7.push(arg0);
        };
        this.method_2952 = (arg0: number) => {
            var7.splice(arg0, 1);
        };
        this.method_2953 = (arg0: number, arg1: number) => {
            var6[arg0].method_2945(arg1);
            method_8002();
        };
        this.method_2954 = (arg0: number, arg1: number) => {
            const var1 = var6[arg0];
            var1.method_2942(arg1);
            var1.method_2944(true);
        };
        this.method_2955 = (arg0: number) => {
            const var1 = var6[arg0];
            var1.method_2944(false);
        };
        this.method_2963 = (arg0: number, arg1: boolean) => {
            const var1 = var6[arg0];
            var1.method_1979(arg1 ? PlayerGroupMemberStatus.field_3379 : PlayerGroupMemberStatus.field_3378);
        };
        this.method_2957 = (arg0: number, arg1: number) => {
            var6[arg0].method_2946(arg1);
        };
        this.method_2964 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_1979(PlayerGroupMemberStatus.field_3380);
            }
        };
        this.method_2965 = () => {
            for (let var1 = 0; var1 < var6.length; var1++) {
                const var2 = var6[var1];
                var2.method_1979(PlayerGroupMemberStatus.field_3381);
            }
        };
        this.method_2956 = (arg0: number, arg1: class_114) => {
            const var1 = var6[arg0];
            var1.method_2948(arg1);
        };
        this.decode = (
            arg0: Packet,
            arg1: {
                // 822 obf: bootstrap._mja
                method_3964: () => VarTypeList;

                // 822 obf: bootstrap._mjc
                method_3963: () => VarTypeList;

                // 822 obf: bootstrap._cae
                method_2936: () => class_2;
            }
        ) => {
            const var1_2 = arg0.g1();
            if (var1_2 <= 0 || var1_2 > field_6792) {
                throw new Error('1200 ' + var1_2 + '1200 ' + field_6792 + '1200 ');
            }
            const var2_2 = arg0.g1();
            var3 = (var2_2 & field_6793) !== 0;
            var9 = arg0.g4();
            arg0.method_116();
            var1 = arg0.method_831();
            var2 = arg0.method_841();
            var4 = arg0.method_572();
            var10 = arg0.g4();
            arg0.method_116();
            var11 = arg0.method_831();
            const var3_2 = arg0.method_116();
            var6 = new Array<class_114>(var3_2);
            for (let var4_2 = 0; var4_2 < var3_2; var4_2++) {
                var6[var4_2] = new class_114(arg0, arg1);
            }
            const var5_2 = arg0.method_116();
            var7 = new Array<class_85>(var5_2);
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                var7[var6_2] = new class_85(arg0);
            }
            var5 = new class_74();
            const var7_2 = arg0.method_116();
            for (let var8 = 0; var8 < var7_2; var8++) {
                const var9_2 = arg1.method_3963().method_3244(arg0);
                if (var9_2 === null) {
                    return false;
                }
                var5.method_1701(var9_2.id, var9_2.value);
            }
            method_8002();
            return true;
        };
    }
}
