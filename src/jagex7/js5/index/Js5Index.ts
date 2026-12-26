import type { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _nju = doesGroupExist
// Candidate method: _njv = doesFileExist

// 831 obf: bootstrap.bdm.b
const field_5256 = 7;

// 831 obf: bootstrap.bdm
export class Js5Index {
    // 831 obf: bootstrap.bdm._mrv
    field_1711: unknown;
    // 831 obf: bootstrap.bdm._mry
    field_1712: unknown;
    // 831 obf: bootstrap.bdm._mrx
    field_1713!: number;
    // 831 obf: bootstrap.bdm._niz
    field_1714!: number;
    // 831 obf: bootstrap.bdm._nic
    private field_1715: Uint32Array | null;
    // 831 obf: bootstrap.bdm._nid
    private field_1716: number[] | null;
    // 831 obf: bootstrap.bdm._nie
    private field_1717: number;
    // 831 obf: bootstrap.bdm._nig
    private field_1718: Int32Array | null;
    // 831 obf: bootstrap.bdm._nii
    private field_1719: Int32Array | null;
    // 831 obf: bootstrap.bdm._nij
    private field_1720: unknown[] | null;
    // 831 obf: bootstrap.bdm._nil
    private field_1721: Int32Array | null;
    // 831 obf: bootstrap.bdm._nim
    private field_1722: Int32Array | null;
    // 831 obf: bootstrap.bdm._nio
    private field_1723: Int32Array | null;
    // 831 obf: bootstrap.bdm._niq
    private groupsFileCount: Int32Array | null;
    // 831 obf: bootstrap.bdm._nis
    private groupFileIds: Int32Array[] | null;
    // 831 obf: bootstrap.bdm._nit
    private groupFileExists: number[][] | null;
    // 831 obf: bootstrap.bdm._niu
    readonly field_1724: null;
    // 831 obf: bootstrap.bdm._niw
    readonly field_1725: null;
    // 831 obf: bootstrap.bdm._nix
    private groupsFileArrayLength: Int32Array | null;
    // 831 obf: bootstrap.bdm._njp
    field_1726!: null;

    // 831 obf: bootstrap.bdm.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._mrv
        field_1711: unknown;
        // 831 obf: bootstrap._mry
        field_1712: unknown;
        // 831 obf: bootstrap._mrx
        field_1713: number;
        // 831 obf: bootstrap._eib
        packet: Packet;
    }) {
        this.field_1712 = null;

        this.field_1715 = null;
        this.field_1716 = null;
        this.field_1717 = -1;
        this.field_1718 = null;
        this.field_1719 = null;
        this.field_1720 = null;
        this.field_1721 = null;
        this.field_1722 = null;
        this.field_1723 = null;
        this.groupsFileCount = null;
        this.groupFileIds = null;
        this.groupFileExists = null;
        this.field_1724 = null;
        this.field_1725 = null;
        this.groupsFileArrayLength = null;
        this.method_21(arg0);
    }

    // 831 obf: bootstrap.bdm._bg
    method_21(arg0: {
        // 831 obf: bootstrap._mrv
        field_1711: unknown;
        // 831 obf: bootstrap._mry
        field_1712: unknown;
        // 831 obf: bootstrap._mrx
        field_1713: number;
        // 831 obf: bootstrap._eib
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_1711 !== undefined && arg0.field_1712 !== undefined && arg0.field_1713 !== undefined && arg0.packet !== undefined) {
            this.field_1711 = arg0.field_1711;
            this.field_1712 = arg0.field_1712;
            this.field_1713 = arg0.field_1713;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_5256 || var5 > field_5256) {
                throw new Error('532 ' + var5);
            }
            this.field_1713 = var4.g4s();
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
            this.field_1714 = var4.method_238();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_1715 = new Uint32Array(this.field_1714);
            for (var1 = 0; var1 < this.field_1714; var1++) {
                var2 += var4.method_238();
                this.field_1715[var1] = var2;
                if (var2 > this.field_1717) {
                    this.field_1717 = var2;
                }
            }
            const var11 = this.field_1717 + 1;
            this.field_1718 = new Int32Array(var11);
            if (var10) {
                this.field_1719 = new Int32Array(var11);
            }
            if (var8) {
                this.field_1720 = new Array<unknown>(var11);
            }
            this.field_1721 = new Int32Array(var11);
            this.groupsFileCount = new Int32Array(var11);
            this.groupsFileArrayLength = new Int32Array(var11);
            if (var7) {
                (this.field_1716 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_1714; var1++) {
                    const var12 = var4.g4s();
                    (this.field_1716 as (number[] | null) & Record<string, number>)[var12.toString()] = this.field_1715[var1];
                }
            }
            for (var1 = 0; var1 < this.field_1714; var1++) {
                this.field_1718[this.field_1715[var1]] = var4.g4s();
            }
            if (var10) {
                for (var1 = 0; var1 < this.field_1714; var1++) {
                    this.field_1719![this.field_1715[var1]] = var4.g4s();
                }
            }
            if (var8) {
                throw new Error('533 ');
            }
            if (var9) {
                this.field_1722 = new Int32Array(var11);
                this.field_1723 = new Int32Array(var11);
                for (var1 = 0; var1 < this.field_1714; var1++) {
                    this.field_1722[this.field_1715[var1]] = var4.g4s();
                    this.field_1723[this.field_1715[var1]] = var4.g4s();
                }
            }
            for (var1 = 0; var1 < var11; var1++) {
                this.field_1721[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_1714; var1++) {
                this.field_1721[this.field_1715[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_1714; var1++) {
                this.groupsFileCount[this.field_1715[var1]] = var4.method_238();
            }
            for (var1 = 0; var1 < this.field_1714; var1++) {
                const var13 = this.field_1715[var1];
                const var14 = this.groupsFileCount[var13];
                let var15 = 0;
                let var16 = -1;
                const var17 = new Int32Array(var14);
                const var18 = new Array<number>(var14);
                for (var3 = 0; var3 < var14; var3++) {
                    var15 += var4.method_238();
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
            throw new Error('534 ');
        }
    }

    // 831 obf: bootstrap.bdm._nja
    method_1249(): number {
        return this.field_1713;
    }

    // 831 obf: bootstrap.bdm._njb
    method_1144(): number {
        return this.field_1714;
    }

    // 831 obf: bootstrap.bdm._njd
    method_1151(): number {
        return this.field_1717;
    }

    // 831 obf: bootstrap.bdm._nje
    method_1192(arg0: number): number {
        return this.groupsFileCount![arg0];
    }

    // 831 obf: bootstrap.bdm._njf
    method_670(arg0: number): number {
        return this.groupsFileArrayLength![arg0];
    }

    // 831 obf: bootstrap.bdm._njg
    method_1250(): unknown {
        return this.field_1711;
    }

    // 831 obf: bootstrap.bdm._njh
    method_1157(arg0: number): number {
        return this.field_1718![arg0];
    }

    // 831 obf: bootstrap.bdm._nji
    method_1158(arg0: number): number {
        return this.field_1721![arg0];
    }

    // 831 obf: bootstrap.bdm._njj
    method_1251(arg0: number): unknown {
        if (this.field_1720 === null) {
            return null;
        } else {
            return this.field_1720[arg0];
        }
    }

    // 831 obf: bootstrap.bdm._emp
    method_1252(arg0: string): number {
        return this.field_1716![StringTools.method_44(arg0)];
    }

    // 831 obf: bootstrap.bdm._njl
    method_1253(arg0: number): number {
        return this.field_1716![arg0];
    }

    // 831 obf: bootstrap.bdm._njn
    method_1254(): void {
        this.field_1726 = null;
        this.field_1716 = null;
    }

    // 831 obf: bootstrap.bdm._njq
    method_1255(): Uint32Array | null {
        return this.field_1715;
    }

    // 831 obf: bootstrap.bdm._njr
    method_1194(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_1256(arg0)) {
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

    // 831 obf: bootstrap.bdm._njs
    method_1193(arg0: number): boolean {
        if (!this.method_1256(arg0)) {
            throw new Error('535 ');
        }
        if (this.groupFileIds === null || this.groupFileIds[arg0] === undefined || this.groupFileIds[arg0] === null) {
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.bdm._nju
    method_1256(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_1717) {
            return false;
        }
        if (this.field_1721![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bdm._njv
    method_1257(arg0: number, arg1?: number): boolean {
        if (!this.method_1256(arg0) || arg1 === undefined) {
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
