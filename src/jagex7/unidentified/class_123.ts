import type { Packet } from '../bytepacking/Packet';
// 831 obf: bootstrap.sy.S
let method_4362: (this: class_123, arg0: Packet) => void;

// 831 obf: bootstrap.sy.i
let field_4748: number;
// 831 obf: bootstrap.sy.t
let field_4749: number;
// 831 obf: bootstrap.sy.v
let field_4750: number;
// 831 obf: bootstrap.sy.x
let field_4751: number;

// 831 obf: bootstrap.sy.k
const field_4752 = 0;
// 831 obf: bootstrap.sy.aD
const field_4753 = 1;
// 831 obf: bootstrap.sy.Q
const field_4754 = 2;
// 831 obf: bootstrap.sy.b
const field_4755 = 3;
// 831 obf: bootstrap.sy.r
const field_4756 = 4;
// 831 obf: bootstrap.sy.an
const field_4757 = 0;
// 831 obf: bootstrap.sy.ac
const field_4758 = 1;
// 831 obf: bootstrap.sy.az
const field_4759 = 2;
// 831 obf: bootstrap.sy.aA
const field_4760 = 0;
// 831 obf: bootstrap.sy.E
const field_4761 = 1;
// 831 obf: bootstrap.sy.al
const field_4762 = 2;
// 831 obf: bootstrap.sy.af
const field_4763 = 0;
// 831 obf: bootstrap.sy.V
const field_4764 = 1;
// 831 obf: bootstrap.sy.au
const field_4765 = 2;
// 831 obf: bootstrap.sy.N
const field_4766 = 3;
// 831 obf: bootstrap.sy.Y
const field_4767 = 4;
// 831 obf: bootstrap.sy.M
const field_4768 = 5;
// 831 obf: bootstrap.sy.T
const field_4769 = 0;
// 831 obf: bootstrap.sy.o
const field_4770 = 1;
// 831 obf: bootstrap.sy.m
const field_4771 = 2;
// 831 obf: bootstrap.sy.ay
const field_4772 = 3;
// 831 obf: bootstrap.sy.ab
const field_4773 = 4;
// 831 obf: bootstrap.sy.ap
const field_4774 = 5;
// 831 obf: bootstrap.sy.ar
const field_4775 = 1;
// 831 obf: bootstrap.sy.aq
const field_4776 = 2;
// 831 obf: bootstrap.sy.u
const field_4777 = 4;
// 831 obf: bootstrap.sy.aa
const field_4778 = 8;
// 831 obf: bootstrap.sy.ah
const field_4779 = 16;
// 831 obf: bootstrap.sy.U
const field_4780 = 32;
// 831 obf: bootstrap.sy.am
const field_4781 = 64;
// 831 obf: bootstrap.sy.ak
const field_4782 = 128;
// 831 obf: bootstrap.sy.W
const field_4783 = 256;
// 831 obf: bootstrap.sy.aH
const field_4784 = 512;
// 831 obf: bootstrap.sy.aF
const field_4785 = 1024;
// 831 obf: bootstrap.sy.s
const field_4786 = 2048;
// 831 obf: bootstrap.sy.a
const field_4787 = 4096;
// 831 obf: bootstrap.sy.L
const field_4788 = 1;
// 831 obf: bootstrap.sy.ag
const field_4789 = 2;
// 831 obf: bootstrap.sy.A
const field_4790 = 4;
// 831 obf: bootstrap.sy.av
const field_4791 = 8;
// 831 obf: bootstrap.sy.aE
const field_4792 = 16;
// 831 obf: bootstrap.sy.B
const field_4793 = 32;
// 831 obf: bootstrap.sy.aI
const field_4794 = 64;
// 831 obf: bootstrap.sy.ad
const field_4795 = 128;
// 831 obf: bootstrap.sy.H
const field_4796 = 256;
// 831 obf: bootstrap.sy.aG
const field_4797 = 512;
// 831 obf: bootstrap.sy.J
const field_4798 = 0;
// 831 obf: bootstrap.sy.ao
const field_4799 = 1;
// 831 obf: bootstrap.sy.z
const field_4800 = 2;
// 831 obf: bootstrap.sy.R
const field_4801 = 4;
// 831 obf: bootstrap.sy.O
const field_4802 = 1;
// 831 obf: bootstrap.sy.I
const field_4803 = 2;
// 831 obf: bootstrap.sy.y
const field_4804 = 4;
// 831 obf: bootstrap.sy.q
const field_4805 = 8;
// 831 obf: bootstrap.sy.i
field_4748 = 1;
// 831 obf: bootstrap.sy.t
field_4749 = 2;
// 831 obf: bootstrap.sy.v
field_4750 = 4;
// 831 obf: bootstrap.sy.x
field_4751 = 8;
// 831 obf: bootstrap.sy.i
field_4748 = 1;
// 831 obf: bootstrap.sy.t
field_4749 = 2;
// 831 obf: bootstrap.sy.v
field_4750 = 4;
// 831 obf: bootstrap.sy.x
field_4751 = 8;
// 831 obf: bootstrap.sy.n
const field_4806 = field_4748 | field_4749 | field_4750;
// 831 obf: bootstrap.sy.C
const field_4807 = field_4748 | field_4749 | field_4750 | field_4751;
// 831 obf: bootstrap.sy.ax
const field_4808 = 0;
// 831 obf: bootstrap.sy.ai
const field_4809 = 1;
// 831 obf: bootstrap.sy.Z
const field_4810 = 2;
// 831 obf: bootstrap.sy.P
const field_4811 = 3;
// 831 obf: bootstrap.sy.aj
const field_4812 = 4;
// 831 obf: bootstrap.sy.d
const field_4813 = 5;
// 831 obf: bootstrap.sy.e
const field_4814 = 6;
// 831 obf: bootstrap.sy.at
const field_4815 = 7;
// 831 obf: bootstrap.sy.D
const field_4816 = 8;
// 831 obf: bootstrap.sy.X
const field_4817 = 9;
// 831 obf: bootstrap.sy.F
const field_4818 = 10;
// 831 obf: bootstrap.sy.aC
const field_4819 = 11;
// 831 obf: bootstrap.sy.g
const field_4820 = 12;
// 831 obf: bootstrap.sy.c
const field_4821 = 13;
// 831 obf: bootstrap.sy.ae
const field_4822 = 14;
// 831 obf: bootstrap.sy.h
const field_4823 = 15;
// 831 obf: bootstrap.sy.G
const field_4824 = 16;
// 831 obf: bootstrap.sy.aB
const field_4825 = 0;
// 831 obf: bootstrap.sy.j
const field_4826 = 1;
// 831 obf: bootstrap.sy.K
const field_4827 = 2;
// 831 obf: bootstrap.sy
export class class_123 {
    // 831 obf: bootstrap.sy.size
    size: number;
    // 831 obf: bootstrap.sy._czu
    field_1171: number;
    // 831 obf: bootstrap.sy._ddd
    field_1172!: number[];
    // 831 obf: bootstrap.sy._czw
    field_1173: number;
    // 831 obf: bootstrap.sy._czy
    field_1174: number;
    // 831 obf: bootstrap.sy._daa
    field_1175: number;
    // 831 obf: bootstrap.sy._dab
    field_1176: number;
    // 831 obf: bootstrap.sy._dad
    field_1177: number;
    // 831 obf: bootstrap.sy._dae
    field_1178: number;
    // 831 obf: bootstrap.sy._daf
    field_1179: number;
    // 831 obf: bootstrap.sy._dag
    field_1180: number;
    // 831 obf: bootstrap.sy._dai
    field_1181: number;
    // 831 obf: bootstrap.sy._daj
    field_1182: number;
    // 831 obf: bootstrap.sy._dak
    field_1183: number;
    // 831 obf: bootstrap.sy._dde
    field_1184!: number[];
    // 831 obf: bootstrap.sy._dal
    field_1185: number;
    // 831 obf: bootstrap.sy._dan
    field_1186: number;
    // 831 obf: bootstrap.sy._dap
    field_1187: number;
    // 831 obf: bootstrap.sy._daq
    readonly field_1188: number;
    // 831 obf: bootstrap.sy._das
    readonly field_1189: number;
    // 831 obf: bootstrap.sy._dat
    readonly field_1190: number;
    // 831 obf: bootstrap.sy._dau
    readonly field_1191: number;
    // 831 obf: bootstrap.sy._daw
    readonly field_1192: number;
    // 831 obf: bootstrap.sy._daz
    readonly field_1193: number;
    // 831 obf: bootstrap.sy._dba
    readonly field_1194: number;
    // 831 obf: bootstrap.sy._dbb
    field_1195: number;
    // 831 obf: bootstrap.sy._dbc
    field_1196: number;
    // 831 obf: bootstrap.sy._dbe
    field_1197: number;
    // 831 obf: bootstrap.sy._dbf
    field_1198: number;
    // 831 obf: bootstrap.sy._dbg
    field_1199: number;
    // 831 obf: bootstrap.sy._dbh
    field_1200: boolean;
    // 831 obf: bootstrap.sy._dbi
    field_1201: boolean;
    // 831 obf: bootstrap.sy._dbj
    field_1202: boolean;
    // 831 obf: bootstrap.sy._dbl
    field_1203: boolean;
    // 831 obf: bootstrap.sy._dbm
    field_1204: boolean;
    // 831 obf: bootstrap.sy._dbo
    field_1205: number;
    // 831 obf: bootstrap.sy._dbq
    field_1206: number;
    // 831 obf: bootstrap.sy._dbr
    sunColour: number;
    // 831 obf: bootstrap.sy._dbs
    field_1207: number;
    // 831 obf: bootstrap.sy._dbt
    field_1208: number;
    // 831 obf: bootstrap.sy._dbu
    field_1209: number;
    // 831 obf: bootstrap.sy._dbw
    field_1210: number;
    // 831 obf: bootstrap.sy._dby
    field_1211: number;
    // 831 obf: bootstrap.sy._dbz
    blendMode: number;
    // 831 obf: bootstrap.sy._cvj
    alphaMode: number;
    // 831 obf: bootstrap.sy._dcb
    field_1212: number;
    // 831 obf: bootstrap.sy._dcd
    field_1213: number;
    // 831 obf: bootstrap.sy._dcf
    field_1214: number;
    // 831 obf: bootstrap.sy._dch
    method_733: boolean;
    // 831 obf: bootstrap.sy._dcj
    field_1215: number;
    // 831 obf: bootstrap.sy._dcl
    field_1216: number;
    // 831 obf: bootstrap.sy._dcn
    field_1217: number;
    // 831 obf: bootstrap.sy._dcp
    field_1218: boolean;
    // 831 obf: bootstrap.sy._dcr
    field_1219: number;
    // 831 obf: bootstrap.sy._dcs
    field_1220: boolean;
    // 831 obf: bootstrap.sy._dcu
    field_1221: boolean;
    // 831 obf: bootstrap.sy._dcw
    field_1222: number;
    // 831 obf: bootstrap.sy._dcx
    field_1223: number;
    // 831 obf: bootstrap.sy._dcz
    field_1224: number;
    // 831 obf: bootstrap.sy._ddb
    field_1225: number;
    // 831 obf: bootstrap.sy._ddf
    field_1226!: number;
    // 831 obf: bootstrap.sy._ddg
    field_1227!: number;
    // 831 obf: bootstrap.sy._ddh
    field_1228!: number;
    // 831 obf: bootstrap.sy._ddj
    field_1229!: number;
    // 831 obf: bootstrap.sy._ddk
    field_1230!: number;
    // 831 obf: bootstrap.sy._ddl
    field_1231!: number;
    // 831 obf: bootstrap.sy._ddm
    field_1232!: number;

