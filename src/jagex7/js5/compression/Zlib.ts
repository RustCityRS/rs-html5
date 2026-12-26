// 855 mapped synthetic type
type ZlibHuffmanTable = [symbols: Uint32Array, maxBits: number];

// 855 mapped synthetic class
abstract class ZlibDecodeStream {
    // 855 obf: bootstrap._jda
    pos: number;
    // 855 obf: bootstrap._lqd
    field_1727: number;
    // 855 obf: bootstrap._lqe
    field_1728: boolean;
    // 855 obf: bootstrap.buffer
    buffer: Uint8Array | null;
    // 855 obf: bootstrap._lqt
    abstract method_1533(): void;

    // 855 mapped synthetic constructor
    constructor(
        input:
            | Pick<
                  {
                      // 855 obf: bootstrap._jda
                      pos: number;
                      // 855 obf: bootstrap._lqd
                      field_1727: number;
                      // 855 obf: bootstrap._lqe
                      field_1728: boolean;
                      // 855 obf: bootstrap.buffer
                      buffer: Uint8Array | null;

                      // 855 obf: bootstrap._lqf
                      method_1532(size: number): Uint8Array | null;

                      // 855 obf: bootstrap._lqt
                      method_1533(): void;
                  } & {
                      // 855 obf: bootstrap.bytes
                      bytes: ArrayLike<number>;
                      // 855 obf: bootstrap.bytesPos
                      bytesPos: number;
                      // 855 obf: bootstrap.codeSize
                      codeSize: number;
                      // 855 obf: bootstrap.codeBuf
                      codeBuf: number;

                      // 855 obf: bootstrap._lqo
                      method_1534(count: number): number;

                      // 855 obf: bootstrap._lqq
                      method_1535(table: ZlibHuffmanTable): number;

                      // 855 obf: bootstrap._lqr
                      method_1536(lengths: number[]): ZlibHuffmanTable;
                  },
                  'bytes' | 'bytesPos' | 'codeSize' | 'codeBuf'
              >
            | undefined = undefined
    ) {
        if (input && new.target !== ZlibDecodeStream)
            for (const key of Reflect.ownKeys(input)) {
                if (Object.prototype.propertyIsEnumerable.call(input, key) && !Reflect.set(this, key, Reflect.get(input, key))) {
                    throw new TypeError('Cannot write property ' + String(key));
                }
            }
        this.pos = 0;
        this.field_1727 = 0;
        this.field_1728 = false;
        this.buffer = null;
    }

    // 855 obf: bootstrap._lqf
    method_1532(arg0: number) {
        const var1 = this.buffer;
        const var2 = var1 ? var1.byteLength : 0;
        if (arg0 < var2) {
            return var1;
        }
        let var3 = 512;
        while (var3 < arg0) {
            var3 <<= 1;
        }
        const var4 = new Uint8Array(var3);
        for (let var5 = 0; var5 < var2; ++var5) {
            var4[var5] = var1![var5];
        }
        return (this.buffer = var4);
    }

    // 855 obf: bootstrap._lqg
    method_1537() {
        const var1 = this.pos;
        while (this.field_1727 <= var1) {
            if (this.field_1728) {
                return null;
            }
            this.method_1533();
        }
        return this.buffer![this.pos++];
    }

    // 855 obf: bootstrap._lqh
    method_1538(arg0: number) {
        let var1: number;

        const var2 = this.pos;
        if (arg0) {
            this.method_1532(var2 + arg0);
            var1 = var2 + arg0;
            while (!this.field_1728 && this.field_1727 < var1) {
                this.method_1533();
            }
            const var3 = this.field_1727;
            if (var1 > var3) {
                var1 = var3;
            }
        } else {
            while (!this.field_1728) {
                this.method_1533();
            }
            var1 = this.field_1727;
        }
        this.pos = var1;
        return this.buffer!.subarray(var2, var1);
    }

    // 855 obf: bootstrap._lqj
    method_1539() {
        const var1 = this.pos;
        while (this.field_1727 <= var1) {
            if (this.field_1728) {
                return null;
            }
            this.method_1533();
        }
        return String.fromCharCode(this.buffer![this.pos]);
    }

