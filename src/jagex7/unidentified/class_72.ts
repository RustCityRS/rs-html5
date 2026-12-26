import type { Packet } from '../bytepacking/Packet';
// 783 obf: bootstrap.btu.R
let method_4214: (this: class_72, arg0: Packet) => void;

// 783 obf: bootstrap.btu.h
let field_4599: number;
// 783 obf: bootstrap.btu.s
let field_4600: number;
// 783 obf: bootstrap.btu.u
let field_4601: number;
// 783 obf: bootstrap.btu.v
let field_4602: number;

// 783 obf: bootstrap.btu.j
const field_4603 = 0;
// 783 obf: bootstrap.btu.aC
const field_4604 = 1;
// 783 obf: bootstrap.btu.P
const field_4605 = 2;
// 783 obf: bootstrap.btu.b
const field_4606 = 3;
// 783 obf: bootstrap.btu.q
const field_4607 = 4;
// 783 obf: bootstrap.btu.am
const field_4608 = 0;
// 783 obf: bootstrap.btu.ab
const field_4609 = 1;
// 783 obf: bootstrap.btu.ay
const field_4610 = 2;
// 783 obf: bootstrap.btu.az
const field_4611 = 0;
// 783 obf: bootstrap.btu.D
const field_4612 = 1;
// 783 obf: bootstrap.btu.ak
const field_4613 = 2;
// 783 obf: bootstrap.btu.ae
const field_4614 = 0;
// 783 obf: bootstrap.btu.U
const field_4615 = 1;
// 783 obf: bootstrap.btu.at
const field_4616 = 2;
// 783 obf: bootstrap.btu.M
const field_4617 = 3;
// 783 obf: bootstrap.btu.X
const field_4618 = 4;
// 783 obf: bootstrap.btu.L
const field_4619 = 5;
// 783 obf: bootstrap.btu.S
const field_4620 = 0;
// 783 obf: bootstrap.btu.n
const field_4621 = 1;
// 783 obf: bootstrap.btu.k
const field_4622 = 2;
// 783 obf: bootstrap.btu.ax
const field_4623 = 3;
// 783 obf: bootstrap.btu.aa
const field_4624 = 4;
// 783 obf: bootstrap.btu.ao
const field_4625 = 5;
// 783 obf: bootstrap.btu.aq
const field_4626 = 1;
// 783 obf: bootstrap.btu.ap
const field_4627 = 2;
// 783 obf: bootstrap.btu.t
const field_4628 = 4;
// 783 obf: bootstrap.btu.Z
const field_4629 = 8;
// 783 obf: bootstrap.btu.ag
const field_4630 = 16;
// 783 obf: bootstrap.btu.T
const field_4631 = 32;
// 783 obf: bootstrap.btu.al
const field_4632 = 64;
// 783 obf: bootstrap.btu.aj
const field_4633 = 128;
// 783 obf: bootstrap.btu.V
const field_4634 = 256;
// 783 obf: bootstrap.btu.aG
const field_4635 = 512;
// 783 obf: bootstrap.btu.aE
const field_4636 = 1024;
// 783 obf: bootstrap.btu.r
const field_4637 = 2048;
// 783 obf: bootstrap.btu.a
const field_4638 = 4096;
// 783 obf: bootstrap.btu.K
const field_4639 = 1;
// 783 obf: bootstrap.btu.af
const field_4640 = 2;
// 783 obf: bootstrap.btu.z
const field_4641 = 4;
// 783 obf: bootstrap.btu.au
const field_4642 = 8;
// 783 obf: bootstrap.btu.aD
const field_4643 = 16;
// 783 obf: bootstrap.btu.A
const field_4644 = 32;
// 783 obf: bootstrap.btu.aH
const field_4645 = 64;
// 783 obf: bootstrap.btu.ac
const field_4646 = 128;
// 783 obf: bootstrap.btu.G
const field_4647 = 256;
// 783 obf: bootstrap.btu.aF
const field_4648 = 512;
// 783 obf: bootstrap.btu.I
const field_4649 = 0;
// 783 obf: bootstrap.btu.an
const field_4650 = 1;
// 783 obf: bootstrap.btu.y
const field_4651 = 2;
// 783 obf: bootstrap.btu.Q
const field_4652 = 4;
// 783 obf: bootstrap.btu.N
const field_4653 = 1;
// 783 obf: bootstrap.btu.H
const field_4654 = 2;
// 783 obf: bootstrap.btu.x
const field_4655 = 4;
// 783 obf: bootstrap.btu.o
const field_4656 = 8;
// 783 obf: bootstrap.btu.h
field_4599 = 1;
// 783 obf: bootstrap.btu.s
field_4600 = 2;
// 783 obf: bootstrap.btu.u
field_4601 = 4;
// 783 obf: bootstrap.btu.v
field_4602 = 8;
// 783 obf: bootstrap.btu.h
field_4599 = 1;
// 783 obf: bootstrap.btu.s
field_4600 = 2;
// 783 obf: bootstrap.btu.u
field_4601 = 4;
// 783 obf: bootstrap.btu.v
field_4602 = 8;
// 783 obf: bootstrap.btu.m
const field_4657 = field_4599 | field_4600 | field_4601;
// 783 obf: bootstrap.btu.B
const field_4658 = field_4599 | field_4600 | field_4601 | field_4602;
// 783 obf: bootstrap.btu.aw
const field_4659 = 0;
// 783 obf: bootstrap.btu.ah
const field_4660 = 1;
// 783 obf: bootstrap.btu.Y
const field_4661 = 2;
// 783 obf: bootstrap.btu.O
const field_4662 = 3;
// 783 obf: bootstrap.btu.ai
const field_4663 = 4;
// 783 obf: bootstrap.btu.d
const field_4664 = 5;
// 783 obf: bootstrap.btu.e
const field_4665 = 6;
// 783 obf: bootstrap.btu.ar
const field_4666 = 7;
// 783 obf: bootstrap.btu.C
const field_4667 = 8;
// 783 obf: bootstrap.btu.W
const field_4668 = 9;
// 783 obf: bootstrap.btu.E
const field_4669 = 10;
// 783 obf: bootstrap.btu.aB
const field_4670 = 11;
// 783 obf: bootstrap.btu.f
const field_4671 = 12;
// 783 obf: bootstrap.btu.c
const field_4672 = 13;
// 783 obf: bootstrap.btu.ad
const field_4673 = 14;
// 783 obf: bootstrap.btu.g
const field_4674 = 15;
// 783 obf: bootstrap.btu.F
const field_4675 = 16;
// 783 obf: bootstrap.btu.aA
const field_4676 = 0;
// 783 obf: bootstrap.btu.i
const field_4677 = 1;
// 783 obf: bootstrap.btu.J
const field_4678 = 2;
// 783 obf: bootstrap.btu
export class class_72 {
    // 783 obf: bootstrap.btu.size
    size: number;
    // 783 obf: bootstrap.btu._cxn
    field_1044: number;
    // 783 obf: bootstrap.btu._dat
    field_1046!: number[];
    // 783 obf: bootstrap.btu._cxo
    field_1050: number;
    // 783 obf: bootstrap.btu._cxq
    field_1048: number;
    // 783 obf: bootstrap.btu._cxs
    field_1053: number;
    // 783 obf: bootstrap.btu._cxu
    field_1057: number;
    // 783 obf: bootstrap.btu._cxv
    field_1059: number;
    // 783 obf: bootstrap.btu._cxx
    field_1061: number;
    // 783 obf: bootstrap.btu._cxy
    field_1063: number;
    // 783 obf: bootstrap.btu._cya
    field_1065: number;
    // 783 obf: bootstrap.btu._cyc
    field_1055: number;
    // 783 obf: bootstrap.btu._cyd
    field_1067: number;
    // 783 obf: bootstrap.btu._cyf
    field_1045: number;
    // 783 obf: bootstrap.btu._dau
    field_1047!: number[];
    // 783 obf: bootstrap.btu._cyg
    field_1051: number;
    // 783 obf: bootstrap.btu._cyi
    field_1049: number;
    // 783 obf: bootstrap.btu._cyj
    field_1054: number;
    // 783 obf: bootstrap.btu._cyk
    readonly field_1058: number;
    // 783 obf: bootstrap.btu._cym
    readonly field_1060: number;
    // 783 obf: bootstrap.btu._cyn
    readonly field_1062: number;
    // 783 obf: bootstrap.btu._cyp
    readonly field_1064: number;
    // 783 obf: bootstrap.btu._cyq
    readonly field_1066: number;
    // 783 obf: bootstrap.btu._cyr
    readonly field_1056: number;
    // 783 obf: bootstrap.btu._cys
    readonly field_1068: number;
    // 783 obf: bootstrap.btu._cyu
    field_1052: number;
    // 783 obf: bootstrap.btu._cyw
    field_1069: number;
    // 783 obf: bootstrap.btu._cyx
    field_1070: number;
    // 783 obf: bootstrap.btu._cyy
    field_1071: number;
    // 783 obf: bootstrap.btu._cyz
    field_1072: number;
    // 783 obf: bootstrap.btu._czb
    field_1073: boolean;
    // 783 obf: bootstrap.btu._czc
    field_1074: boolean;
    // 783 obf: bootstrap.btu._czd
    field_1075: boolean;
    // 783 obf: bootstrap.btu._cze
    field_1076: boolean;
    // 783 obf: bootstrap.btu._czg
    field_1077: boolean;
    // 783 obf: bootstrap.btu._czh
    field_1078: number;
    // 783 obf: bootstrap.btu._czj
    field_1079: number;
    // 783 obf: bootstrap.btu._czl
    sunColour: number;
    // 783 obf: bootstrap.btu._czn
    field_1095: number;
    // 783 obf: bootstrap.btu._czo
    field_1096: number;
    // 783 obf: bootstrap.btu._czp
    field_1097: number;
    // 783 obf: bootstrap.btu._czq
    field_1098: number;
    // 783 obf: bootstrap.btu._czr
    field_1081: number;
    // 783 obf: bootstrap.btu._czt
    blendMode: number;
    // 783 obf: bootstrap.btu._cte
    alphaMode: number;
    // 783 obf: bootstrap.btu._czv
    field_1082: number;
    // 783 obf: bootstrap.btu._czx
    field_1083: number;
    // 783 obf: bootstrap.btu._czy
    field_1084: number;
    // 783 obf: bootstrap.btu._daa
    method_886: boolean;
    // 783 obf: bootstrap.btu._dac
    field_1099: number;
    // 783 obf: bootstrap.btu._dae
    field_1100: number;
    // 783 obf: bootstrap.btu._daf
    field_1101: number;
    // 783 obf: bootstrap.btu._dag
    field_1102: boolean;
    // 783 obf: bootstrap.btu._dai
    field_1103: number;
    // 783 obf: bootstrap.btu._dak
    field_1104: boolean;
    // 783 obf: bootstrap.btu._dal
    field_1105: boolean;
    // 783 obf: bootstrap.btu._dam
    field_1094: number;
    // 783 obf: bootstrap.btu._dao
    field_1093: number;
    // 783 obf: bootstrap.btu._dap
    field_1106: number;
    // 783 obf: bootstrap.btu._dar
    field_1107: number;
    // 783 obf: bootstrap.btu._dav
    field_1108!: number;
    // 783 obf: bootstrap.btu._dax
    field_1109!: number;
    // 783 obf: bootstrap.btu._daz
    field_1110!: number;
    // 783 obf: bootstrap.btu._dbb
    field_1111!: number;
    // 783 obf: bootstrap.btu._dbc
    field_1112!: number;
    // 783 obf: bootstrap.btu._dbe
    field_1113!: number;
    // 783 obf: bootstrap.btu._dbf
    field_1114!: number;

