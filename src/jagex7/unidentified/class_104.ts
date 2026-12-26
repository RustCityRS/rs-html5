import type { Packet } from '../bytepacking/Packet';

// 822 obf: bootstrap.go
export class class_104 {
    #field_3: Record<number, string | number> | null = null;

    // 822 obf: bootstrap.go.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('959 ');
        }
    }

    // 822 obf: bootstrap.go.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('960 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_7993(arg0, var1);
        }
    }

    // 822 obf: bootstrap.go.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.go._haw
    method_2453(arg0: number, arg1: string | number): string | number {
        return this.#field_3?.[arg0] ?? arg1;
    }

    #method_7993(arg0: Packet, arg1: number): void {
        if (arg1 === 249) {
            const var1 = arg0.g1();
            if (this.#field_3 === null) {
                this.#field_3 = {};
            }
            for (let var2 = 0; var2 < var1; var2++) {
                const var3_2 = arg0.g1() === 1;
                const var4 = arg0.g3();
                if (var3_2) {
                    this.#field_3[var4] = arg0.method_841();
                } else {
                    this.#field_3[var4] = arg0.g4s();
                }
            }
        }
    }
}
