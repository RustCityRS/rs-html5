import type { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _niv = doesGroupExist
// Candidate method: _niw = doesFileExist

// 855 obf: bootstrap.beb.b
const field_5418 = 7;

// 855 obf: bootstrap.beb
export class Js5Index {
    // 855 obf: bootstrap.beb._mqj
    field_1794: unknown;
    // 855 obf: bootstrap.beb._mqn
    field_1822: unknown;
    // 855 obf: bootstrap.beb._mql
    field_1823!: number;
    // 855 obf: bootstrap.beb._nhu
    field_1824!: number;
    // 855 obf: bootstrap.beb._nha
    private field_1825: Uint32Array | null;
    // 855 obf: bootstrap.beb._nhb
    private field_1826: number[] | null;
    // 855 obf: bootstrap.beb._nhd
    private field_1827: number;
    // 855 obf: bootstrap.beb._nhe
    private field_1828: Int32Array | null;
    // 855 obf: bootstrap.beb._nhf
    private field_1829: Int32Array | null;
    // 855 obf: bootstrap.beb._nhg
    private field_1830: unknown[] | null;
    // 855 obf: bootstrap.beb._nhh
    private field_1831: Int32Array | null;
    // 855 obf: bootstrap.beb._nhi
    private field_1832: Int32Array | null;
    // 855 obf: bootstrap.beb._nhj
    private field_1833: Int32Array | null;
    // 855 obf: bootstrap.beb._nhk
    private groupsFileCount: Int32Array | null;
    // 855 obf: bootstrap.beb._nhl
    private groupFileIds: Int32Array[] | null;
    // 855 obf: bootstrap.beb._nho
    private groupFileExists: number[][] | null;
    // 855 obf: bootstrap.beb._nhp
    readonly field_1834: null;
    // 855 obf: bootstrap.beb._nhr
    readonly field_1835: null;
    // 855 obf: bootstrap.beb._nht
    private groupsFileArrayLength: Int32Array | null;
    // 855 obf: bootstrap.beb._nin
    field_1836!: null;

    // 855 obf: bootstrap.beb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._mqj
        field_1794: unknown;
        // 855 obf: bootstrap._mqn
        field_1822: unknown;
        // 855 obf: bootstrap._mql
        field_1823: number;
        // 855 obf: bootstrap._eem
        packet: Packet;
    }) {
        this.field_1822 = null;

        this.field_1825 = null;
        this.field_1826 = null;
        this.field_1827 = -1;
        this.field_1828 = null;
        this.field_1829 = null;
        this.field_1830 = null;
        this.field_1831 = null;
        this.field_1832 = null;
        this.field_1833 = null;
        this.groupsFileCount = null;
        this.groupFileIds = null;
        this.groupFileExists = null;
        this.field_1834 = null;
        this.field_1835 = null;
        this.groupsFileArrayLength = null;
        this.method_1(arg0);
    }

    // 855 obf: bootstrap.beb._bg
    method_1(arg0: {
        // 855 obf: bootstrap._mqj
        field_1794: unknown;
        // 855 obf: bootstrap._mqn
        field_1822: unknown;
        // 855 obf: bootstrap._mql
        field_1823: number;
        // 855 obf: bootstrap._eem
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_1794 !== undefined && arg0.field_1822 !== undefined && arg0.field_1823 !== undefined && arg0.packet !== undefined) {
            this.field_1794 = arg0.field_1794;
            this.field_1822 = arg0.field_1822;
            this.field_1823 = arg0.field_1823;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_5418 || var5 > field_5418) {
                throw new Error('1325 ' + var5);
            }
            this.field_1823 = var4.g4s();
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
            this.field_1824 = var4.method_658();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_1825 = new Uint32Array(this.field_1824);
            for (var1 = 0; var1 < this.field_1824; var1++) {
                var2 += var4.method_658();
                this.field_1825[var1] = var2;
                if (var2 > this.field_1827) {
                    this.field_1827 = var2;
                }
            }
            const var11 = this.field_1827 + 1;
            this.field_1828 = new Int32Array(var11);
            if (var10) {
                this.field_1829 = new Int32Array(var11);
            }
            if (var8) {
                this.field_1830 = new Array<unknown>(var11);
            }
            this.field_1831 = new Int32Array(var11);
            this.groupsFileCount = new Int32Array(var11);
            this.groupsFileArrayLength = new Int32Array(var11);
            if (var7) {
                (this.field_1826 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_1824; var1++) {
                    const var12 = var4.g4s();
                    (this.field_1826 as (number[] | null) & Record<string, number>)[var12.toString()] = this.field_1825[var1];
                }
            }
            for (var1 = 0; var1 < this.field_1824; var1++) {
                this.field_1828[this.field_1825[var1]] = var4.g4s();
            }
            if (var10) {
                for (var1 = 0; var1 < this.field_1824; var1++) {
                    this.field_1829![this.field_1825[var1]] = var4.g4s();
                }
            }
            if (var8) {
                throw new Error('1326 ');
            }
            if (var9) {
                this.field_1832 = new Int32Array(var11);
                this.field_1833 = new Int32Array(var11);
                for (var1 = 0; var1 < this.field_1824; var1++) {
                    this.field_1832[this.field_1825[var1]] = var4.g4s();
                    this.field_1833[this.field_1825[var1]] = var4.g4s();
                }
            }
            for (var1 = 0; var1 < var11; var1++) {
                this.field_1831[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_1824; var1++) {
                this.field_1831[this.field_1825[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_1824; var1++) {
                this.groupsFileCount[this.field_1825[var1]] = var4.method_658();
            }
            for (var1 = 0; var1 < this.field_1824; var1++) {
                const var13 = this.field_1825[var1];
                const var14 = this.groupsFileCount[var13];
                let var15 = 0;
                let var16 = -1;
                const var17 = new Int32Array(var14);
                const var18 = new Array<number>(var14);
                for (var3 = 0; var3 < var14; var3++) {
                    var15 += var4.method_658();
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
            throw new Error('1327 ');
        }
    }

    // 855 obf: bootstrap.beb._nhw
    method_1589(): number {
        return this.field_1823;
    }

    // 855 obf: bootstrap.beb._nhx
    method_1590(): number {
        return this.field_1824;
    }

    // 855 obf: bootstrap.beb._nhy
    method_1591(): number {
        return this.field_1827;
    }

    // 855 obf: bootstrap.beb._nia
    method_1579(arg0: number): number {
        return this.groupsFileCount![arg0];
    }

    // 855 obf: bootstrap.beb._nic
    method_156(arg0: number): number {
        return this.groupsFileArrayLength![arg0];
    }

    // 855 obf: bootstrap.beb._nid
    method_1592(): unknown {
        return this.field_1794;
    }

    // 855 obf: bootstrap.beb._nif
    method_1578(arg0: number): number {
        return this.field_1828![arg0];
    }

    // 855 obf: bootstrap.beb._nig
    method_1577(arg0: number): number {
        return this.field_1831![arg0];
    }

    // 855 obf: bootstrap.beb._nii
    method_1593(arg0: number): unknown {
        if (this.field_1830 === null) {
            return null;
        } else {
            return this.field_1830[arg0];
        }
    }

    // 855 obf: bootstrap.beb._eiw
    method_1554(arg0: string): number {
        return this.field_1826![StringTools.method_1514(arg0)];
    }

    // 855 obf: bootstrap.beb._nij
    method_1594(arg0: number): number {
        return this.field_1826![arg0];
    }

    // 855 obf: bootstrap.beb._nil
    method_1595(): void {
        this.field_1836 = null;
        this.field_1826 = null;
    }

    // 855 obf: bootstrap.beb._nip
    method_1596(): Uint32Array | null {
        return this.field_1825;
    }

    // 855 obf: bootstrap.beb._nir
    method_1581(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_1597(arg0)) {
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

    // 855 obf: bootstrap.beb._nit
    method_1580(arg0: number): boolean {
        if (!this.method_1597(arg0)) {
            throw new Error('1328 ');
        }
        if (this.groupFileIds === null || this.groupFileIds[arg0] === undefined || this.groupFileIds[arg0] === null) {
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.beb._niv
    method_1597(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_1827) {
            return false;
        }
        if (this.field_1831![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.beb._niw
    method_1598(arg0: number, arg1?: number): boolean {
        if (!this.method_1597(arg0) || arg1 === undefined) {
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