    // 783 obf: bootstrap.btu.<init>
    constructor(arg0: Packet | null);
    // 783 obf: bootstrap.btu.<init>
    constructor(arg0?: Packet | null) {
        if (arg0 === undefined) {
            throw new Error('971 ');
        }
        this.size = 64;
        this.field_1044 = -1;

        this.field_1050 = -1;
        this.field_1048 = -1;
        this.field_1053 = -1;
        this.field_1057 = -1;
        this.field_1059 = -1;
        this.field_1061 = -1;
        this.field_1063 = -1;
        this.field_1065 = -1;
        this.field_1055 = -1;
        this.field_1067 = -1;
        this.field_1045 = 0;

        this.field_1051 = 0;
        this.field_1049 = 0;
        this.field_1054 = 0;
        this.field_1058 = 0;
        this.field_1060 = 0;
        this.field_1062 = 0;
        this.field_1064 = 0;
        this.field_1066 = 0;
        this.field_1056 = 0;
        this.field_1068 = 0;
        this.field_1052 = -1;
        this.field_1069 = 0;
        this.field_1070 = 0;
        this.field_1071 = 0;
        this.field_1072 = 0;
        this.field_1073 = false;
        this.field_1074 = false;
        this.field_1075 = false;
        this.field_1076 = false;
        this.field_1077 = false;
        this.field_1078 = 0;
        this.field_1079 = 0;
        this.sunColour = 0;
        this.field_1095 = 0;
        this.field_1096 = 0;
        this.field_1097 = 0;
        this.field_1098 = 0;
        this.field_1081 = field_4611;
        this.blendMode = field_4615;
        this.alphaMode = field_4608;
        this.field_1082 = 255;
        this.field_1083 = field_4649;
        this.field_1084 = field_4649;
        this.method_886 = false;
        this.field_1099 = 0;
        this.field_1100 = 0;
        this.field_1101 = 0;
        this.field_1102 = false;
        this.field_1103 = 0;
        this.field_1104 = false;
        this.field_1105 = false;
        this.field_1094 = 0;
        this.field_1093 = 0;
        this.field_1106 = 0;
        this.field_1107 = 0;

        if (arg0 !== null) {
            method_4214.call(this, arg0);
        }
    }

