import type { Packet } from '../../../bytepacking/Packet';
// 831 obf: bootstrap.bmu
export class UID {
    // 831 obf: bootstrap.bmu._jna
    private readonly field_3589: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 831 obf: bootstrap.bmu.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_3589 = 24;
    }

    // 831 obf: bootstrap.bmu._jnb
    method_3174(): number[] | undefined {
        return this.#field_2;
    }

    // 831 obf: bootstrap.bmu._jnc
    method_3175(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3589);
        }
        for (let var1_2 = 0; var1_2 < this.field_3589; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7913(this.#field_2);
    }

    // 831 obf: bootstrap.bmu._jne
    method_3176(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_3589) {
            throw new Error('320 ');
        }
        for (let var1 = 0; var1 < this.field_3589; var1++) {
            arg0.method_210(this.#field_2[var1]);
        }
    }

    // 831 obf: bootstrap.bmu._jnf
    method_3177(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3589);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_7914(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_3589; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7913(this.#field_2);
    }

    #method_7913(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_7914(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_3589);
        }
        for (let var1 = 0; var1 < Math.min(this.field_3589, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
