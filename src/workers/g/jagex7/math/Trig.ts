// 854 obf: g.fow.a
let field_9366: number[];
let field_9367: number[];
// 854 obf: g.fow.u
const field_9368 = 16384;
// 854 obf: g.fow.h
const field_9369 = field_9368 - 1;
// 854 obf: g.fow.x
const field_9370 = 14;
// 854 obf: g.fow.y
const field_9371 = field_9368 / (Math.PI * 2);
// 854 obf: g.fow.g
const field_9372 = field_9370 - 11;
// 854 obf: g.fow.e
const field_9373 = 16384;
// 854 obf: g.fow.l
const field_9374 = field_9373 - 1;
// 854 obf: g.fow.o
const field_9375 = 14;

// 854 obf: g.fow.m
const field_9376 = field_9368 >> 4;
// 854 obf: g.fow.r
const field_9377 = field_9368 >> 3;
// 854 obf: g.fow.s
const field_9378 = field_9377 + field_9377;
// 854 obf: g.fow.t
const field_9379 = field_9378 + field_9377;
// 854 obf: g.fow.v
const field_9380 = field_9378 + field_9378;
// 854 obf: g.fow.j
const field_9381 = field_9380 + field_9377;
// 854 obf: g.fow.k
const field_9382 = field_9380 + field_9378;
// 854 obf: g.fow.b
const field_9383 = field_9382 + field_9377;
// 854 obf: g.fow.c
const field_9384 = field_9368;
// 854 obf: g.fow.d
field_9367 = new Array<number>(field_9368);
// 854 obf: g.fow.a
field_9366 = new Array<number>(field_9368);
// 854 obf: g.fow.i
const field_9385 = (Math.PI * 2) / field_9368;
for (let var1 = 0; var1 < field_9368; var1++) {
    field_9367[var1] = Math.floor(field_9373 * Math.sin(var1 * field_9385));
    field_9366[var1] = Math.floor(field_9373 * Math.cos(var1 * field_9385));
}

// 854 obf: g.fow.q
// 854 obf: g.fow
export class Trig {
    private constructor() {}

    // 854 obf: g.fow._ssk
    static readonly field_8713: number = field_9375;

    // 854 obf: g.fow.sin
    static sin(arg0: number): number {
        return field_9367[arg0];
    }

    // 854 obf: g.fow.cos
    static cos(arg0: number): number {
        return field_9366[arg0];
    }
}
