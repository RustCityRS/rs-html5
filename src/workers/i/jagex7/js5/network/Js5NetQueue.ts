import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_79 } from '../../unidentified/class_79';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 822 obf: i.bov
export class Js5NetQueue {
    // 822 obf: i.bov._oj
    readonly method_7439: (arg0: ClientSocket, arg1: boolean) => void;

    // 822 obf: i.bov._ou
    readonly method_7440: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 822 obf: i.bov._ow
    readonly method_7441: () => boolean;

    // 822 obf: i.bov._ox
    readonly method_7442: () => boolean;

    // 822 obf: i.bov._oy
    readonly method_7443: () => number;

    // 822 obf: i.bov._oz
    readonly method_7444: () => number;

    // 822 obf: i.bov._pd
    readonly method_7445: () => void;

    // 822 obf: i.bov._pg
    readonly method_7446: () => void;

    // 822 obf: i.bov._ph
    readonly method_7447: () => void;

    // 822 obf: i.bov._pj
    readonly service: () => boolean;

    // 822 obf: i.bov.<init>
    constructor(arg0?: unknown) {
        let method_8235: () => boolean;
        let method_8236: () => boolean;
        let method_8237: () => number;
        let method_8238: () => number;
        let method_8243: (arg0: class_79, arg1: number) => void;
        const var7 = false;
        const var8 = false;
        const var9 = 3;
        const var10 = 100;
        const var11 = 20;
        const var12 = 512;
        const var13 = 5;
        const var14 = 5;
        const var15 = new ArrayQueue(false);
        const var16 = new IndexedList();
        const var17 = new ArrayQueue(false);
        const var18 = new IndexedList();
        let var19: ClientSocket | null = null;
        let var20: number;
        const var21 = Packet(6);
        const var22 = Packet(var13);
        const var23 = Packet(var14);
        let var24 = 0;
        let var25: class_79 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_8235 = (): boolean => {
            return method_8237() >= var10;
        };
        method_8236 = (): boolean => {
            return method_8238() >= var11;
        };
        method_8237 = (): number => {
            return var15.method_7436() + var16.getSize();
        };
        method_8238 = (): number => {
            return var17.method_7436() + var18.getSize();
        };
        this.method_7439 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_7312(Js5NetMessageType.field_9818);
            var21.method_7315(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_7312(Js5NetMessageType.field_9815);
            } else {
                var21.method_7312(Js5NetMessageType.field_9816);
            }
            var19.write(var21.getData());
            var19.method_7437();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1: class_79 = var16.method_7409() as class_79; var1 !== undefined; var1 = var16.method_7410() as class_79) {
                var16.remove();
                var1.method_7420();
                var15.method_7433(var1);
            }
            for (let var2: class_79 = var18.method_7409() as class_79; var2 !== undefined; var2 = var18.method_7410() as class_79) {
                var18.remove();
                var2.method_7420();
                var17.method_7433(var2);
            }
        };
        this.method_7440 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_8235()) {
                    return false;
                } else {
                    const var1_2: class_79 = new (
                        class_79 as (new (arg0: {
                            field_9803: unknown;
                            field_9804: unknown;
                            field_9806: number;
                            field_9805: {};
                            method_7412: unknown;
                            field_9807: unknown;
                            priority: unknown;
                        }) => class_79) &
                            typeof class_79
                    )({
                        field_9803: arg0,
                        field_9804: arg1,
                        field_9806: arg2,
                        field_9805: arg3,
                        method_7412: arg4,
                        field_9807: arg5,
                        priority: arg6
                    });
                    var15.method_7433(var1_2);
                    return true;
                }
            } else if (method_8236()) {
                return false;
            } else {
                const var2_2: class_79 = new (
                    class_79 as (new (arg0: {
                        field_9803: unknown;
                        field_9804: unknown;
                        field_9806: number;
                        field_9805: boolean;
                        method_7412: unknown;
                        field_9807: unknown;
                        priority: unknown;
                    }) => class_79) &
                        typeof class_79
                )({
                    field_9803: arg0,
                    field_9804: arg1,
                    field_9806: arg2,
                    field_9805: arg3,
                    method_7412: arg4,
                    field_9807: arg5,
                    priority: arg6
                });
                var17.method_7433(var2_2);
                return true;
            }
        };
        this.method_7441 = method_8235;
        this.method_7442 = method_8236;
        this.method_7443 = method_8237;
        this.method_7444 = method_8238;
        this.method_7445 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_7446 = () => {
            var27 = 0;
        };
        this.method_7447 = () => {
            var19 = null;
        };
        this.service = () => {
            if (var20 < Date.now() - 3e4) {
                if (var19 !== null) {
                    var19.close();
                }
                var19 = null;
            }
            if (var19 === null) {
                if (method_8237() === 0 && method_8238() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1: class_79 = var15.method_7434() as class_79; var1 != undefined; var1 = var15.method_7434() as class_79) {
                    method_8243(var1, Js5NetMessageType.field_9814);
                    var16.method_7408(var1);
                }
                for (let var2: class_79 = var17.method_7434() as class_79; var2 != undefined; var2 = var17.method_7434() as class_79) {
                    method_8243(var2, Js5NetMessageType.field_9813);
                    var18.method_7408(var2);
                }
                var19.method_7437();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_7438();
                        if (var4_2 <= 0) {
                            break;
                        }
                        var20 = Date.now();
                        if (var25 === undefined) {
                            let var5_2 = var13 - var22.getPos();
                            if (var5_2 > var4_2) {
                                var5_2 = var4_2;
                            }
                            var19.read(var22, var5_2);
                            if (var22.getPos() < var13) {
                                continue;
                            }
                            var22.setPos(0);
                            const var6 = var22.g1();
                            const var7 = var22.method_7331();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (
                                    let var10: class_79 = var18.method_7409() as class_79;
                                    var10 !== undefined;
                                    var10 = var18.method_7410() as class_79
                                ) {
                                    if (var10.method_7413() === var6 && var10.method_7414() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (
                                    let var11: class_79 = var16.method_7409() as class_79;
                                    var11 !== undefined;
                                    var11 = var16.method_7410() as class_79
                                ) {
                                    if (var11.method_7413() === var6 && var11.method_7414() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('746 ' + var6 + '746 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_7418();
                        if (var12_2 === null) {
                            let var13_2 = var14 - var23.getPos();
                            if (var13_2 > var4_2) {
                                var13_2 = var4_2;
                            }
                            var19.read(var23, var13_2);
                            if (var23.getPos() < var14) {
                                continue;
                            }
                            var23.setPos(0);
                            const var14_2 = var23.g1();
                            const var15_2 = var23.g4s();
                            let var16_2 = 5;
                            if (var14_2 != Js5Compression.COMPRESSION_NONE) {
                                var16_2 = 9;
                            }
                            var25.method_7419(var15_2 + var16_2 + var25.method_7416());
                            var12_2 = var25.method_7418();
                            (var12_2 as { method_7312: (arg0: number) => void }).method_7312(var14_2);
                            (var12_2 as { method_7316: (arg0: number) => void }).method_7316(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_7416();
                        let var18_2 = var12 - var24;
                        if (var18_2 > var17_2 - var12_2.getPos()) {
                            var18_2 = var17_2 - var12_2.getPos();
                        }
                        if (var18_2 > var4_2) {
                            var18_2 = var4_2;
                        }
                        var19.read(var12_2, var18_2);
                        var24 += var18_2;
                        if (var12_2.getPos() == var17_2) {
                            var26!.remove();
                            var25.method_7421();
                            var25 = undefined;
                            var26 = undefined;
                        } else if (var24 === var12) {
                            var24 = 0;
                            var25 = undefined;
                            var26 = undefined;
                        }

                        continue;
                    }
                    return true;
                } catch ($ex) {
                    if (var19 !== null) {
                        var19.close();
                    }
                    var19 = null;
                    var25 = undefined;
                    var26 = undefined;
                    var22.setPos(0);
                    var23.setPos(0);
                    return true;
                }
            }
        };
        method_8243 = (arg0: class_79, arg1: number): void => {
            var21.setPos(0);
            var21.method_7312((arg1 & 15) | ((arg0.method_7417() & 15) << 4));
            var21.method_7312(arg0.method_7413() as number);
            var21.method_7316(arg0.method_7414() as number);
            var19!.write(var21.getData());
        };
    }
}
