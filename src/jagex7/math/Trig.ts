// 780 obf: bootstrap.bpw.a
let field_5349: number[];
let field_5350: number[];
// 780 obf: bootstrap.bpw.v
const field_5351 = 16384;
// 780 obf: bootstrap.bpw.g
const field_5352 = field_5351 - 1;
// 780 obf: bootstrap.bpw.h
const field_5353 = 14;
// 780 obf: bootstrap.bpw.y
const field_5354 = field_5351 / (Math.PI * 2);
// 780 obf: bootstrap.bpw.f
const field_5355 = field_5353 - 11;
// 780 obf: bootstrap.bpw.e
const field_5356 = 16384;
// 780 obf: bootstrap.bpw.m
const field_5357 = field_5356 - 1;
// 780 obf: bootstrap.bpw.s
const field_5358 = 14;

// 780 obf: bootstrap.bpw.o
const field_5359 = field_5351 >> 4;
// 780 obf: bootstrap.bpw.r
const field_5360 = field_5351 >> 3;
// 780 obf: bootstrap.bpw.t
const field_5361 = field_5360 + field_5360;
// 780 obf: bootstrap.bpw.u
const field_5362 = field_5361 + field_5360;
// 780 obf: bootstrap.bpw.x
const field_5363 = field_5361 + field_5361;
// 780 obf: bootstrap.bpw.j
const field_5364 = field_5363 + field_5360;
// 780 obf: bootstrap.bpw.k
const field_5365 = field_5363 + field_5361;
// 780 obf: bootstrap.bpw.b
const field_5366 = field_5365 + field_5360;
// 780 obf: bootstrap.bpw.c
const field_5367 = field_5351;
// 780 obf: bootstrap.bpw.d
field_5350 = new Array<number>(field_5351);
// 780 obf: bootstrap.bpw.a
field_5349 = new Array<number>(field_5351);
// 780 obf: bootstrap.bpw.i
const field_5368 = (Math.PI * 2) / field_5351;
for (let var1 = 0; var1 < field_5351; var1++) {
    field_5350[var1] = Math.floor(field_5356 * Math.sin(var1 * field_5368));
    field_5349[var1] = Math.floor(field_5356 * Math.cos(var1 * field_5368));
}

// 780 obf: bootstrap.bpw.q
// 780 obf: bootstrap.bpw
export class Trig {
    private constructor() {}

    // 780 obf: bootstrap.bpw._wdh
    static readonly field_2569: number = field_5358;

    // 780 obf: bootstrap.bpw.sin
    static sin(arg0: number): number {
        return field_5350[arg0];
    }

    // 780 obf: bootstrap.bpw.cos
    static cos(arg0: number): number {
        return field_5349[arg0];
    }
}
