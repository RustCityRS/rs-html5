// 783 obf: bootstrap.bqk.a
let field_5141: number[];
let field_5142: number[];
// 783 obf: bootstrap.bqk.x
const field_5143 = 16384;
// 783 obf: bootstrap.bqk.g
const field_5144 = field_5143 - 1;
// 783 obf: bootstrap.bqk.i
const field_5145 = 14;
// 783 obf: bootstrap.bqk.z
const field_5146 = field_5143 / (Math.PI * 2);
// 783 obf: bootstrap.bqk.f
const field_5147 = field_5145 - 11;
// 783 obf: bootstrap.bqk.e
const field_5148 = 16384;
// 783 obf: bootstrap.bqk.o
const field_5149 = field_5148 - 1;
// 783 obf: bootstrap.bqk.m
const field_5150 = 14;

// 783 obf: bootstrap.bqk.q
const field_5151 = field_5143 >> 4;
// 783 obf: bootstrap.bqk.t
const field_5152 = field_5143 >> 3;
// 783 obf: bootstrap.bqk.u
const field_5153 = field_5152 + field_5152;
// 783 obf: bootstrap.bqk.v
const field_5154 = field_5153 + field_5152;
// 783 obf: bootstrap.bqk.y
const field_5155 = field_5153 + field_5153;
// 783 obf: bootstrap.bqk.j
const field_5156 = field_5155 + field_5152;
// 783 obf: bootstrap.bqk.k
const field_5157 = field_5155 + field_5153;
// 783 obf: bootstrap.bqk.b
const field_5158 = field_5157 + field_5152;
// 783 obf: bootstrap.bqk.c
const field_5159 = field_5143;
// 783 obf: bootstrap.bqk.d
field_5142 = new Array<number>(field_5143);
// 783 obf: bootstrap.bqk.a
field_5141 = new Array<number>(field_5143);
// 783 obf: bootstrap.bqk.h
const field_5160 = (Math.PI * 2) / field_5143;
for (let var1 = 0; var1 < field_5143; var1++) {
    field_5142[var1] = Math.floor(field_5148 * Math.sin(var1 * field_5160));
    field_5141[var1] = Math.floor(field_5148 * Math.cos(var1 * field_5160));
}

// 783 obf: bootstrap.bqk.s
// 783 obf: bootstrap.bqk
export class Trig {
    private constructor() {}

    // 783 obf: bootstrap.bqk._wdt
    static readonly field_1769: number = field_5150;

    // 783 obf: bootstrap.bqk.sin
    static sin(arg0: number): number {
        return field_5142[arg0];
    }

    // 783 obf: bootstrap.bqk.cos
    static cos(arg0: number): number {
        return field_5141[arg0];
    }
}