    // 831 obf: bootstrap.sy.<init>
    constructor(arg0: Packet | null);
    // 831 obf: bootstrap.sy.<init>
    constructor(arg0?: Packet | null) {
        if (arg0 === undefined) {
            throw new Error('69 ');
        }
        this.size = 64;
        this.field_1171 = -1;

        this.field_1173 = -1;
        this.field_1174 = -1;
        this.field_1175 = -1;
        this.field_1176 = -1;
        this.field_1177 = -1;
        this.field_1178 = -1;
        this.field_1179 = -1;
        this.field_1180 = -1;
        this.field_1181 = -1;
        this.field_1182 = -1;
        this.field_1183 = 0;

        this.field_1185 = 0;
        this.field_1186 = 0;
        this.field_1187 = 0;
        this.field_1188 = 0;
        this.field_1189 = 0;
        this.field_1190 = 0;
        this.field_1191 = 0;
        this.field_1192 = 0;
        this.field_1193 = 0;
        this.field_1194 = 0;
        this.field_1195 = -1;
        this.field_1196 = 0;
        this.field_1197 = 0;
        this.field_1198 = 0;
        this.field_1199 = 0;
        this.field_1200 = false;
        this.field_1201 = false;
        this.field_1202 = false;
        this.field_1203 = false;
        this.field_1204 = false;
        this.field_1205 = 0;
        this.field_1206 = 0;
        this.sunColour = 0;
        this.field_1207 = 0;
        this.field_1208 = 0;
        this.field_1209 = 0;
        this.field_1210 = 0;
        this.field_1211 = field_4760;
        this.blendMode = field_4764;
        this.alphaMode = field_4757;
        this.field_1212 = 255;
        this.field_1213 = field_4798;
        this.field_1214 = field_4798;
        this.method_733 = false;
        this.field_1215 = 0;
        this.field_1216 = 0;
        this.field_1217 = 0;
        this.field_1218 = false;
        this.field_1219 = 0;
        this.field_1220 = false;
        this.field_1221 = false;
        this.field_1222 = 0;
        this.field_1223 = 0;
        this.field_1224 = 0;
        this.field_1225 = 0;

        if (arg0 !== null) {
            method_4362.call(this, arg0);
        }
    }