    // 855 obf: bootstrap._lqk
    method_1540() {
        const var1 = this.pos;
        while (this.field_1727 <= var1) {
            if (this.field_1728) {
                return null;
            }
            this.method_1533();
        }
        return String.fromCharCode(this.buffer![this.pos++]);
    }

    // 855 obf: bootstrap._lql
    method_1541(arg0: number, arg1: number, arg2: object) {
        const var1 = arg0 + arg1;
        while (this.field_1727 <= var1 && !this.field_1728) {
            this.method_1533();
        }
        return new (
            globalThis as typeof globalThis & {
                Stream: new (bytes: Uint8Array, start: number, length: number, dictionary: object) => object;
            }
        ).Stream(this.buffer!, arg0, arg1, arg2);
    }

    // 855 obf: bootstrap.skip
    skip(arg0: number): void {
        if (!arg0) {
            arg0 = 1;
        }
        this.pos += arg0;
    }

    // 855 obf: bootstrap._bel
    method_380(): void {
        this.pos = 0;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        for (const key of Object.getOwnPropertyNames(this.prototype)) Object.defineProperty(this.prototype, key, { enumerable: true });
    }
}
// 855 obf: bootstrap.dw.h
const field_5300 = new Uint32Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
// 855 obf: bootstrap.dw.c
const field_5301 = new Uint32Array([
    3, 4, 5, 6, 7, 8, 9, 10, 65547, 65549, 65551, 65553, 131091, 131095, 131099, 131103, 196643, 196651, 196659, 196667, 262211, 262227,
    262243, 262259, 327811, 327843, 327875, 327907, 258, 258, 258
]);
// 855 obf: bootstrap.dw.d
const field_5302 = new Uint32Array([
    1, 2, 3, 4, 65541, 65543, 131081, 131085, 196625, 196633, 262177, 262193, 327745, 327777, 393345, 393409, 459009, 459137, 524801,
    525057, 590849, 591361, 657409, 658433, 724993, 727041, 794625, 798721, 868353, 876545
]);
// 855 obf: bootstrap.dw.b
const field_5303: ZlibHuffmanTable = [
    new Uint32Array([
        459008, 524368, 524304, 524568, 459024, 524400, 524336, 590016, 459016, 524384, 524320, 589984, 524288, 524416, 524352, 590048,
        459012, 524376, 524312, 589968, 459028, 524408, 524344, 590032, 459020, 524392, 524328, 59e4, 524296, 524424, 524360, 590064,
        459010, 524372, 524308, 524572, 459026, 524404, 524340, 590024, 459018, 524388, 524324, 589992, 524292, 524420, 524356, 590056,
        459014, 524380, 524316, 589976, 459030, 524412, 524348, 590040, 459022, 524396, 524332, 590008, 524300, 524428, 524364, 590072,
        459009, 524370, 524306, 524570, 459025, 524402, 524338, 590020, 459017, 524386, 524322, 589988, 524290, 524418, 524354, 590052,
        459013, 524378, 524314, 589972, 459029, 524410, 524346, 590036, 459021, 524394, 524330, 590004, 524298, 524426, 524362, 590068,
        459011, 524374, 524310, 524574, 459027, 524406, 524342, 590028, 459019, 524390, 524326, 589996, 524294, 524422, 524358, 590060,
        459015, 524382, 524318, 589980, 459031, 524414, 524350, 590044, 459023, 524398, 524334, 590012, 524302, 524430, 524366, 590076,
        459008, 524369, 524305, 524569, 459024, 524401, 524337, 590018, 459016, 524385, 524321, 589986, 524289, 524417, 524353, 590050,
        459012, 524377, 524313, 589970, 459028, 524409, 524345, 590034, 459020, 524393, 524329, 590002, 524297, 524425, 524361, 590066,
        459010, 524373, 524309, 524573, 459026, 524405, 524341, 590026, 459018, 524389, 524325, 589994, 524293, 524421, 524357, 590058,
        459014, 524381, 524317, 589978, 459030, 524413, 524349, 590042, 459022, 524397, 524333, 590010, 524301, 524429, 524365, 590074,
        459009, 524371, 524307, 524571, 459025, 524403, 524339, 590022, 459017, 524387, 524323, 589990, 524291, 524419, 524355, 590054,
        459013, 524379, 524315, 589974, 459029, 524411, 524347, 590038, 459021, 524395, 524331, 590006, 524299, 524427, 524363, 590070,
        459011, 524375, 524311, 524575, 459027, 524407, 524343, 590030, 459019, 524391, 524327, 589998, 524295, 524423, 524359, 590062,
        459015, 524383, 524319, 589982, 459031, 524415, 524351, 590046, 459023, 524399, 524335, 590014, 524303, 524431, 524367, 590078,
        459008, 524368, 524304, 524568, 459024, 524400, 524336, 590017, 459016, 524384, 524320, 589985, 524288, 524416, 524352, 590049,
        459012, 524376, 524312, 589969, 459028, 524408, 524344, 590033, 459020, 524392, 524328, 590001, 524296, 524424, 524360, 590065,
        459010, 524372, 524308, 524572, 459026, 524404, 524340, 590025, 459018, 524388, 524324, 589993, 524292, 524420, 524356, 590057,
        459014, 524380, 524316, 589977, 459030, 524412, 524348, 590041, 459022, 524396, 524332, 590009, 524300, 524428, 524364, 590073,
        459009, 524370, 524306, 524570, 459025, 524402, 524338, 590021, 459017, 524386, 524322, 589989, 524290, 524418, 524354, 590053,
        459013, 524378, 524314, 589973, 459029, 524410, 524346, 590037, 459021, 524394, 524330, 590005, 524298, 524426, 524362, 590069,
        459011, 524374, 524310, 524574, 459027, 524406, 524342, 590029, 459019, 524390, 524326, 589997, 524294, 524422, 524358, 590061,
        459015, 524382, 524318, 589981, 459031, 524414, 524350, 590045, 459023, 524398, 524334, 590013, 524302, 524430, 524366, 590077,
        459008, 524369, 524305, 524569, 459024, 524401, 524337, 590019, 459016, 524385, 524321, 589987, 524289, 524417, 524353, 590051,
        459012, 524377, 524313, 589971, 459028, 524409, 524345, 590035, 459020, 524393, 524329, 590003, 524297, 524425, 524361, 590067,
        459010, 524373, 524309, 524573, 459026, 524405, 524341, 590027, 459018, 524389, 524325, 589995, 524293, 524421, 524357, 590059,
        459014, 524381, 524317, 589979, 459030, 524413, 524349, 590043, 459022, 524397, 524333, 590011, 524301, 524429, 524365, 590075,
        459009, 524371, 524307, 524571, 459025, 524403, 524339, 590023, 459017, 524387, 524323, 589991, 524291, 524419, 524355, 590055,
        459013, 524379, 524315, 589975, 459029, 524411, 524347, 590039, 459021, 524395, 524331, 590007, 524299, 524427, 524363, 590071,
        459011, 524375, 524311, 524575, 459027, 524407, 524343, 590031, 459019, 524391, 524327, 589999, 524295, 524423, 524359, 590063,
        459015, 524383, 524319, 589983, 459031, 524415, 524351, 590047, 459023, 524399, 524335, 590015, 524303, 524431, 524367, 590079
    ]),
    9
];
// 855 obf: bootstrap.dw.g
const field_5304: ZlibHuffmanTable = [
    new Uint32Array([
        327680, 327696, 327688, 327704, 327684, 327700, 327692, 327708, 327682, 327698, 327690, 327706, 327686, 327702, 327694, 0, 327681,
        327697, 327689, 327705, 327685, 327701, 327693, 327709, 327683, 327699, 327691, 327707, 327687, 327703, 327695, 0
    ]),
    5
];
// 855 mapped synthetic class
class ZlibFlateStream extends ZlibDecodeStream {
    // 855 obf: bootstrap.bytes
    bytes!: ArrayLike<number>;
    // 855 obf: bootstrap.bytesPos
    bytesPos!: number;
    // 855 obf: bootstrap.codeSize
    codeSize!: number;
    // 855 obf: bootstrap.codeBuf
    codeBuf!: number;

