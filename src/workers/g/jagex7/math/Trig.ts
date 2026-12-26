// 858 obf: g.fow.a
let field_7644: number[];
let field_7645: number[];
// 858 obf: g.fow.u
const field_7646 = 16384;
// 858 obf: g.fow.h
const field_7647 = field_7646 - 1;
// 858 obf: g.fow.x
const field_7648 = 14;
// 858 obf: g.fow.y
const field_7649 = field_7646 / (Math.PI * 2);
// 858 obf: g.fow.g
const field_7650 = field_7648 - 11;
// 858 obf: g.fow.e
const field_7651 = 16384;
// 858 obf: g.fow.l
const field_7652 = field_7651 - 1;
// 858 obf: g.fow.o
const field_7653 = 14;

// 858 obf: g.fow.m
const field_7654 = field_7646 >> 4;
// 858 obf: g.fow.r
const field_7655 = field_7646 >> 3;
// 858 obf: g.fow.s
const field_7656 = field_7655 + field_7655;
// 858 obf: g.fow.t
const field_7657 = field_7656 + field_7655;
// 858 obf: g.fow.v
const field_7658 = field_7656 + field_7656;
// 858 obf: g.fow.j
const field_7659 = field_7658 + field_7655;
// 858 obf: g.fow.k
const field_7660 = field_7658 + field_7656;
// 858 obf: g.fow.b
const field_7661 = field_7660 + field_7655;
// 858 obf: g.fow.c
const field_7662 = field_7646;
// 858 obf: g.fow.d
field_7645 = new Array<number>(field_7646);
// 858 obf: g.fow.a
field_7644 = new Array<number>(field_7646);
// 858 obf: g.fow.i
const field_7663 = (Math.PI * 2) / field_7646;
for (let var1 = 0; var1 < field_7646; var1++) {
    field_7645[var1] = Math.floor(field_7651 * Math.sin(var1 * field_7663));
    field_7644[var1] = Math.floor(field_7651 * Math.cos(var1 * field_7663));
}

// 858 obf: g.fow.q
// 858 obf: g.fow
export class Trig {
    private constructor() {}

    // 858 obf: g.fow._ssk
    static readonly field_6991: number = field_7653;

    // 858 obf: g.fow.sin
    static sin(arg0: number): number {
        return field_7645[arg0];
    }

    // 858 obf: g.fow.cos
    static cos(arg0: number): number {
        return field_7644[arg0];
    }
}
