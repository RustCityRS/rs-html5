import { Packet } from '../../../bytepacking/Packet';
// 822 obf: bootstrap.ld.h

// Candidate method: _jag = pjstr
// Candidate method: _jbw = gjstr
// Candidate method: _jca = gArrayBuffer

// 822 obf: bootstrap.ld.i
const field_5858 = new Packet(10240);
// 822 obf: bootstrap.ld.a
const field_5859 = 1048576;
// 822 obf: bootstrap.ld.j
const field_5860 = 4;
// 822 obf: bootstrap.ld.d
const field_5861 = 2;
// 822 obf: bootstrap.ld.e
const field_5862 = new Array<Packet | undefined>(10);
// 822 obf: bootstrap.ld.g
let field_5863 = 0;
// 822 obf: bootstrap.ld.c
let field_5864 = 0;

// 822 obf: bootstrap.ld.k
const method_4757 = () => {
    if (field_5863 === 0) {
        field_5864++;
        return new Packet(field_5859);
    } else {
        return field_5862[--field_5863];
    }
};

// 822 obf: bootstrap.ld.m
const method_4758 = (arg0: Packet | undefined): void => {
    field_5862[field_5863++] = arg0;
};
// 822 obf: bootstrap.ld
export class AssetTransferBuffer {
    // 822 obf: bootstrap.ld._ttm
    private readonly method_2477: unknown;
    // 822 obf: bootstrap.ld._ttn
    private readonly field_2968: (Packet | undefined)[];
    // 822 obf: bootstrap.ld._ttp
    private field_2969: number;
    // 822 obf: bootstrap.ld._ttr
    private field_2970: number;
    // 822 obf: bootstrap.ld._ttt
    private field_2971: boolean;
    // 822 obf: bootstrap.ld._ttu
    private field_2972: number;
    // 822 obf: bootstrap.ld._ttw
    private field_2973: number;
    // 822 obf: bootstrap.ld._ttx
    private field_2974: number | undefined;
    // 822 obf: bootstrap.ld._ttz
    private field_2975: Packet | undefined;
    // 822 obf: bootstrap.ld._tub
    private readonly field_2976: Packet[];
    // 822 obf: bootstrap.ld._tud
    private field_2977: number;
    // 822 obf: bootstrap.ld._tuu
    private field_2978: Packet | undefined;

    // 822 obf: bootstrap.ld.<init>
    constructor(arg0: unknown) {
        this.method_2477 = arg0;
        this.field_2968 = new Array<Packet | undefined>(10);
        this.field_2969 = 0;
        this.field_2970 = 0;
        this.method_2471();
        this.method_2472();
        this.field_2971 = false;
        this.field_2972 = 0;
        this.field_2973 = 0;
        this.field_2974 = undefined;
        this.field_2975 = undefined;
        this.field_2976 = new Array<Packet>(10);
        this.field_2977 = 0;
    }

    // 822 obf: bootstrap.ld._pj
    service(): void {
        if (field_5863 > field_5864 + field_5861) {
            const var1 = method_4757();
            var1!.setPos(0);
            var1!.method_120(-1);
            (this.method_2477 as (arg0: ArrayBuffer | undefined) => void)(var1!.getData());
        }
    }

    // 822 obf: bootstrap.ld._dzj
    method_2464(): undefined {
        if (this.field_2978!.getPos() === field_5860) {
            return;
        }
        if (this.field_2970 === this.field_2969 - 1) {
            const var1 = this.field_2978!.getPos() - field_5860;
            this.field_2978!.setPos(0);
            this.field_2978!.method_120(var1);
            this.field_2978!.setPos(field_5860 + var1);
            if (this.field_2971) {
                this.method_2471();
                this.field_2970++;
                this.method_2472();
            } else {
                this.method_1406();
            }
        } else {
            this.field_2970++;
            this.method_2472();
        }
    }

    // 822 obf: bootstrap.ld._tue
    method_1406(): void {
        (this.method_2477 as (arg0: ArrayBuffer | undefined) => void)(this.field_2978!.getData());
        for (let var1 = 1; var1 < this.field_2969; var1++) {
            this.field_2968[var1 - 1] = this.field_2968[var1];
        }
        this.field_2969--;
        this.method_2471();
        this.method_2472();
    }

    // 822 obf: bootstrap.ld._tug
    method_2465(arg0: ArrayBuffer): undefined {
        const var1 = new Packet(undefined, arg0);
        const var2 = var1.g4s();
        if (var2 === -1) {
            method_4758(var1);
            return;
        }
        this.field_2976[this.field_2977++] = var1;
        this.field_2973 += var2;
        if (this.field_2975 === undefined) {
            this.field_2975 = var1;
            this.field_2974 = this.field_2973;
        }
    }

