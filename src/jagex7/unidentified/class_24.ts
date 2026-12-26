import { Packet } from '../bytepacking/Packet';
import { BigInt } from '../math/BigInt';

// 783 obf: bootstrap.bhc
export class class_24 {
    // 783 obf: bootstrap.bhc._mbs
    readonly method_567: () => number;

    // 783 obf: bootstrap.bhc._mbu
    readonly method_568: (arg0: number) => {
        field_613: number;
        field_614: number;
        field_615: Packet;
        field_616: number;
        field_617: number;
    };

    // 783 obf: bootstrap.bhc.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._mbw
        field_611: unknown;
        // 783 obf: bootstrap._mbx
        field_612: unknown;
        // 783 obf: bootstrap._eci
        packet: Packet;
    }) {
        if (arg0.field_611 === undefined || arg0.field_612 === undefined || arg0.packet === undefined) {
            throw new Error('1382 ');
        }

        let var2: unknown;
        let var3: number;
        let var4: { field_613: number; field_614: number; field_615: Packet; field_616: number; field_617: number }[];
        this.method_567 = () => {
            return var3;
        };
        this.method_568 = (arg0: number) => {
            return var4[arg0];
        };

        const var1: unknown = arg0.field_611;
        var2 = arg0.field_612;
        const var6 = arg0.packet;
        var6.setPos(5);
        var3 = var6.g1();
        var6.setPos(var6.getPos() + var3 * 80);
        const var7 = var6.getSize() - var6.getPos();
        const var8 = new Packet(var7);
        var8.method_467(var6.getData(), var6.getPos(), var7);
        let var9: Packet;
        if (var1 === null || var2 === null) {
            var9 = var8;
        } else {
            const var10 = (BigInt as typeof BigInt & { fromPacket: (arg0: Packet) => unknown }).fromPacket(var8);
            const var11 = (
                BigInt.method_447 as ((arg0: typeof var10, arg1: number[], arg2: typeof var2) => number[]) & typeof BigInt.method_447
            )(var10, var1 as number[], var2);
            var9 = (BigInt as typeof BigInt & { toPacket: (arg0: number[]) => Packet }).toPacket(var11);
        }
        if (var9.getSize() != 65) {
        }
        const var12 = new Packet(0);
        var4 = new Array<{ field_613: number; field_614: number; field_615: Packet; field_616: number; field_617: number }>(var3);
        for (let var13 = 0; var13 < var3; var13++) {
            var6.setPos(var13 * 80 + 6);
            const var14 = var6.g4s();
            const var15 = var6.g4s();
            const var16 = var6.g4();
            const var17 = var6.g4();
            const var18 = new Packet(64);
            var18.method_467(var6.getData(), var6.getPos(), 64);
            var4[var13] = {
                field_613: var14,
                field_614: var15,
                field_615: var18,
                field_616: var16,
                field_617: var17
            };
        }
    }
}
