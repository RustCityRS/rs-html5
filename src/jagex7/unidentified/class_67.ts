import { Packet } from '../bytepacking/Packet';
import { BigInt } from '../math/BigInt';

// 822 obf: bootstrap.bup
export class class_67 {
    // 822 obf: bootstrap.bup._mlh
    readonly method_1455: () => number;

    // 822 obf: bootstrap.bup._mli
    readonly method_1456: (arg0: number) => {
        field_1372: number;
        field_1396: number;
        field_1395: Packet;
        field_1421: number;
        field_1422: number;
    };

    // 822 obf: bootstrap.bup.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._mlk
        field_1419: unknown;
        // 822 obf: bootstrap._mll
        field_1420: unknown;
        // 822 obf: bootstrap._ehr
        packet: Packet;
    }) {
        if (arg0.field_1419 === undefined || arg0.field_1420 === undefined || arg0.packet === undefined) {
            throw new Error('1224 ');
        }

        let var2: unknown;
        let var3: number;
        let var4: { field_1372: number; field_1396: number; field_1395: Packet; field_1421: number; field_1422: number }[];
        this.method_1455 = () => {
            return var3;
        };
        this.method_1456 = (arg0: number) => {
            return var4[arg0];
        };

        const var1: unknown = arg0.field_1419;
        var2 = arg0.field_1420;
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
                BigInt.method_811 as ((arg0: typeof var10, arg1: number[], arg2: typeof var2) => number[]) & typeof BigInt.method_811
            )(var10, var1 as number[], var2);
            var9 = (BigInt as typeof BigInt & { toPacket: (arg0: number[]) => Packet }).toPacket(var11);
        }
        if (var9.getSize() != 65) {
        }
        const var12 = new Packet(0);
        var4 = new Array<{ field_1372: number; field_1396: number; field_1395: Packet; field_1421: number; field_1422: number }>(var3);
        for (let var13 = 0; var13 < var3; var13++) {
            var6.setPos(var13 * 80 + 6);
            const var14 = var6.g4s();
            const var15 = var6.g4s();
            const var16 = var6.g4();
            const var17 = var6.g4();
            const var18 = new Packet(64);
            var18.pArrayBuffer(var6.getData(), var6.getPos(), 64);
            var4[var13] = {
                field_1372: var14,
                field_1396: var15,
                field_1395: var18,
                field_1421: var16,
                field_1422: var17
            };
        }
    }
}