    // 855 mapped synthetic constructor
    constructor(arg0: ArrayLike<number>) {
        let var1 = 0;
        const var2 = arg0[var1++];
        const var3 = arg0[var1++];
        if (var2 == -1 || var3 == -1) {
            throw new Error('1231 ');
        }
        if ((var2 & 15) != 8) {
            throw new Error('1232 ');
        }
        if (((var2 << 8) + var3) % 31 != 0) {
            throw new Error('1233 ');
        }
        if (var3 & 32) {
            throw new Error('1234 ');
        }
        super({ bytes: arg0, bytesPos: var1, codeSize: 0, codeBuf: 0 });
    }

    // 855 obf: bootstrap._lqo
    method_1534(arg0: number): number {
        let var1 = this.codeSize;
        let var2 = this.codeBuf;
        const var3 = this.bytes;
        let var4 = this.bytesPos;
        let var5: number;
        while (var1 < arg0) {
            if (typeof (var5 = var3[var4++]) == 'undefined') {
                throw new Error('1235 ');
            }
            var2 |= var5 << var1;
            var1 += 8;
        }
        var5 = var2 & ((1 << arg0) - 1);
        this.codeBuf = var2 >> arg0;
        this.codeSize = var1 -= arg0;
        this.bytesPos = var4;
        return var5;
    }

