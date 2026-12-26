import { Packet } from '../../bytepacking/Packet';

// 831 obf: bootstrap.bqd.a
// 831 obf: bootstrap.bqd
export class Js5GroupCodec {
    // 831 obf: bootstrap.bqd.b
    static readonly #field_5213 = 1;

    private constructor() {}

    // 831 obf: bootstrap.bqd._kzv
    static method_1190(arg0: Packet, arg1: number, arg2: number, arg3: number): unknown {
        arg0.setPos(arg2 - 1);
        const var1 = arg0.g1();
        const var2 = arg2 - 1 - arg3 * var1 * 4;
        arg0.setPos(var2);
        const var3 = new Array<number>(arg3);

        for (let var4 = 0; var4 < var1; var4++) {
            let var5 = 0;
            for (let var6 = 0; var6 < arg3; var6++) {
                var5 += arg0.g4s();
                if (var3[var6] === undefined) {
                    var3[var6] = var5;
                } else {
                    var3[var6] += var5;
                }
            }
        }
        let var7 = 1;
        var7 += 4 * arg3;
        var7 += 4;
        let var8 = var7;
        for (let var9 = 0; var9 < arg3; var9++) {
            var8 += var3[var9];
        }
        const var10 = new Packet(var8);
        const var11 = new Int32Array(arg3);
        var10.method_210(Js5GroupCodec.#field_5213);
        let var12 = var7;
        for (let var13 = 0; var13 < arg3; var13++) {
            var11[var13] = var12;
            var10.method_214(var12);
            var12 += var3[var13];
        }
        var10.method_214(var12);
        arg0.setPos(var2);
        let var14 = arg1;
        for (let var15 = 0; var15 < var1; var15++) {
            let var16 = 0;
            for (let var17 = 0; var17 < arg3; var17++) {
                var16 += arg0.g4s();
                var10.setPos(var11[var17]);
                var10.pArrayBuffer(arg0.getData(), var14, var16);
                var11[var17] += var16;
                var14 += var16;
            }
        }
        return var10.getData();
    }

    // 831 obf: bootstrap.bqd._kzx
    static method_1191(arg0: Packet, arg1: number): ArrayBuffer {
        const var1 = arg0.getPos();
        const var2 = arg0.g1();
        if (var2 > Js5GroupCodec.#field_5213) {
            throw new Error('417 ' + var2);
        }
        arg0.setPos(var1 + 1 + 4 * arg1);
        const var3 = arg0.g4();
        const var4 = arg0.g4();
        const var5 = var4 - var3;
        const var6 = new ArrayBuffer(var5);
        arg0.setPos(var1 + var3);
        arg0.method_244(var6, 0, var5);
        return var6;
    }
}
