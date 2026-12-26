import { Packet } from '../bytepacking/Packet';
import { BigInt } from '../math/BigInt';

// 831 obf: bootstrap.su
export class class_121 {
    // 831 obf: bootstrap.su._mrq
    readonly method_1279: () => number;

    // 831 obf: bootstrap.su._mrs
    readonly method_1280: (arg0: number) => {
        field_1711: number;
        field_1713: number;
        field_1712: Packet;
        field_1738: number;
        field_1739: number;
    };

    // 831 obf: bootstrap.su.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._mrt
        field_1736: unknown;
        // 831 obf: bootstrap._mru
        field_1737: unknown;
        // 831 obf: bootstrap._eib
        packet: Packet;
    }) {
        if (arg0.field_1736 === undefined || arg0.field_1737 === undefined || arg0.packet === undefined) {
            throw new Error('487 ');
        }

        let var2: unknown;
        let var3: number;
        let var4: { field_1711: number; field_1713: number; field_1712: Packet; field_1738: number; field_1739: number }[];
        this.method_1279 = () => {
            return var3;
        };
        this.method_1280 = (arg0: number) => {
            return var4[arg0];
        };

        const var1: unknown = arg0.field_1736;
        var2 = arg0.field_1737;
        const var6 = arg0.packet;
        var6.setPos(5);
        var3 = var6.g1();
        var6.setPos(var6.getPos() + var3 * 80);
        const var7 = var6.getSize() - var6.getPos();
        const var8 = new Packet(var7);
        var8.pArrayBuffer(var6.getData(), var6.getPos(), var7);
        let var9: Packet;
        if (var1 === null || var2 === null) {
            var9 = var8;
        } else {
            const var10 = (BigInt as typeof BigInt & { fromPacket: (arg0: Packet) => unknown }).fromPacket(var8);
            const var11 = (
                BigInt.method_203 as ((arg0: typeof var10, arg1: number[], arg2: typeof var2) => number[]) & typeof BigInt.method_203
            )(var10, var1 as number[], var2);
            var9 = (BigInt as typeof BigInt & { toPacket: (arg0: number[]) => Packet }).toPacket(var11);
        }
        if (var9.getSize() != 65) {
        }
        const var12 = new Packet(0);
        var4 = new Array<{ field_1711: number; field_1713: number; field_1712: Packet; field_1738: number; field_1739: number }>(var3);
        for (let var13 = 0; var13 < var3; var13++) {
            var6.setPos(var13 * 80 + 6);
            const var14 = var6.g4s();
            const var15 = var6.g4s();
            const var16 = var6.g4();
            const var17 = var6.g4();
            const var18 = new Packet(64);
            var18.pArrayBuffer(var6.getData(), var6.getPos(), 64);
            var4[var13] = {
                field_1711: var14,
                field_1713: var15,
                field_1712: var18,
                field_1738: var16,
                field_1739: var17
            };
        }
    }
}
