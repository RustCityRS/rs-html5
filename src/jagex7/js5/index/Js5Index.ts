import type { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _mol = doesGroupExist
// Candidate method: _mom = doesFileExist

// 783 obf: bootstrap.bmz.b
const field_4411 = 7;

// 783 obf: bootstrap.bmz
export class Js5Index {
    // 783 obf: bootstrap.bmz._mbz
    field_613: unknown;
    // 783 obf: bootstrap.bmz._mcc
    field_615: unknown;
    // 783 obf: bootstrap.bmz._mca
    field_614!: number;
    // 783 obf: bootstrap.bmz._mnl
    field_618!: number;
    // 783 obf: bootstrap.bmz._mmu
    private field_619: Uint32Array | null;
    // 783 obf: bootstrap.bmz._mmv
    private field_620: number[] | null;
    // 783 obf: bootstrap.bmz._mmw
    private field_621: number;
    // 783 obf: bootstrap.bmz._mmx
    private field_622: Int32Array | null;
    // 783 obf: bootstrap.bmz._mmz
    private field_623: unknown[] | null;
    // 783 obf: bootstrap.bmz._mnb
    private field_624: Int32Array | null;
    // 783 obf: bootstrap.bmz._mnc
    private field_625: Int32Array | null;
    // 783 obf: bootstrap.bmz._mne
    private field_626: Int32Array[] | null;
    // 783 obf: bootstrap.bmz._mnf
    private field_627: number[][] | null;
    // 783 obf: bootstrap.bmz._mnh
    readonly field_628: null;
    // 783 obf: bootstrap.bmz._mnj
    readonly field_629: null;
    // 783 obf: bootstrap.bmz._mnk
    private field_630: Int32Array | null;
    // 783 obf: bootstrap.bmz._mof
    field_631!: null;

    // 783 obf: bootstrap.bmz.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._mbz
        field_613: unknown;
        // 783 obf: bootstrap._mcc
        field_615: unknown;
        // 783 obf: bootstrap._mca
        field_614: number;
        // 783 obf: bootstrap._eci
        packet: Packet;
    }) {
        this.field_615 = null;

        this.field_619 = null;
        this.field_620 = null;
        this.field_621 = -1;
        this.field_622 = null;
        this.field_623 = null;
        this.field_624 = null;
        this.field_625 = null;
        this.field_626 = null;
        this.field_627 = null;
        this.field_628 = null;
        this.field_629 = null;
        this.field_630 = null;
        this.method_1(arg0);
    }

    // 783 obf: bootstrap.bmz._bg
    method_1(arg0: {
        // 783 obf: bootstrap._mbz
        field_613: unknown;
        // 783 obf: bootstrap._mcc
        field_615: unknown;
        // 783 obf: bootstrap._mca
        field_614: number;
        // 783 obf: bootstrap._eci
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_613 !== undefined && arg0.field_615 !== undefined && arg0.field_614 !== undefined && arg0.packet !== undefined) {
            this.field_613 = arg0.field_613;
            this.field_615 = arg0.field_615;
            this.field_614 = arg0.field_614;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_4411 || var5 > field_4411) {
                throw new Error('1422 ' + var5);
            }
            this.field_614 = var4.g4s();
            const var6 = var4.g1();
            let var7 = false;
            if ((var6 & 1) === 1) {
                var7 = true;
            }
            let var8 = false;
            if ((var6 & 2) === 2) {
                var8 = true;
            }
            this.field_618 = var4.method_479();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_619 = new Uint32Array(this.field_618);
            for (var1 = 0; var1 < this.field_618; var1++) {
                var2 += var4.method_479();
                this.field_619[var1] = var2;
                if (var2 > this.field_621) {
                    this.field_621 = var2;
                }
            }
            const var9 = this.field_621 + 1;
            this.field_622 = new Int32Array(var9);
            if (var8) {
                this.field_623 = new Array<unknown>(var9);
            }
            this.field_624 = new Int32Array(var9);
            this.field_625 = new Int32Array(var9);
            this.field_630 = new Int32Array(var9);
            if (var7) {
                (this.field_620 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_618; var1++) {
                    const var10 = var4.g4s();
                    (this.field_620 as (number[] | null) & Record<string, number>)[var10.toString()] = this.field_619[var1];
                }
            }
            for (var1 = 0; var1 < this.field_618; var1++) {
                this.field_622[this.field_619[var1]] = var4.g4s();
            }
            if (var8) {
                throw new Error('1423 ');
            }
            for (var1 = 0; var1 < var9; var1++) {
                this.field_624[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_618; var1++) {
                this.field_624[this.field_619[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_618; var1++) {
                this.field_625[this.field_619[var1]] = var4.method_479();
            }
            for (var1 = 0; var1 < this.field_618; var1++) {
                const var11 = this.field_619[var1];
                const var12 = this.field_625[var11];
                let var13 = 0;
                let var14 = -1;
                const var15 = new Int32Array(var12);
                const var16 = new Array<number>(var12);
                for (var3 = 0; var3 < var12; var3++) {
                    var13 += var4.method_479();
                    var15[var3] = var13;
                    var16[var13] = 1;
                    if (var13 > var14) {
                        var14 = var13;
                    }
                }
                this.field_630[var11] = var14 + 1;
                if (var14 + 1 !== var12) {
                    if (this.field_626 === null) {
                        this.field_626 = new Array<Int32Array>(var9);
                        this.field_627 = new Array<number[]>(var9);
                    }
                    this.field_626[var11] = var15;
                    this.field_627![var11] = var16;
                }
            }
            if (var7) {
            }
        } else {
            throw new Error('1424 ');
        }
    }

    // 783 obf: bootstrap.bmz._mnm
    method_569(): number {
        return this.field_614;
    }

    // 783 obf: bootstrap.bmz._mnn
    method_548(): number {
        return this.field_618;
    }

    // 783 obf: bootstrap.bmz._mnp
    method_553(): number {
        return this.field_621;
    }

    // 783 obf: bootstrap.bmz._mnr
    method_562(arg0: number): number {
        return this.field_625![arg0];
    }

    // 783 obf: bootstrap.bmz._mnt
    method_310(arg0: number): number {
        return this.field_630![arg0];
    }

    // 783 obf: bootstrap.bmz._mnv
    method_570(): unknown {
        return this.field_613;
    }

    // 783 obf: bootstrap.bmz._mnx
    method_560(arg0: number): number {
        return this.field_622![arg0];
    }

    // 783 obf: bootstrap.bmz._mnz
    method_561(arg0: number): number {
        return this.field_624![arg0];
    }

    // 783 obf: bootstrap.bmz._moa
    method_571(arg0: number): unknown {
        if (this.field_623 === null) {
            return null;
        } else {
            return this.field_623[arg0];
        }
    }

    // 783 obf: bootstrap.bmz._ehf
    method_572(arg0: string): number {
        return this.field_620![StringTools.method_411(arg0)];
    }

    // 783 obf: bootstrap.bmz._moc
    method_573(arg0: number): number {
        return this.field_620![arg0];
    }

    // 783 obf: bootstrap.bmz._moe
    method_574(): void {
        this.field_631 = null;
        this.field_620 = null;
    }

    // 783 obf: bootstrap.bmz._mog
    method_575(): Uint32Array | null {
        return this.field_619;
    }

    // 783 obf: bootstrap.bmz._moh
    method_564(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_576(arg0)) {
            return undefined;
        }
        if (this.field_626 !== null && this.field_626[arg0] !== undefined && this.field_626[arg0] !== null) {
            return this.field_626[arg0];
        }
        const var1 = new Uint32Array(this.field_625![arg0]);
        for (let var2 = 0; var2 < var1.length; var2++) {
            var1[var2] = var2;
        }
        return var1;
    }

    // 783 obf: bootstrap.bmz._moj
    method_563(arg0: number): boolean {
        if (!this.method_576(arg0)) {
            throw new Error('1425 ');
        }
        if (this.field_626 === null || this.field_626[arg0] === undefined || this.field_626[arg0] === null) {
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.bmz._mol
    method_576(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_621) {
            return false;
        }
        if (this.field_624![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bmz._mom
    method_577(arg0: number, arg1?: number): boolean {
        if (!this.method_576(arg0) || arg1 === undefined) {
            return false;
        }
        let var1: Int32Array | null = null;
        if (this.field_626 !== null) {
            var1 = this.field_626[arg0];
        }
        if (this.field_626 === null || var1 === undefined) {
            if (arg1 >= 0 && arg1 < this.field_630![arg0]) {
                return true;
            } else {
                return false;
            }
        } else {
            return this.field_627![arg0][arg1] === 1;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
