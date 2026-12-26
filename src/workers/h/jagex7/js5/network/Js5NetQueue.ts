import type { ClientSocket } from '../../hal/network/ClientSocket';
import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';
import { Js5NetQueueRequest } from './Js5NetQueueRequest';

// 783 obf: h.bov
export class Js5NetQueue {
    // 783 obf: h.bov._oj
    readonly method_7200: (arg0: ClientSocket, arg1: boolean) => void;

    // 783 obf: h.bov._ou
    readonly method_7201: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 783 obf: h.bov._ow
    readonly method_7202: () => boolean;

    // 783 obf: h.bov._ox
    readonly method_7203: () => boolean;

    // 783 obf: h.bov._oy
    readonly method_7204: () => number;

    // 783 obf: h.bov._oz
    readonly method_7205: () => number;

    // 783 obf: h.bov._pd
    readonly method_7206: () => void;

    // 783 obf: h.bov._pg
    readonly method_7207: () => void;

    // 783 obf: h.bov._ph
    readonly method_7208: () => void;

    // 783 obf: h.bov._pj
    readonly service: () => boolean;

    // 783 obf: h.bov.<init>
    constructor(arg0?: unknown) {
        let method_7958: () => boolean;
        let method_7959: () => boolean;
        let method_7960: () => number;
        let method_7961: () => number;
        let method_7966: (arg0: Js5NetQueueRequest, arg1: number) => void;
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
        method_7958 = (): boolean => {
            return method_7960() >= var10;
        };
        method_7959 = (): boolean => {
            return method_7961() >= var11;
        };
        method_7960 = (): number => {
            return var15.method_7197() + var16.getSize();
        };
        method_7961 = (): number => {
            return var17.method_7197() + var18.getSize();
        };
        this.method_7200 = (arg0: ClientSocket, arg1: boolean) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.method_7073(Js5NetMessageType.field_9478);
            var21.method_7076(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.method_7073(Js5NetMessageType.field_9475);
            } else {
                var21.method_7073(Js5NetMessageType.field_9476);
            }
            var19.write(var21.getData());
            var19.method_7198();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (
                let var1: Js5NetQueueRequest = var16.method_7170() as Js5NetQueueRequest;
                var1 !== undefined;
                var1 = var16.method_7171() as Js5NetQueueRequest
            ) {
                var16.remove();
                var1.method_7181();
                var15.method_7194(var1);
            }
            for (
                let var2: Js5NetQueueRequest = var18.method_7170() as Js5NetQueueRequest;
                var2 !== undefined;
                var2 = var18.method_7171() as Js5NetQueueRequest
            ) {
                var18.remove();
                var2.method_7181();
                var17.method_7194(var2);
            }
        };
        this.method_7201 = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_7958()) {
                    return false;
                } else {
                    const var1_2: Js5NetQueueRequest = new (
                        Js5NetQueueRequest as (new (arg0: {
                            field_9463: unknown;
                            field_9464: unknown;
                            field_9466: number;
                            field_9465: {};
                            method_7173: unknown;
                            field_9467: unknown;
                            priority: unknown;
                        }) => Js5NetQueueRequest) &
                            typeof Js5NetQueueRequest
                    )({
                        field_9463: arg0,
                        field_9464: arg1,
                        field_9466: arg2,
                        field_9465: arg3,
                        method_7173: arg4,
                        field_9467: arg5,
                        priority: arg6
                    });
                    var15.method_7194(var1_2);
                    return true;
                }
            } else if (method_7959()) {
                return false;
            } else {
                const var2_2: Js5NetQueueRequest = new (
                    Js5NetQueueRequest as (new (arg0: {
                        field_9463: unknown;
                        field_9464: unknown;
                        field_9466: number;
                        field_9465: boolean;
                        method_7173: unknown;
                        field_9467: unknown;
                        priority: unknown;
                    }) => Js5NetQueueRequest) &
                        typeof Js5NetQueueRequest
                )({
                    field_9463: arg0,
                    field_9464: arg1,
                    field_9466: arg2,
                    field_9465: arg3,
                    method_7173: arg4,
                    field_9467: arg5,
                    priority: arg6
                });
                var17.method_7194(var2_2);
                return true;
            }
        };
        this.method_7202 = method_7958;
        this.method_7203 = method_7959;
        this.method_7204 = method_7960;
        this.method_7205 = method_7961;
        this.method_7206 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_7207 = () => {
            var27 = 0;
        };
        this.method_7208 = () => {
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
                if (method_7960() === 0 && method_7961() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (
                    let var1: Js5NetQueueRequest = var15.method_7195() as Js5NetQueueRequest;
                    var1 != undefined;
                    var1 = var15.method_7195() as Js5NetQueueRequest
                ) {
                    method_7966(var1, Js5NetMessageType.field_9474);
                    var16.method_7169(var1);
                }
                for (
                    let var2: Js5NetQueueRequest = var17.method_7195() as Js5NetQueueRequest;
                    var2 != undefined;
                    var2 = var17.method_7195() as Js5NetQueueRequest
                ) {
                    method_7966(var2, Js5NetMessageType.field_9473);
                    var18.method_7169(var2);
                }
                var19.method_7198();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_7199();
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
                            const var7 = var22.method_7092();
                            const var8 = (var7 & 0x80000000) != 0;
                            const var9 = var7 & 0x7fffffff;
                            if (var8) {
                                for (
                                    let var10: Js5NetQueueRequest = var18.method_7170() as Js5NetQueueRequest;
                                    var10 !== undefined;
                                    var10 = var18.method_7171() as Js5NetQueueRequest
                                ) {
                                    if (var10.method_7174() === var6 && var10.method_7175() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (
                                    let var11: Js5NetQueueRequest = var16.method_7170() as Js5NetQueueRequest;
                                    var11 !== undefined;
                                    var11 = var16.method_7171() as Js5NetQueueRequest
                                ) {
                                    if (var11.method_7174() === var6 && var11.method_7175() === var9) {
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
                        let var12_2 = var25.method_7179();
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
                            var25.method_7180(var15_2 + var16_2 + var25.method_7177());
                            var12_2 = var25.method_7179();
                            (var12_2 as { method_7073: (arg0: number) => void }).method_7073(var14_2);
                            (var12_2 as { method_7077: (arg0: number) => void }).method_7077(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_7177();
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
                            var25.method_7182();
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
        method_7966 = (arg0: Js5NetQueueRequest, arg1: number): void => {
            var21.setPos(0);
            var21.method_7073((arg1 & 15) | ((arg0.method_7178() & 15) << 4));
            var21.method_7073(arg0.method_7174() as number);
            var21.method_7077(arg0.method_7175() as number);
            var19!.write(var21.getData());
        };
    }
}
