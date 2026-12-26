import type { Packet } from '../../../../bytepacking/Packet';
import type { class_135 } from '../../../../unidentified/class_135';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { HeadbarConstants } from './HeadbarConstants';

// 831 obf: bootstrap.xm
export class HeadbarType {
    readonly #method_7917: (arg0: Packet, arg1: number) => void;
    readonly #method_7919: (arg0: unknown) => void;
    readonly #field_3: class_135;
    readonly #field_4: unknown;
    #field_5 = 255;
    #field_6 = 255;
    #field_7 = -1;
    readonly #field_8 = -1;
    #field_9;
    #field_10 = -1;
    #field_11 = -1;
    #field_12 = -1;
    #field_13 = -1;
    #field_14 = -1;
    #field_15 = -1;

    // 831 obf: bootstrap.xm.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: unknown;
        // 831 obf: bootstrap._hf
        myList: class_135;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('113 ');
        }
        this.#field_4 = arg0.myID;
        this.#field_3 = arg0.myList;
        this.#field_9 = HeadbarConstants.field_3652;
        this.#method_7917 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                arg0.method_226();
            } else if (arg1 === 2) {
                this.#field_5 = arg0.g1();
            } else if (arg1 === 3) {
                this.#field_6 = arg0.g1();
            } else if (arg1 === 4) {
                this.#field_7 = 0;
            } else if (arg1 === 5) {
                this.#field_9 = arg0.method_226();
            } else if (arg1 === 6) {
                arg0.method_226();
            } else if (arg1 === 7) {
                this.#field_10 = arg0.gSmart2or4null();
            } else if (arg1 === 8) {
                this.#field_11 = arg0.gSmart2or4null();
            } else if (arg1 === 9) {
                this.#field_12 = arg0.gSmart2or4null();
            } else if (arg1 === 10) {
                this.#field_13 = arg0.gSmart2or4null();
            } else if (arg1 === 11) {
                this.#field_7 = arg0.method_226();
            } else if (arg1 === 12) {
                this.#field_14 = arg0.gSmart2or4null();
            } else if (arg1 === 13) {
                this.#field_15 = arg0.gSmart2or4null();
            }
        };
        this.#method_7919 = (arg0: unknown): void => {
            const var1 = this.#field_3.method_1583();
            this.#method_7918(arg0, this.#field_10);
            this.#method_7918(arg0, this.#field_11);
            this.#method_7918(arg0, this.#field_12);
            this.#method_7918(arg0, this.#field_13);
            this.#method_7918(arg0, this.#field_14);
            this.#method_7918(arg0, this.#field_15);
        };
    }

    // 831 obf: bootstrap.xm._bgb
    getID(): unknown {
        return this.#field_4;
    }

    // 831 obf: bootstrap.xm._ebk
    method_1605(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.xm._drr
    method_1227(): number {
        return this.#field_6;
    }

    // 831 obf: bootstrap.xm._ebl
    method_2006(): number {
        return this.#field_7;
    }

    // 831 obf: bootstrap.xm._ebn
    method_3225(): number {
        return this.#field_8;
    }

    // 831 obf: bootstrap.xm._ebo
    method_1620(): number {
        return this.#field_9;
    }

    // 831 obf: bootstrap.xm._ebq
    method_3226(): number {
        return this.#field_10;
    }

    // 831 obf: bootstrap.xm._ebr
    method_3227(): number {
        return this.#field_11;
    }

    // 831 obf: bootstrap.xm._ebt
    method_3228(): number {
        return this.#field_12;
    }

    // 831 obf: bootstrap.xm._ebu
    method_3229(): number {
        return this.#field_13;
    }

    // 831 obf: bootstrap.xm._ebv
    method_3230(): number {
        return this.#field_14;
    }

    // 831 obf: bootstrap.xm._ebx
    method_3231(): number {
        return this.#field_15;
    }

    // 831 obf: bootstrap.xm.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1_2 = arg0.g1();
            if (var1_2 === undefined) {
                throw new Error('114 ');
                break;
            }
            if (var1_2 === 0) {
                break;
            }
            this.#method_7917(arg0, var1_2);
        }
    }

    // 831 obf: bootstrap.xm._ebz
    method_2416(arg0: unknown, arg1: number): unknown {
        if (arg1 < 0) {
            return null;
        }
        let var1: unknown = this.#field_3.method_1996(arg1);
        if (var1 === null) {
            this.#method_7919(arg0);
            var1 = this.#field_3.method_1996(arg1);
        }
        return var1;
    }

    #method_7918(arg0: unknown, arg1: number): void {
        const var1 = this.#field_3.method_1583();
        if (arg1 >= 0 && this.#field_3.method_1996(arg1) === null) {
            const var2 = (var1 as { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }).getFile(
                Js5Archive.JS5_SPRITES,
                arg1,
                0,
                Js5FetchPriority.field_1050
            );
            if (var2 !== null) {
                const var3_2 = (
                    RAWDecoder.method_477 as ((arg0: typeof var2) => ReturnType<typeof RAWDecoder.method_477>) &
                        typeof RAWDecoder.method_477
                )(var2);
                const var4 = var3_2[0].getRGBA();
                const var5 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var4, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var3_2[0].getWidth(), var3_2[0].getHeight(), var4, false);
                var5.method_446();
                this.#field_3.method_2000(var5, arg1);
            }
        }
    }
}