    // 831 obf: bootstrap.sy.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: bootstrap.sy._ddo
    method_678(): number {
        return this.field_1171;
    }

    // 831 obf: bootstrap.sy._ddp
    method_679(): unknown[] | undefined {
        return this.field_1172?.slice(0);
    }

    // 831 obf: bootstrap.sy._ddq
    method_680(): number {
        return this.field_1173;
    }

    // 831 obf: bootstrap.sy._ddr
    method_681(): number {
        return this.field_1174;
    }

    // 831 obf: bootstrap.sy._ddt
    method_682(): number {
        return this.field_1175;
    }

    // 831 obf: bootstrap.sy._ddv
    method_683(): number {
        return this.field_1176;
    }

    // 831 obf: bootstrap.sy._ddw
    method_684(): number {
        return this.field_1177;
    }

    // 831 obf: bootstrap.sy._ddy
    method_685(): number {
        return this.field_1178;
    }

    // 831 obf: bootstrap.sy._ddz
    method_686(): number {
        return this.field_1179;
    }

    // 831 obf: bootstrap.sy._dea
    method_687(): number {
        return this.field_1180;
    }

    // 831 obf: bootstrap.sy._dec
    method_688(): number {
        return this.field_1181;
    }

    // 831 obf: bootstrap.sy._dee
    method_689(): number {
        return this.field_1182;
    }