    // 783 obf: bootstrap.btu.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: bootstrap.btu._dbg
    method_822(): number {
        return this.field_1044;
    }

    // 783 obf: bootstrap.btu._dbh
    method_845(): unknown[] | undefined {
        return this.field_1046?.slice(0);
    }

    // 783 obf: bootstrap.btu._dbj
    method_823(): number {
        return this.field_1050;
    }

    // 783 obf: bootstrap.btu._dbk
    method_824(): number {
        return this.field_1048;
    }

    // 783 obf: bootstrap.btu._dbl
    method_826(): number {
        return this.field_1053;
    }

    // 783 obf: bootstrap.btu._dbm
    method_827(): number {
        return this.field_1057;
    }

    // 783 obf: bootstrap.btu._dbo
    method_828(): number {
        return this.field_1059;
    }

    // 783 obf: bootstrap.btu._dbp
    method_829(): number {
        return this.field_1061;
    }

    // 783 obf: bootstrap.btu._dbq
    method_830(): number {
        return this.field_1063;
    }

    // 783 obf: bootstrap.btu._dbr
    method_831(): number {
        return this.field_1065;
    }

    // 783 obf: bootstrap.btu._dbs
    method_832(): number {
        return this.field_1055;
    }

    // 783 obf: bootstrap.btu._dbt
    method_833(): number {
        return this.field_1067;
    }

