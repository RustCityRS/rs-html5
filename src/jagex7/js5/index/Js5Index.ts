import type { Packet } from '../../bytepacking/Packet';
import { StringTools_ } from '../../core/stringtools/StringTools';

// Candidate method: _mpc = doesGroupExist
// Candidate method: _mpd = doesFileExist

// 780 obf: bootstrap.bom.b
const field_4459 = 7;

// 780 obf: bootstrap.bom
export class Js5Index {
    // 780 obf: bootstrap.bom._mct
    field_569: unknown;
    // 780 obf: bootstrap.bom._mcw
    field_571: unknown;
    // 780 obf: bootstrap.bom._mcu
    field_570!: number;
    // 780 obf: bootstrap.bom._moe
    field_708!: number;
    // 780 obf: bootstrap.bom._mnk
    private field_709: Uint32Array | null;
    // 780 obf: bootstrap.bom._mnm
    private field_710: number[] | null;
    // 780 obf: bootstrap.bom._mno
    private field_711: number;
    // 780 obf: bootstrap.bom._mnq
    private field_712: Int32Array | null;
    // 780 obf: bootstrap.bom._mnr
    private field_713: unknown[] | null;
    // 780 obf: bootstrap.bom._mns
    private field_714: Int32Array | null;
    // 780 obf: bootstrap.bom._mnu
    private field_715: Int32Array | null;
    // 780 obf: bootstrap.bom._mnv
    private field_716: Int32Array[] | null;
    // 780 obf: bootstrap.bom._mnx
    private field_717: number[][] | null;
    // 780 obf: bootstrap.bom._mny
    readonly field_718: null;
    // 780 obf: bootstrap.bom._mnz
    readonly field_719: null;
    // 780 obf: bootstrap.bom._mob
    private field_720: Int32Array | null;
    // 780 obf: bootstrap.bom._mow
    field_721!: null;

