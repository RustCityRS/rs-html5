// 822 obf: bootstrap.bip.a
let field_4927: number[];
let field_4928: number[];
// 822 obf: bootstrap.bip.y
const field_4929 = 16384;
// 822 obf: bootstrap.bip.i
const field_4930 = field_4929 - 1;
// 822 obf: bootstrap.bip.h
const field_4931 = 14;
// 822 obf: bootstrap.bip.A
const field_4932 = field_4929 / (Math.PI * 2);
// 822 obf: bootstrap.bip.g
const field_4933 = field_4931 - 11;
// 822 obf: bootstrap.bip.e
const field_4934 = 16384;
// 822 obf: bootstrap.bip.q
const field_4935 = field_4934 - 1;
// 822 obf: bootstrap.bip.m
const field_4936 = 14;

// 822 obf: bootstrap.bip.r
const field_4937 = field_4929 >> 4;
// 822 obf: bootstrap.bip.u
const field_4938 = field_4929 >> 3;
// 822 obf: bootstrap.bip.v
const field_4939 = field_4938 + field_4938;
// 822 obf: bootstrap.bip.x
const field_4940 = field_4939 + field_4938;
// 822 obf: bootstrap.bip.z
const field_4941 = field_4939 + field_4939;
// 822 obf: bootstrap.bip.k
const field_4942 = field_4941 + field_4938;
// 822 obf: bootstrap.bip.o
const field_4943 = field_4941 + field_4939;
// 822 obf: bootstrap.bip.b
const field_4944 = field_4943 + field_4938;
// 822 obf: bootstrap.bip.c
const field_4945 = field_4929;
// 822 obf: bootstrap.bip.d
field_4928 = new Array<number>(field_4929);
// 822 obf: bootstrap.bip.a
field_4927 = new Array<number>(field_4929);
// 822 obf: bootstrap.bip.j
const field_4946 = (Math.PI * 2) / field_4929;
for (let var1 = 0; var1 < field_4929; var1++) {
    field_4928[var1] = Math.floor(field_4934 * Math.sin(var1 * field_4946));
    field_4927[var1] = Math.floor(field_4934 * Math.cos(var1 * field_4946));
}

// 822 obf: bootstrap.bip.t
// 822 obf: bootstrap.bip
export class Trig {
    private constructor() {}

    // 822 obf: bootstrap.bip._xje
    static readonly field_1072: number = field_4936;

    // 822 obf: bootstrap.bip.sin
    static sin(arg0: number): number {
        return field_4928[arg0];
    }

    // 822 obf: bootstrap.bip.cos
    static cos(arg0: number): number {
        return field_4927[arg0];
    }
}
