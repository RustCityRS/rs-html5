// 789 obf: bootstrap.hl.a
let field_5206: number[];
let field_5207: number[];
// 789 obf: bootstrap.hl.x
const field_5208 = 16384;
// 789 obf: bootstrap.hl.h
const field_5209 = field_5208 - 1;
// 789 obf: bootstrap.hl.g
const field_5210 = 14;
// 789 obf: bootstrap.hl.z
const field_5211 = field_5208 / (Math.PI * 2);
// 789 obf: bootstrap.hl.f
const field_5212 = field_5210 - 11;
// 789 obf: bootstrap.hl.e
const field_5213 = 16384;
// 789 obf: bootstrap.hl.o
const field_5214 = field_5213 - 1;
// 789 obf: bootstrap.hl.m
const field_5215 = 14;

// 789 obf: bootstrap.hl.q
const field_5216 = field_5208 >> 4;
// 789 obf: bootstrap.hl.t
const field_5217 = field_5208 >> 3;
// 789 obf: bootstrap.hl.u
const field_5218 = field_5217 + field_5217;
// 789 obf: bootstrap.hl.v
const field_5219 = field_5218 + field_5217;
// 789 obf: bootstrap.hl.y
const field_5220 = field_5218 + field_5218;
// 789 obf: bootstrap.hl.j
const field_5221 = field_5220 + field_5217;
// 789 obf: bootstrap.hl.k
const field_5222 = field_5220 + field_5218;
// 789 obf: bootstrap.hl.b
const field_5223 = field_5222 + field_5217;
// 789 obf: bootstrap.hl.c
const field_5224 = field_5208;
// 789 obf: bootstrap.hl.d
field_5207 = new Array<number>(field_5208);
// 789 obf: bootstrap.hl.a
field_5206 = new Array<number>(field_5208);
// 789 obf: bootstrap.hl.i
const field_5225 = (Math.PI * 2) / field_5208;
for (let var1 = 0; var1 < field_5208; var1++) {
    field_5207[var1] = Math.floor(field_5213 * Math.sin(var1 * field_5225));
    field_5206[var1] = Math.floor(field_5213 * Math.cos(var1 * field_5225));
}

// 789 obf: bootstrap.hl.s
// 789 obf: bootstrap.hl
export class Trig {
    private constructor() {}

    // 789 obf: bootstrap.hl._wrj
    static readonly field_1483: number = field_5215;

    // 789 obf: bootstrap.hl.sin
    static sin(arg0: number): number {
        return field_5207[arg0];
    }

    // 789 obf: bootstrap.hl.cos
    static cos(arg0: number): number {
        return field_5206[arg0];
    }
}
