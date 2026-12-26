// 855 obf: h.fow.a
let field_9360: number[];
let field_9361: number[];
// 855 obf: h.fow.u
const field_9362 = 16384;
// 855 obf: h.fow.h
const field_9363 = field_9362 - 1;
// 855 obf: h.fow.x
const field_9364 = 14;
// 855 obf: h.fow.y
const field_9365 = field_9362 / (Math.PI * 2);
// 855 obf: h.fow.g
const field_9366 = field_9364 - 11;
// 855 obf: h.fow.e
const field_9367 = 16384;
// 855 obf: h.fow.l
const field_9368 = field_9367 - 1;
// 855 obf: h.fow.o
const field_9369 = 14;

// 855 obf: h.fow.m
const field_9370 = field_9362 >> 4;
// 855 obf: h.fow.r
const field_9371 = field_9362 >> 3;
// 855 obf: h.fow.s
const field_9372 = field_9371 + field_9371;
// 855 obf: h.fow.t
const field_9373 = field_9372 + field_9371;
// 855 obf: h.fow.v
const field_9374 = field_9372 + field_9372;
// 855 obf: h.fow.j
const field_9375 = field_9374 + field_9371;
// 855 obf: h.fow.k
const field_9376 = field_9374 + field_9372;
// 855 obf: h.fow.b
const field_9377 = field_9376 + field_9371;
// 855 obf: h.fow.c
const field_9378 = field_9362;
// 855 obf: h.fow.d
field_9361 = new Array<number>(field_9362);
// 855 obf: h.fow.a
field_9360 = new Array<number>(field_9362);
// 855 obf: h.fow.i
const field_9379 = (Math.PI * 2) / field_9362;
for (let var1 = 0; var1 < field_9362; var1++) {
    field_9361[var1] = Math.floor(field_9367 * Math.sin(var1 * field_9379));
    field_9360[var1] = Math.floor(field_9367 * Math.cos(var1 * field_9379));
}

// 855 obf: h.fow.q
// 855 obf: h.fow
export class Trig {
    private constructor() {}

    // 855 obf: h.fow._ssk
    static readonly field_8707: number = field_9369;

    // 855 obf: h.fow.sin
    static sin(arg0: number): number {
        return field_9361[arg0];
    }

    // 855 obf: h.fow.cos
    static cos(arg0: number): number {
        return field_9360[arg0];
    }
}
