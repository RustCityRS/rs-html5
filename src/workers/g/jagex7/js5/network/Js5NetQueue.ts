import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';
import { Js5NetQueueRequest } from './Js5NetQueueRequest';

// 789 obf: g.bov
export class Js5NetQueue {
    // 789 obf: g.bov._oj
    readonly method_7284: (arg0: ClientSocket, arg1: boolean) => void;

    // 789 obf: g.bov._ou
    readonly method_7285: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 789 obf: g.bov._ow
    readonly method_7286: () => boolean;

    // 789 obf: g.bov._ox
    readonly method_7287: () => boolean;

    // 789 obf: g.bov._oy
    readonly method_7288: () => number;

    // 789 obf: g.bov._oz
    readonly method_7289: () => number;

    // 789 obf: g.bov._pd
    readonly method_7290: () => void;

    // 789 obf: g.bov._pg
    readonly method_7291: () => void;

    // 789 obf: g.bov._ph
    readonly method_7292: () => void;

    // 789 obf: g.bov._pj
    readonly service: () => boolean;

    // 789 obf: g.bov.<init>
    constructor(arg0?: unknown) {
        let method_8058: () => boolean;
        let method_8059: () => boolean;
        let method_8060: () => number;
        let method_8061: () => number;
        let method_8066: (arg0: Js5NetQueueRequest, arg1: number) => void;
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
        let var25: Js5NetQueueRequest | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_8058 = (): boolean => {
            return method_8060() >= var10;
        };
        method_8059 = (): boolean => {
            return method_8061() >= var11;
        };
        method_8060 = (): number => {
            return var15.method_7281() + var16.getSize();
        };
        method_8061 = (): number => {
            return var17.method_7281() + var18.getSize();
        };
        this.method_7284 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_7157(Js5NetMessageType.field_9589);
            var21.method_7160(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_7157(Js5NetMessageType.field_9586);
            } else {
                var21.method_7157(Js5NetMessageType.field_9587);
            }
            var19.write(var21.getData());
            var19.method_7282();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (
                let var1: Js5NetQueueRequest = var16.method_7254() as Js5NetQueueRequest;
                var1 !== undefined;
                var1 = var16.method_7255() as Js5NetQueueRequest
            ) {
                var16.remove();
                var1.method_7265();
                var15.method_7278(var1);
            }
            for (
                let var2: Js5NetQueueRequest = var18.method_7254() as Js5NetQueueRequest;
                var2 !== undefined;
                var2 = var18.method_7255() as Js5NetQueueRequest
            ) {
                var18.remove();
                var2.method_7265();
                var17.method_7278(var2);
            }
        };
        this.method_7285 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_8058()) {
                    return false;
                } else {
                    const var1_2: Js5NetQueueRequest = new (
                        Js5NetQueueRequest as (new (arg0: {
                            field_9574: unknown;
                            field_9575: unknown;
                            field_9577: number;
                            field_9576: {};
                            method_7257: unknown;
                            field_9578: unknown;
                            priority: unknown;
                        }) => Js5NetQueueRequest) &
                            typeof Js5NetQueueRequest
                    )({
                        field_9574: arg0,
                        field_9575: arg1,
                        field_9577: arg2,
                        field_9576: arg3,
                        method_7257: arg4,
                        field_9578: arg5,
                        priority: arg6
                    });
                    var15.method_7278(var1_2);
                    return true;
                }
            } else if (method_8059()) {
                return false;
            } else {
                const var2_2: Js5NetQueueRequest = new (
                    Js5NetQueueRequest as (new (arg0: {
                        field_9574: unknown;
                        field_9575: unknown;
                        field_9577: number;
                        field_9576: boolean;
                        method_7257: unknown;
                        field_9578: unknown;
                        priority: unknown;
                    }) => Js5NetQueueRequest) &
                        typeof Js5NetQueueRequest
                )({
                    field_9574: arg0,
                    field_9575: arg1,
                    field_9577: arg2,
                    field_9576: arg3,
                    method_7257: arg4,
                    field_9578: arg5,
                    priority: arg6
                });
                var17.method_7278(var2_2);
                return true;
            }
        };
        this.method_7286 = method_8058;
        this.method_7287 = method_8059;
        this.method_7288 = method_8060;
        this.method_7289 = method_8061;
        this.method_7290 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_7291 = () => {
            var27 = 0;
        };
        this.method_7292 = () => {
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
                if (method_8060() === 0 && method_8061() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (
                    let var1: Js5NetQueueRequest = var15.method_7279() as Js5NetQueueRequest;
                    var1 != undefined;
                    var1 = var15.method_7279() as Js5NetQueueRequest
                ) {
                    method_8066(var1, Js5NetMessageType.field_9585);
                    var16.method_7253(var1);
                }
                for (
                    let var2: Js5NetQueueRequest = var17.method_7279() as Js5NetQueueRequest;
                    var2 != undefined;
                    var2 = var17.method_7279() as Js5NetQueueRequest
                ) {
                    method_8066(var2, Js5NetMessageType.field_9584);
                    var18.method_7253(var2);
                }
                var19.method_7282();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_7283();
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
                            const var7 = var22.method_7176();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (
                                    let var10: Js5NetQueueRequest = var18.method_7254() as Js5NetQueueRequest;
                                    var10 !== undefined;
                                    var10 = var18.method_7255() as Js5NetQueueRequest
                                ) {
                                    if (var10.method_7258() === var6 && var10.method_7259() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (
                                    let var11: Js5NetQueueRequest = var16.method_7254() as Js5NetQueueRequest;
                                    var11 !== undefined;
                                    var11 = var16.method_7255() as Js5NetQueueRequest
                                ) {
                                    if (var11.method_7258() === var6 && var11.method_7259() === var9) {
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
                        let var12_2 = var25.method_7263();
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
                            var25.method_7264(var15_2 + var16_2 + var25.method_7261());
                            var12_2 = var25.method_7263();
                            (var12_2 as { method_7157: (arg0: number) => void }).method_7157(var14_2);
                            (var12_2 as { method_7161: (arg0: number) => void }).method_7161(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_7261();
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
                            var25.method_7266();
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
        method_8066 = (arg0: Js5NetQueueRequest, arg1: number): void => {
            var21.setPos(0);
            var21.method_7157((arg1 & 15) | ((arg0.method_7262() & 15) << 4));
            var21.method_7157(arg0.method_7258() as number);
            var21.method_7161(arg0.method_7259() as number);
            var19!.write(var21.getData());
        };
    }
}
