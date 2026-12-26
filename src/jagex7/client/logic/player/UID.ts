import type { Packet } from '../../../bytepacking/Packet';
// 780 obf: bootstrap.bln
export class UID {
    // 780 obf: bootstrap.bln._jaj
    private readonly field_3523: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 780 obf: bootstrap.bln.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_3523 = 24;
    }

    // 780 obf: bootstrap.bln._jak
    method_3178(): number[] | undefined {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bln._jal
    method_3179(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3523);
        }
        for (let var1_2 = 0; var1_2 < this.field_3523; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7656(this.#field_2);
    }

    // 780 obf: bootstrap.bln._jam
    method_3180(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_3523) {
            throw new Error('935 ');
        }
        for (let var1 = 0; var1 < this.field_3523; var1++) {
            arg0.method_286(this.#field_2[var1]);
        }
    }

    // 780 obf: bootstrap.bln._jan
    method_3181(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3523);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_7657(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_3523; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7656(this.#field_2);
    }

    #method_7656(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_7657(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3523);
        }
        for (let var1 = 0; var1 < Math.min(this.field_3523, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