    // 855 obf: bootstrap._lqq
    method_1535(arg0: ZlibHuffmanTable): number {
        let var1: number;

        const var2 = arg0[0];
        const var3 = arg0[1];
        let var4 = this.codeSize;
        let var5 = this.codeBuf;
        const var6 = this.bytes;
        let var7 = this.bytesPos;
        while (var4 < var3) {
            if (typeof (var1 = var6[var7++]) == 'undefined') {
                throw new Error('1236 ');
            }
            var5 |= var1 << var4;
            var4 += 8;
        }
        const var8 = var2[var5 & ((1 << var3) - 1)];
        const var9 = var8 >> 16;
        const var10 = var8 & 65535;
        if (var4 == 0 || var4 < var9 || var9 == 0) {
            throw new Error('1237 ');
        }
        this.codeBuf = var5 >> var9;
        this.codeSize = var4 - var9;
        this.bytesPos = var7;
        return var10;
    }

    // 855 obf: bootstrap._lqr
    method_1536(arg0: number[]): ZlibHuffmanTable {
        const var1 = arg0.length;
        let var2 = 0;
        for (let var3 = 0; var3 < var1; ++var3) {
            if (arg0[var3] > var2) {
                var2 = arg0[var3];
            }
        }
        const var4 = 1 << var2;
        const var5 = new Uint32Array(var4);
        for (let var6 = 1, var7 = 0, var8 = 2; var6 <= var2; ++var6, var7 <<= 1, var8 <<= 1) {
            for (let var9 = 0; var9 < var1; ++var9) {
                if (arg0[var9] == var6) {
                    let var10 = 0;
                    let var11 = var7;
                    for (let var12 = 0; var12 < var6; ++var12) {
                        var10 = (var10 << 1) | (var11 & 1);
                        var11 >>= 1;
                    }
                    for (let var13 = var10; var13 < var4; var13 += var8) {
                        var5[var13] = (var6 << 16) | var9;
                    }
                    ++var7;
                }
            }
        }
        return [var5, var2];
    }