    // 822 obf: bootstrap.ld._tuh
    method_2466(arg0: number): boolean {
        if (arg0 <= this.field_2973) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: bootstrap.ld._tuj
    method_2467(): void {
        this.field_2971 = true;
    }

    // 822 obf: bootstrap.ld._izp
    getPos(): number {
        return this.field_2972;
    }

    // 822 obf: bootstrap.ld._izn
    setPos(arg0: number): void {
        this.method_2469(arg0 - this.field_2972);
    }

    // 822 obf: bootstrap.ld._tul
    method_2468(): number {
        return this.field_2972;
    }

    // 822 obf: bootstrap.ld._tun
    method_2469(arg0: number): undefined {
        let var1: number;

        this.field_2972 += arg0;
        if (arg0 < 0) {
            while (true) {
                const var2 = this.field_2978!.getPos() - field_5860;
                if (var2 > -arg0) {
                    this.field_2978!.setPos(this.field_2978!.getPos() + arg0);
                    return;
                } else {
                    arg0 += var2;
                    this.field_2978!.setPos(field_5860);
                    this.field_2970--;
                    this.method_2472();
                }
            }
        } else {
            while (true) {
                const var3 = this.field_2978!.getPos();

                if (this.field_2970 === this.field_2969 - 1) {
                    var1 = field_5859 - field_5860;
                } else {
                    this.field_2978!.setPos(0);
                    var1 = this.field_2978!.g4();
                }
                const var4 = var1 - (var3 - field_5860);
                if (var4 >= arg0) {
                    this.field_2978!.setPos(var3 + arg0);
                    return;
                } else {
                    this.field_2978!.setPos(field_5860 + var1);
                    arg0 -= var4;
                    this.field_2970++;
                    this.method_2472();
                }
            }
        }
        throw new Error('1515 ');
    }

    // 822 obf: bootstrap.ld._tuq
    method_2470(): void {
        this.field_2971 = false;
        for (let var1 = 0; var1 < this.field_2969 - 1; var1++) {
            (this.method_2477 as (arg0: ArrayBuffer | undefined) => void)(this.field_2968[var1]!.getData());
        }
        this.field_2968[0] = this.field_2968[this.field_2969 - 1];
        this.field_2969 = 1;
        this.field_2970 = 0;
        this.method_2472();
    }

    // 822 obf: bootstrap.ld._tur
    method_2471(): void {
        this.field_2968[this.field_2969] = method_4757();
        this.field_2968[this.field_2969]!.setPos(field_5860);
        this.field_2969++;
    }

    // 822 obf: bootstrap.ld._tus
    method_2472(): void {
        this.field_2978 = this.field_2968[this.field_2970];
    }

    // 822 obf: bootstrap.ld._tuv
    method_2473(arg0: number): undefined {
        let var1 = this.field_2974! - (this.field_2975!.getPos() - field_5860);
        if (var1 >= arg0) {
            this.method_2475(arg0);
            this.field_2975!.setPos(this.field_2975!.getPos() + arg0);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg0 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2475(var4);
                this.field_2975!.setPos(this.field_2975!.getPos() + var4);
                var2 += var4;
                if (var2 === arg0) {
                    return;
                }
                this.method_2476(arg0 - var2);
                var1 = this.field_2974! - (this.field_2975!.getPos() - field_5860);
            }
        }
    }

    // 822 obf: bootstrap.ld._tux
    method_2474(arg0: number): void {
        this.field_2972 += arg0;
        if (this.field_2978!.getPos() + arg0 >= field_5859) {
            this.method_2464();
        }
    }

    // 822 obf: bootstrap.ld._giw
    method_119(arg0: number): void {
        this.method_2474(1);
        this.field_2978!.method_119(arg0);
    }

    // 822 obf: bootstrap.ld._giy
    method_118(arg0: number): void {
        this.method_2474(2);
        this.field_2978!.method_118(arg0);
    }

    // 822 obf: bootstrap.ld._izx
    method_819(arg0: number): void {
        this.method_2474(3);
        this.field_2978!.method_819(arg0);
    }

    // 822 obf: bootstrap.ld._izy
    method_120(arg0: number): void {
        this.method_2474(4);
        this.field_2978!.method_120(arg0);
    }

