import type { Packet } from '../../../bytepacking/Packet';
// 854 obf: bootstrap.pq
export class UID {
    // 854 obf: bootstrap.pq._jkl
    private readonly field_4201: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 854 obf: bootstrap.pq.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_4201 = 24;
    }

    // 854 obf: bootstrap.pq._jkm
    method_4007(): number[] | undefined {
        return this.#field_2;
    }

    // 854 obf: bootstrap.pq._jkn
    method_3969(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_4201);
        }
        for (let var1_2 = 0; var1_2 < this.field_4201; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_8035(this.#field_2);
    }

    // 854 obf: bootstrap.pq._jkp
    method_3935(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_4201) {
            throw new Error('1321 ');
        }
        for (let var1 = 0; var1 < this.field_4201; var1++) {
            arg0.method_149(this.#field_2[var1]);
        }
    }

    // 854 obf: bootstrap.pq._jkr
    method_4008(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_4201);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_8036(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_4201; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_8035(this.#field_2);
    }

    #method_8035(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_8036(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_4201);
        }
        for (let var1 = 0; var1 < Math.min(this.field_4201, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
