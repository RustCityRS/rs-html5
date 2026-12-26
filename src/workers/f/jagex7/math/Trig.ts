// 855 obf: f.eiv.a
let field_7927: number[];
let field_7928: number[];
// 855 obf: f.eiv.u
const field_7929 = 16384;
// 855 obf: f.eiv.h
const field_7930 = field_7929 - 1;
// 855 obf: f.eiv.x
const field_7931 = 14;
// 855 obf: f.eiv.y
const field_7932 = field_7929 / (Math.PI * 2);
// 855 obf: f.eiv.g
const field_7933 = field_7931 - 11;
// 855 obf: f.eiv.e
const field_7934 = 16384;
// 855 obf: f.eiv.l
const field_7935 = field_7934 - 1;
// 855 obf: f.eiv.o
const field_7936 = 14;

// 855 obf: f.eiv.m
const field_7937 = field_7929 >> 4;
// 855 obf: f.eiv.r
const field_7938 = field_7929 >> 3;
// 855 obf: f.eiv.s
const field_7939 = field_7938 + field_7938;
// 855 obf: f.eiv.t
const field_7940 = field_7939 + field_7938;
// 855 obf: f.eiv.v
const field_7941 = field_7939 + field_7939;
// 855 obf: f.eiv.j
const field_7942 = field_7941 + field_7938;
// 855 obf: f.eiv.k
const field_7943 = field_7941 + field_7939;
// 855 obf: f.eiv.b
const field_7944 = field_7943 + field_7938;
// 855 obf: f.eiv.c
const field_7945 = field_7929;
// 855 obf: f.eiv.d
field_7928 = new Array<number>(field_7929);
// 855 obf: f.eiv.a
field_7927 = new Array<number>(field_7929);
// 855 obf: f.eiv.i
const field_7946 = (Math.PI * 2) / field_7929;
for (let var1 = 0; var1 < field_7929; var1++) {
    field_7928[var1] = Math.floor(field_7934 * Math.sin(var1 * field_7946));
    field_7927[var1] = Math.floor(field_7934 * Math.cos(var1 * field_7946));
}

// 855 obf: f.eiv.q
// 855 obf: f.eiv
export class Trig {
    private constructor() {}

    // 855 obf: f.eiv._ssk
    static readonly field_7409: number = field_7936;

    // 855 obf: f.eiv.sin
    static sin(arg0: number): number {
        return field_7928[arg0];
    }

    // 855 obf: f.eiv.cos
    static cos(arg0: number): number {
        return field_7927[arg0];
    }
}
