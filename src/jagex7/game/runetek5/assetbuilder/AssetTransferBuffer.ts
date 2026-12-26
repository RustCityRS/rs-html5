import { Packet } from '../../../bytepacking/Packet';
// 789 obf: bootstrap.bzu.h

// Candidate method: _ive = pjstr
// Candidate method: _ivi = pArrayBuffer
// Candidate method: _iwq = gjstr
// Candidate method: _iwu = gArrayBuffer
// Candidate method: _ph = service

// 789 obf: bootstrap.bzu.i
const field_6385 = new Packet(10240);
// 789 obf: bootstrap.bzu.b
const field_6386 = 1048576;
// 789 obf: bootstrap.bzu.a
const field_6387 = 4;
// 789 obf: bootstrap.bzu.e
const field_6388 = 2;
// 789 obf: bootstrap.bzu.f
const field_6389 = new Array<Packet | undefined>(10);
// 789 obf: bootstrap.bzu.g
let field_6390 = 0;
// 789 obf: bootstrap.bzu.d
let field_6391 = 0;

// 789 obf: bootstrap.bzu.j
const method_5071 = () => {
    if (field_6390 === 0) {
        field_6391++;
        return new Packet(field_6386);
    } else {
        return field_6389[--field_6390];
    }
};

// 789 obf: bootstrap.bzu.k
const method_5072 = (arg0: Packet | undefined): void => {
    field_6389[field_6390++] = arg0;
};
// 789 obf: bootstrap.bzu
export class AssetTransferBuffer {
    // 789 obf: bootstrap.bzu._tfm
    private readonly method_3778: unknown;
    // 789 obf: bootstrap.bzu._tfn
    private readonly field_4021: (Packet | undefined)[];
    // 789 obf: bootstrap.bzu._tfp
    private field_4022: number;
    // 789 obf: bootstrap.bzu._tfq
    private field_4023: number;
    // 789 obf: bootstrap.bzu._tfs
    private field_4024: boolean;
    // 789 obf: bootstrap.bzu._tft
    private field_4025: number;
    // 789 obf: bootstrap.bzu._tfv
    private field_4026: number;
    // 789 obf: bootstrap.bzu._tfw
    private field_4027: number | undefined;
    // 789 obf: bootstrap.bzu._tfx
    private field_4028: Packet | undefined;
    // 789 obf: bootstrap.bzu._tfy
    private readonly field_4029: Packet[];
    // 789 obf: bootstrap.bzu._tfz
    private field_4030: number;
    // 789 obf: bootstrap.bzu._tgm
    private field_4031: Packet | undefined;

    // 789 obf: bootstrap.bzu.<init>
    constructor(arg0: unknown) {
        this.method_3778 = arg0;
        this.field_4021 = new Array<Packet | undefined>(10);
        this.field_4022 = 0;
        this.field_4023 = 0;
        this.method_3772();
        this.method_3773();
        this.field_4024 = false;
        this.field_4025 = 0;
        this.field_4026 = 0;
        this.field_4027 = undefined;
        this.field_4028 = undefined;
        this.field_4029 = new Array<Packet>(10);
        this.field_4030 = 0;
    }

