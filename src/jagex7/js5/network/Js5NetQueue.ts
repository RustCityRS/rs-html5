import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { class_79 } from '../../unidentified/class_79';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';

// 822 obf: bootstrap.bov
export class Js5NetQueue {
    // 822 obf: bootstrap.bov._oj
    readonly method_1408: (arg0: ClientSocket, arg1: boolean) => void;

    // 822 obf: bootstrap.bov._ou
    readonly method_1409: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 822 obf: bootstrap.bov._ow
    readonly method_1410: () => boolean;

    // 822 obf: bootstrap.bov._ox
    readonly method_1411: () => boolean;

    // 822 obf: bootstrap.bov._oy
    readonly method_1412: () => number;

    // 822 obf: bootstrap.bov._oz
    readonly method_1413: () => number;

    // 822 obf: bootstrap.bov._pd
    readonly method_1414: () => void;

    // 822 obf: bootstrap.bov._pg
    readonly method_1415: () => void;

    // 822 obf: bootstrap.bov._ph
    readonly method_1416: () => void;

    // 822 obf: bootstrap.bov._pj
    readonly service: () => boolean;

    // 822 obf: bootstrap.bov.<init>
    constructor(arg0?: unknown) {
        let method_7802: () => boolean;
        let method_7803: () => boolean;
        let method_7804: () => number;
        let method_7805: () => number;
        let method_7810: (arg0: class_79, arg1: number) => void;
        const var7 = false;
        const var8 = false;
        const var9 = 3;
        const var10 = 100;
        const var11 = 20;
        const var12 = 512;
        const var13 = 5;
        const var14 = 5;
        const var15 = new ArrayQueue<class_79>(false);
        const var16 = new IndexedList<class_79>();
        const var17 = new ArrayQueue<class_79>(false);
        const var18 = new IndexedList<class_79>();
        let var19: ClientSocket | null = null;
        let var20: number;
        const var21 = new Packet(6);
        const var22 = new Packet(var13);
        const var23 = new Packet(var14);
        let var24 = 0;
        let var25: class_79 | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_7802 = (): boolean => {
            return method_7804() >= var10;
        };
        method_7803 = (): boolean => {
            return method_7805() >= var11;
        };
        method_7804 = (): number => {
            return var15.method_481() + var16.getSize();
        };
        method_7805 = (): number => {
            return var17.method_481() + var18.getSize();
        };
        this.method_1408 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_119(Js5NetMessageType.field_1206);
            var21.method_819(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_119(Js5NetMessageType.field_1203);
            } else {
                var21.method_119(Js5NetMessageType.field_1204);
            }
            var19.write(var21.getData());
            var19.method_1406();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1 = var16.method_474(); var1 !== undefined; var1 = var16.method_475()) {
                var16.remove();
                var1.method_1061();
                var15.method_1400(var1);
            }
            for (let var2 = var18.method_474(); var2 !== undefined; var2 = var18.method_475()) {
                var18.remove();
                var2.method_1061();
                var17.method_1400(var2);
            }
        };
        this.method_1409 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_7802()) {
                    return false;
                } else {
                    const var1_2: class_79 = new (
                        class_79 as (new (arg0: {
                            field_1068: unknown;
                            field_614: unknown;
                            field_1070: number;
                            field_1069: {};
                            _or: unknown;
                            field_1071: unknown;
                            priority: unknown;
                        }) => class_79) &
                            typeof class_79
                    )({
                        field_1068: arg0,
                        field_614: arg1,
                        field_1070: arg2,
                        field_1069: arg3,
                        _or: arg4,
                        field_1071: arg5,
                        priority: arg6
                    });
                    var15.method_1400(var1_2);
                    return true;
                }
            } else if (method_7803()) {
                return false;
            } else {
                const var2_2: class_79 = new (
                    class_79 as (new (arg0: {
                        field_1068: unknown;
                        field_614: unknown;
                        field_1070: number;
                        field_1069: boolean;
                        _or: unknown;
                        field_1071: unknown;
                        priority: unknown;
                    }) => class_79) &
                        typeof class_79
                )({
                    field_1068: arg0,
                    field_614: arg1,
                    field_1070: arg2,
                    field_1069: arg3,
                    _or: arg4,
                    field_1071: arg5,
                    priority: arg6
                });
                var17.method_1400(var2_2);
                return true;
            }
        };
        this.method_1410 = method_7802;
        this.method_1411 = method_7803;
        this.method_1412 = method_7804;
        this.method_1413 = method_7805;
        this.method_1414 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_1415 = () => {
            var27 = 0;
        };
        this.method_1416 = () => {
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
                if (method_7804() === 0 && method_7805() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1 = var15.method_1401(); var1 != undefined; var1 = var15.method_1401()) {
                    method_7810(var1, Js5NetMessageType.field_1202);
                    var16.method_914(var1);
                }
                for (let var2 = var17.method_1401(); var2 != undefined; var2 = var17.method_1401()) {
                    method_7810(var2, Js5NetMessageType.field_1201);
                    var18.method_914(var2);
                }
                var19.method_1406();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_1407();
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
                                for (let var10 = var18.method_474(); var10 !== undefined; var10 = var18.method_475()) {
                                    if (var10.method_1054() === var6 && var10.method_1055() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (let var11 = var16.method_474(); var11 !== undefined; var11 = var16.method_475()) {
                                    if (var11.method_1054() === var6 && var11.method_1055() === var9) {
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
                        let var12_2 = var25.method_1059();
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
                            var25.method_1060(var15_2 + var16_2 + var25.method_1057());
                            var12_2 = var25.method_1059();
                            (var12_2 as { method_119: (arg0: number) => void }).method_119(var14_2);
                            (var12_2 as { method_120: (arg0: number) => void }).method_120(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_1057();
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
                            var25.method_1062();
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
        method_7810 = (arg0: class_79, arg1: number): void => {
            var21.setPos(0);
            var21.method_119((arg1 & 15) | ((arg0.method_1058() & 15) << 4));
            var21.method_119(arg0.method_1054() as number);
            var21.method_120(arg0.method_1055() as number);
            var19!.write(var21.getData());
        };
    }
}
