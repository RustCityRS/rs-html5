import type { Packet } from '../../../bytepacking/Packet';
// 858 obf: bootstrap.brn
export class UID {
    // 858 obf: bootstrap.brn._jky
    private readonly UID192_LENGTH: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 858 obf: bootstrap.brn.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.UID192_LENGTH = 24;
    }

    // 858 obf: bootstrap.brn._jla
    getUID$0(): number[] | undefined {
        return this.#field_2;
    }

    // 858 obf: bootstrap.brn._jlb
    setUID(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.UID192_LENGTH);
        }
        for (let var1_2 = 0; var1_2 < this.UID192_LENGTH; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_6271(this.#field_2);
    }

    // 858 obf: bootstrap.brn._jld
    pushUID(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.UID192_LENGTH) {
            throw new Error('1185 ');
        }
        for (let var1 = 0; var1 < this.UID192_LENGTH; var1++) {
            arg0.p1(this.#field_2[var1]);
        }
    }

    // 858 obf: bootstrap.brn._jle
    initUID(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.UID192_LENGTH);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_6272(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.UID192_LENGTH; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_6271(this.#field_2);
    }

    #method_6271(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_6272(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.UID192_LENGTH);
        }
        for (let var1 = 0; var1 < Math.min(this.UID192_LENGTH, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
