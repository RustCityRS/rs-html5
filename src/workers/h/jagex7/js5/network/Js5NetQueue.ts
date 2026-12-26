import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_104 } from '../../unidentified/class_104';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 854 obf: h.cbk
export class Js5NetQueue {
    // 854 obf: h.cbk._oq
    readonly method_7418: (arg0: ClientSocket, arg1: boolean) => void;

    // 854 obf: h.cbk._pd
    readonly method_7419: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 854 obf: h.cbk._pf
    readonly method_7420: () => boolean;

    // 854 obf: h.cbk._pg
    readonly method_7421: () => boolean;

    // 854 obf: h.cbk._pi
    readonly method_7422: () => number;

    // 854 obf: h.cbk._pk
    readonly method_7423: () => number;

    // 854 obf: h.cbk._po
    readonly method_7424: () => void;

    // 854 obf: h.cbk._pr
    readonly method_7425: () => void;

    // 854 obf: h.cbk._ps
    readonly method_7426: () => void;

    // 854 obf: h.cbk._pu
    readonly service: () => boolean;

    // 854 obf: h.cbk.<init>
    constructor(arg0?: unknown) {
        let method_8226: () => boolean;
        let method_8227: () => boolean;
        let method_8228: () => number;
        let method_8229: () => number;
        let method_8234: (arg0: class_104, arg1: number) => void;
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
        let var25: class_104 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_8226 = (): boolean => {
            return method_8228() >= var10;
        };
        method_8227 = (): boolean => {
            return method_8229() >= var11;
        };
        method_8228 = (): number => {
            return var15.method_7399() + var16.getSize();
        };
        method_8229 = (): number => {
            return var17.method_7399() + var18.getSize();
        };
        this.method_7418 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_7296(Js5NetMessageType.field_9843);
            var21.method_7299(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_7296(Js5NetMessageType.field_9840);
            } else {
                var21.method_7296(Js5NetMessageType.field_9841);
            }
            var19.write(var21.getData());
            var19.method_7405();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1: class_104 = var16.method_7393() as class_104; var1 !== undefined; var1 = var16.method_7394() as class_104) {
                var16.remove();
                var1.method_7415();
                var15.method_7396(var1);
            }
            for (let var2: class_104 = var18.method_7393() as class_104; var2 !== undefined; var2 = var18.method_7394() as class_104) {
                var18.remove();
                var2.method_7415();
                var17.method_7396(var2);
            }
        };
        this.method_7419 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_8226()) {
                    return false;
                } else {
                    const var1_2: class_104 = new (
                        class_104 as (new (arg0: {
                            field_9832: unknown;
                            field_9833: unknown;
                            field_9835: number;
                            field_9834: {};
                            method_7407: unknown;
                            field_9836: unknown;
                            priority: unknown;
                        }) => class_104) &
                            typeof class_104
                    )({
                        field_9832: arg0,
                        field_9833: arg1,
                        field_9835: arg2,
                        field_9834: arg3,
                        method_7407: arg4,
                        field_9836: arg5,
                        priority: arg6
                    });
                    var15.method_7396(var1_2);
                    return true;
                }
            } else if (method_8227()) {
                return false;
            } else {
                const var2_2: class_104 = new (
                    class_104 as (new (arg0: {
                        field_9832: unknown;
                        field_9833: unknown;
                        field_9835: number;
                        field_9834: boolean;
                        method_7407: unknown;
                        field_9836: unknown;
                        priority: unknown;
                    }) => class_104) &
                        typeof class_104
                )({
                    field_9832: arg0,
                    field_9833: arg1,
                    field_9835: arg2,
                    field_9834: arg3,
                    method_7407: arg4,
                    field_9836: arg5,
                    priority: arg6
                });
                var17.method_7396(var2_2);
                return true;
            }
        };
        this.method_7420 = method_8226;
        this.method_7421 = method_8227;
        this.method_7422 = method_8228;
        this.method_7423 = method_8229;
        this.method_7424 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_7425 = () => {
            var27 = 0;
        };
        this.method_7426 = () => {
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
                if (method_8228() === 0 && method_8229() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1: class_104 = var15.method_7397() as class_104; var1 != undefined; var1 = var15.method_7397() as class_104) {
                    method_8234(var1, Js5NetMessageType.field_9839);
                    var16.method_7392(var1);
                }
                for (let var2: class_104 = var17.method_7397() as class_104; var2 != undefined; var2 = var17.method_7397() as class_104) {
                    method_8234(var2, Js5NetMessageType.field_9838);
                    var18.method_7392(var2);
                }
                var19.method_7405();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_7400();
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
                            const var7 = var22.method_7315();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (
                                    let var10: class_104 = var18.method_7393() as class_104;
                                    var10 !== undefined;
                                    var10 = var18.method_7394() as class_104
                                ) {
                                    if (var10.method_7408() === var6 && var10.method_7409() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (
                                    let var11: class_104 = var16.method_7393() as class_104;
                                    var11 !== undefined;
                                    var11 = var16.method_7394() as class_104
                                ) {
                                    if (var11.method_7408() === var6 && var11.method_7409() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('1003 ' + var6 + '1003 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_7413();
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
                            var25.method_7414(var15_2 + var16_2 + var25.method_7411());
                            var12_2 = var25.method_7413();
                            (var12_2 as { method_7296: (arg0: number) => void }).method_7296(var14_2);
                            (var12_2 as { method_7300: (arg0: number) => void }).method_7300(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_7411();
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
                            var25.method_7416();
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
        method_8234 = (arg0: class_104, arg1: number): void => {
            var21.setPos(0);
            var21.method_7296((arg1 & 15) | ((arg0.method_7412() & 15) << 4));
            var21.method_7296(arg0.method_7408() as number);
            var21.method_7300(arg0.method_7409() as number);
            var19!.write(var21.getData());
        };
    }
}
