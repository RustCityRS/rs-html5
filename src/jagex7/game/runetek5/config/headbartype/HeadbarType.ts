import type { Packet } from '../../../../bytepacking/Packet';
import type { class_103 } from '../../../../unidentified/class_103';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { HeadbarConstants } from './HeadbarConstants';

// 822 obf: bootstrap.gh
export class HeadbarType {
    readonly #method_7968: (arg0: Packet, arg1: number) => void;
    readonly #method_7970: (arg0: unknown) => void;
    readonly #field_3: class_103;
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

    // 822 obf: bootstrap.gh.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: unknown;
        // 822 obf: bootstrap._hg
        myList: class_103;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('850 ');
        }
        this.#field_4 = arg0.myID;
        this.#field_3 = arg0.myList;
        this.#field_9 = HeadbarConstants.field_3643;
        this.#method_7968 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                arg0.method_116();
            } else if (arg1 === 2) {
                this.#field_5 = arg0.g1();
            } else if (arg1 === 3) {
                this.#field_6 = arg0.g1();
            } else if (arg1 === 4) {
                this.#field_7 = 0;
            } else if (arg1 === 5) {
                this.#field_9 = arg0.method_116();
            } else if (arg1 === 6) {
                arg0.method_116();
            } else if (arg1 === 7) {
                this.#field_10 = arg0.gSmart2or4null();
            } else if (arg1 === 8) {
                this.#field_11 = arg0.gSmart2or4null();
            } else if (arg1 === 9) {
                this.#field_12 = arg0.gSmart2or4null();
            } else if (arg1 === 10) {
                this.#field_13 = arg0.gSmart2or4null();
            } else if (arg1 === 11) {
                this.#field_7 = arg0.method_116();
            } else if (arg1 === 12) {
                this.#field_14 = arg0.gSmart2or4null();
            } else if (arg1 === 13) {
                this.#field_15 = arg0.gSmart2or4null();
            }
        };
        this.#method_7970 = (arg0: unknown): void => {
            const var1 = this.#field_3.method_1107();
            this.#method_7969(arg0, this.#field_10);
            this.#method_7969(arg0, this.#field_11);
            this.#method_7969(arg0, this.#field_12);
            this.#method_7969(arg0, this.#field_13);
            this.#method_7969(arg0, this.#field_14);
            this.#method_7969(arg0, this.#field_15);
        };
    }

    // 822 obf: bootstrap.gh._bfm
    getID(): unknown {
        return this.#field_4;
    }

    // 822 obf: bootstrap.gh._ebe
    method_1679(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.gh._dro
    method_1058(): number {
        return this.#field_6;
    }

    // 822 obf: bootstrap.gh._ebg
    method_3784(): number {
        return this.#field_7;
    }

    // 822 obf: bootstrap.gh._ebh
    method_3785(): number {
        return this.#field_8;
    }

    // 822 obf: bootstrap.gh._ebi
    method_1694(): number {
        return this.#field_9;
    }

    // 822 obf: bootstrap.gh._ebk
    method_3786(): number {
        return this.#field_10;
    }

    // 822 obf: bootstrap.gh._ebm
    method_3787(): number {
        return this.#field_11;
    }

    // 822 obf: bootstrap.gh._ebo
    method_3788(): number {
        return this.#field_12;
    }

    // 822 obf: bootstrap.gh._ebq
    method_3789(): number {
        return this.#field_13;
    }

    // 822 obf: bootstrap.gh._ebr
    method_3790(): number {
        return this.#field_14;
    }

    // 822 obf: bootstrap.gh._ebt
    method_3791(): number {
        return this.#field_15;
    }

    // 822 obf: bootstrap.gh.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1_2 = arg0.g1();
            if (var1_2 === undefined) {
                throw new Error('851 ');
                break;
            }
            if (var1_2 === 0) {
                break;
            }
            this.#method_7968(arg0, var1_2);
        }
    }

    // 822 obf: bootstrap.gh._ebu
    method_2392(arg0: unknown, arg1: number): unknown {
        if (arg1 < 0) {
            return null;
        }
        let var1: unknown = this.#field_3.method_3728(arg1);
        if (var1 === null) {
            this.#method_7970(arg0);
            var1 = this.#field_3.method_3728(arg1);
        }
        return var1;
    }

    #method_7969(arg0: unknown, arg1: number): void {
        const var1 = this.#field_3.method_1107();
        if (arg1 >= 0 && this.#field_3.method_3728(arg1) === null) {
            const var2 = (var1 as { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }).getFile(
                Js5Archive.JS5_SPRITES,
                arg1,
                0,
                Js5FetchPriority.field_191
            );
            if (var2 !== null) {
                const var3_2 = (
                    RAWDecoder.method_494 as ((arg0: typeof var2) => ReturnType<typeof RAWDecoder.method_494>) &
                        typeof RAWDecoder.method_494
                )(var2);
                const var4 = var3_2[0].getRGBA();
                const var5 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var4, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var3_2[0].getWidth(), var3_2[0].getHeight(), var4, false);
                var5.method_169();
                this.#field_3.method_3729(var5, arg1);
            }
        }
    }
}
