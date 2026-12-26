// 854 obf: bootstrap.bhs.b
// 854 obf: bootstrap.bhs
export class Base64 {
    // 854 obf: bootstrap.bhs.a
    static readonly #field_4904 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';

    private constructor() {}

    // 854 obf: bootstrap.bhs._lph
    static method_1146(arg0: string): ArrayBufferLike {
        const var1 = Base64.#field_4904.indexOf(arg0.charAt(arg0.length - 1));
        const var2 = Base64.#field_4904.indexOf(arg0.charAt(arg0.length - 2));
        let var3 = (arg0.length / 4) * 3;
        if (var1 == 64) {
            var3--;
        }
        if (var2 == 64) {
            var3--;
        }
        const var4 = new ArrayBuffer(var3);

        let var12 = 0;
        let var13 = 0;
        const var14: Uint8Array = new Uint8Array(var4);
        arg0 = arg0.replace(/[^A-Za-z0-9\+\/\=]/g, '');
        for (var12 = 0; var12 < var3; var12 += 3) {
            const var8 = Base64.#field_4904.indexOf(arg0.charAt(var13++));
            const var9 = Base64.#field_4904.indexOf(arg0.charAt(var13++));
            const var10 = Base64.#field_4904.indexOf(arg0.charAt(var13++));
            const var11 = Base64.#field_4904.indexOf(arg0.charAt(var13++));
            const var5 = (var8 << 2) | (var9 >> 4);
            const var6 = ((var9 & 15) << 4) | (var10 >> 2);
            const var7 = ((var10 & 3) << 6) | var11;
            var14[var12] = var5;
            if (var10 != 64) {
                var14[var12 + 1] = var6;
            }
            if (var11 != 64) {
                var14[var12 + 2] = var7;
            }
        }
        return var14.buffer;
    }

    // 854 obf: bootstrap.bhs._lpj
    static method_1147(arg0: ArrayBuffer): string {
        let var1 = '';
        const var2 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        const var3 = new Uint8Array(arg0);
        const var4 = var3.byteLength;
        const var5 = var4 % 3;
        const var6 = var4 - var5;

        for (let var11 = 0; var11 < var6; var11 = var11 + 3) {
            const var12 = (var3[var11] << 16) | (var3[var11 + 1] << 8) | var3[var11 + 2];
            const var7 = (var12 & 0xfc0000) >> 18;
            const var8 = (var12 & 258048) >> 12;
            const var9 = (var12 & 4032) >> 6;
            const var10 = var12 & 63;
            var1 += var2[var7] + var2[var8] + var2[var9] + var2[var10];
        }
        if (var5 == 1) {
            const var13 = var3[var6];
            const var7 = (var13 & 252) >> 2;
            const var8 = (var13 & 3) << 4;
            var1 += var2[var7] + var2[var8] + '==';
        } else if (var5 == 2) {
            const var14 = (var3[var6] << 8) | var3[var6 + 1];
            const var7 = (var14 & 64512) >> 10;
            const var8 = (var14 & 1008) >> 4;
            const var9 = (var14 & 15) << 2;
            var1 += var2[var7] + var2[var8] + var2[var9] + '=';
        }

        return var1;
    }
}