    // 783 obf: bootstrap.btu._dbv
    method_834(): number {
        return this.field_1045;
    }

    // 783 obf: bootstrap.btu._dbx
    method_846(): number[] | undefined {
        return this.field_1047?.slice(0);
    }

    // 783 obf: bootstrap.btu._dbz
    method_835(): number {
        return this.field_1051;
    }

    // 783 obf: bootstrap.btu._dca
    method_836(): number {
        return this.field_1049;
    }

    // 783 obf: bootstrap.btu._dcc
    method_837(): number {
        return this.field_1054;
    }

    // 783 obf: bootstrap.btu._dcd
    method_838(): number {
        return this.field_1058;
    }

    // 783 obf: bootstrap.btu._dcf
    method_839(): number {
        return this.field_1060;
    }

    // 783 obf: bootstrap.btu._dch
    method_840(): number {
        return this.field_1062;
    }

    // 783 obf: bootstrap.btu._dcj
    method_841(): number {
        return this.field_1064;
    }

    // 783 obf: bootstrap.btu._dck
    method_842(): number {
        return this.field_1066;
    }

    // 783 obf: bootstrap.btu._dcm
    method_843(): number {
        return this.field_1056;
    }

    // 783 obf: bootstrap.btu._dco
    method_844(): number {
        return this.field_1068;
    }

