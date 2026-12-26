// 855 obf: bootstrap.btu.a
let field_5631: number[];
let field_5632: number[];
// 855 obf: bootstrap.btu.y
const field_5633 = 16384;
// 855 obf: bootstrap.btu.h
const field_5634 = field_5633 - 1;
// 855 obf: bootstrap.btu.i
const field_5635 = 14;
// 855 obf: bootstrap.btu.A
const field_5636 = field_5633 / (Math.PI * 2);
// 855 obf: bootstrap.btu.g
const field_5637 = field_5635 - 11;
// 855 obf: bootstrap.btu.e
const field_5638 = 16384;
// 855 obf: bootstrap.btu.q
const field_5639 = field_5638 - 1;
// 855 obf: bootstrap.btu.o
const field_5640 = 14;

// 855 obf: bootstrap.btu.r
const field_5641 = field_5633 >> 4;
// 855 obf: bootstrap.btu.u
const field_5642 = field_5633 >> 3;
// 855 obf: bootstrap.btu.v
const field_5643 = field_5642 + field_5642;
// 855 obf: bootstrap.btu.x
const field_5644 = field_5643 + field_5642;
// 855 obf: bootstrap.btu.z
const field_5645 = field_5643 + field_5643;
// 855 obf: bootstrap.btu.k
const field_5646 = field_5645 + field_5642;
// 855 obf: bootstrap.btu.m
const field_5647 = field_5645 + field_5643;
// 855 obf: bootstrap.btu.b
const field_5648 = field_5647 + field_5642;
// 855 obf: bootstrap.btu.c
const field_5649 = field_5633;
// 855 obf: bootstrap.btu.d
field_5632 = new Array<number>(field_5633);
// 855 obf: bootstrap.btu.a
field_5631 = new Array<number>(field_5633);
// 855 obf: bootstrap.btu.j
const field_5650 = (Math.PI * 2) / field_5633;
for (let var1 = 0; var1 < field_5633; var1++) {
    field_5632[var1] = Math.floor(field_5638 * Math.sin(var1 * field_5650));
    field_5631[var1] = Math.floor(field_5638 * Math.cos(var1 * field_5650));
}

// 855 obf: bootstrap.btu.t
// 855 obf: bootstrap.btu
export class Trig {
    private constructor() {}

    // 855 obf: bootstrap.btu._xyg
    static readonly field_2148: number = field_5640;

    // 855 obf: bootstrap.btu.sin
    static sin(arg0: number): number {
        return field_5632[arg0];
    }

    // 855 obf: bootstrap.btu.cos
    static cos(arg0: number): number {
        return field_5631[arg0];
    }
}