    // 789 obf: bootstrap.bzu._ph
    method_138(): void {
        if (field_6390 > field_6391 + field_6388) {
            const var1 = method_5071();
            var1!.setPos(0);
            var1!.method_196(-1);
            (this.method_3778 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 789 obf: bootstrap.bzu._dxc
    method_3765(): undefined {
        if (this.field_4031!.getPos() === field_6387) {
            return;
        }
        if (this.field_4023 === this.field_4022 - 1) {
            const var1 = this.field_4031!.getPos() - field_6387;
            this.field_4031!.setPos(0);
            this.field_4031!.method_196(var1);
            this.field_4031!.setPos(field_6387 + var1);
            if (this.field_4024) {
                this.method_3772();
                this.field_4023++;
                this.method_3773();
            } else {
                this.method_2216();
            }
        } else {
            this.field_4023++;
            this.method_3773();
        }
    }

    // 789 obf: bootstrap.bzu._tga
    method_2216(): void {
        (this.method_3778 as (arg0: ArrayBuffer | undefined) => void)(this.field_4031!.getData());
        for (let var1 = 1; var1 < this.field_4022; var1++) {
            this.field_4021[var1 - 1] = this.field_4021[var1];
        }
        this.field_4022--;
        this.method_3772();
        this.method_3773();
    }

    // 789 obf: bootstrap.bzu._tgc
    method_3766(arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_5072(var1);
            return;
        }
        this.field_4029[this.field_4030++] = var1;
        this.field_4026 += var2;
        if (this.field_4028 === undefined) {
            this.field_4028 = var1;
            this.field_4027 = this.field_4026;
        }
    }

    // 789 obf: bootstrap.bzu._tgd
    method_3767(arg0: number): boolean {
        if (arg0 <= this.field_4026) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.bzu._tge
    method_3768(): void {
        this.field_4024 = true;
    }

    // 789 obf: bootstrap.bzu._iuo
    getPos(): number {
        return this.field_4025;
    }

    // 789 obf: bootstrap.bzu._iun
    setPos(arg0: number): void {
        this.method_3770(arg0 - this.field_4025);
    }

    // 789 obf: bootstrap.bzu._tgf
    method_3769(): number {
        return this.field_4025;
    }

    // 789 obf: bootstrap.bzu._tgg
    method_3770(arg0: number): undefined {
        let var1: number;

        this.field_4025 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_4031!.getPos() - field_6387;
                if (var2 > -arg0) {
                    this.field_4031!.setPos(this.field_4031!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_4031!.setPos(field_6387);
                    this.field_4023--;
                    this.method_3773();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_4031!.getPos();

                if (this.field_4023 === this.field_4022 - 1) {
                    var1 = field_6386 - field_6387;
                } else {
                    this.field_4031!.setPos(0);
                    var1 = this.field_4031!.g4();
                }
                const var4 = var1 - (var3 - field_6387);
                if (var4 >= arg0) {
                    this.field_4031!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_4031!.setPos(field_6387 + var1);
                    arg0 -= var4;
                    this.field_4023++;
                    this.method_3773();
                }
            }
        }
        throw new Error('1198 ');
    }

    // 789 obf: bootstrap.bzu._tgi
    method_3771(): void {
        this.field_4024 = false;
        for (let var1 = 0; var1 < this.field_4022 - 1; var1++) {
            (this.method_3778 as (arg0: ArrayBuffer | undefined) => void)(this.field_4021[var1]!.getData());
        }
        this.field_4021[0] = this.field_4021[this.field_4022 - 1];
        this.field_4022 = 1;
        this.field_4023 = 0;
        this.method_3773();
    }

    // 789 obf: bootstrap.bzu._tgj
    method_3772(): void {
        this.field_4021[this.field_4022] = method_5071();
        this.field_4021[this.field_4022]!.setPos(field_6387);
        this.field_4022++;
    }

    // 789 obf: bootstrap.bzu._tgk
    method_3773(): void {
        this.field_4031 = this.field_4021[this.field_4023];
    }

    // 789 obf: bootstrap.bzu._tgn
    method_3774(arg0: number): undefined {
        let var1 = this.field_4027! - (this.field_4028!.getPos() - field_6387);
        if (var1 >= arg0) {
            this.method_3776(arg0);
            this.field_4028!.setPos(this.field_4028!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_3776(var4);
                this.field_4028!.setPos(this.field_4028!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_3777(arg0 - var2);
                var1 = this.field_4027! - (this.field_4028!.getPos() - field_6387);
            }
        }
    }

    // 789 obf: bootstrap.bzu._tgo
    method_3775(arg0: number): void {
        this.field_4025 += arg0;
        if (this.field_4031!.getPos() + arg0 >= field_6386) {
            this.method_3765();
        }
    }

    // 789 obf: bootstrap.bzu._gfd
    method_187(arg0: number): void {
        this.method_3775(1);
        this.field_4031!.method_187(arg0);
    }

    // 789 obf: bootstrap.bzu._gfe
    method_186(arg0: number): void {
        this.method_3775(2);
        this.field_4031!.method_186(arg0);
    }

    // 789 obf: bootstrap.bzu._iuu
    method_280(arg0: number): void {
        this.method_3775(3);
        this.field_4031!.method_280(arg0);
    }

    // 789 obf: bootstrap.bzu._iuv
    method_196(arg0: number): void {
        this.method_3775(4);
        this.field_4031!.method_196(arg0);
    }

    // 789 obf: bootstrap.bzu._ivb
    method_285(arg0: unknown): void {
        this.method_3775(4);
        (this.field_4031!.method_285 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 789 obf: bootstrap.bzu._ive
    method_287(arg0: unknown): void {
        const var1 = (Packet.method_273 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_273)(arg0);
        this.method_3775(var1 + 2);
        this.field_4031!.method_186(var1);
        (this.field_4031!.method_287 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 789 obf: bootstrap.bzu._ivi
    method_289(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_4031!.method_275();
        if (var1 >= arg2) {
            this.field_4031!.method_289(arg0, arg1, arg2);
            this.method_3775(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_4031!.method_289(arg0, arg1 + var2, var4);
                this.method_3775(0);
                var2 += var4;
                var1 = this.field_4031!.method_275();
            }
        }
        this.field_4025 += arg2;
    }

    // 789 obf: bootstrap.bzu._tgp
    method_3776(arg0: number): void {
        if (this.field_4028!.getPos() - field_6387 + arg0 > this.field_4027!) {
            this.method_3777(arg0);
        }
        this.field_4026 -= arg0;
    }

    // 789 obf: bootstrap.bzu._tgq
    method_3777(arg0?: number): void {
        method_5072(this.field_4028);
        for (let var1 = 1; var1 < this.field_4030; var1++) {
            this.field_4029[var1 - 1] = this.field_4029[var1];
        }
        this.field_4030--;
        if (this.field_4030 > 0) {
            this.field_4028 = this.field_4029[0];
            this.field_4028.setPos(0);
            this.field_4027 = this.field_4028.g4();
        } else {
            this.field_4028 = this.field_4027 = undefined;
        }
    }

    // 789 obf: bootstrap.bzu._ivn
    g1(): number {
        this.method_3776(1);
        return this.field_4028!.g1();
    }

    // 789 obf: bootstrap.bzu._ivp
    method_48(): number {
        this.method_3776(1);
        return this.field_4028!.method_48();
    }

    // 789 obf: bootstrap.bzu._ivq
    method_46(): number {
        this.method_3776(2);
        return this.field_4028!.method_46();
    }

    // 789 obf: bootstrap.bzu._ivr
    method_292(): number {
        this.method_3776(2);
        return this.field_4028!.method_292();
    }

    // 789 obf: bootstrap.bzu.g3
    g3(): number {
        this.method_3776(3);
        return this.field_4028!.g3();
    }

    // 789 obf: bootstrap.bzu._ivs
    method_293(): number {
        this.method_3776(3);
        return this.field_4028!.method_293();
    }

    // 789 obf: bootstrap.bzu._ivt
    g4(): number {
        this.method_3776(4);
        return this.field_4028!.g4();
    }

    // 789 obf: bootstrap.bzu._ivv
    g4s(): number {
        this.method_3776(4);
        return this.field_4028!.g4s();
    }

    // 789 obf: bootstrap.bzu._iwm
    method_47(): number {
        this.method_3776(4);
        return this.field_4028!.method_47();
    }

    // 789 obf: bootstrap.bzu._iwq
    method_305(): string {
        this.method_3776(2);
        const var1 = this.field_4028!.method_46();
        this.method_3776(var1);
        return this.field_4028!.method_305();
    }

    // 789 obf: bootstrap.bzu._iwu
    method_308(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_4027! - (this.field_4028!.getPos() - field_6387);
        if (var1 >= arg2) {
            this.method_3776(arg2);
            this.field_4028!.method_308(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_3776(var4);
                this.field_4028!.method_308(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_3777(arg2 - var2);
                var1 = this.field_4027! - (this.field_4028!.getPos() - field_6387);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 789 obf: bootstrap.bzu._jaf
    static readonly method_273: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_273 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_273)(arg0) + 2;
}
