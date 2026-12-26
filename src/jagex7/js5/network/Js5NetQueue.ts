import { Packet } from '../../bytepacking/Packet';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { IndexedList } from '../../datastructure/IndexedList';
import { Js5Compression } from '../Js5Compression';
import { Js5NetMessageType } from './Js5NetMessageType';
import { Js5NetQueueRequest } from './Js5NetQueueRequest';

// 858 obf: bootstrap.bfl
export class Js5NetQueue {
    // 858 obf: bootstrap.bfl._oi
    readonly method_1018: (
        arg0: {
            // 858 obf: bootstrap.write
            write: (arg0: ArrayBuffer | undefined) => void;

            // 858 obf: bootstrap._uey
            method_1016: () => void;

            // 858 obf: bootstrap.close
            close: () => void;

            // 858 obf: bootstrap._bfc
            method_1017: () => number;

            // 858 obf: bootstrap.read
            read: (arg0: Packet, arg1: number) => void;
        },
        arg1: boolean
    ) => void;

    // 858 obf: bootstrap.bfl._ot
    readonly requestGroup: (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: boolean,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown
    ) => boolean;

    // 858 obf: bootstrap.bfl._ov
    readonly isUrgentQueueFull: () => boolean;

    // 858 obf: bootstrap.bfl._ow
    readonly isPrefetchQueueFull: () => boolean;

    // 858 obf: bootstrap.bfl._ox
    readonly getUrgentSize: () => number;

    // 858 obf: bootstrap.bfl._oz
    readonly getPrefetchSize: () => number;

    // 858 obf: bootstrap.bfl._pf
    readonly method_1019: () => void;

    // 858 obf: bootstrap.bfl._ph
    readonly method_1020: () => void;

    // 858 obf: bootstrap.bfl._pi
    readonly method_1021: () => void;

    // 858 obf: bootstrap.bfl._pk
    service: () => boolean;

