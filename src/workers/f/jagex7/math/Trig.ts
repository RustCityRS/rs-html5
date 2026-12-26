// 854 obf: f.eiv.a
let field_7935: number[];
let field_7936: number[];
// 854 obf: f.eiv.u
const field_7937 = 16384;
// 854 obf: f.eiv.h
const field_7938 = field_7937 - 1;
// 854 obf: f.eiv.x
const field_7939 = 14;
// 854 obf: f.eiv.y
const field_7940 = field_7937 / (Math.PI * 2);
// 854 obf: f.eiv.g
const field_7941 = field_7939 - 11;
// 854 obf: f.eiv.e
const field_7942 = 16384;
// 854 obf: f.eiv.l
const field_7943 = field_7942 - 1;
// 854 obf: f.eiv.o
const field_7944 = 14;

// 854 obf: f.eiv.m
const field_7945 = field_7937 >> 4;
// 854 obf: f.eiv.r
const field_7946 = field_7937 >> 3;
// 854 obf: f.eiv.s
const field_7947 = field_7946 + field_7946;
// 854 obf: f.eiv.t
const field_7948 = field_7947 + field_7946;
// 854 obf: f.eiv.v
const field_7949 = field_7947 + field_7947;
// 854 obf: f.eiv.j
const field_7950 = field_7949 + field_7946;
// 854 obf: f.eiv.k
const field_7951 = field_7949 + field_7947;
// 854 obf: f.eiv.b
const field_7952 = field_7951 + field_7946;
// 854 obf: f.eiv.c
const field_7953 = field_7937;
// 854 obf: f.eiv.d
field_7936 = new Array<number>(field_7937);
// 854 obf: f.eiv.a
field_7935 = new Array<number>(field_7937);
// 854 obf: f.eiv.i
const field_7954 = (Math.PI * 2) / field_7937;
for (let var1 = 0; var1 < field_7937; var1++) {
    field_7936[var1] = Math.floor(field_7942 * Math.sin(var1 * field_7954));
    field_7935[var1] = Math.floor(field_7942 * Math.cos(var1 * field_7954));
}

// 854 obf: f.eiv.q
// 854 obf: f.eiv
export class Trig {
    private constructor() {}

    // 854 obf: f.eiv._ssk
    static readonly field_7418: number = field_7944;

    // 854 obf: f.eiv.sin
    static sin(arg0: number): number {
        return field_7936[arg0];
    }

    // 854 obf: f.eiv.cos
    static cos(arg0: number): number {
        return field_7935[arg0];
    }
}