    // 831 obf: bootstrap.sy._deg
    method_690(): number {
        return this.field_1183;
    }

    // 831 obf: bootstrap.sy._dei
    method_691(): number[] | undefined {
        return this.field_1184?.slice(0);
    }

    // 831 obf: bootstrap.sy._dej
    method_692(): number {
        return this.field_1185;
    }

    // 831 obf: bootstrap.sy._dek
    method_693(): number {
        return this.field_1186;
    }

    // 831 obf: bootstrap.sy._dem
    method_694(): number {
        return this.field_1187;
    }

    // 831 obf: bootstrap.sy._den
    method_695(): number {
        return this.field_1188;
    }

    // 831 obf: bootstrap.sy._deo
    method_696(): number {
        return this.field_1189;
    }

    // 831 obf: bootstrap.sy._dep
    method_697(): number {
        return this.field_1190;
    }

    // 831 obf: bootstrap.sy._deq
    method_698(): number {
        return this.field_1191;
    }

    // 831 obf: bootstrap.sy._des
    method_699(): number {
        return this.field_1192;
    }

    // 831 obf: bootstrap.sy._deu
    method_700(): number {
        return this.field_1193;
    }

    // 831 obf: bootstrap.sy._dew
    method_701(): number {
        return this.field_1194;
    }

    // 831 obf: bootstrap.sy._dey
    method_702(): number {
        return this.field_1195;
    }

    // 831 obf: bootstrap.sy._dez
    method_703(): number {
        return this.field_1196;
    }

