import type { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _niv = doesGroupExist
// Candidate method: _niw = doesFileExist

// 854 obf: bootstrap.bis.b
const field_4867 = 7;

// 854 obf: bootstrap.bis
export class Js5Index {
    // 854 obf: bootstrap.bis._mpy
    field_1081: unknown;
    // 854 obf: bootstrap.bis._mqb
    field_1082: unknown;
    // 854 obf: bootstrap.bis._mpz
    field_1083!: number;
    // 854 obf: bootstrap.bis._nhx
    field_1084!: number;
    // 854 obf: bootstrap.bis._nha
    private field_1085: Uint32Array | null;
    // 854 obf: bootstrap.bis._nhb
    private field_1086: number[] | null;
    // 854 obf: bootstrap.bis._nhc
    private field_1087: number;
    // 854 obf: bootstrap.bis._nhe
    private field_1088: Int32Array | null;
    // 854 obf: bootstrap.bis._nhf
    private field_1089: Int32Array | null;
    // 854 obf: bootstrap.bis._nhh
    private field_1090: unknown[] | null;
    // 854 obf: bootstrap.bis._nhi
    private field_1091: Int32Array | null;
    // 854 obf: bootstrap.bis._nhk
    private field_1092: Int32Array | null;
    // 854 obf: bootstrap.bis._nhl
    private field_1093: Int32Array | null;
    // 854 obf: bootstrap.bis._nho
    private groupsFileCount: Int32Array | null;
    // 854 obf: bootstrap.bis._nhq
    private groupFileIds: Int32Array[] | null;
    // 854 obf: bootstrap.bis._nhr
    private groupFileExists: number[][] | null;
    // 854 obf: bootstrap.bis._nht
    readonly field_1094: null;
    // 854 obf: bootstrap.bis._nhu
    readonly field_1095: null;
    // 854 obf: bootstrap.bis._nhv
    private groupsFileArrayLength: Int32Array | null;
    // 854 obf: bootstrap.bis._niq
    field_1096!: null;

    // 854 obf: bootstrap.bis.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._mpy
        field_1081: unknown;
        // 854 obf: bootstrap._mqb
        field_1082: unknown;
        // 854 obf: bootstrap._mpz
        field_1083: number;
        // 854 obf: bootstrap._efe
        packet: Packet;
    }) {
        this.field_1082 = null;

        this.field_1085 = null;
        this.field_1086 = null;
        this.field_1087 = -1;
        this.field_1088 = null;
        this.field_1089 = null;
        this.field_1090 = null;
        this.field_1091 = null;
        this.field_1092 = null;
        this.field_1093 = null;
        this.groupsFileCount = null;
        this.groupFileIds = null;
        this.groupFileExists = null;
        this.field_1094 = null;
        this.field_1095 = null;
        this.groupsFileArrayLength = null;
        this.method_1(arg0);
    }

    // 854 obf: bootstrap.bis._bg
    method_1(arg0: {
        // 854 obf: bootstrap._mpy
        field_1081: unknown;
        // 854 obf: bootstrap._mqb
        field_1082: unknown;
        // 854 obf: bootstrap._mpz
        field_1083: number;
        // 854 obf: bootstrap._efe
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_1081 !== undefined && arg0.field_1082 !== undefined && arg0.field_1083 !== undefined && arg0.packet !== undefined) {
            this.field_1081 = arg0.field_1081;
            this.field_1082 = arg0.field_1082;
            this.field_1083 = arg0.field_1083;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_4867 || var5 > field_4867) {
                throw new Error('1534 ' + var5);
            }
            this.field_1083 = var4.g4s();
            const var6 = var4.g1();
            let var7 = false;
            if ((var6 & 1) === 1) {
                var7 = true;
            }
            let var8 = false;
            if ((var6 & 2) === 2) {
                var8 = true;
            }
            let var9 = false;
            if ((var6 & 4) === 4) {
                var9 = true;
            }
            let var10 = false;
            if ((var6 & 8) === 8) {
                var10 = true;
            }
            this.field_1084 = var4.method_172();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_1085 = new Uint32Array(this.field_1084);
            for (var1 = 0; var1 < this.field_1084; var1++) {
                var2 += var4.method_172();
                this.field_1085[var1] = var2;
                if (var2 > this.field_1087) {
                    this.field_1087 = var2;
                }
            }
            const var11 = this.field_1087 + 1;
            this.field_1088 = new Int32Array(var11);
            if (var10) {
                this.field_1089 = new Int32Array(var11);
            }
            if (var8) {
                this.field_1090 = new Array<unknown>(var11);
            }
            this.field_1091 = new Int32Array(var11);
            this.groupsFileCount = new Int32Array(var11);
            this.groupsFileArrayLength = new Int32Array(var11);
            if (var7) {
                (this.field_1086 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_1084; var1++) {
                    const var12 = var4.g4s();
                    (this.field_1086 as (number[] | null) & Record<string, number>)[var12.toString()] = this.field_1085[var1];
                }
            }
            for (var1 = 0; var1 < this.field_1084; var1++) {
                this.field_1088[this.field_1085[var1]] = var4.g4s();
            }
            if (var10) {
                for (var1 = 0; var1 < this.field_1084; var1++) {
                    this.field_1089![this.field_1085[var1]] = var4.g4s();
                }
            }
            if (var8) {
                throw new Error('1535 ');
            }
            if (var9) {
                this.field_1092 = new Int32Array(var11);
                this.field_1093 = new Int32Array(var11);
                for (var1 = 0; var1 < this.field_1084; var1++) {
                    this.field_1092[this.field_1085[var1]] = var4.g4s();
                    this.field_1093[this.field_1085[var1]] = var4.g4s();
                }
            }
            for (var1 = 0; var1 < var11; var1++) {
                this.field_1091[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_1084; var1++) {
                this.field_1091[this.field_1085[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_1084; var1++) {
                this.groupsFileCount[this.field_1085[var1]] = var4.method_172();
            }
            for (var1 = 0; var1 < this.field_1084; var1++) {
                const var13 = this.field_1085[var1];
                const var14 = this.groupsFileCount[var13];
                let var15 = 0;
                let var16 = -1;
                const var17 = new Int32Array(var14);
                const var18 = new Array<number>(var14);
                for (var3 = 0; var3 < var14; var3++) {
                    var15 += var4.method_172();
                    var17[var3] = var15;
                    var18[var15] = 1;
                    if (var15 > var16) {
                        var16 = var15;
                    }
                }
                this.groupsFileArrayLength[var13] = var16 + 1;
                if (var16 + 1 !== var14) {
                    if (this.groupFileIds === null) {
                        this.groupFileIds = new Array<Int32Array>(var11);
                        this.groupFileExists = new Array<number[]>(var11);
                    }
                    this.groupFileIds[var13] = var17;
                    this.groupFileExists![var13] = var18;
                }
            }
            if (var7) {
            }
        } else {
            throw new Error('1536 ');
        }
    }

    // 854 obf: bootstrap.bis._nhz
    method_1005(): number {
        return this.field_1083;
    }

    // 854 obf: bootstrap.bis._nib
    method_1006(): number {
        return this.field_1084;
    }

    // 854 obf: bootstrap.bis._nid
    method_1007(): number {
        return this.field_1087;
    }

    // 854 obf: bootstrap.bis._nie
    method_1008(arg0: number): number {
        return this.groupsFileCount![arg0];
    }

    // 854 obf: bootstrap.bis._nif
    method_404(arg0: number): number {
        return this.groupsFileArrayLength![arg0];
    }

    // 854 obf: bootstrap.bis._nih
    method_1009(): unknown {
        return this.field_1081;
    }

    // 854 obf: bootstrap.bis._nii
    method_1010(arg0: number): number {
        return this.field_1088![arg0];
    }

    // 854 obf: bootstrap.bis._nik
    method_1011(arg0: number): number {
        return this.field_1091![arg0];
    }

    // 854 obf: bootstrap.bis._nim
    method_1012(arg0: number): unknown {
        if (this.field_1090 === null) {
            return null;
        } else {
            return this.field_1090[arg0];
        }
    }

    // 854 obf: bootstrap.bis._ejy
    method_1013(arg0: string): number {
        return this.field_1086![StringTools.method_991(arg0)];
    }

    // 854 obf: bootstrap.bis._nin
    method_1014(arg0: number): number {
        return this.field_1086![arg0];
    }

    // 854 obf: bootstrap.bis._nio
    method_1015(): void {
        this.field_1096 = null;
        this.field_1086 = null;
    }

    // 854 obf: bootstrap.bis._nir
    method_1016(): Uint32Array | null {
        return this.field_1085;
    }

    // 854 obf: bootstrap.bis._nis
    method_1017(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_1018(arg0)) {
            return undefined;
        }
        if (this.groupFileIds !== null && this.groupFileIds[arg0] !== undefined && this.groupFileIds[arg0] !== null) {
            return this.groupFileIds[arg0];
        }
        const var1 = new Uint32Array(this.groupsFileCount![arg0]);
        for (let var2 = 0; var2 < var1.length; var2++) {
            var1[var2] = var2;
        }
        return var1;
    }

    // 854 obf: bootstrap.bis._niu
    method_1019(arg0: number): boolean {
        if (!this.method_1018(arg0)) {
            throw new Error('1537 ');
        }
        if (this.groupFileIds === null || this.groupFileIds[arg0] === undefined || this.groupFileIds[arg0] === null) {
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.bis._niv
    method_1018(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_1087) {
            return false;
        }
        if (this.field_1091![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bis._niw
    method_1020(arg0: number, arg1?: number): boolean {
        if (!this.method_1018(arg0) || arg1 === undefined) {
            return false;
        }
        let var1: Int32Array | null = null;
        if (this.groupFileIds !== null) {
            var1 = this.groupFileIds[arg0];
        }
        if (this.groupFileIds === null || var1 === undefined) {
            if (arg1 >= 0 && arg1 < this.groupsFileArrayLength![arg0]) {
                return true;
            } else {
                return false;
            }
        } else {
            return this.groupFileExists![arg0][arg1] === 1;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