    // 783 obf: bootstrap.btu._dcp
    method_825(): number {
        return this.field_1052;
    }

    // 783 obf: bootstrap.btu._dcr
    method_847(): number {
        return this.field_1069;
    }

    // 783 obf: bootstrap.btu._dcs
    method_848(): number {
        return this.field_1070;
    }

    // 783 obf: bootstrap.btu._dcu
    method_849(): number {
        return this.field_1071;
    }

    // 783 obf: bootstrap.btu._dcv
    method_850(): number {
        return this.field_1072;
    }

    // 783 obf: bootstrap.btu._dcw
    method_851(): boolean {
        return this.field_1073;
    }

    // 783 obf: bootstrap.btu._dcx
    method_852(): boolean {
        return this.field_1074;
    }

    // 783 obf: bootstrap.btu._dcy
    method_853(): boolean {
        return this.field_1075;
    }

    // 783 obf: bootstrap.btu._dcz
    method_854(): boolean {
        return this.field_1076;
    }

    // 783 obf: bootstrap.btu._dda
    method_855(): boolean {
        return this.field_1077;
    }

    // 783 obf: bootstrap.btu._ddc
    method_856(): number {
        return this.field_1078;
    }

    // 783 obf: bootstrap.btu._ddd
    method_857(): number {
        return this.field_1079;
    }

    // 783 obf: bootstrap.btu._dde
    method_858(): number {
        return this.sunColour;
    }

    // 783 obf: bootstrap.btu._ddf
    method_859(): number {
        return this.field_1095;
    }

    // 783 obf: bootstrap.btu._ddh
    method_860(): number {
        return this.field_1096;
    }

    // 783 obf: bootstrap.btu._ddj
    method_861(): number {
        return this.field_1097;
    }

    // 783 obf: bootstrap.btu._ddl
    method_862(): number {
        return this.field_1098;
    }

    // 783 obf: bootstrap.btu._ddn
    method_863(): number {
        return this.field_1081;
    }

    // 783 obf: bootstrap.btu._ddo
    method_303(): number {
        return this.blendMode;
    }

    // 783 obf: bootstrap.btu._ddq
    method_864(): number {
        return this.alphaMode;
    }

    // 783 obf: bootstrap.btu._ddr
    method_865(): number {
        return this.field_1082;
    }

    // 783 obf: bootstrap.btu._dds
    method_866(): number {
        return this.field_1083;
    }

    // 783 obf: bootstrap.btu._ddu
    method_867(): number {
        return this.field_1084;
    }

    // 783 obf: bootstrap.btu._ddw
    method_869(): boolean {
        return this.method_886;
    }

    // 783 obf: bootstrap.btu._ddx
    method_888(): number {
        return this.field_1099;
    }

    // 783 obf: bootstrap.btu._ddz
    method_889(): number {
        return this.field_1100;
    }

    // 783 obf: bootstrap.btu._deb
    method_890(): number {
        return this.field_1101;
    }

    // 783 obf: bootstrap.btu._dec
    method_891(): boolean {
        return this.field_1102;
    }

    // 783 obf: bootstrap.btu._ded
    method_892(): number {
        return this.field_1103;
    }

    // 783 obf: bootstrap.btu._deh
    method_893(): boolean {
        return this.field_1104;
    }

    // 783 obf: bootstrap.btu._dej
    method_868(): boolean {
        return this.field_1105;
    }

    // 783 obf: bootstrap.btu._del
    method_872(): number {
        return this.field_1094;
    }

    // 783 obf: bootstrap.btu._dem
    method_871(): number {
        return this.field_1093;
    }

    // 783 obf: bootstrap.btu._den
    method_894(): number {
        return this.field_1106;
    }

