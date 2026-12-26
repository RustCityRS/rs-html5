import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_18 } from '../../unidentified/class_18';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 831 obf: h.bvt
export class Js5NetQueue {
    // 831 obf: h.bvt._ot
    readonly method_7413: (arg0: ClientSocket, arg1: boolean) => void;

    // 831 obf: h.bvt._ph
    readonly method_7389: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 831 obf: h.bvt._pj
    readonly method_7414: () => boolean;

    // 831 obf: h.bvt._pl
    readonly method_7415: () => boolean;

    // 831 obf: h.bvt._pn
    readonly method_7416: () => number;

    // 831 obf: h.bvt._pr
    readonly method_7417: () => number;

    // 831 obf: h.bvt._ps
    readonly method_7418: () => void;

    // 831 obf: h.bvt._pu
    readonly method_7419: () => void;

    // 831 obf: h.bvt._pv
    readonly method_7420: () => void;

    // 831 obf: h.bvt._pz
    readonly service: () => boolean;

    // 831 obf: h.bvt.<init>
    constructor(arg0?: unknown) {
        let method_8215: () => boolean;
        let method_8216: () => boolean;
        let method_8217: () => number;
        let method_8218: () => number;
        let method_8223: (arg0: class_18, arg1: number) => void;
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
        let var25: class_18 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_8215 = (): boolean => {
            return method_8217() >= var10;
        };
        method_8216 = (): boolean => {
            return method_8218() >= var11;
        };
        method_8217 = (): number => {
            return var15.method_7397() + var16.getSize();
        };
        method_8218 = (): number => {
            return var17.method_7397() + var18.getSize();
        };
        this.method_7413 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_7288(Js5NetMessageType.field_9860);
            var21.method_7291(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_7288(Js5NetMessageType.field_9857);
            } else {
                var21.method_7288(Js5NetMessageType.field_9858);
            }
            var19.write(var21.getData());
            var19.method_7401();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1: class_18 = var16.getFirst() as class_18; var1 !== undefined; var1 = var16.getNext() as class_18) {
                var16.remove();
                var1.method_7410();
                var15.method_7394(var1);
            }
            for (let var2: class_18 = var18.getFirst() as class_18; var2 !== undefined; var2 = var18.getNext() as class_18) {
                var18.remove();
                var2.method_7410();
                var17.method_7394(var2);
            }
        };
        this.method_7389 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_8215()) {
                    return false;
                } else {
                    const var1_2: class_18 = new (
                        class_18 as (new (arg0: {
                            field_9850: unknown;
                            field_9851: unknown;
                            field_9908: number;
                            field_9852: {};
                            method_7386: unknown;
                            field_9853: unknown;
                            priority: unknown;
                        }) => class_18) &
                            typeof class_18
                    )({
                        field_9850: arg0,
                        field_9851: arg1,
                        field_9908: arg2,
                        field_9852: arg3,
                        method_7386: arg4,
                        field_9853: arg5,
                        priority: arg6
                    });
                    var15.method_7394(var1_2);
                    return true;
                }
            } else if (method_8216()) {
                return false;
            } else {
                const var2_2: class_18 = new (
                    class_18 as (new (arg0: {
                        field_9850: unknown;
                        field_9851: unknown;
                        field_9908: number;
                        field_9852: boolean;
                        method_7386: unknown;
                        field_9853: unknown;
                        priority: unknown;
                    }) => class_18) &
                        typeof class_18
                )({
                    field_9850: arg0,
                    field_9851: arg1,
                    field_9908: arg2,
                    field_9852: arg3,
                    method_7386: arg4,
                    field_9853: arg5,
                    priority: arg6
                });
                var17.method_7394(var2_2);
                return true;
            }
        };
        this.method_7414 = method_8215;
        this.method_7415 = method_8216;
        this.method_7416 = method_8217;
        this.method_7417 = method_8218;
        this.method_7418 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_7419 = () => {
            var27 = 0;
        };
        this.method_7420 = () => {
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
                if (method_8217() === 0 && method_8218() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1: class_18 = var15.method_7395() as class_18; var1 != undefined; var1 = var15.method_7395() as class_18) {
                    method_8223(var1, Js5NetMessageType.field_9856);
                    var16.method_7384(var1);
                }
                for (let var2: class_18 = var17.method_7395() as class_18; var2 != undefined; var2 = var17.method_7395() as class_18) {
                    method_8223(var2, Js5NetMessageType.field_9855);
                    var18.method_7384(var2);
                }
                var19.method_7401();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_7392();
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
                            const var7 = var22.method_7307();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (
                                    let var10: class_18 = var18.getFirst() as class_18;
                                    var10 !== undefined;
                                    var10 = var18.getNext() as class_18
                                ) {
                                    if (var10.method_7403() === var6 && var10.method_7404() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (
                                    let var11: class_18 = var16.getFirst() as class_18;
                                    var11 !== undefined;
                                    var11 = var16.getNext() as class_18
                                ) {
                                    if (var11.method_7403() === var6 && var11.method_7404() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('8 ' + var6 + '8 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_7408();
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
                            var25.method_7409(var15_2 + var16_2 + var25.method_7406());
                            var12_2 = var25.method_7408();
                            (var12_2 as { method_7288: (arg0: number) => void }).method_7288(var14_2);
                            (var12_2 as { method_7292: (arg0: number) => void }).method_7292(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_7406();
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
                            var25.method_7411();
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
        method_8223 = (arg0: class_18, arg1: number): void => {
            var21.setPos(0);
            var21.method_7288((arg1 & 15) | ((arg0.method_7407() & 15) << 4));
            var21.method_7288(arg0.method_7403() as number);
            var21.method_7292(arg0.method_7404() as number);
            var19!.write(var21.getData());
        };
    }
}