    // 822 obf: bootstrap.ld._jad
    method_621(arg0: unknown): void {
        this.method_2474(4);
        (this.field_2978!.method_621 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 822 obf: bootstrap.ld._jag
    method_825(arg0: unknown): void {
        const var1 = (Packet.method_813 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_813)(arg0);
        this.method_2474(var1 + 2);
        this.field_2978!.method_118(var1);
        (this.field_2978!.method_825 as (arg0_2: typeof arg0) => void)(arg0);
    }

    // 822 obf: bootstrap.ld._jaj
    pArrayBuffer(arg0: ArrayBuffer, arg1: number, arg2: number): void {
        let var1 = this.field_2978!.getRemaining();
        if (var1 >= arg2) {
            this.field_2978!.pArrayBuffer(arg0, arg1, arg2);
            this.method_2474(0);
        } else {
            let var2 = 0;
            while (var2 < arg2) {
                const var3 = arg2 - var2;
                const var4 = var3 > var1 ? var1 : var3;
                this.field_2978!.pArrayBuffer(arg0, arg1 + var2, var4);
                this.method_2474(0);
                var2 += var4;
                var1 = this.field_2978!.getRemaining();
            }
        }
        this.field_2972 += arg2;
    }

    // 822 obf: bootstrap.ld._tuy
    method_2475(arg0: number): void {
        if (this.field_2975!.getPos() - field_5860 + arg0 > this.field_2974!) {
            this.method_2476(arg0);
        }
        this.field_2973 -= arg0;
    }

    // 822 obf: bootstrap.ld._tva
    method_2476(arg0?: number): void {
        method_4758(this.field_2975);
        for (let var1 = 1; var1 < this.field_2977; var1++) {
            this.field_2976[var1 - 1] = this.field_2976[var1];
        }
        this.field_2977--;
        if (this.field_2977 > 0) {
            this.field_2975 = this.field_2976[0];
            this.field_2975.setPos(0);
            this.field_2974 = this.field_2975.g4();
        } else {
            this.field_2975 = this.field_2974 = undefined;
        }
    }

    // 822 obf: bootstrap.ld._jao
    g1(): number {
        this.method_2475(1);
        return this.field_2975!.g1();
    }

    // 822 obf: bootstrap.ld._jap
    method_131(): number {
        this.method_2475(1);
        return this.field_2975!.method_131();
    }

    // 822 obf: bootstrap.ld._jar
    method_116(): number {
        this.method_2475(2);
        return this.field_2975!.method_116();
    }

    // 822 obf: bootstrap.ld._jas
    method_572(): number {
        this.method_2475(2);
        return this.field_2975!.method_572();
    }

    // 822 obf: bootstrap.ld.g3
    g3(): number {
        this.method_2475(3);
        return this.field_2975!.g3();
    }

    // 822 obf: bootstrap.ld._jau
    method_829(): number {
        this.method_2475(3);
        return this.field_2975!.method_829();
    }

    // 822 obf: bootstrap.ld._jaw
    g4(): number {
        this.method_2475(4);
        return this.field_2975!.g4();
    }

    // 822 obf: bootstrap.ld._jax
    g4s(): number {
        this.method_2475(4);
        return this.field_2975!.g4s();
    }

    // 822 obf: bootstrap.ld._jbt
    method_130(): number {
        this.method_2475(4);
        return this.field_2975!.method_130();
    }

    // 822 obf: bootstrap.ld._jbw
    method_841(): string {
        this.method_2475(2);
        const var1 = this.field_2975!.method_116();
        this.method_2475(var1);
        return this.field_2975!.method_841();
    }

    // 822 obf: bootstrap.ld._jca
    method_584(arg0: ArrayBuffer, arg1: number, arg2: number): undefined {
        let var1 = this.field_2974! - (this.field_2975!.getPos() - field_5860);
        if (var1 >= arg2) {
            this.method_2475(arg2);
            this.field_2975!.method_584(arg0, arg1, arg2);
            return;
        } else {
            let var2 = 0;
            while (true) {
                const var3 = arg2 - var2;
                const var4 = var1 > var3 ? var3 : var1;
                this.method_2475(var4);
                this.field_2975!.method_584(arg0, arg1 + var2, var4);
                var2 += var4;
                if (var2 === arg2) {
                    return;
                }
                this.method_2476(arg2 - var2);
                var1 = this.field_2974! - (this.field_2975!.getPos() - field_5860);
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }

    // 822 obf: bootstrap.ld._jfk
    static readonly method_813: (arg0: unknown) => number = (arg0: unknown): number =>
        (Packet.method_813 as ((arg0_2: typeof arg0) => number) & typeof Packet.method_813)(arg0) + 2;
}
