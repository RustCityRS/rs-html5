// 831 obf: d.eiv.a
let field_7999: number[];
let field_8000: number[];
// 831 obf: d.eiv.u
const field_8001 = 16384;
// 831 obf: d.eiv.h
const field_8002 = field_8001 - 1;
// 831 obf: d.eiv.x
const field_8003 = 14;
// 831 obf: d.eiv.y
const field_8004 = field_8001 / (Math.PI * 2);
// 831 obf: d.eiv.g
const field_8005 = field_8003 - 11;
// 831 obf: d.eiv.e
const field_8006 = 16384;
// 831 obf: d.eiv.l
const field_8007 = field_8006 - 1;
// 831 obf: d.eiv.o
const field_8008 = 14;

// 831 obf: d.eiv.m
const field_8009 = field_8001 >> 4;
// 831 obf: d.eiv.r
const field_8010 = field_8001 >> 3;
// 831 obf: d.eiv.s
const field_8011 = field_8010 + field_8010;
// 831 obf: d.eiv.t
const field_8012 = field_8011 + field_8010;
// 831 obf: d.eiv.v
const field_8013 = field_8011 + field_8011;
// 831 obf: d.eiv.j
const field_8014 = field_8013 + field_8010;
// 831 obf: d.eiv.k
const field_8015 = field_8013 + field_8011;
// 831 obf: d.eiv.b
const field_8016 = field_8015 + field_8010;
// 831 obf: d.eiv.c
const field_8017 = field_8001;
// 831 obf: d.eiv.d
field_8000 = new Array<number>(field_8001);
// 831 obf: d.eiv.a
field_7999 = new Array<number>(field_8001);
// 831 obf: d.eiv.i
const field_8018 = (Math.PI * 2) / field_8001;
for (let var1 = 0; var1 < field_8001; var1++) {
    field_8000[var1] = Math.floor(field_8006 * Math.sin(var1 * field_8018));
    field_7999[var1] = Math.floor(field_8006 * Math.cos(var1 * field_8018));
}

// 831 obf: d.eiv.q
// 831 obf: d.eiv
export class Trig {
    private constructor() {}

    // 831 obf: d.eiv._ssk
    static readonly field_7484: number = field_8008;

    // 831 obf: d.eiv.sin
    static sin(arg0: number): number {
        return field_8000[arg0];
    }

    // 831 obf: d.eiv.cos
    static cos(arg0: number): number {
        return field_7999[arg0];
    }
}
