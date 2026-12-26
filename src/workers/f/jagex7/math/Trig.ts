// 789 obf: f.fow.a
let field_9158: number[];
let field_9159: number[];
// 789 obf: f.fow.u
const field_9160 = 16384;
// 789 obf: f.fow.h
const field_9161 = field_9160 - 1;
// 789 obf: f.fow.x
const field_9162 = 14;
// 789 obf: f.fow.y
const field_9163 = field_9160 / (Math.PI * 2);
// 789 obf: f.fow.g
const field_9164 = field_9162 - 11;
// 789 obf: f.fow.e
const field_9165 = 16384;
// 789 obf: f.fow.l
const field_9166 = field_9165 - 1;
// 789 obf: f.fow.o
const field_9167 = 14;

// 789 obf: f.fow.m
const field_9168 = field_9160 >> 4;
// 789 obf: f.fow.r
const field_9169 = field_9160 >> 3;
// 789 obf: f.fow.s
const field_9170 = field_9169 + field_9169;
// 789 obf: f.fow.t
const field_9171 = field_9170 + field_9169;
// 789 obf: f.fow.v
const field_9172 = field_9170 + field_9170;
// 789 obf: f.fow.j
const field_9173 = field_9172 + field_9169;
// 789 obf: f.fow.k
const field_9174 = field_9172 + field_9170;
// 789 obf: f.fow.b
const field_9175 = field_9174 + field_9169;
// 789 obf: f.fow.c
const field_9176 = field_9160;
// 789 obf: f.fow.d
field_9159 = new Array<number>(field_9160);
// 789 obf: f.fow.a
field_9158 = new Array<number>(field_9160);
// 789 obf: f.fow.i
const field_9177 = (Math.PI * 2) / field_9160;
for (let var1 = 0; var1 < field_9160; var1++) {
    field_9159[var1] = Math.floor(field_9165 * Math.sin(var1 * field_9177));
    field_9158[var1] = Math.floor(field_9165 * Math.cos(var1 * field_9177));
}

// 789 obf: f.fow.q
// 789 obf: f.fow
export class Trig {
    private constructor() {}

    // 789 obf: f.fow._ssk
    static readonly field_8507: number = field_9167;

    // 789 obf: f.fow.sin
    static sin(arg0: number): number {
        return field_9159[arg0];
    }

    // 789 obf: f.fow.cos
    static cos(arg0: number): number {
        return field_9158[arg0];
    }
}
