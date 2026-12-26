import type { PlayerGroup } from '../game/runetek5/group/PlayerGroup';

import type { Packet } from '../bytepacking/Packet';
import { PlayerStat } from '../game/runetek5/player/PlayerStat';
import { class_74 } from './class_74';

// 822 obf: bootstrap.kq.a
const field_5944 = 1;
// 822 obf: bootstrap.kq.b
const field_5945 = 2;

// 822 obf: bootstrap.kq
export class class_114 {
    readonly #field_1: PlayerStat[];
    #field_2: boolean;
    #field_3: unknown;
    #field_4: number;
    #field_5: boolean;
    #field_6: number;
    #field_7: number;
    #field_8: number;
    #field_9: class_74 | undefined;

    // 822 obf: bootstrap.kq.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1455 ');
        }

        this.#field_3 = arg0.method_841();
        const var1_2 = arg0.g1();
        this.#field_2 = (var1_2 & field_5944) !== 0;
        this.#field_5 = (var1_2 & field_5945) !== 0;
        this.#field_1 = new Array<PlayerStat>(arg1.method_2936().method_2937());
        const var2_2 = arg0.g1();
        if (var2_2 > this.#field_1.length) {
            throw new Error('1453 ' + var2_2 + '1453 ' + this.#field_1.length);
        }
        for (let var3_2 = 0; var3_2 < this.#field_1.length; var3_2++) {
            const var4_2 = new PlayerStat({
                field_2796: arg1.method_2936().method_2938(var3_2),
                field_2797: true
            });
            this.#field_1[var3_2] = var4_2;
            if (var3_2 < var2_2) {
                var4_2.method_2284(arg0.g4());
            } else {
                var4_2.method_2284(0);
            }
            var4_2.method_2287(var4_2.method_2288());
        }
        const var5_2 = arg0.method_116();
        if (var5_2 !== 0) {
            throw new Error('1454 ');
        }
        this.#field_4 = arg0.method_116();
        if (this.#field_4 === 65535) {
            this.#field_4 = -1;
        }
        this.#field_6 = arg0.g1();
        this.#field_7 = arg0.g1();
        this.#field_8 = arg0.g1();
    }

    // 822 obf: bootstrap.kq._qbn
    method_2939(arg0: number): PlayerStat {
        return this.#field_1[arg0];
    }

    // 822 obf: bootstrap.kq._qbp
    method_2940(): boolean {
        return this.#field_2;
    }

    // 822 obf: bootstrap.kq._fif
    getDisplayName(): unknown {
        return this.#field_3;
    }

    // 822 obf: bootstrap.kq._fig
    method_1740(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 822 obf: bootstrap.kq._qbr
    method_2941(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.kq._qbs
    method_2942(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 822 obf: bootstrap.kq._qbu
    method_2943(): boolean {
        return this.#field_5;
    }

    // 822 obf: bootstrap.kq._qbv
    method_2944(arg0: boolean): void {
        this.#field_5 = arg0;
    }

    // 822 obf: bootstrap.kq._lhg
    method_2191(): number {
        return this.#field_6;
    }

    // 822 obf: bootstrap.kq._qca
    method_2945(arg0: number): void {
        this.#field_6 = arg0;
    }

    // 822 obf: bootstrap.kq._drm
    method_1420(): number {
        return this.#field_7;
    }

    // 822 obf: bootstrap.kq._qcc
    method_1979(arg0: number): void {
        this.#field_7 = arg0;
    }

    // 822 obf: bootstrap.kq._kyg
    method_1839(): number {
        return this.#field_8;
    }

    // 822 obf: bootstrap.kq._kyh
    method_2946(arg0: number): void {
        this.#field_8 = arg0;
    }

    // 822 obf: bootstrap.kq._qcd
    method_2947(): class_74 | undefined {
        return this.#field_9;
    }

    // 822 obf: bootstrap.kq._qcf
    method_2948(arg0: class_114): void {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].method_2284(arg0.method_2939(var1_2).method_2282());
            this.#field_1[var1_2].method_2287(this.#field_1[var1_2].method_2288());
        }
        this.#field_2 = arg0.method_2940();
    }

    // 822 obf: bootstrap.kq._qch
    method_2949(): void {
        this.#field_9 = new class_74();
    }
}
