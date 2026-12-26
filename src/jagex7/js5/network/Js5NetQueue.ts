import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_44 } from '../../unidentified/class_44';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 855 obf: bootstrap.bjc
export class Js5NetQueue {
    // 855 obf: bootstrap.bjc._oq
    readonly method_1562: (arg0: ClientSocket, arg1: boolean) => void;

    // 855 obf: bootstrap.bjc._ox
    readonly method_1531: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 855 obf: bootstrap.bjc._oz
    readonly method_1563: () => boolean;

    // 855 obf: bootstrap.bjc._pd
    readonly method_1564: () => boolean;

    // 855 obf: bootstrap.bjc._pf
    readonly method_1565: () => number;

    // 855 obf: bootstrap.bjc._ph
    readonly method_1566: () => number;

    // 855 obf: bootstrap.bjc._pi
    readonly method_1567: () => void;

    // 855 obf: bootstrap.bjc._pj
    readonly method_1568: () => void;

    // 855 obf: bootstrap.bjc._pl
    readonly method_1569: () => void;

    // 855 obf: bootstrap.bjc._pn
    service: () => boolean;

    // 855 obf: bootstrap.bjc.<init>
    constructor(arg0?: unknown) {
        let method_7737: () => boolean;
        let method_7738: () => boolean;
        let method_7739: () => number;
        let method_7740: () => number;
        let method_7745: (arg0: class_44, arg1: number) => void;
        const var7 = false;
        const var8 = false;
        const var9 = 3;
        const var10 = 100;
        const var11 = 20;
        const var12 = 512;
        const var13 = 5;
        const var14 = 5;
        const var15 = new ArrayQueue<class_44>(false);
        const var16 = new IndexedList<class_44>();
        const var17 = new ArrayQueue<class_44>(false);
        const var18 = new IndexedList<class_44>();
        let var19: ClientSocket | null = null;
        let var20: number;
        const var21 = Packet(6);
        const var22 = Packet(var13);
        const var23 = Packet(var14);
        let var24 = 0;
        let var25: class_44 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_7737 = (): boolean => {
            return method_7739() >= var10;
        };
        method_7738 = (): boolean => {
            return method_7740() >= var11;
        };
        method_7739 = (): number => {
            return var15.method_449() + var16.getSize();
        };
        method_7740 = (): number => {
            return var17.method_449() + var18.getSize();
        };
        this.method_1562 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_179(Js5NetMessageType.field_1779);
            var21.method_636(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_179(Js5NetMessageType.field_1776);
            } else {
                var21.method_179(Js5NetMessageType.field_1777);
            }
            var19.write(var21.getData());
            var19.method_1510();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1 = var16.getFirst(); var1 !== undefined; var1 = var16.getNext()) {
                var16.remove();
                var1.method_1559();
                var15.method_1502(var1);
            }
            for (let var2 = var18.getFirst(); var2 !== undefined; var2 = var18.getNext()) {
                var18.remove();
                var2.method_1559();
                var17.method_1502(var2);
            }
        };
        this.method_1531 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_7737()) {
                    return false;
                } else {
                    const var1_2: class_44 = new (
                        class_44 as (new (arg0: {
                            _or: unknown;
                            field_330: unknown;
                            field_1781: number;
                            field_1724: {};
                            method_1528: unknown;
                            field_1725: unknown;
                            priority: unknown;
                        }) => class_44) &
                            typeof class_44
                    )({
                        _or: arg0,
                        field_330: arg1,
                        field_1781: arg2,
                        field_1724: arg3,
                        method_1528: arg4,
                        field_1725: arg5,
                        priority: arg6
                    });
                    var15.method_1502(var1_2);
                    return true;
                }
            } else if (method_7738()) {
                return false;
            } else {
                const var2_2: class_44 = new (
                    class_44 as (new (arg0: {
                        _or: unknown;
                        field_330: unknown;
                        field_1781: number;
                        field_1724: boolean;
                        method_1528: unknown;
                        field_1725: unknown;
                        priority: unknown;
                    }) => class_44) &
                        typeof class_44
                )({
                    _or: arg0,
                    field_330: arg1,
                    field_1781: arg2,
                    field_1724: arg3,
                    method_1528: arg4,
                    field_1725: arg5,
                    priority: arg6
                });
                var17.method_1502(var2_2);
                return true;
            }
        };
        this.method_1563 = method_7737;
        this.method_1564 = method_7738;
        this.method_1565 = method_7739;
        this.method_1566 = method_7740;
        this.method_1567 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_1568 = () => {
            var27 = 0;
        };
        this.method_1569 = () => {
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
                if (method_7739() === 0 && method_7740() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1 = var15.method_1503(); var1 != undefined; var1 = var15.method_1503()) {
                    method_7745(var1, Js5NetMessageType.field_1775);
                    var16.method_872(var1);
                }
                for (let var2 = var17.method_1503(); var2 != undefined; var2 = var17.method_1503()) {
                    method_7745(var2, Js5NetMessageType.field_1774);
                    var18.method_872(var2);
                }
                var19.method_1510();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_1505();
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
                            const var7 = var22.g4();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (let var10 = var18.getFirst(); var10 !== undefined; var10 = var18.getNext()) {
                                    if (var10.method_1553() === var6 && var10.method_1554() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (let var11 = var16.getFirst(); var11 !== undefined; var11 = var16.getNext()) {
                                    if (var11.method_1553() === var6 && var11.method_1554() === var9) {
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
                        let var12_2 = var25.method_1557();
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
                            var25.method_1558(var15_2 + var16_2 + var25.method_1556());
                            var12_2 = var25.method_1557();
                            (var12_2 as { method_179: (arg0: number) => void }).method_179(var14_2);
                            (var12_2 as { method_188: (arg0: number) => void }).method_188(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_1556();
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
                            var25.method_1560();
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
        method_7745 = (arg0: class_44, arg1: number): void => {
            var21.setPos(0);
            var21.method_179((arg1 & 15) | ((arg0.method_235() & 15) << 4));
            var21.method_179(arg0.method_1553() as number);
            var21.method_188(arg0.method_1554() as number);
            var19!.write(var21.getData());
        };
    }
}
