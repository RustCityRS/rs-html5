// 783 obf: e.eiv.a
let field_7619: number[];
let field_7620: number[];
// 783 obf: e.eiv.u
const field_7621 = 16384;
// 783 obf: e.eiv.h
const field_7622 = field_7621 - 1;
// 783 obf: e.eiv.x
const field_7623 = 14;
// 783 obf: e.eiv.y
const field_7624 = field_7621 / (Math.PI * 2);
// 783 obf: e.eiv.g
const field_7625 = field_7623 - 11;
// 783 obf: e.eiv.e
const field_7626 = 16384;
// 783 obf: e.eiv.l
const field_7627 = field_7626 - 1;
// 783 obf: e.eiv.o
const field_7628 = 14;

// 783 obf: e.eiv.m
const field_7629 = field_7621 >> 4;
// 783 obf: e.eiv.r
const field_7630 = field_7621 >> 3;
// 783 obf: e.eiv.s
const field_7631 = field_7630 + field_7630;
// 783 obf: e.eiv.t
const field_7632 = field_7631 + field_7630;
// 783 obf: e.eiv.v
const field_7633 = field_7631 + field_7631;
// 783 obf: e.eiv.j
const field_7634 = field_7633 + field_7630;
// 783 obf: e.eiv.k
const field_7635 = field_7633 + field_7631;
// 783 obf: e.eiv.b
const field_7636 = field_7635 + field_7630;
// 783 obf: e.eiv.c
const field_7637 = field_7621;
// 783 obf: e.eiv.d
field_7620 = new Array<number>(field_7621);
// 783 obf: e.eiv.a
field_7619 = new Array<number>(field_7621);
// 783 obf: e.eiv.i
const field_7638 = (Math.PI * 2) / field_7621;
for (let var1 = 0; var1 < field_7621; var1++) {
    field_7620[var1] = Math.floor(field_7626 * Math.sin(var1 * field_7638));
    field_7619[var1] = Math.floor(field_7626 * Math.cos(var1 * field_7638));
}

// 783 obf: e.eiv.q
// 783 obf: e.eiv
export class Trig {
    private constructor() {}

    // 783 obf: e.eiv._ssk
    static readonly field_7104: number = field_7628;

    // 783 obf: e.eiv.sin
    static sin(arg0: number): number {
        return field_7620[arg0];
    }

    // 783 obf: e.eiv.cos
    static cos(arg0: number): number {
        return field_7619[arg0];
    }
}
