// 822 obf: e.eiv.a
let field_7955: number[];
let field_7956: number[];
// 822 obf: e.eiv.u
const field_7957 = 16384;
// 822 obf: e.eiv.h
const field_7958 = field_7957 - 1;
// 822 obf: e.eiv.x
const field_7959 = 14;
// 822 obf: e.eiv.y
const field_7960 = field_7957 / (Math.PI * 2);
// 822 obf: e.eiv.g
const field_7961 = field_7959 - 11;
// 822 obf: e.eiv.e
const field_7962 = 16384;
// 822 obf: e.eiv.l
const field_7963 = field_7962 - 1;
// 822 obf: e.eiv.o
const field_7964 = 14;

// 822 obf: e.eiv.m
const field_7965 = field_7957 >> 4;
// 822 obf: e.eiv.r
const field_7966 = field_7957 >> 3;
// 822 obf: e.eiv.s
const field_7967 = field_7966 + field_7966;
// 822 obf: e.eiv.t
const field_7968 = field_7967 + field_7966;
// 822 obf: e.eiv.v
const field_7969 = field_7967 + field_7967;
// 822 obf: e.eiv.j
const field_7970 = field_7969 + field_7966;
// 822 obf: e.eiv.k
const field_7971 = field_7969 + field_7967;
// 822 obf: e.eiv.b
const field_7972 = field_7971 + field_7966;
// 822 obf: e.eiv.c
const field_7973 = field_7957;
// 822 obf: e.eiv.d
field_7956 = new Array<number>(field_7957);
// 822 obf: e.eiv.a
field_7955 = new Array<number>(field_7957);
// 822 obf: e.eiv.i
const field_7974 = (Math.PI * 2) / field_7957;
for (let var1 = 0; var1 < field_7957; var1++) {
    field_7956[var1] = Math.floor(field_7962 * Math.sin(var1 * field_7974));
    field_7955[var1] = Math.floor(field_7962 * Math.cos(var1 * field_7974));
}

// 822 obf: e.eiv.q
// 822 obf: e.eiv
export class Trig {
    private constructor() {}

    // 822 obf: e.eiv._ssk
    static readonly field_7442: number = field_7964;

    // 822 obf: e.eiv.sin
    static sin(arg0: number): number {
        return field_7956[arg0];
    }

    // 822 obf: e.eiv.cos
    static cos(arg0: number): number {
        return field_7955[arg0];
    }
}
