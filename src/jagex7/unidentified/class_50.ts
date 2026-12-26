import { Packet } from '../bytepacking/Packet';
import { BigInt } from '../math/BigInt';

// 855 obf: bootstrap.bwj
export class class_50 {
    // 855 obf: bootstrap.bwj._mqe
    readonly method_1599: () => number;

    // 855 obf: bootstrap.bwj._mqf
    readonly method_1600: (arg0: number) => {
        field_1794: number;
        field_1823: number;
        field_1822: Packet;
        field_1839: number;
        field_1840: number;
    };

    // 855 obf: bootstrap.bwj.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._mqg
        field_1837: unknown;
        // 855 obf: bootstrap._mqi
        field_1838: unknown;
        // 855 obf: bootstrap._eem
        packet: Packet;
    }) {
        if (arg0.field_1837 === undefined || arg0.field_1838 === undefined || arg0.packet === undefined) {
            throw new Error('1279 ');
        }

        let var2: unknown;
        let var3: number;
        let var4: { field_1794: number; field_1823: number; field_1822: Packet; field_1839: number; field_1840: number }[];
        this.method_1599 = () => {
            return var3;
        };
        this.method_1600 = (arg0: number) => {
            return var4[arg0];
        };

        const var1: unknown = arg0.field_1837;
        var2 = arg0.field_1838;
        const var6 = arg0.packet;
        var6.setPos(5);
        var3 = var6.g1();
        var6.setPos(var6.getPos() + var3 * 80);
        const var7 = var6.getSize() - var6.getPos();
        const var8 = Packet(var7);
        var8.pArrayBuffer(var6.getData(), var6.getPos(), var7);
        let var9: Packet;
        if (var1 === null || var2 === null) {
            var9 = var8;
        } else {
            const var10 = (BigInt as typeof BigInt & { fromPacket: (arg0: Packet) => unknown }).fromPacket(var8);
            const var11 = (
                BigInt.method_628 as ((arg0: typeof var10, arg1: number[], arg2: typeof var2) => number[]) & typeof BigInt.method_628
            )(var10, var1 as number[], var2);
            var9 = (BigInt as typeof BigInt & { toPacket: (arg0: number[]) => Packet }).toPacket(var11);
        }
        if (var9.getSize() != 65) {
        }
        const var12 = Packet(0);
        var4 = new Array<{ field_1794: number; field_1823: number; field_1822: Packet; field_1839: number; field_1840: number }>(var3);
        for (let var13 = 0; var13 < var3; var13++) {
            var6.setPos(var13 * 80 + 6);
            const var14 = var6.g4s();
            const var15 = var6.g4s();
            const var16 = var6.g4();
            const var17 = var6.g4();
            const var18 = Packet(64);
            var18.pArrayBuffer(var6.getData(), var6.getPos(), 64);
            var4[var13] = {
                field_1794: var14,
                field_1823: var15,
                field_1822: var18,
                field_1839: var16,
                field_1840: var17
            };
        }
    }
}
