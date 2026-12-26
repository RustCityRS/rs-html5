import type { MSITypeList } from './MSITypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';

// 858 obf: bootstrap.hj
export class MSIType {
    // 858 obf: bootstrap.hj._kcp
    readonly getGraphic$0: () => number;

    // 858 obf: bootstrap.hj._khs
    readonly method_2175: () => number;

    // 858 obf: bootstrap.hj._kht
    readonly getResize: () => boolean;

    // 858 obf: bootstrap.hj.decode
    readonly decode: (arg0: Packet) => void;

    // 858 obf: bootstrap.hj._dze
    readonly getSprite: (arg0: unknown, arg1: number, arg2: unknown) => unknown;

    // 858 obf: bootstrap.hj.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: unknown;
        // 858 obf: bootstrap._ha
        myList: MSITypeList;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1208 ');
        }
        let method_6637: (arg0: Packet, arg1: number) => void;
        let var2: MSITypeList;
        {
            const var3: unknown = arg0.myID;
            var2 = arg0.myList;
        }
        let var4: number;
        let var5: number;
        let var6 = false;
        this.getGraphic$0 = (): number => {
            return var4;
        };
        this.method_2175 = (): number => {
            return var5;
        };
        this.getResize = (): boolean => {
            return var6;
        };
        this.decode = (arg0: Packet): void => {
            while (true) {
                const var1_2 = arg0.g1();
                if (var1_2 === undefined) {
                    throw new Error('1209 ');
                    break;
                }
                if (var1_2 === 0) {
                    break;
                }
                method_6637(arg0, var1_2);
            }
        };
        this.getSprite = (arg0: unknown, arg1: number, arg2: unknown) => {
            if (var4 === -1) {
                return undefined;
            }
            let var1 = var2.getCachedSprite(var4);
            if (var1 === null) {
                const var2_2 = var2.getJs5ResourceProvider();
                const var3 = var2_2.getFile(Js5Archive.JS5_SPRITES, var4, 0, Js5FetchPriority.SHARED);
                if (var3 !== null) {
                    const var4_2 = RAWDecoder.loadSpriteGroup(var3 as Packet);
                    (var4_2[0] as { method_393: () => void }).method_393();
                    if (arg2) {
                        var4_2[0].method_290();
                    }
                    for (let var5 = 0; var5 < arg1; var5++) {
                        var4_2[0].method_291();
                    }
                    const var6 = var4_2[0].getRGBA();
                    var1 = new (
                        Texture2D as (new (
                            arg0_2: typeof arg0,
                            arg1: number,
                            arg2: number,
                            arg3: typeof var6,
                            arg4: boolean
                        ) => Texture2D) &
                            typeof Texture2D
                    )(arg0, var4_2[0].getWidth(), var4_2[0].getHeight(), var6, false);
                    (var1 as { uploadState: () => void }).uploadState();
                    var2.cacheSprite(var1, var4);
                }
            }
            return var1;
        };
        method_6637 = (arg0: Packet, arg1: number): void => {
            if (arg1 === 1) {
                var4 = arg0.gSmart2or4null();
            } else if (arg1 === 2) {
                var5 = arg0.g3();
            } else if (arg1 === 3) {
                var6 = true;
            } else if (arg1 === 4) {
                var4 = -1;
            }
        };
    }
}
