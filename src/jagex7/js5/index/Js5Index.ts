import type { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _ncz = doesGroupExist
// Candidate method: _ndb = doesFileExist

// 822 obf: bootstrap.dr.b
const field_5306 = 7;

// 822 obf: bootstrap.dr
export class Js5Index {
    // 822 obf: bootstrap.dr._mln
    field_1372: unknown;
    // 822 obf: bootstrap.dr._mlr
    field_1395: unknown;
    // 822 obf: bootstrap.dr._mlp
    field_1396!: number;
    // 822 obf: bootstrap.dr._ncf
    field_1397!: number;
    // 822 obf: bootstrap.dr._nbi
    private field_1398: Uint32Array | null;
    // 822 obf: bootstrap.dr._nbj
    private field_1399: number[] | null;
    // 822 obf: bootstrap.dr._nbk
    private field_1400: number;
    // 822 obf: bootstrap.dr._nbm
    private field_1401: Int32Array | null;
    // 822 obf: bootstrap.dr._nbo
    private field_1402: Int32Array | null;
    // 822 obf: bootstrap.dr._nbp
    private field_1403: unknown[] | null;
    // 822 obf: bootstrap.dr._nbq
    private field_1404: Int32Array | null;
    // 822 obf: bootstrap.dr._nbr
    private field_1405: Int32Array | null;
    // 822 obf: bootstrap.dr._nbt
    private field_1406: Int32Array | null;
    // 822 obf: bootstrap.dr._nbv
    private groupsFileCount: Int32Array | null;
    // 822 obf: bootstrap.dr._nbw
    private groupFileIds: Int32Array[] | null;
    // 822 obf: bootstrap.dr._nbx
    private groupFileExists: number[][] | null;
    // 822 obf: bootstrap.dr._nbz
    readonly field_1407: null;
    // 822 obf: bootstrap.dr._ncb
    readonly field_1408: null;
    // 822 obf: bootstrap.dr._ncd
    private groupsFileArrayLength: Int32Array | null;
    // 822 obf: bootstrap.dr._ncv
    field_1409!: null;

    // 822 obf: bootstrap.dr.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._mln
        field_1372: unknown;
        // 822 obf: bootstrap._mlr
        field_1395: unknown;
        // 822 obf: bootstrap._mlp
        field_1396: number;
        // 822 obf: bootstrap._ehr
        packet: Packet;
    }) {
        this.field_1395 = null;

        this.field_1398 = null;
        this.field_1399 = null;
        this.field_1400 = -1;
        this.field_1401 = null;
        this.field_1402 = null;
        this.field_1403 = null;
        this.field_1404 = null;
        this.field_1405 = null;
        this.field_1406 = null;
        this.groupsFileCount = null;
        this.groupFileIds = null;
        this.groupFileExists = null;
        this.field_1407 = null;
        this.field_1408 = null;
        this.groupsFileArrayLength = null;
        this.method_1(arg0);
    }

    // 822 obf: bootstrap.dr._bg
    method_1(arg0: {
        // 822 obf: bootstrap._mln
        field_1372: unknown;
        // 822 obf: bootstrap._mlr
        field_1395: unknown;
        // 822 obf: bootstrap._mlp
        field_1396: number;
        // 822 obf: bootstrap._ehr
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_1372 !== undefined && arg0.field_1395 !== undefined && arg0.field_1396 !== undefined && arg0.packet !== undefined) {
            this.field_1372 = arg0.field_1372;
            this.field_1395 = arg0.field_1395;
            this.field_1396 = arg0.field_1396;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_5306 || var5 > field_5306) {
                throw new Error('1269 ' + var5);
            }
            this.field_1396 = var4.g4s();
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
            this.field_1397 = var4.method_838();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_1398 = new Uint32Array(this.field_1397);
            for (var1 = 0; var1 < this.field_1397; var1++) {
                var2 += var4.method_838();
                this.field_1398[var1] = var2;
                if (var2 > this.field_1400) {
                    this.field_1400 = var2;
                }
            }
            const var11 = this.field_1400 + 1;
            this.field_1401 = new Int32Array(var11);
            if (var10) {
                this.field_1402 = new Int32Array(var11);
            }
            if (var8) {
                this.field_1403 = new Array<unknown>(var11);
            }
            this.field_1404 = new Int32Array(var11);
            this.groupsFileCount = new Int32Array(var11);
            this.groupsFileArrayLength = new Int32Array(var11);
            if (var7) {
                (this.field_1399 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_1397; var1++) {
                    const var12 = var4.g4s();
                    (this.field_1399 as (number[] | null) & Record<string, number>)[var12.toString()] = this.field_1398[var1];
                }
            }
            for (var1 = 0; var1 < this.field_1397; var1++) {
                this.field_1401[this.field_1398[var1]] = var4.g4s();
            }
            if (var10) {
                for (var1 = 0; var1 < this.field_1397; var1++) {
                    this.field_1402![this.field_1398[var1]] = var4.g4s();
                }
            }
            if (var8) {
                throw new Error('1270 ');
            }
            if (var9) {
                this.field_1405 = new Int32Array(var11);
                this.field_1406 = new Int32Array(var11);
                for (var1 = 0; var1 < this.field_1397; var1++) {
                    this.field_1405[this.field_1398[var1]] = var4.g4s();
                    this.field_1406[this.field_1398[var1]] = var4.g4s();
                }
            }
            for (var1 = 0; var1 < var11; var1++) {
                this.field_1404[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_1397; var1++) {
                this.field_1404[this.field_1398[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_1397; var1++) {
                this.groupsFileCount[this.field_1398[var1]] = var4.method_838();
            }
            for (var1 = 0; var1 < this.field_1397; var1++) {
                const var13 = this.field_1398[var1];
                const var14 = this.groupsFileCount[var13];
                let var15 = 0;
                let var16 = -1;
                const var17 = new Int32Array(var14);
                const var18 = new Array<number>(var14);
                for (var3 = 0; var3 < var14; var3++) {
                    var15 += var4.method_838();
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
            throw new Error('1271 ');
        }
    }

    // 822 obf: bootstrap.dr._ncg
    method_1442(): number {
        return this.field_1396;
    }

    // 822 obf: bootstrap.dr._nci
    method_1285(): number {
        return this.field_1397;
    }

    // 822 obf: bootstrap.dr._ncj
    method_1286(): number {
        return this.field_1400;
    }

    // 822 obf: bootstrap.dr._nck
    method_1443(arg0: number): number {
        return this.groupsFileCount![arg0];
    }

    // 822 obf: bootstrap.dr._ncl
    method_147(arg0: number): number {
        return this.groupsFileArrayLength![arg0];
    }

    // 822 obf: bootstrap.dr._ncm
    method_1444(): unknown {
        return this.field_1372;
    }

    // 822 obf: bootstrap.dr._ncn
    method_1292(arg0: number): number {
        return this.field_1401![arg0];
    }

    // 822 obf: bootstrap.dr._ncp
    method_1293(arg0: number): number {
        return this.field_1404![arg0];
    }

    // 822 obf: bootstrap.dr._ncq
    method_1445(arg0: number): unknown {
        if (this.field_1403 === null) {
            return null;
        } else {
            return this.field_1403[arg0];
        }
    }

    // 822 obf: bootstrap.dr._eme
    method_1055(arg0: string): number {
        return this.field_1399![StringTools.method_1428(arg0)];
    }

    // 822 obf: bootstrap.dr._ncr
    method_1446(arg0: number): number {
        return this.field_1399![arg0];
    }

    // 822 obf: bootstrap.dr._nct
    method_1447(): void {
        this.field_1409 = null;
        this.field_1399 = null;
    }

    // 822 obf: bootstrap.dr._ncw
    method_1448(): Uint32Array | null {
        return this.field_1398;
    }

    // 822 obf: bootstrap.dr._ncx
    method_1449(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_1450(arg0)) {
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

    // 822 obf: bootstrap.dr._ncy
    method_1451(arg0: number): boolean {
        if (!this.method_1450(arg0)) {
            throw new Error('1272 ');
        }
        if (this.groupFileIds === null || this.groupFileIds[arg0] === undefined || this.groupFileIds[arg0] === null) {
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.dr._ncz
    method_1450(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_1400) {
            return false;
        }
        if (this.field_1404![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.dr._ndb
    method_1452(arg0: number, arg1?: number): boolean {
        if (!this.method_1450(arg0) || arg1 === undefined) {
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