    // 855 obf: bootstrap._lqt
    override method_1533() {
        let var1: Uint8Array | null;
        let var2: number;

        function method_4547(
            arg0: { method_1534: (arg0: number) => number },
            arg1: number[],
            arg2: number,
            arg3: number,
            arg4: number
        ): void {
            let var1 = arg0.method_1534(arg2) + arg3;
            while (var1-- > 0) {
                arg1[var2++] = arg4;
            }
        }
        let var3 = this.method_1534(3);
        if (var3 & 1) {
            this.field_1728 = true;
        }
        var3 >>= 1;
        if (var3 == 0) {
            const var4 = this.bytes;
            let var5 = this.bytesPos;
            let var6: number;
            if (typeof (var6 = var4[var5++]) == 'undefined') {
                throw new Error('1238 ');
            }
            let var7 = var6;
            if (typeof (var6 = var4[var5++]) == 'undefined') {
                throw new Error('1239 ');
            }
            var7 |= var6 << 8;
            if (typeof (var6 = var4[var5++]) == 'undefined') {
                throw new Error('1240 ');
            }
            let var8 = var6;
            if (typeof (var6 = var4[var5++]) == 'undefined') {
                throw new Error('1241 ');
            }
            var8 |= var6 << 8;
            if (var8 != (~var7 & 65535)) {
                throw new Error('1242 ');
            }
            this.codeBuf = 0;
            this.codeSize = 0;
            const var9 = this.field_1727;
            var1 = this.method_1532(var9 + var7)!;
            const var10 = var9 + var7;
            this.field_1727 = var10;
            for (let var11 = var9; var11 < var10; ++var11) {
                if (typeof (var6 = var4[var5++]) == 'undefined') {
                    this.field_1728 = true;
                    break;
                }
                var1![var11] = var6;
            }
            this.bytesPos = var5;
            return;
        }
        let var12: ZlibHuffmanTable;
        let var13: ZlibHuffmanTable;
        if (var3 == 1) {
            var12 = field_5303;
            var13 = field_5304;
        } else if (var3 == 2) {
            const var14 = this.method_1534(5) + 257;
            const var15 = this.method_1534(5) + 1;
            const var16 = this.method_1534(4) + 4;
            const var17 = Array<number>(field_5300.length);
            var2 = 0;
            while (var2 < var16) {
                var17[field_5300[var2++]] = this.method_1534(3);
            }
            const var18 = this.method_1536(var17);
            let var19 = 0;
            var2 = 0;
            const var20 = var14 + var15;
            const var21 = new Array<number>(var20);
            while (var2 < var20) {
                const var22 = this.method_1535(var18);
                if (var22 == 16) {
                    method_4547(this, var21, 2, 3, var19);
                } else if (var22 == 17) {
                    method_4547(this, var21, 3, 3, (var19 = 0));
                } else if (var22 == 18) {
                    method_4547(this, var21, 7, 11, (var19 = 0));
                } else {
                    var21[var2++] = var19 = var22;
                }
            }
            var12 = this.method_1536(var21.slice(0, var14));
            var13 = this.method_1536(var21.slice(var14, var20));
        } else {
            throw new Error('1243 ');
        }

        var1 = this.buffer;
        let var23 = var1 ? var1.length : 0;
        let var24 = this.field_1727;
        while (true) {
            let var25 = this.method_1535(var12);
            if (var25 < 256) {
                if (var24 + 1 >= var23) {
                    var1 = this.method_1532(var24 + 1)!;
                    var23 = var1.length;
                }
                var1![var24++] = var25;
                continue;
            }
            if (var25 == 256) {
                this.field_1727 = var24;
                return;
            }
            var25 -= 257;
            var25 = field_5301[var25];
            let var26 = var25 >> 16;
            if (var26 > 0) {
                var26 = this.method_1534(var26);
            }
            const var27 = (var25 & 65535) + var26;
            var25 = this.method_1535(var13);
            var25 = field_5302[var25];
            var26 = var25 >> 16;
            if (var26 > 0) {
                var26 = this.method_1534(var26);
            }
            const var28 = (var25 & 65535) + var26;
            if (var24 + var27 >= var23) {
                var1 = this.method_1532(var24 + var27)!;
                var23 = var1.length;
            }
            for (let var29 = 0; var29 < var27; ++var29, ++var24) {
                var1![var24] = var1![var24 - var28];
            }
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        for (const key of Object.getOwnPropertyNames(this.prototype)) Object.defineProperty(this.prototype, key, { enumerable: true });
    }
}
// 855 obf: bootstrap.dw
export class Zlib {
    private constructor() {}

    // 855 obf: bootstrap.dw._lqc
    static readonly field_1729: abstract new () => ZlibDecodeStream = ZlibDecodeStream;

    // 855 obf: bootstrap.dw._lqm
    static readonly field_1730: new (bytes: ArrayLike<number>) => unknown = ZlibFlateStream;
}
