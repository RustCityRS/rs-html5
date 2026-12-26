// 783 obf: g.fow.a
let field_9047: number[];
let field_9048: number[];
// 783 obf: g.fow.u
const field_9049 = 16384;
// 783 obf: g.fow.h
const field_9050 = field_9049 - 1;
// 783 obf: g.fow.x
const field_9051 = 14;
// 783 obf: g.fow.y
const field_9052 = field_9049 / (Math.PI * 2);
// 783 obf: g.fow.g
const field_9053 = field_9051 - 11;
// 783 obf: g.fow.e
const field_9054 = 16384;
// 783 obf: g.fow.l
const field_9055 = field_9054 - 1;
// 783 obf: g.fow.o
const field_9056 = 14;

// 783 obf: g.fow.m
const field_9057 = field_9049 >> 4;
// 783 obf: g.fow.r
const field_9058 = field_9049 >> 3;
// 783 obf: g.fow.s
const field_9059 = field_9058 + field_9058;
// 783 obf: g.fow.t
const field_9060 = field_9059 + field_9058;
// 783 obf: g.fow.v
const field_9061 = field_9059 + field_9059;
// 783 obf: g.fow.j
const field_9062 = field_9061 + field_9058;
// 783 obf: g.fow.k
const field_9063 = field_9061 + field_9059;
// 783 obf: g.fow.b
const field_9064 = field_9063 + field_9058;
// 783 obf: g.fow.c
const field_9065 = field_9049;
// 783 obf: g.fow.d
field_9048 = new Array<number>(field_9049);
// 783 obf: g.fow.a
field_9047 = new Array<number>(field_9049);
// 783 obf: g.fow.i
const field_9066 = (Math.PI * 2) / field_9049;
for (let var1 = 0; var1 < field_9049; var1++) {
    field_9048[var1] = Math.floor(field_9054 * Math.sin(var1 * field_9066));
    field_9047[var1] = Math.floor(field_9054 * Math.cos(var1 * field_9066));
}

// 783 obf: g.fow.q
// 783 obf: g.fow
export class Trig {
    private constructor() {}

    // 783 obf: g.fow._ssk
    static readonly field_8399: number = field_9056;

    // 783 obf: g.fow.sin
    static sin(arg0: number): number {
        return field_9048[arg0];
    }

    // 783 obf: g.fow.cos
    static cos(arg0: number): number {
        return field_9047[arg0];
    }
}
