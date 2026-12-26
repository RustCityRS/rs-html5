// 858 obf: f.eiv.a
let field_6211: number[];
let field_6212: number[];
// 858 obf: f.eiv.u
const field_6213 = 16384;
// 858 obf: f.eiv.h
const field_6214 = field_6213 - 1;
// 858 obf: f.eiv.x
const field_6215 = 14;
// 858 obf: f.eiv.y
const field_6216 = field_6213 / (Math.PI * 2);
// 858 obf: f.eiv.g
const field_6217 = field_6215 - 11;
// 858 obf: f.eiv.e
const field_6218 = 16384;
// 858 obf: f.eiv.l
const field_6219 = field_6218 - 1;
// 858 obf: f.eiv.o
const field_6220 = 14;

// 858 obf: f.eiv.m
const field_6221 = field_6213 >> 4;
// 858 obf: f.eiv.r
const field_6222 = field_6213 >> 3;
// 858 obf: f.eiv.s
const field_6223 = field_6222 + field_6222;
// 858 obf: f.eiv.t
const field_6224 = field_6223 + field_6222;
// 858 obf: f.eiv.v
const field_6225 = field_6223 + field_6223;
// 858 obf: f.eiv.j
const field_6226 = field_6225 + field_6222;
// 858 obf: f.eiv.k
const field_6227 = field_6225 + field_6223;
// 858 obf: f.eiv.b
const field_6228 = field_6227 + field_6222;
// 858 obf: f.eiv.c
const field_6229 = field_6213;
// 858 obf: f.eiv.d
field_6212 = new Array<number>(field_6213);
// 858 obf: f.eiv.a
field_6211 = new Array<number>(field_6213);
// 858 obf: f.eiv.i
const field_6230 = (Math.PI * 2) / field_6213;
for (let var1 = 0; var1 < field_6213; var1++) {
    field_6212[var1] = Math.floor(field_6218 * Math.sin(var1 * field_6230));
    field_6211[var1] = Math.floor(field_6218 * Math.cos(var1 * field_6230));
}

// 858 obf: f.eiv.q
// 858 obf: f.eiv
export class Trig {
    private constructor() {}

    // 858 obf: f.eiv._ssk
    static readonly field_5691: number = field_6220;

    // 858 obf: f.eiv.sin
    static sin(arg0: number): number {
        return field_6212[arg0];
    }

    // 858 obf: f.eiv.cos
    static cos(arg0: number): number {
        return field_6211[arg0];
    }
}
