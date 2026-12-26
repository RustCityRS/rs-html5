import type { Packet } from '../../../../bytepacking/Packet';
// 858 obf: bootstrap.byf
export class InvType {
    #field_3 = 0;
    #field_4 = 0;
    #field_5: number[] | null = null;
    #field_6: number[] | null = null;

    // 858 obf: bootstrap.byf.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('884 ');
        }
    }

    // 858 obf: bootstrap.byf.getSize
    getSize(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.byf._bex
    getStockLength(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.byf._bey
    getStockObjs(): number[] | null {
        return this.#field_5;
    }

    // 858 obf: bootstrap.byf._bfa
    getStockCounts(arg0: number): number {
        return this.#field_6![arg0];
    }

    // 858 obf: bootstrap.byf.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('885 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.#method_6691(arg0, var1);
        }
    }

    #method_6691(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            this.#field_3 = arg0.g2();
        } else if (arg1 === 4) {
            this.#field_4 = arg0.g1();
            this.#field_5 = new Array<number>(this.#field_4);
            this.#field_6 = new Array<number>(this.#field_4);
            for (let var1 = 0; var1 < this.#field_4; var1++) {
                this.#field_5[var1] = arg0.g2();
                this.#field_6[var1] = arg0.g2();
            }
        }
    }
}