    // 831 obf: bootstrap.sy._dfb
    method_704(): number {
        return this.field_1197;
    }

    // 831 obf: bootstrap.sy._dfc
    method_705(): number {
        return this.field_1198;
    }

    // 831 obf: bootstrap.sy._dfd
    method_706(): number {
        return this.field_1199;
    }

    // 831 obf: bootstrap.sy._dfe
    method_707(): boolean {
        return this.field_1200;
    }

    // 831 obf: bootstrap.sy._dff
    method_708(): boolean {
        return this.field_1201;
    }

    // 831 obf: bootstrap.sy._dfg
    method_709(): boolean {
        return this.field_1202;
    }

    // 831 obf: bootstrap.sy._dfi
    method_710(): boolean {
        return this.field_1203;
    }

    // 831 obf: bootstrap.sy._dfk
    method_711(): boolean {
        return this.field_1204;
    }

    // 831 obf: bootstrap.sy._dfl
    method_712(): number {
        return this.field_1205;
    }

    // 831 obf: bootstrap.sy._dfm
    method_713(): number {
        return this.field_1206;
    }

    // 831 obf: bootstrap.sy._dfo
    method_714(): number {
        return this.sunColour;
    }

    // 831 obf: bootstrap.sy._dfq
    method_591(): number {
        return this.field_1207;
    }

    // 831 obf: bootstrap.sy._dfr
    method_592(): number {
        return this.field_1208;
    }

    // 831 obf: bootstrap.sy._dft
    method_590(): number {
        return this.field_1209;
    }

    // 831 obf: bootstrap.sy._dfv
    method_715(): number {
        return this.field_1210;
    }

    // 831 obf: bootstrap.sy._dfx
    method_716(): number {
        return this.field_1211;
    }

    // 831 obf: bootstrap.sy._dfz
    method_662(): number {
        return this.blendMode;
    }

    // 831 obf: bootstrap.sy._dga
    method_717(): number {
        return this.alphaMode;
    }

    // 831 obf: bootstrap.sy._dgc
    method_718(): number {
        return this.field_1212;
    }

    // 831 obf: bootstrap.sy._dge
    method_719(): number {
        return this.field_1213;
    }

    // 831 obf: bootstrap.sy._dgg
    method_720(): number {
        return this.field_1214;
    }

    // 831 obf: bootstrap.sy._dgi
    method_721(): boolean {
        return this.method_733;
    }

    // 831 obf: bootstrap.sy._dgj
    method_722(): number {
        return this.field_1215;
    }

    // 831 obf: bootstrap.sy._dgl
    method_723(): number {
        return this.field_1216;
    }

    // 831 obf: bootstrap.sy._dgn
    method_724(): number {
        return this.field_1217;
    }

    // 831 obf: bootstrap.sy._dgo
    method_725(): boolean {
        return this.field_1218;
    }

    // 831 obf: bootstrap.sy._dgq
    method_726(): number {
        return this.field_1219;
    }

    // 831 obf: bootstrap.sy._dgr
    method_727(): boolean {
        return this.field_1220;
    }

    // 831 obf: bootstrap.sy._dgs
    method_728(): boolean {
        return this.field_1221;
    }

    // 831 obf: bootstrap.sy._dgu
    method_729(): number {
        return this.field_1222;
    }

    // 831 obf: bootstrap.sy._dgw
    method_730(): number {
        return this.field_1223;
    }

    // 831 obf: bootstrap.sy._dgx
    method_731(): number {
        return this.field_1224;
    }

