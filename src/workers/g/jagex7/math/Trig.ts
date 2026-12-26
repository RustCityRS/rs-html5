// 780 obf: g.fow.a
let field_9018: number[];
let field_9019: number[];
// 780 obf: g.fow.u
const field_9020 = 16384;
// 780 obf: g.fow.h
const field_9021 = field_9020 - 1;
// 780 obf: g.fow.x
const field_9022 = 14;
// 780 obf: g.fow.y
const field_9023 = field_9020 / (Math.PI * 2);
// 780 obf: g.fow.g
const field_9024 = field_9022 - 11;
// 780 obf: g.fow.e
const field_9025 = 16384;
// 780 obf: g.fow.l
const field_9026 = field_9025 - 1;
// 780 obf: g.fow.o
const field_9027 = 14;

// 780 obf: g.fow.m
const field_9028 = field_9020 >> 4;
// 780 obf: g.fow.r
const field_9029 = field_9020 >> 3;
// 780 obf: g.fow.s
const field_9030 = field_9029 + field_9029;
// 780 obf: g.fow.t
const field_9031 = field_9030 + field_9029;
// 780 obf: g.fow.v
const field_9032 = field_9030 + field_9030;
// 780 obf: g.fow.j
const field_9033 = field_9032 + field_9029;
// 780 obf: g.fow.k
const field_9034 = field_9032 + field_9030;
// 780 obf: g.fow.b
const field_9035 = field_9034 + field_9029;
// 780 obf: g.fow.c
const field_9036 = field_9020;
// 780 obf: g.fow.d
field_9019 = new Array<number>(field_9020);
// 780 obf: g.fow.a
field_9018 = new Array<number>(field_9020);
// 780 obf: g.fow.i
const field_9037 = (Math.PI * 2) / field_9020;
for (let var1 = 0; var1 < field_9020; var1++) {
    field_9019[var1] = Math.floor(field_9025 * Math.sin(var1 * field_9037));
    field_9018[var1] = Math.floor(field_9025 * Math.cos(var1 * field_9037));
}

// 780 obf: g.fow.q
// 780 obf: g.fow
export class Trig {
    private constructor() {}

    // 780 obf: g.fow._ssk
    static readonly field_8371: number = field_9027;

    // 780 obf: g.fow.sin
    static sin(arg0: number): number {
        return field_9019[arg0];
    }

    // 780 obf: g.fow.cos
    static cos(arg0: number): number {
        return field_9018[arg0];
    }
}
