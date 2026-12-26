// 854 obf: bootstrap.bhg.a
let field_5382: number[];
let field_5383: number[];
// 854 obf: bootstrap.bhg.y
const field_5384 = 16384;
// 854 obf: bootstrap.bhg.i
const field_5385 = field_5384 - 1;
// 854 obf: bootstrap.bhg.j
const field_5386 = 14;
// 854 obf: bootstrap.bhg.A
const field_5387 = field_5384 / (Math.PI * 2);
// 854 obf: bootstrap.bhg.h
const field_5388 = field_5386 - 11;
// 854 obf: bootstrap.bhg.g
const field_5389 = 16384;
// 854 obf: bootstrap.bhg.q
const field_5390 = field_5389 - 1;
// 854 obf: bootstrap.bhg.d
const field_5391 = 14;

// 854 obf: bootstrap.bhg.r
const field_5392 = field_5384 >> 4;
// 854 obf: bootstrap.bhg.u
const field_5393 = field_5384 >> 3;
// 854 obf: bootstrap.bhg.v
const field_5394 = field_5393 + field_5393;
// 854 obf: bootstrap.bhg.x
const field_5395 = field_5394 + field_5393;
// 854 obf: bootstrap.bhg.z
const field_5396 = field_5394 + field_5394;
// 854 obf: bootstrap.bhg.m
const field_5397 = field_5396 + field_5393;
// 854 obf: bootstrap.bhg.o
const field_5398 = field_5396 + field_5394;
// 854 obf: bootstrap.bhg.b
const field_5399 = field_5398 + field_5393;
// 854 obf: bootstrap.bhg.c
const field_5400 = field_5384;
// 854 obf: bootstrap.bhg.e
field_5383 = new Array<number>(field_5384);
// 854 obf: bootstrap.bhg.a
field_5382 = new Array<number>(field_5384);
// 854 obf: bootstrap.bhg.k
const field_5401 = (Math.PI * 2) / field_5384;
for (let var1 = 0; var1 < field_5384; var1++) {
    field_5383[var1] = Math.floor(field_5389 * Math.sin(var1 * field_5401));
    field_5382[var1] = Math.floor(field_5389 * Math.cos(var1 * field_5401));
}

// 854 obf: bootstrap.bhg.t
// 854 obf: bootstrap.bhg
export class Trig {
    private constructor() {}

    // 854 obf: bootstrap.bhg._xxg
    static readonly field_1722: number = field_5391;

    // 854 obf: bootstrap.bhg.sin
    static sin(arg0: number): number {
        return field_5383[arg0];
    }

    // 854 obf: bootstrap.bhg.cos
    static cos(arg0: number): number {
        return field_5382[arg0];
    }
}