    // 831 obf: bootstrap.sy._dgz
    method_732(): number {
        return this.field_1225;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.sy.S
method_4362 = function initializeClass167(this: class_123, arg0: Packet): void {
    const var1 = arg0.g1();
    if (var1 === field_4752) {
        this.size = 64;
    } else if (var1 === field_4753) {
        this.size = 128;
    } else if (var1 === field_4754) {
        this.size = 256;
    } else if (var1 === field_4755) {
        this.size = 512;
    } else if (var1 === field_4756) {
        this.size = 1024;
    } else {
        throw new Error('70 ' + var1);
    }

    const var2 = arg0.g4();
    if ((var2 & field_4775) !== 0) {
        this.field_1171 = arg0.method_226();
        this.field_1183 = arg0.g1();
    }
    if ((var2 & field_4787) !== 0) {
        this.field_1172 = new Array<number>(6);
        this.field_1184 = new Array<number>(6);
        for (let var3 = 0; var3 < 6; var3++) {
            this.field_1172[var3] = arg0.method_226();
            this.field_1184[var3] = arg0.g1();
        }
    }
    if ((var2 & field_4776) !== 0) {
        this.field_1173 = arg0.method_226();
        this.field_1185 = arg0.g1();
    }
    if ((var2 & field_4777) !== 0) {
        this.field_1174 = arg0.method_226();
        this.field_1186 = arg0.g1();
    }
    if ((var2 & field_4778) !== 0) {
        this.field_1195 = arg0.method_226();
    }
    if ((var2 & field_4779) !== 0) {
        this.field_1175 = arg0.method_226();
        this.field_1187 = arg0.g1();
    }
    if ((var2 & field_4780) !== 0) {
        this.field_1176 = arg0.method_226();
        this.field_1226 = arg0.g1();
    }
    if ((var2 & field_4781) !== 0) {
        this.field_1177 = arg0.method_226();
        this.field_1227 = arg0.g1();
    }
    if ((var2 & field_4782) !== 0) {
        this.field_1178 = arg0.method_226();
        this.field_1228 = arg0.g1();
    }
    if ((var2 & field_4783) !== 0) {
        this.field_1179 = arg0.method_226();
        this.field_1229 = arg0.g1();
    }
    if ((var2 & field_4784) !== 0) {
        this.field_1180 = arg0.method_226();
        this.field_1230 = arg0.g1();
    }
    if ((var2 & field_4785) !== 0) {
        this.field_1181 = arg0.method_226();
        this.field_1231 = arg0.g1();
    }
    if ((var2 & field_4786) !== 0) {
        this.field_1182 = arg0.method_226();
        this.field_1232 = arg0.g1();
    }
    const var4 = arg0.g1();
    this.field_1213 = var4 & 15;
    this.field_1214 = (var4 >> 4) & 15;
    const var5 = arg0.g4();
    this.field_1200 = (var5 & field_4788) !== 0;
    this.field_1201 = (var5 & field_4789) !== 0;
    this.field_1202 = (var5 & field_4790) !== 0;
    this.field_1203 = (var5 & field_4791) !== 0;
    if ((var5 & field_4792) !== 0) {
        this.field_1205 = arg0.method_182();
        this.field_1206 = arg0.method_182();
    }
    if ((var5 & field_4793) !== 0) {
        this.sunColour = arg0.g4();
    }
    if ((var5 & field_4794) !== 0) {
        this.field_1207 = arg0.g4();
    }
    if ((var5 & field_4795) !== 0) {
        this.field_1208 = arg0.g4();
    }
    if ((var5 & field_4796) !== 0) {
        this.field_1209 = arg0.g4();
    }
    if ((var5 & field_4797) !== 0) {
        this.field_1210 = arg0.g4();
    }
    this.field_1204 = arg0.g1() === 1;
    this.field_1211 = arg0.g1();
    this.blendMode = arg0.g1();
    this.alphaMode = arg0.g1();
    if (this.alphaMode === field_4758) {
        this.field_1212 = arg0.g1();
    }
    const var6 = arg0.g1();
    if ((var6 & field_4802) !== 0) {
        this.field_1196 = arg0.method_225();
    }
    if ((var6 & field_4803) !== 0) {
        this.field_1197 = arg0.method_225();
    }
    if ((var6 & field_4804) !== 0) {
        this.field_1198 = arg0.method_225();
    }
    if ((var6 & field_4805) !== 0) {
        this.field_1199 = arg0.method_225();
    }
    if (arg0.g1() === 1) {
        this.method_733 = true;
        this.field_1215 = arg0.method_225();
        this.field_1216 = arg0.method_225();
        this.field_1217 = arg0.g4s();
        this.field_1224 = arg0.g1();
        this.field_1218 = arg0.g1() === 1;
        this.field_1219 = arg0.g1();
        this.field_1220 = arg0.g1() === 1;
        this.field_1221 = arg0.g1() === 1;
        this.field_1222 = arg0.g1();
        this.field_1223 = arg0.g1();
        this.field_1225 = arg0.method_226();
    }
};
