import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_44 } from '../../unidentified/class_44';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 855 obf: i.bjc
export class Js5NetQueue {
    // 855 obf: i.bjc._oq
    readonly method_7437: (arg0: ClientSocket, arg1: boolean) => void;

    // 855 obf: i.bjc._ox
    readonly method_7411: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 855 obf: i.bjc._oz
    readonly method_7438: () => boolean;

    // 855 obf: i.bjc._pd
    readonly method_7439: () => boolean;

    // 855 obf: i.bjc._pf
    readonly method_7440: () => number;

    // 855 obf: i.bjc._ph
    readonly method_7441: () => number;

    // 855 obf: i.bjc._pi
    readonly method_7442: () => void;

    // 855 obf: i.bjc._pj
    readonly method_7443: () => void;

    // 855 obf: i.bjc._pl
    readonly method_7444: () => void;

    // 855 obf: i.bjc._pn
    readonly service: () => boolean;

    // 855 obf: i.bjc.<init>
    constructor(arg0?: unknown) {
        let method_8230: () => boolean;
        let method_8231: () => boolean;
        let method_8232: () => number;
        let method_8233: () => number;
        let method_8238: (arg0: class_44, arg1: number) => void;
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
        const var21 = new Packet(6);
        const var22 = new Packet(var13);
        const var23 = new Packet(var14);
        let var24 = 0;
        let var25: class_44 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_8230 = (): boolean => {
            return method_8232() >= var10;
        };
        method_8231 = (): boolean => {
            return method_8233() >= var11;
        };
        method_8232 = (): number => {
            return var15.method_7400() + var16.getSize();
        };
        method_8233 = (): number => {
            return var17.method_7400() + var18.getSize();
        };
        this.method_7437 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_7299(Js5NetMessageType.field_9844);
            var21.method_7302(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_7299(Js5NetMessageType.field_9841);
            } else {
                var21.method_7299(Js5NetMessageType.field_9842);
            }
            var19.write(var21.getData());
            var19.method_7406();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1: class_44 = var16.getFirst() as class_44; var1 !== undefined; var1 = var16.getNext() as class_44) {
                var16.remove();
                var1.method_7434();
                var15.method_7397(var1);
            }
            for (let var2: class_44 = var18.getFirst() as class_44; var2 !== undefined; var2 = var18.getNext() as class_44) {
                var18.remove();
                var2.method_7434();
                var17.method_7397(var2);
            }
        };
        this.method_7411 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_8230()) {
                    return false;
                } else {
                    const var1_2: class_44 = new (
                        class_44 as (new (arg0: {
                            field_9788: unknown;
                            field_9789: unknown;
                            field_9846: number;
                            field_9790: {};
                            method_7408: unknown;
                            field_9791: unknown;
                            priority: unknown;
                        }) => class_44) &
                            typeof class_44
                    )({
                        field_9788: arg0,
                        field_9789: arg1,
                        field_9846: arg2,
                        field_9790: arg3,
                        method_7408: arg4,
                        field_9791: arg5,
                        priority: arg6
                    });
                    var15.method_7397(var1_2);
                    return true;
                }
            } else if (method_8231()) {
                return false;
            } else {
                const var2_2: class_44 = new (
                    class_44 as (new (arg0: {
                        field_9788: unknown;
                        field_9789: unknown;
                        field_9846: number;
                        field_9790: boolean;
                        method_7408: unknown;
                        field_9791: unknown;
                        priority: unknown;
                    }) => class_44) &
                        typeof class_44
                )({
                    field_9788: arg0,
                    field_9789: arg1,
                    field_9846: arg2,
                    field_9790: arg3,
                    method_7408: arg4,
                    field_9791: arg5,
                    priority: arg6
                });
                var17.method_7397(var2_2);
                return true;
            }
        };
        this.method_7438 = method_8230;
        this.method_7439 = method_8231;
        this.method_7440 = method_8232;
        this.method_7441 = method_8233;
        this.method_7442 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_7443 = () => {
            var27 = 0;
        };
        this.method_7444 = () => {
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
                if (method_8232() === 0 && method_8233() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1: class_44 = var15.method_7398() as class_44; var1 != undefined; var1 = var15.method_7398() as class_44) {
                    method_8238(var1, Js5NetMessageType.field_9840);
                    var16.method_7395(var1);
                }
                for (let var2: class_44 = var17.method_7398() as class_44; var2 != undefined; var2 = var17.method_7398() as class_44) {
                    method_8238(var2, Js5NetMessageType.field_9839);
                    var18.method_7395(var2);
                }
                var19.method_7406();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_7401();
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
                            const var7 = var22.method_7318();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (
                                    let var10: class_44 = var18.getFirst() as class_44;
                                    var10 !== undefined;
                                    var10 = var18.getNext() as class_44
                                ) {
                                    if (var10.method_7427() === var6 && var10.method_7428() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (
                                    let var11: class_44 = var16.getFirst() as class_44;
                                    var11 !== undefined;
                                    var11 = var16.getNext() as class_44
                                ) {
                                    if (var11.method_7427() === var6 && var11.method_7428() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('794 ' + var6 + '794 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_7432();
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
                            var25.method_7433(var15_2 + var16_2 + var25.method_7430());
                            var12_2 = var25.method_7432();
                            (var12_2 as { method_7299: (arg0: number) => void }).method_7299(var14_2);
                            (var12_2 as { method_7303: (arg0: number) => void }).method_7303(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_7430();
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
                            var25.method_7435();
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
        method_8238 = (arg0: class_44, arg1: number): void => {
            var21.setPos(0);
            var21.method_7299((arg1 & 15) | ((arg0.method_7431() & 15) << 4));
            var21.method_7299(arg0.method_7427() as number);
            var21.method_7303(arg0.method_7428() as number);
            var19!.write(var21.getData());
        };
    }
}
