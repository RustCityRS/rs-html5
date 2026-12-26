import type { Packet } from '../../../../bytepacking/Packet';
import type { HeadbarTypeList } from './HeadbarTypeList';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { HeadbarConstants } from './HeadbarConstants';

// 858 obf: bootstrap.cbs
export class HeadbarType {
    readonly #method_6683: (arg0: Packet, arg1: number) => void;
    readonly #method_6685: (arg0: unknown) => void;
    readonly #field_3: HeadbarTypeList;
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

    // 858 obf: bootstrap.cbs.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: unknown;
        // 858 obf: bootstrap._ha
        myList: HeadbarTypeList;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('977 ');
        }
        this.#field_4 = arg0.myID;
        this.#field_3 = arg0.myList;
        this.#field_9 = HeadbarConstants.DEFAULT_STICKTIME;
        this.#method_6683 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                arg0.g2();
            } else if (arg1 === 2) {
                this.#field_5 = arg0.g1();
            } else if (arg1 === 3) {
                this.#field_6 = arg0.g1();
            } else if (arg1 === 4) {
                this.#field_7 = 0;
            } else if (arg1 === 5) {
                this.#field_9 = arg0.g2();
            } else if (arg1 === 6) {
                arg0.g2();
            } else if (arg1 === 7) {
                this.#field_10 = arg0.gSmart2or4null();
            } else if (arg1 === 8) {
                this.#field_11 = arg0.gSmart2or4null();
            } else if (arg1 === 9) {
                this.#field_12 = arg0.gSmart2or4null();
            } else if (arg1 === 10) {
                this.#field_13 = arg0.gSmart2or4null();
            } else if (arg1 === 11) {
                this.#field_7 = arg0.g2();
            } else if (arg1 === 12) {
                this.#field_14 = arg0.gSmart2or4null();
            } else if (arg1 === 13) {
                this.#field_15 = arg0.gSmart2or4null();
            }
        };
        this.#method_6685 = (arg0: unknown): void => {
            const var1 = this.#field_3.getJs5ResourceProvider();
            this.#method_6684(arg0, this.#field_10);
            this.#method_6684(arg0, this.#field_11);
            this.#method_6684(arg0, this.#field_12);
            this.#method_6684(arg0, this.#field_13);
            this.#method_6684(arg0, this.#field_14);
            this.#method_6684(arg0, this.#field_15);
        };
    }

    // 858 obf: bootstrap.cbs._bfv
    getID(): unknown {
        return this.#field_4;
    }

    // 858 obf: bootstrap.cbs._dym
    getShowPriority(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.cbs._dpn
    getPriority(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.cbs._dyn
    getFadeOut(): number {
        return this.#field_7;
    }

    // 858 obf: bootstrap.cbs._dyp
    getStepSize(): number {
        return this.#field_8;
    }

    // 858 obf: bootstrap.cbs._dyr
    getStickTime$1(): number {
        return this.#field_9;
    }

    // 858 obf: bootstrap.cbs._dys
    getFullGraphicID(): number {
        return this.#field_10;
    }

    // 858 obf: bootstrap.cbs._dyu
    getEmptyGraphicID(): number {
        return this.#field_11;
    }

    // 858 obf: bootstrap.cbs._dyw
    getPlayerGroupMemberFullGraphicID(): number {
        return this.#field_12;
    }

    // 858 obf: bootstrap.cbs._dyy
    getPlayerGroupMemberEmptyGraphicID(): number {
        return this.#field_13;
    }

    // 858 obf: bootstrap.cbs._dza
    getPlayerGroupTeamMemberFullGraphicID(): number {
        return this.#field_14;
    }

    // 858 obf: bootstrap.cbs._dzc
    getPlayerGroupTeamMemberEmptyGraphicID(): number {
        return this.#field_15;
    }

    // 858 obf: bootstrap.cbs.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1_2 = arg0.g1();
            if (var1_2 === undefined) {
                throw new Error('978 ');
                break;
            }
            if (var1_2 === 0) {
                break;
            }
            this.#method_6683(arg0, var1_2);
        }
    }

    // 858 obf: bootstrap.cbs._dze
    getSprite(arg0: unknown, arg1: number): unknown {
        if (arg1 < 0) {
            return null;
        }
        let var1: unknown = this.#field_3.getCachedSprite(arg1);
        if (var1 === null) {
            this.#method_6685(arg0);
            var1 = this.#field_3.getCachedSprite(arg1);
        }
        return var1;
    }

    #method_6684(arg0: unknown, arg1: number): void {
        const var1 = this.#field_3.getJs5ResourceProvider();
        if (arg1 >= 0 && this.#field_3.getCachedSprite(arg1) === null) {
            const var2 = var1.getFile(Js5Archive.JS5_SPRITES, arg1, 0, Js5FetchPriority.SHARED);
            if (var2 !== null) {
                const var3_2 = (
                    RAWDecoder.loadSpriteGroup as ((arg0: typeof var2) => ReturnType<typeof RAWDecoder.loadSpriteGroup>) &
                        typeof RAWDecoder.loadSpriteGroup
                )(var2);
                const var4 = var3_2[0].getRGBA();
                const var5 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var4, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var3_2[0].getWidth(), var3_2[0].getHeight(), var4, false);
                var5.uploadState();
                this.#field_3.cacheSprite(var5, arg1);
            }
        }
    }
}
