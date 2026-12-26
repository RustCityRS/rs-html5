import type { Packet } from '../../../bytepacking/Packet';
// 789 obf: bootstrap.bbb
export class UID {
    // 789 obf: bootstrap.bbb._jca
    private readonly field_4117: number;
    readonly #field_1: string = '';
    #field_2: number[] | undefined;

    // 789 obf: bootstrap.bbb.<init>
    constructor(arg0?: string) {
        if (arg0 !== undefined) {
            this.#field_1 = arg0;
        }
        this.field_4117 = 24;
    }

    // 789 obf: bootstrap.bbb._jcb
    method_3807(): number[] | undefined {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bbb._jcc
    method_3808(arg0: Packet): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_4117);
        }
        for (let var1_2 = 0; var1_2 < this.field_4117; var1_2++) {
            this.#field_2[var1_2] = arg0.g1();
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7866(this.#field_2);
    }

    // 789 obf: bootstrap.bbb._jcd
    method_2235(arg0: Packet): undefined {
        if (this.#field_2 === undefined) {
            return;
        }
        if (this.#field_2.length !== this.field_4117) {
            throw new Error('749 ');
        }
        for (let var1 = 0; var1 < this.field_4117; var1++) {
            arg0.method_187(this.#field_2[var1]);
        }
    }

    // 789 obf: bootstrap.bbb._jcf
    method_3809(arg0?: unknown): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_4117);
        }
        if (localStorage[this.#field_1 + 'uid'] !== undefined) {
            this.#method_7867(localStorage[this.#field_1 + 'uid']);
        } else {
            for (let var1_2 = 0; var1_2 < this.field_4117; var1_2++) {
                this.#field_2[var1_2] = 255;
            }
        }
        localStorage[this.#field_1 + 'uid'] = this.#method_7866(this.#field_2);
    }

    #method_7866(arg0: number[] | undefined): string {
        let var1 = '';
        for (let var2 = 0; var2 < arg0!.length; var2++) {
            var1 = var1.concat(String.fromCharCode(arg0![var2]));
        }
        return var1;
    }

    #method_7867(arg0: string): void {
        if (this.#field_2 === undefined) {
            this.#field_2 = new Array<number>(this.field_4117);
        }
        for (let var1 = 0; var1 < Math.min(this.field_4117, arg0.length); var1++) {
            this.#field_2[var1] = arg0.charCodeAt(var1);
        }
    }
}