    // 780 obf: bootstrap.bom.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._mct
        field_569: unknown;
        // 780 obf: bootstrap._mcw
        field_571: unknown;
        // 780 obf: bootstrap._mcu
        field_570: number;
        // 780 obf: bootstrap._ecy
        packet: Packet;
    }) {
        this.field_571 = null;

        this.field_709 = null;
        this.field_710 = null;
        this.field_711 = -1;
        this.field_712 = null;
        this.field_713 = null;
        this.field_714 = null;
        this.field_715 = null;
        this.field_716 = null;
        this.field_717 = null;
        this.field_718 = null;
        this.field_719 = null;
        this.field_720 = null;
        this.method_7(arg0);
    }

    // 780 obf: bootstrap.bom._bi
    method_7(arg0: {
        // 780 obf: bootstrap._mct
        field_569: unknown;
        // 780 obf: bootstrap._mcw
        field_571: unknown;
        // 780 obf: bootstrap._mcu
        field_570: number;
        // 780 obf: bootstrap._ecy
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_569 !== undefined && arg0.field_571 !== undefined && arg0.field_570 !== undefined && arg0.packet !== undefined) {
            this.field_569 = arg0.field_569;
            this.field_571 = arg0.field_571;
            this.field_570 = arg0.field_570;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_4459 || var5 > field_4459) {
                throw new Error('1145 ' + var5);
            }
            this.field_570 = var4.g4s();
            const var6 = var4.g1();
            let var7 = false;
            if ((var6 & 1) === 1) {
                var7 = true;
            }
            let var8 = false;
            if ((var6 & 2) === 2) {
                var8 = true;
            }
            this.field_708 = var4.method_312();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_709 = new Uint32Array(this.field_708);
            for (var1 = 0; var1 < this.field_708; var1++) {
                var2 += var4.method_312();
                this.field_709[var1] = var2;
                if (var2 > this.field_711) {
                    this.field_711 = var2;
                }
            }
            const var9 = this.field_711 + 1;
            this.field_712 = new Int32Array(var9);
            if (var8) {
                this.field_713 = new Array<unknown>(var9);
            }
            this.field_714 = new Int32Array(var9);
            this.field_715 = new Int32Array(var9);
            this.field_720 = new Int32Array(var9);
            if (var7) {
                (this.field_710 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_708; var1++) {
                    const var10 = var4.g4s();
                    (this.field_710 as (number[] | null) & Record<string, number>)[var10.toString()] = this.field_709[var1];
                }
            }
            for (var1 = 0; var1 < this.field_708; var1++) {
                this.field_712[this.field_709[var1]] = var4.g4s();
            }
            if (var8) {
                throw new Error('1146 ');
            }
            for (var1 = 0; var1 < var9; var1++) {
                this.field_714[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_708; var1++) {
                this.field_714[this.field_709[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_708; var1++) {
                this.field_715[this.field_709[var1]] = var4.method_312();
            }
            for (var1 = 0; var1 < this.field_708; var1++) {
                const var11 = this.field_709[var1];
                const var12 = this.field_715[var11];
                let var13 = 0;
                let var14 = -1;
                const var15 = new Int32Array(var12);
                const var16 = new Array<number>(var12);
                for (var3 = 0; var3 < var12; var3++) {
                    var13 += var4.method_312();
                    var15[var3] = var13;
                    var16[var13] = 1;
                    if (var13 > var14) {
                        var14 = var13;
                    }
                }
                this.field_720[var11] = var14 + 1;
                if (var14 + 1 !== var12) {
                    if (this.field_716 === null) {
                        this.field_716 = new Array<Int32Array>(var9);
                        this.field_717 = new Array<number[]>(var9);
                    }
                    this.field_716[var11] = var15;
                    this.field_717![var11] = var16;
                }
            }
            if (var7) {
            }
        } else {
            throw new Error('1147 ');
        }
    }

    // 780 obf: bootstrap.bom._mog
    method_489(): number {
        return this.field_570;
    }

    // 780 obf: bootstrap.bom._moi
    method_381(): number {
        return this.field_708;
    }

    // 780 obf: bootstrap.bom._moj
    method_490(): number {
        return this.field_711;
    }

    // 780 obf: bootstrap.bom._mok
    method_491(arg0: number): number {
        return this.field_715![arg0];
    }

    // 780 obf: bootstrap.bom._mol
    method_492(arg0: number): number {
        return this.field_720![arg0];
    }

    // 780 obf: bootstrap.bom._mon
    method_493(): unknown {
        return this.field_569;
    }

    // 780 obf: bootstrap.bom._mop
    method_494(arg0: number): number {
        return this.field_712![arg0];
    }

    // 780 obf: bootstrap.bom._mor
    method_495(arg0: number): number {
        return this.field_714![arg0];
    }

    // 780 obf: bootstrap.bom._mos
    method_496(arg0: number): unknown {
        if (this.field_713 === null) {
            return null;
        } else {
            return this.field_713[arg0];
        }
    }

    // 780 obf: bootstrap.bom._ehq
    method_497(arg0: string): number {
        return this.field_710![StringTools_.method_475(arg0)];
    }

    // 780 obf: bootstrap.bom._mou
    method_498(arg0: number): number {
        return this.field_710![arg0];
    }

    // 780 obf: bootstrap.bom._mov
    method_499(): void {
        this.field_721 = null;
        this.field_710 = null;
    }

    // 780 obf: bootstrap.bom._mox
    method_500(): Uint32Array | null {
        return this.field_709;
    }

    // 780 obf: bootstrap.bom._moz
    method_501(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_502(arg0)) {
            return undefined;
        }
        if (this.field_716 !== null && this.field_716[arg0] !== undefined && this.field_716[arg0] !== null) {
            return this.field_716[arg0];
        }
        const var1 = new Uint32Array(this.field_715![arg0]);
        for (let var2 = 0; var2 < var1.length; var2++) {
            var1[var2] = var2;
        }
        return var1;
    }

    // 780 obf: bootstrap.bom._mpb
    method_503(arg0: number): boolean {
        if (!this.method_502(arg0)) {
            throw new Error('1148 ');
        }
        if (this.field_716 === null || this.field_716[arg0] === undefined || this.field_716[arg0] === null) {
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.bom._mpc
    method_502(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_711) {
            return false;
        }
        if (this.field_714![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bom._mpd
    method_504(arg0: number, arg1?: number): boolean {
        if (!this.method_502(arg0) || arg1 === undefined) {
            return false;
        }
        let var1: Int32Array | null = null;
        if (this.field_716 !== null) {
            var1 = this.field_716[arg0];
        }
        if (this.field_716 === null || var1 === undefined) {
            if (arg1 >= 0 && arg1 < this.field_720![arg0]) {
                return true;
            } else {
                return false;
            }
        } else {
            return this.field_717![arg0][arg1] === 1;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
