// 831 obf: f.fow.a
let field_9430: number[];
let field_9431: number[];
// 831 obf: f.fow.u
const field_9432 = 16384;
// 831 obf: f.fow.h
const field_9433 = field_9432 - 1;
// 831 obf: f.fow.x
const field_9434 = 14;
// 831 obf: f.fow.y
const field_9435 = field_9432 / (Math.PI * 2);
// 831 obf: f.fow.g
const field_9436 = field_9434 - 11;
// 831 obf: f.fow.e
const field_9437 = 16384;
// 831 obf: f.fow.l
const field_9438 = field_9437 - 1;
// 831 obf: f.fow.o
const field_9439 = 14;

// 831 obf: f.fow.m
const field_9440 = field_9432 >> 4;
// 831 obf: f.fow.r
const field_9441 = field_9432 >> 3;
// 831 obf: f.fow.s
const field_9442 = field_9441 + field_9441;
// 831 obf: f.fow.t
const field_9443 = field_9442 + field_9441;
// 831 obf: f.fow.v
const field_9444 = field_9442 + field_9442;
// 831 obf: f.fow.j
const field_9445 = field_9444 + field_9441;
// 831 obf: f.fow.k
const field_9446 = field_9444 + field_9442;
// 831 obf: f.fow.b
const field_9447 = field_9446 + field_9441;
// 831 obf: f.fow.c
const field_9448 = field_9432;
// 831 obf: f.fow.d
field_9431 = new Array<number>(field_9432);
// 831 obf: f.fow.a
field_9430 = new Array<number>(field_9432);
// 831 obf: f.fow.i
const field_9449 = (Math.PI * 2) / field_9432;
for (let var1 = 0; var1 < field_9432; var1++) {
    field_9431[var1] = Math.floor(field_9437 * Math.sin(var1 * field_9449));
    field_9430[var1] = Math.floor(field_9437 * Math.cos(var1 * field_9449));
}

// 831 obf: f.fow.q
// 831 obf: f.fow
export class Trig {
    private constructor() {}

    // 831 obf: f.fow._ssk
    static readonly field_8777: number = field_9439;

    // 831 obf: f.fow.sin
    static sin(arg0: number): number {
        return field_9431[arg0];
    }

    // 831 obf: f.fow.cos
    static cos(arg0: number): number {
        return field_9430[arg0];
    }
}