    // 858 obf: bootstrap.bfl.<init>
    constructor(arg0?: unknown) {
        let method_6483: () => boolean;
        let method_6484: () => boolean;
        let method_6485: () => number;
        let method_6486: () => number;
        let method_6491: (
            arg0: {
                // 858 obf: bootstrap._dpn
                getPriority: () => number;

                // 858 obf: bootstrap._ejk
                getArchiveId: () => number;

                // 858 obf: bootstrap._ejl
                getGroupId: () => number;
            },
            arg1: number
        ) => void;
        const var7 = false;
        const var8 = false;
        const var9 = 3;
        const var10 = 100;
        const var11 = 20;
        const var12 = 512;
        const var13 = 5;
        const var14 = 5;
        const var15 = new ArrayQueue<Js5NetQueueRequest>(false);
        const var16 = new IndexedList<Js5NetQueueRequest>();
        const var17 = new ArrayQueue<Js5NetQueueRequest>(false);
        const var18 = new IndexedList<Js5NetQueueRequest>();
        let var19: {
            // 858 obf: bootstrap.write
            write: (arg0: ArrayBuffer | undefined) => void;

            // 858 obf: bootstrap._uey
            method_1016: () => void;

            // 858 obf: bootstrap.close
            close: () => void;

            // 858 obf: bootstrap._bfc
            method_1017: () => number;

            // 858 obf: bootstrap.read
            read: (arg0: Packet, arg1: number) => void;
        } | null = null;
        let var20: number;
        const var21 = new Packet(6);
        const var22 = new Packet(var13);
        const var23 = new Packet(var14);
        let var24 = 0;
        let var25: Js5NetQueueRequest | undefined = undefined;
        let var26: IndexedList | undefined = undefined;
        let var27 = 0;
        method_6483 = (): boolean => {
            return method_6485() >= var10;
        };
        method_6484 = (): boolean => {
            return method_6486() >= var11;
        };
        method_6485 = (): number => {
            return var15.getLength() + var16.getSize();
        };
        method_6486 = (): number => {
            return var17.getLength() + var18.getSize();
        };
        this.method_1018 = (
            arg0: {
                // 858 obf: bootstrap.write
                write: (arg0: ArrayBuffer | undefined) => void;

                // 858 obf: bootstrap._uey
                method_1016: () => void;

                // 858 obf: bootstrap.close
                close: () => void;

                // 858 obf: bootstrap._bfc
                method_1017: () => number;

                // 858 obf: bootstrap.read
                read: (arg0: Packet, arg1: number) => void;
            },
            arg1: boolean
        ) => {
            var19 = arg0;
            var20 = Date.now();
            var21.setPos(0);
            var21.p1(Js5NetMessageType.INIT);
            var21.p3(var9);
            var19.write(var21.getData());
            var21.setPos(0);
            if (arg1) {
                var21.p1(Js5NetMessageType.INIT_LOGGED_IN);
            } else {
                var21.p1(Js5NetMessageType.INIT_LOGGED_OUT);
            }
            var19.write(var21.getData());
            var19.method_1016();
            var22.setPos(0);
            var25 = undefined;
            var26 = undefined;

            for (let var1 = var16.getFirst(); var1 !== undefined; var1 = var16.getNext()) {
                var16.remove();
                var1.method_833();
                var15.method_975(var1);
            }
            for (let var2 = var18.getFirst(); var2 !== undefined; var2 = var18.getNext()) {
                var18.remove();
                var2.method_833();
                var17.method_975(var2);
            }
        };
        this.requestGroup = (arg0: unknown, arg1: unknown, arg2: number, arg3: boolean, arg4: unknown, arg5: unknown, arg6: unknown) => {
            if (arg3) {
                if (method_6483()) {
                    return false;
                } else {
                    const var1_2: Js5NetQueueRequest = new (
                        Js5NetQueueRequest as (new (arg0: {
                            archiveId: unknown;
                            groupId: unknown;
                            field_857: number;
                            isUrgent: {};
                            method_828: unknown;
                            _or: unknown;
                            priority: unknown;
                        }) => Js5NetQueueRequest) &
                            typeof Js5NetQueueRequest
                    )({
                        archiveId: arg0,
                        groupId: arg1,
                        field_857: arg2,
                        isUrgent: arg3,
                        method_828: arg4,
                        _or: arg5,
                        priority: arg6
                    });
                    var15.method_975(var1_2);
                    return true;
                }
            } else if (method_6484()) {
                return false;
            } else {
                const var2_2: Js5NetQueueRequest = new (
                    Js5NetQueueRequest as (new (arg0: {
                        archiveId: unknown;
                        groupId: unknown;
                        field_857: number;
                        isUrgent: boolean;
                        method_828: unknown;
                        _or: unknown;
                        priority: unknown;
                    }) => Js5NetQueueRequest) &
                        typeof Js5NetQueueRequest
                )({
                    archiveId: arg0,
                    groupId: arg1,
                    field_857: arg2,
                    isUrgent: arg3,
                    method_828: arg4,
                    _or: arg5,
                    priority: arg6
                });
                var17.method_975(var2_2);
                return true;
            }
        };
        this.isUrgentQueueFull = method_6483;
        this.isPrefetchQueueFull = method_6484;
        this.getUrgentSize = method_6485;
        this.getPrefetchSize = method_6486;
        this.method_1019 = () => {
            var27++;
            if (var19 !== null) {
                var19.close();
            }
            var19 = null;
        };
        this.method_1020 = () => {
            var27 = 0;
        };
        this.method_1021 = () => {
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
                if (method_6485() === 0 && method_6486() === 0) {
                    return true;
                } else {
                    return false;
                }
            } else {
                for (let var1 = var15.method_976(); var1 != undefined; var1 = var15.method_976()) {
                    method_6491(var1, Js5NetMessageType.REQUEST_GROUP_URGENT);
                    var16.method_499(var1);
                }
                for (let var2 = var17.method_976(); var2 != undefined; var2 = var17.method_976()) {
                    method_6491(var2, Js5NetMessageType.REQUEST_GROUP_PREFETCH);
                    var18.method_499(var2);
                }
                var19.method_1016();
                try {
                    for (let var3_2 = 0; var3_2 < 500; var3_2++) {
                        const var4_2 = var19.method_1017();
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
                                    if (var10.getArchiveId() === var6 && var10.getGroupId() === var9) {
                                        var25 = var10;
                                        var26 = var18;
                                        break;
                                    }
                                }
                            } else {
                                for (let var11 = var16.getFirst(); var11 !== undefined; var11 = var16.getNext()) {
                                    if (var11.getArchiveId() === var6 && var11.getGroupId() === var9) {
                                        var25 = var11;
                                        var26 = var16;
                                        break;
                                    }
                                }
                            }
                            if (var25 === undefined) {
                                throw new Error('867 ' + var6 + '867 ' + var9);
                            }
                            var24 = var13;
                            var22.setPos(0);
                            var23.setPos(0);
                            continue;
                        }
                        let var12_2 = var25.method_831();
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
                            var25.method_832(var15_2 + var16_2 + var25.method_830());
                            var12_2 = var25.method_831();
                            (var12_2 as { p1: (arg0: number) => void }).p1(var14_2);
                            (var12_2 as { p4: (arg0: number) => void }).p4(var15_2);
                            var24 += var14;
                            continue;
                        }
                        const var17_2 = var12_2.getSize() - var25.method_830();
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
                            var25.method_834();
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
        method_6491 = (arg0, arg1: number): void => {
            var21.setPos(0);
            var21.p1((arg1 & 15) | ((arg0.getPriority() & 15) << 4));
            var21.p1(arg0.getArchiveId());
            var21.p4(arg0.getGroupId());
            var19!.write(var21.getData());
        };
    }
}
