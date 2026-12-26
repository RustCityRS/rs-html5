import { Packet } from '../bytepacking/Packet';
import { BigInt } from '../math/BigInt';

// 780 obf: bootstrap.bqv
export class class_70 {
    // 780 obf: bootstrap.bqv._mcm
    readonly method_386: () => number;

    // 780 obf: bootstrap.bqv._mco
    readonly method_387: (arg0: number) => {
        field_569: number;
        field_570: number;
        field_571: Packet;
        field_572: number;
        field_573: number;
    };

    // 780 obf: bootstrap.bqv.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._mcq
        field_567: number[] | null;
        // 780 obf: bootstrap._mcs
        field_568: unknown;
        // 780 obf: bootstrap._ecy
        packet: Packet;
    }) {
        if (arg0.field_567 === undefined || arg0.field_568 === undefined || arg0.packet === undefined) {
            throw new Error('1105 ');
        }

        let var2: unknown;
        let var3: number;
        let var4: { field_569: number; field_570: number; field_571: Packet; field_572: number; field_573: number }[];
        this.method_386 = () => {
            return var3;
        };
        this.method_387 = (arg0: number) => {
            return var4[arg0];
        };

        const var1: number[] | null = arg0.field_567;
        var2 = arg0.field_568;
        const var6 = arg0.packet;
        var6.setPos(5);
        var3 = var6.g1();
        var6.setPos(var6.getPos() + var3 * 80);
        const var7 = var6.getSize() - var6.getPos();
        const var8 = new Packet(var7);
        var8.method_299(var6.getData(), var6.getPos(), var7);
        let var9: Packet;
        if (var1 === null || var2 === null) {
            var9 = var8;
        } else {
            const var10 = (BigInt as typeof BigInt & { fromPacket: (arg0: Packet) => unknown }).fromPacket(var8);
            const var11 = (
                BigInt.method_278 as ((arg0: typeof var10, arg1: number[], arg2: typeof var2) => number[]) & typeof BigInt.method_278
            )(var10, var1, var2);
            var9 = (BigInt as typeof BigInt & { toPacket: (arg0: number[]) => Packet }).toPacket(var11);
        }
        if (var9.getSize() != 65) {
        }
        const var12 = new Packet(0);
        var4 = new Array<{ field_569: number; field_570: number; field_571: Packet; field_572: number; field_573: number }>(var3);
        for (let var13 = 0; var13 < var3; var13++) {
            var6.setPos(var13 * 80 + 6);
            const var14 = var6.g4s();
            const var15 = var6.g4s();
            const var16 = var6.g4();
            const var17 = var6.g4();
            const var18 = new Packet(64);
            var18.method_299(var6.getData(), var6.getPos(), 64);
            var4[var13] = {
                field_569: var14,
                field_570: var15,
                field_571: var18,
                field_572: var16,
                field_573: var17
            };
        }
    }
}
