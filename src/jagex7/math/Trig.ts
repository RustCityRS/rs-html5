// 831 obf: bootstrap.bic.a
let field_5470: number[];
let field_5471: number[];
// 831 obf: bootstrap.bic.y
const field_5472 = 16384;
// 831 obf: bootstrap.bic.i
const field_5473 = field_5472 - 1;
// 831 obf: bootstrap.bic.c
const field_5474 = 14;
// 831 obf: bootstrap.bic.A
const field_5475 = field_5472 / (Math.PI * 2);
// 831 obf: bootstrap.bic.h
const field_5476 = field_5474 - 11;
// 831 obf: bootstrap.bic.g
const field_5477 = 16384;
// 831 obf: bootstrap.bic.o
const field_5478 = field_5477 - 1;
// 831 obf: bootstrap.bic.r
const field_5479 = 14;

// 831 obf: bootstrap.bic.q
const field_5480 = field_5472 >> 4;
// 831 obf: bootstrap.bic.u
const field_5481 = field_5472 >> 3;
// 831 obf: bootstrap.bic.v
const field_5482 = field_5481 + field_5481;
// 831 obf: bootstrap.bic.x
const field_5483 = field_5482 + field_5481;
// 831 obf: bootstrap.bic.z
const field_5484 = field_5482 + field_5482;
// 831 obf: bootstrap.bic.k
const field_5485 = field_5484 + field_5481;
// 831 obf: bootstrap.bic.m
const field_5486 = field_5484 + field_5482;
// 831 obf: bootstrap.bic.b
const field_5487 = field_5486 + field_5481;
// 831 obf: bootstrap.bic.d
const field_5488 = field_5472;
// 831 obf: bootstrap.bic.e
field_5471 = new Array<number>(field_5472);
// 831 obf: bootstrap.bic.a
field_5470 = new Array<number>(field_5472);
// 831 obf: bootstrap.bic.j
const field_5489 = (Math.PI * 2) / field_5472;
for (let var1 = 0; var1 < field_5472; var1++) {
    field_5471[var1] = Math.floor(field_5477 * Math.sin(var1 * field_5489));
    field_5470[var1] = Math.floor(field_5477 * Math.cos(var1 * field_5489));
}

// 831 obf: bootstrap.bic.t
// 831 obf: bootstrap.bic
export class Trig {
    private constructor() {}

    // 831 obf: bootstrap.bic._xtp
    static readonly field_2092: number = field_5479;

    // 831 obf: bootstrap.bic.sin
    static sin(arg0: number): number {
        return field_5471[arg0];
    }

    // 831 obf: bootstrap.bic.cos
    static cos(arg0: number): number {
        return field_5470[arg0];
    }
}
