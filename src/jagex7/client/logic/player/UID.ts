import type { Packet } from '../../../bytepacking/Packet';
// 783 obf: bootstrap.rn
export class UID {
    // 783 obf: bootstrap.rn._izv
    private readonly field_3954: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 783 obf: bootstrap.rn.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_3954 = 24;
    }

    // 783 obf: bootstrap.rn._izw
    method_3796(): number[] | undefined {
        return this.#field_2;
    }

    // 783 obf: bootstrap.rn._izy
    method_2950(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3954);
        }
        for (let var1_2 = 0; var1_2 < this.field_3954; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7762(this.#field_2);
    }

    // 783 obf: bootstrap.rn._izz
    method_2850(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_3954) {
            throw new Error('1211 ');
        }
        for (let var1 = 0; var1 < this.field_3954; var1++) {
            arg0.method_454(this.#field_2[var1]);
        }
    }

    // 783 obf: bootstrap.rn._jab
    method_3797(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3954);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_7763(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_3954; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7762(this.#field_2);
    }

    #method_7762(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_7763(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3954);
        }
        for (let var1 = 0; var1 < Math.min(this.field_3954, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
