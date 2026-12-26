// 858 obf: bootstrap.bxt.a
let field_3058: number[];
let field_3059: number[];
// 858 obf: bootstrap.bxt.x
const field_3060 = 16384;
// 858 obf: bootstrap.bxt.h
const field_3061 = field_3060 - 1;
// 858 obf: bootstrap.bxt.t
const field_3062 = 14;
// 858 obf: bootstrap.bxt.A
const field_3063 = field_3060 / (Math.PI * 2);
// 858 obf: bootstrap.bxt.g
const field_3064 = field_3062 - 11;
// 858 obf: bootstrap.bxt.e
const field_3065 = 16384;
// 858 obf: bootstrap.bxt.m
const field_3066 = field_3065 - 1;
// 858 obf: bootstrap.bxt.z
const field_3067 = 14;

// 858 obf: bootstrap.bxt.o
const field_3068 = field_3060 >> 4;
// 858 obf: bootstrap.bxt.s
const field_3069 = field_3060 >> 3;
// 858 obf: bootstrap.bxt.u
const field_3070 = field_3069 + field_3069;
// 858 obf: bootstrap.bxt.v
const field_3071 = field_3070 + field_3069;
// 858 obf: bootstrap.bxt.y
const field_3072 = field_3070 + field_3070;
// 858 obf: bootstrap.bxt.j
const field_3073 = field_3072 + field_3069;
// 858 obf: bootstrap.bxt.k
const field_3074 = field_3072 + field_3070;
// 858 obf: bootstrap.bxt.b
const field_3075 = field_3074 + field_3069;
// 858 obf: bootstrap.bxt.c
const field_3076 = field_3060;
// 858 obf: bootstrap.bxt.d
field_3059 = new Array<number>(field_3060);
// 858 obf: bootstrap.bxt.a
field_3058 = new Array<number>(field_3060);
// 858 obf: bootstrap.bxt.i
const field_3077 = (Math.PI * 2) / field_3060;
for (let var1 = 0; var1 < field_3060; var1++) {
    field_3059[var1] = Math.floor(field_3065 * Math.sin(var1 * field_3077));
    field_3058[var1] = Math.floor(field_3065 * Math.cos(var1 * field_3077));
}

// 858 obf: bootstrap.bxt.r
// 858 obf: bootstrap.bxt
export class Trig {
    private constructor() {}

    // 858 obf: bootstrap.bxt._xxr
    static readonly field_783: number = field_3067;

    // 858 obf: bootstrap.bxt.sin
    static sin(arg0: number): number {
        return field_3059[arg0];
    }

    // 858 obf: bootstrap.bxt.cos
    static cos(arg0: number): number {
        return field_3058[arg0];
    }
}
