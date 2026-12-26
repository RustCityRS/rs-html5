import type { Packet } from '../../../bytepacking/Packet';
// 822 obf: bootstrap.ro
export class UID {
    // 822 obf: bootstrap.ro._jhg
    private readonly field_3377: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 822 obf: bootstrap.ro.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_3377 = 24;
    }

    // 822 obf: bootstrap.ro._jhh
    method_3041(): number[] | undefined {
        return this.#field_2;
    }

    // 822 obf: bootstrap.ro._jhj
    method_3042(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3377);
        }
        for (let var1_2 = 0; var1_2 < this.field_3377; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7897(this.#field_2);
    }

    // 822 obf: bootstrap.ro._jhk
    method_3043(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_3377) {
            throw new Error('1057 ');
        }
        for (let var1 = 0; var1 < this.field_3377; var1++) {
            arg0.method_119(this.#field_2[var1]);
        }
    }

    // 822 obf: bootstrap.ro._jhl
    method_3044(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3377);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_7898(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_3377; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7897(this.#field_2);
    }

    #method_7897(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_7898(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3377);
        }
        for (let var1 = 0; var1 < Math.min(this.field_3377, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