    // 783 obf: bootstrap.btu._dep
    method_870(): number {
        return this.field_1107;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.btu.R
method_4214 = function initializeClass166(this: class_72, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_4603) {
        this.size = 64;
    } else if (var1 === field_4604) {
        this.size = 128;
    } else if (var1 === field_4605) {
        this.size = 256;
    } else if (var1 === field_4606) {
        this.size = 512;
    } else if (var1 === field_4607) {
        this.size = 1024;
    } else {
        throw new Error('972 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_4626) !== 0) {
        this.field_1044 = arg0.method_171();
        this.field_1045 = arg0.g1();
    }
    if ((var2 & field_4638) !== 0) {
        this.field_1046 = new Array<number>(6);
        this.field_1047 = new Array<number>(6);
        for (let var3 = 0; var3 < 6; var3++) {
            this.field_1046[var3] = arg0.method_171();
            this.field_1047[var3] = arg0.g1();
        }
    }
    if ((var2 & field_4627) !== 0) {
        this.field_1050 = arg0.method_171();
        this.field_1051 = arg0.g1();
    }
    if ((var2 & field_4628) !== 0) {
        this.field_1048 = arg0.method_171();
        this.field_1049 = arg0.g1();
    }
    if ((var2 & field_4629) !== 0) {
        this.field_1052 = arg0.method_171();
    }
    if ((var2 & field_4630) !== 0) {
        this.field_1053 = arg0.method_171();
        this.field_1054 = arg0.g1();
    }
    if ((var2 & field_4631) !== 0) {
        this.field_1057 = arg0.method_171();
        this.field_1108 = arg0.g1();
    }
    if ((var2 & field_4632) !== 0) {
        this.field_1059 = arg0.method_171();
        this.field_1109 = arg0.g1();
    }
    if ((var2 & field_4633) !== 0) {
        this.field_1061 = arg0.method_171();
        this.field_1110 = arg0.g1();
    }
    if ((var2 & field_4634) !== 0) {
        this.field_1063 = arg0.method_171();
        this.field_1111 = arg0.g1();
    }
    if ((var2 & field_4635) !== 0) {
        this.field_1065 = arg0.method_171();
        this.field_1112 = arg0.g1();
    }
    if ((var2 & field_4636) !== 0) {
        this.field_1055 = arg0.method_171();
        this.field_1113 = arg0.g1();
    }
    if ((var2 & field_4637) !== 0) {
        this.field_1067 = arg0.method_171();
        this.field_1114 = arg0.g1();
    }
    const var4 = arg0.g1();
    this.field_1083 = var4 & 15;
    this.field_1084 = (var4 >> 4) & 15;
    const var5 = arg0.g4();
    this.field_1073 = (var5 & field_4639) !== 0;
    this.field_1074 = (var5 & field_4640) !== 0;
    this.field_1075 = (var5 & field_4641) !== 0;
    this.field_1076 = (var5 & field_4642) !== 0;
    if ((var5 & field_4643) !== 0) {
        this.field_1078 = arg0.method_481();
        this.field_1079 = arg0.method_481();
    }
    if ((var5 & field_4644) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var5 & field_4645) !== 0) {
        this.field_1095 = arg0.g4();
    }
    if ((var5 & field_4646) !== 0) {
        this.field_1096 = arg0.g4();
    }
    if ((var5 & field_4647) !== 0) {
        this.field_1097 = arg0.g4();
    }
    if ((var5 & field_4648) !== 0) {
        this.field_1098 = arg0.g4();
    }
    this.field_1077 = arg0.g1() === 1;
    this.field_1081 = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_4609) {
        this.field_1082 = arg0.g1();
    }
    const var6 = arg0.g1();
    if ((var6 & field_4653) !== 0) {
        this.field_1069 = arg0.method_189();
    }
    if ((var6 & field_4654) !== 0) {
        this.field_1070 = arg0.method_189();
    }
    if ((var6 & field_4655) !== 0) {
        this.field_1071 = arg0.method_189();
    }
    if ((var6 & field_4656) !== 0) {
        this.field_1072 = arg0.method_189();
    }
    if (arg0.g1() === 1) {
        this.method_886 = true;
        this.field_1099 = arg0.method_189();
        this.field_1100 = arg0.method_189();
        this.field_1101 = arg0.g4s();
        this.field_1106 = arg0.g1();
        this.field_1102 = arg0.g1() === 1;
        this.field_1103 = arg0.g1();
        this.field_1104 = arg0.g1() === 1;
        this.field_1105 = arg0.g1() === 1;
        this.field_1094 = arg0.g1();
        this.field_1093 = arg0.g1();
        this.field_1107 = arg0.method_171();
    }
};
