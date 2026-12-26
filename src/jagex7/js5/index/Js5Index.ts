import type { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';

// Candidate method: _mwi = doesGroupExist
// Candidate method: _mwj = doesFileExist

// 789 obf: bootstrap.bkg.b
const field_4975 = 7;

// 789 obf: bootstrap.bkg
export class Js5Index {
    // 789 obf: bootstrap.bkg._mgj
    field_1237: unknown;
    // 789 obf: bootstrap.bkg._mgm
    field_1238: unknown;
    // 789 obf: bootstrap.bkg._mgl
    field_1239!: number;
    // 789 obf: bootstrap.bkg._mvk
    field_1240!: number;
    // 789 obf: bootstrap.bkg._muu
    private field_1241: Uint32Array | null;
    // 789 obf: bootstrap.bkg._muv
    private field_1242: number[] | null;
    // 789 obf: bootstrap.bkg._mux
    private field_1243: number;
    // 789 obf: bootstrap.bkg._muy
    private field_1244: Int32Array | null;
    // 789 obf: bootstrap.bkg._mva
    private field_1245: unknown[] | null;
    // 789 obf: bootstrap.bkg._mvb
    private field_1246: Int32Array | null;
    // 789 obf: bootstrap.bkg._mvd
    private field_1247: Int32Array | null;
    // 789 obf: bootstrap.bkg._mve
    private field_1248: Int32Array[] | null;
    // 789 obf: bootstrap.bkg._mvg
    private field_1249: number[][] | null;
    // 789 obf: bootstrap.bkg._mvh
    readonly field_1250: null;
    // 789 obf: bootstrap.bkg._mvi
    readonly field_1251: null;
    // 789 obf: bootstrap.bkg._mvj
    private field_1252: Int32Array | null;
    // 789 obf: bootstrap.bkg._mwd
    field_1253!: null;

    // 789 obf: bootstrap.bkg.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._mgj
        field_1237: unknown;
        // 789 obf: bootstrap._mgm
        field_1238: unknown;
        // 789 obf: bootstrap._mgl
        field_1239: number;
        // 789 obf: bootstrap._efg
        packet: Packet;
    }) {
        this.field_1238 = null;

        this.field_1241 = null;
        this.field_1242 = null;
        this.field_1243 = -1;
        this.field_1244 = null;
        this.field_1245 = null;
        this.field_1246 = null;
        this.field_1247 = null;
        this.field_1248 = null;
        this.field_1249 = null;
        this.field_1250 = null;
        this.field_1251 = null;
        this.field_1252 = null;
        this.method_27(arg0);
    }

    // 789 obf: bootstrap.bkg._bi
    method_27(arg0: {
        // 789 obf: bootstrap._mgj
        field_1237: unknown;
        // 789 obf: bootstrap._mgm
        field_1238: unknown;
        // 789 obf: bootstrap._mgl
        field_1239: number;
        // 789 obf: bootstrap._efg
        packet: Packet;
    }): void {
        let var1: number;
        let var2: number;
        let var3: number;

        if (arg0.field_1237 !== undefined && arg0.field_1238 !== undefined && arg0.field_1239 !== undefined && arg0.packet !== undefined) {
            this.field_1237 = arg0.field_1237;
            this.field_1238 = arg0.field_1238;
            this.field_1239 = arg0.field_1239;
            const var4 = arg0.packet;
            var4.setPos(0);
            const var5 = var4.g1();
            if (var5 < field_4975 || var5 > field_4975) {
                throw new Error('960 ' + var5);
            }
            this.field_1239 = var4.g4s();
            const var6 = var4.g1();
            let var7 = false;
            if ((var6 & 1) === 1) {
                var7 = true;
            }
            let var8 = false;
            if ((var6 & 2) === 2) {
                var8 = true;
            }
            this.field_1240 = var4.method_302();
            var2 = 0;
            var1 = 0;
            var3 = 0;
            this.field_1241 = new Uint32Array(this.field_1240);
            for (var1 = 0; var1 < this.field_1240; var1++) {
                var2 += var4.method_302();
                this.field_1241[var1] = var2;
                if (var2 > this.field_1243) {
                    this.field_1243 = var2;
                }
            }
            const var9 = this.field_1243 + 1;
            this.field_1244 = new Int32Array(var9);
            if (var8) {
                this.field_1245 = new Array<unknown>(var9);
            }
            this.field_1246 = new Int32Array(var9);
            this.field_1247 = new Int32Array(var9);
            this.field_1252 = new Int32Array(var9);
            if (var7) {
                (this.field_1242 as number[] | Record<number, number> | null) = {};
                for (var1 = 0; var1 < this.field_1240; var1++) {
                    const var10 = var4.g4s();
                    (this.field_1242 as (number[] | null) & Record<string, number>)[var10.toString()] = this.field_1241[var1];
                }
            }
            for (var1 = 0; var1 < this.field_1240; var1++) {
                this.field_1244[this.field_1241[var1]] = var4.g4s();
            }
            if (var8) {
                throw new Error('961 ');
            }
            for (var1 = 0; var1 < var9; var1++) {
                this.field_1246[var1] = -1;
            }
            for (var1 = 0; var1 < this.field_1240; var1++) {
                this.field_1246[this.field_1241[var1]] = var4.g4s();
            }
            for (var1 = 0; var1 < this.field_1240; var1++) {
                this.field_1247[this.field_1241[var1]] = var4.method_302();
            }
            for (var1 = 0; var1 < this.field_1240; var1++) {
                const var11 = this.field_1241[var1];
                const var12 = this.field_1247[var11];
                let var13 = 0;
                let var14 = -1;
                const var15 = new Int32Array(var12);
                const var16 = new Array<number>(var12);
                for (var3 = 0; var3 < var12; var3++) {
                    var13 += var4.method_302();
                    var15[var3] = var13;
                    var16[var13] = 1;
                    if (var13 > var14) {
                        var14 = var13;
                    }
                }
                this.field_1252[var11] = var14 + 1;
                if (var14 + 1 !== var12) {
                    if (this.field_1248 === null) {
                        this.field_1248 = new Array<Int32Array>(var9);
                        this.field_1249 = new Array<number[]>(var9);
                    }
                    this.field_1248[var11] = var15;
                    this.field_1249![var11] = var16;
                }
            }
            if (var7) {
            }
        } else {
            throw new Error('962 ');
        }
    }

    // 789 obf: bootstrap.bkg._mvm
    method_1161(): number {
        return this.field_1239;
    }

    // 789 obf: bootstrap.bkg._mvo
    method_1093(): number {
        return this.field_1240;
    }

    // 789 obf: bootstrap.bkg._mvq
    method_1162(): number {
        return this.field_1243;
    }

    // 789 obf: bootstrap.bkg._mvr
    method_1153(arg0: number): number {
        return this.field_1247![arg0];
    }

    // 789 obf: bootstrap.bkg._mvt
    method_132(arg0: number): number {
        return this.field_1252![arg0];
    }

    // 789 obf: bootstrap.bkg._mvu
    method_1163(): unknown {
        return this.field_1237;
    }

    // 789 obf: bootstrap.bkg._mvw
    method_1152(arg0: number): number {
        return this.field_1244![arg0];
    }

    // 789 obf: bootstrap.bkg._mvy
    method_1151(arg0: number): number {
        return this.field_1246![arg0];
    }

    // 789 obf: bootstrap.bkg._mvz
    method_1164(arg0: number): unknown {
        if (this.field_1245 === null) {
            return null;
        } else {
            return this.field_1245[arg0];
        }
    }

    // 789 obf: bootstrap.bkg._ejq
    method_1165(arg0: string): number {
        return this.field_1242![StringTools.method_1137(arg0)];
    }

    // 789 obf: bootstrap.bkg._mwb
    method_1166(arg0: number): number {
        return this.field_1242![arg0];
    }

    // 789 obf: bootstrap.bkg._mwc
    method_1167(): void {
        this.field_1253 = null;
        this.field_1242 = null;
    }

    // 789 obf: bootstrap.bkg._mwe
    method_1168(): Uint32Array | null {
        return this.field_1241;
    }

    // 789 obf: bootstrap.bkg._mwg
    method_1155(arg0: number): Uint32Array | Int32Array | undefined {
        if (!this.method_1169(arg0)) {
            return undefined;
        }
        if (this.field_1248 !== null && this.field_1248[arg0] !== undefined && this.field_1248[arg0] !== null) {
            return this.field_1248[arg0];
        }
        const var1 = new Uint32Array(this.field_1247![arg0]);
        for (let var2 = 0; var2 < var1.length; var2++) {
            var1[var2] = var2;
        }
        return var1;
    }

    // 789 obf: bootstrap.bkg._mwh
    method_1154(arg0: number): boolean {
        if (!this.method_1169(arg0)) {
            throw new Error('963 ');
        }
        if (this.field_1248 === null || this.field_1248[arg0] === undefined || this.field_1248[arg0] === null) {
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.bkg._mwi
    method_1169(arg0?: number): boolean {
        if (arg0 === undefined || arg0 < 0 || arg0 > this.field_1243) {
            return false;
        }
        if (this.field_1246![arg0] === -1) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bkg._mwj
    method_1170(arg0: number, arg1?: number): boolean {
        if (!this.method_1169(arg0) || arg1 === undefined) {
            return false;
        }
        let var1: Int32Array | null = null;
        if (this.field_1248 !== null) {
            var1 = this.field_1248[arg0];
        }
        if (this.field_1248 === null || var1 === undefined) {
            if (arg1 >= 0 && arg1 < this.field_1252![arg0]) {
                return true;
            } else {
                return false;
            }
        } else {
            return this.field_1249![arg0][arg1] === 1;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
