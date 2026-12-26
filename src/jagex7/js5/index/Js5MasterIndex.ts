import { Packet } from '../../bytepacking/Packet';
import { BigInt } from '../../math/BigInt';
import { verifyJs5MasterSignature } from './Whirlpool';

// 858 obf: bootstrap.bmp
export class Js5MasterIndex {
    // 858 obf: bootstrap.bmp._mpz
    readonly method_1039: () => number;

    // 858 obf: bootstrap.bmp._mqb
    readonly method_1040: (arg0: number) => {
        archiveChecksum: number;
        field_1024: number;
        field_1023: Packet;
        field_1072: number;
        field_1073: number;
    };

    // 858 obf: bootstrap.bmp.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._mqd
        field_1070: unknown;
        // 858 obf: bootstrap._mqe
        field_1071: unknown;
        // 858 obf: bootstrap._efb
        packet: Packet;
    }) {
        if (arg0.field_1070 === undefined || arg0.field_1071 === undefined || arg0.packet === undefined) {
            throw new Error('1352 ');
        }
        let var1: unknown;
        let var2: unknown;
        let var3: number;
        let var4: { archiveChecksum: number; field_1024: number; field_1023: Packet; field_1072: number; field_1073: number }[];
        this.method_1039 = () => {
            return var3;
        };
        this.method_1040 = (arg0: number) => {
            return var4[arg0];
        };

        var1 = arg0.field_1070;
        var2 = arg0.field_1071;
        const var6 = arg0.packet;
        if (var6.getSize() <= 5) {
            throw new Error('Truncated JS5 master index');
        }
        if (var6.getArray()[0] !== 0) {
            throw new Error('Expected uncompressed JS5 master index');
        }
        var6.setPos(5);
        var3 = var6.g1();
        const end = var6.getPos() + var3 * 80;
        if (end > var6.getSize()) {
            throw new Error('Truncated JS5 master index');
        }
        if (var1 !== null || var2 !== null) {
            (
                verifyJs5MasterSignature as ((
                    arg0: Uint8Array<ArrayBufferLike>,
                    arg1: number,
                    arg2: typeof var1,
                    arg3: typeof var2,
                    arg4: typeof BigInt
                ) => void) &
                    typeof verifyJs5MasterSignature
            )(var6.getArray(), end, var1, var2, BigInt);
        }
        var4 = new Array<{ archiveChecksum: number; field_1024: number; field_1023: Packet; field_1072: number; field_1073: number }>(var3);
        for (let var7 = 0; var7 < var3; var7++) {
            var6.setPos(var7 * 80 + 6);
            const var8 = var6.g4s();
            const var9 = var6.g4s();
            const var10 = var6.g4();
            const var11 = var6.g4();
            const var12 = new Packet(64);
            var12.pArrayBuffer(var6.getData(), var6.getPos(), 64);
            var4[var7] = {
                archiveChecksum: var8,
                field_1024: var9,
                field_1023: var12,
                field_1072: var10,
                field_1073: var11
            };
        }
    }
}
