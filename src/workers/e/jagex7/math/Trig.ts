// 780 obf: e.eiv.a
let field_7591: number[];
let field_7592: number[];
// 780 obf: e.eiv.u
const field_7593 = 16384;
// 780 obf: e.eiv.h
const field_7594 = field_7593 - 1;
// 780 obf: e.eiv.x
const field_7595 = 14;
// 780 obf: e.eiv.y
const field_7596 = field_7593 / (Math.PI * 2);
// 780 obf: e.eiv.g
const field_7597 = field_7595 - 11;
// 780 obf: e.eiv.e
const field_7598 = 16384;
// 780 obf: e.eiv.l
const field_7599 = field_7598 - 1;
// 780 obf: e.eiv.o
const field_7600 = 14;

// 780 obf: e.eiv.m
const field_7601 = field_7593 >> 4;
// 780 obf: e.eiv.r
const field_7602 = field_7593 >> 3;
// 780 obf: e.eiv.s
const field_7603 = field_7602 + field_7602;
// 780 obf: e.eiv.t
const field_7604 = field_7603 + field_7602;
// 780 obf: e.eiv.v
const field_7605 = field_7603 + field_7603;
// 780 obf: e.eiv.j
const field_7606 = field_7605 + field_7602;
// 780 obf: e.eiv.k
const field_7607 = field_7605 + field_7603;
// 780 obf: e.eiv.b
const field_7608 = field_7607 + field_7602;
// 780 obf: e.eiv.c
const field_7609 = field_7593;
// 780 obf: e.eiv.d
field_7592 = new Array<number>(field_7593);
// 780 obf: e.eiv.a
field_7591 = new Array<number>(field_7593);
// 780 obf: e.eiv.i
const field_7610 = (Math.PI * 2) / field_7593;
for (let var1 = 0; var1 < field_7593; var1++) {
    field_7592[var1] = Math.floor(field_7598 * Math.sin(var1 * field_7610));
    field_7591[var1] = Math.floor(field_7598 * Math.cos(var1 * field_7610));
}

// 780 obf: e.eiv.q
// 780 obf: e.eiv
export class Trig {
    private constructor() {}

    // 780 obf: e.eiv._ssk
    static readonly field_7075: number = field_7600;

    // 780 obf: e.eiv.sin
    static sin(arg0: number): number {
        return field_7592[arg0];
    }

    // 780 obf: e.eiv.cos
    static cos(arg0: number): number {
        return field_7591[arg0];
    }
}
