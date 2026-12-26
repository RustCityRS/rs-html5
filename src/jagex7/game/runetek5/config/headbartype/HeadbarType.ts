import type { Packet } from '../../../../bytepacking/Packet';
import type { class_67 } from '../../../../unidentified/class_67';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { HeadbarConstants } from './HeadbarConstants';

// 854 obf: bootstrap.bjo
export class HeadbarType {
    readonly #method_7962: (arg0: Packet, arg1: number) => void;
    readonly #method_7964: (arg0: unknown) => void;
    readonly #field_3: class_67;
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

    // 854 obf: bootstrap.bjo.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: unknown;
        // 854 obf: bootstrap._hj
        myList: class_67;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1113 ');
        }
        this.#field_4 = arg0.myID;
        this.#field_3 = arg0.myList;
        this.#field_9 = HeadbarConstants.field_2324;
        this.#method_7962 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                arg0.method_112();
            } else if (arg1 === 2) {
                this.#field_5 = arg0.g1();
            } else if (arg1 === 3) {
                this.#field_6 = arg0.g1();
            } else if (arg1 === 4) {
                this.#field_7 = 0;
            } else if (arg1 === 5) {
                this.#field_9 = arg0.method_112();
            } else if (arg1 === 6) {
                arg0.method_112();
            } else if (arg1 === 7) {
                this.#field_10 = arg0.gSmart2or4null();
            } else if (arg1 === 8) {
                this.#field_11 = arg0.gSmart2or4null();
            } else if (arg1 === 9) {
                this.#field_12 = arg0.gSmart2or4null();
            } else if (arg1 === 10) {
                this.#field_13 = arg0.gSmart2or4null();
            } else if (arg1 === 11) {
                this.#field_7 = arg0.method_112();
            } else if (arg1 === 12) {
                this.#field_14 = arg0.gSmart2or4null();
            } else if (arg1 === 13) {
                this.#field_15 = arg0.gSmart2or4null();
            }
        };
        this.#method_7964 = (arg0: unknown): void => {
            const var1 = this.#field_3.method_2026();
            this.#method_7963(arg0, this.#field_10);
            this.#method_7963(arg0, this.#field_11);
            this.#method_7963(arg0, this.#field_12);
            this.#method_7963(arg0, this.#field_13);
            this.#method_7963(arg0, this.#field_14);
            this.#method_7963(arg0, this.#field_15);
        };
    }

    // 854 obf: bootstrap.bjo._bfe
    getID(): unknown {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bjo._dyo
    method_3757(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bjo._dpn
    method_976(): number {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bjo._dyp
    method_2136(): number {
        return this.#field_7;
    }

    // 854 obf: bootstrap.bjo._dyr
    method_2148(): number {
        return this.#field_8;
    }

    // 854 obf: bootstrap.bjo._dys
    method_2150(): number {
        return this.#field_9;
    }

    // 854 obf: bootstrap.bjo._dyt
    method_2144(): number {
        return this.#field_10;
    }

    // 854 obf: bootstrap.bjo._dyv
    method_2143(): number {
        return this.#field_11;
    }

    // 854 obf: bootstrap.bjo._dyx
    method_2140(): number {
        return this.#field_12;
    }

    // 854 obf: bootstrap.bjo._dyz
    method_2139(): number {
        return this.#field_13;
    }

    // 854 obf: bootstrap.bjo._dza
    method_2142(): number {
        return this.#field_14;
    }

    // 854 obf: bootstrap.bjo._dzc
    method_2141(): number {
        return this.#field_15;
    }

    // 854 obf: bootstrap.bjo.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1_2 = arg0.g1();
            if (var1_2 === undefined) {
                throw new Error('1114 ');
                break;
            }
            if (var1_2 === 0) {
                break;
            }
            this.#method_7962(arg0, var1_2);
        }
    }

    // 854 obf: bootstrap.bjo._dzd
    method_2145(arg0: unknown, arg1: number): unknown {
        if (arg1 < 0) {
            return null;
        }
        let var1: unknown = this.#field_3.method_2438(arg1);
        if (var1 === null) {
            this.#method_7964(arg0);
            var1 = this.#field_3.method_2438(arg1);
        }
        return var1;
    }

    #method_7963(arg0: unknown, arg1: number): void {
        const var1 = this.#field_3.method_2026();
        if (arg1 >= 0 && this.#field_3.method_2438(arg1) === null) {
            const var2 = (var1 as { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown }).getFile(
                Js5Archive.JS5_SPRITES,
                arg1,
                0,
                Js5FetchPriority.field_463
            );
            if (var2 !== null) {
                const var3_2 = (
                    RAWDecoder.method_569 as ((arg0: typeof var2) => ReturnType<typeof RAWDecoder.method_569>) &
                        typeof RAWDecoder.method_569
                )(var2);
                const var4 = var3_2[0].getRGBA();
                const var5 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var4, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var3_2[0].getWidth(), var3_2[0].getHeight(), var4, false);
                var5.method_315();
                this.#field_3.method_2439(var5, arg1);
            }
        }
    }
}
