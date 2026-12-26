// 789 obf: e.eiv.a
let field_7728: number[];
let field_7729: number[];
// 789 obf: e.eiv.u
const field_7730 = 16384;
// 789 obf: e.eiv.h
const field_7731 = field_7730 - 1;
// 789 obf: e.eiv.x
const field_7732 = 14;
// 789 obf: e.eiv.y
const field_7733 = field_7730 / (Math.PI * 2);
// 789 obf: e.eiv.g
const field_7734 = field_7732 - 11;
// 789 obf: e.eiv.e
const field_7735 = 16384;
// 789 obf: e.eiv.l
const field_7736 = field_7735 - 1;
// 789 obf: e.eiv.o
const field_7737 = 14;

// 789 obf: e.eiv.m
const field_7738 = field_7730 >> 4;
// 789 obf: e.eiv.r
const field_7739 = field_7730 >> 3;
// 789 obf: e.eiv.s
const field_7740 = field_7739 + field_7739;
// 789 obf: e.eiv.t
const field_7741 = field_7740 + field_7739;
// 789 obf: e.eiv.v
const field_7742 = field_7740 + field_7740;
// 789 obf: e.eiv.j
const field_7743 = field_7742 + field_7739;
// 789 obf: e.eiv.k
const field_7744 = field_7742 + field_7740;
// 789 obf: e.eiv.b
const field_7745 = field_7744 + field_7739;
// 789 obf: e.eiv.c
const field_7746 = field_7730;
// 789 obf: e.eiv.d
field_7729 = new Array<number>(field_7730);
// 789 obf: e.eiv.a
field_7728 = new Array<number>(field_7730);
// 789 obf: e.eiv.i
const field_7747 = (Math.PI * 2) / field_7730;
for (let var1 = 0; var1 < field_7730; var1++) {
    field_7729[var1] = Math.floor(field_7735 * Math.sin(var1 * field_7747));
    field_7728[var1] = Math.floor(field_7735 * Math.cos(var1 * field_7747));
}

// 789 obf: e.eiv.q
// 789 obf: e.eiv
export class Trig {
    private constructor() {}

    // 789 obf: e.eiv._ssk
    static readonly field_7219: number = field_7737;

    // 789 obf: e.eiv.sin
    static sin(arg0: number): number {
        return field_7729[arg0];
    }

    // 789 obf: e.eiv.cos
    static cos(arg0: number): number {
        return field_7728[arg0];
    }
}
