// 822 obf: g.fow.a
let field_9387: number[];
let field_9388: number[];
// 822 obf: g.fow.u
const field_9389 = 16384;
// 822 obf: g.fow.h
const field_9390 = field_9389 - 1;
// 822 obf: g.fow.x
const field_9391 = 14;
// 822 obf: g.fow.y
const field_9392 = field_9389 / (Math.PI * 2);
// 822 obf: g.fow.g
const field_9393 = field_9391 - 11;
// 822 obf: g.fow.e
const field_9394 = 16384;
// 822 obf: g.fow.l
const field_9395 = field_9394 - 1;
// 822 obf: g.fow.o
const field_9396 = 14;

// 822 obf: g.fow.m
const field_9397 = field_9389 >> 4;
// 822 obf: g.fow.r
const field_9398 = field_9389 >> 3;
// 822 obf: g.fow.s
const field_9399 = field_9398 + field_9398;
// 822 obf: g.fow.t
const field_9400 = field_9399 + field_9398;
// 822 obf: g.fow.v
const field_9401 = field_9399 + field_9399;
// 822 obf: g.fow.j
const field_9402 = field_9401 + field_9398;
// 822 obf: g.fow.k
const field_9403 = field_9401 + field_9399;
// 822 obf: g.fow.b
const field_9404 = field_9403 + field_9398;
// 822 obf: g.fow.c
const field_9405 = field_9389;
// 822 obf: g.fow.d
field_9388 = new Array<number>(field_9389);
// 822 obf: g.fow.a
field_9387 = new Array<number>(field_9389);
// 822 obf: g.fow.i
const field_9406 = (Math.PI * 2) / field_9389;
for (let var1 = 0; var1 < field_9389; var1++) {
    field_9388[var1] = Math.floor(field_9394 * Math.sin(var1 * field_9406));
    field_9387[var1] = Math.floor(field_9394 * Math.cos(var1 * field_9406));
}

// 822 obf: g.fow.q
// 822 obf: g.fow
export class Trig {
    private constructor() {}

    // 822 obf: g.fow._ssk
    static readonly field_8734: number = field_9396;

    // 822 obf: g.fow.sin
    static sin(arg0: number): number {
        return field_9388[arg0];
    }

    // 822 obf: g.fow.cos
    static cos(arg0: number): number {
        return field_9387[arg0];
    }
}
