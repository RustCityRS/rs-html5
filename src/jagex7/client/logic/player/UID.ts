import type { Packet } from '../../../bytepacking/Packet';
// 855 obf: bootstrap.blb
export class UID {
    // 855 obf: bootstrap.blb._jko
    private readonly field_3139: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 855 obf: bootstrap.blb.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_3139 = 24;
    }

    // 855 obf: bootstrap.blb._jkp
    method_2910(): number[] | undefined {
        return this.#field_2;
    }

    // 855 obf: bootstrap.blb._jkr
    method_2911(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3139);
        }
        for (let var1_2 = 0; var1_2 < this.field_3139; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7868(this.#field_2);
    }

    // 855 obf: bootstrap.blb._jkt
    method_2912(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_3139) {
            throw new Error('1112 ');
        }
        for (let var1 = 0; var1 < this.field_3139; var1++) {
            arg0.method_179(this.#field_2[var1]);
        }
    }

    // 855 obf: bootstrap.blb._jku
    method_2913(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3139);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_7869(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_3139; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7868(this.#field_2);
    }

    #method_7868(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_7869(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3139);
        }
        for (let var1 = 0; var1 < Math.min(this.field_3139, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
