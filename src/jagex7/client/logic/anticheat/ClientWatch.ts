import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// Candidate method: _nnq = isFullScreen

// 822 obf: bootstrap.ib.e
// 822 obf: bootstrap.ib
export class ClientWatch {
    // 822 obf: bootstrap.ib.k
    static #field_5929: {
        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2173: () => {
                method_2174: () => boolean;
                method_2087: (arg0: unknown) => unknown;
                method_2088: (arg0: { packet: unknown } | undefined) => void;
            };
            method_2343: () => ServerConnection;
        };
        // 822 obf: bootstrap._coy
        interfaceManager: { method_809: () => number; method_2927: () => { timeStamp: number; keyCode: unknown }[] };
        // 822 obf: bootstrap._coc
        field_1653: {
            method_2170: () => {
                method_2638: () => boolean;
                ready: () => boolean;
                method_2639: (arg0: boolean) => void;
                method_2171: (arg0: Float32Array) => void;
            };
        };

        // 822 obf: bootstrap._ckr
        method_2034: () => { method_1026: () => Packet } | { field_1028: { getValue: () => unknown } };
        // 822 obf: bootstrap._bi
        field_236: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 822 obf: bootstrap.ib.s
    static #field_5930 = true;

    // 822 obf: bootstrap.ib.h
    static #field_5931 = {
        // 822 obf: bootstrap.ib.x
        x: 0,
        // 822 obf: bootstrap.ib.y
        y: 0,
        // 822 obf: bootstrap.ib._bea
        field_1004: -1
    };

    // 822 obf: bootstrap.ib.c
    static readonly #field_5932 = quat4.create();

    // 822 obf: bootstrap.ib.i
    static readonly #field_5933 = vec3.create();

    // 822 obf: bootstrap.ib.j
    static readonly #field_5934 = vec2.create();

    // 822 obf: bootstrap.ib.q
    static #field_5935 = -1;

    // 822 obf: bootstrap.ib.t
    static #field_5936 = -1;

    // 822 obf: bootstrap.ib.o
    static #field_5937 = 0;

    // 822 obf: bootstrap.ib.g
    static readonly #field_5938 = 20;

    // 822 obf: bootstrap.ib.d
    static #field_5939: {
        // 822 obf: bootstrap._cya
        field_1856: unknown;
        // 822 obf: bootstrap._cxz
        field_1855: unknown;
    };

    // 822 obf: bootstrap.ib.n
    static #field_5940 = false;

    // 822 obf: bootstrap.ib.m
    static #field_5941 = true;

    private constructor() {}

    // 822 obf: bootstrap.ib._bg
    // 822 obf: bootstrap.ib.b
    static method_1(arg0: {
        // 822 obf: bootstrap._ckb
        getMainState: () => number;
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2173: () => {
                method_2174: () => boolean;
                method_2087: (arg0: unknown) => unknown;
                method_2088: (arg0: { packet: unknown } | undefined) => void;
            };
            method_2343: () => ServerConnection;
        };
        // 822 obf: bootstrap._coy
        interfaceManager: { method_809: () => number; method_2927: () => { timeStamp: number; keyCode: unknown }[] };
        // 822 obf: bootstrap._coc
        field_1653: {
            method_2170: () => {
                method_2638: () => boolean;
                ready: () => boolean;
                method_2639: (arg0: boolean) => void;
                method_2171: (arg0: Float32Array) => void;
            };
        };

        // 822 obf: bootstrap._ckr
        method_2034: () => { method_1026: () => Packet } | { field_1028: { getValue: () => unknown } };
        // 822 obf: bootstrap._bi
        field_236: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_5929 = arg0;
    }

    // 822 obf: bootstrap.ib._car
    // 822 obf: bootstrap.ib.a
    static method_2255(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3250) {
            ClientWatch.method_2928();
        }
    }

    // 822 obf: bootstrap.ib._rt
    static method_196(): void {
        if (ClientWatch.#field_5929.getMainState() !== ClientState.field_3250) {
            return;
        }
        const var1 = ClientWatch.#field_5929.field_2356.method_2173();
        if (!var1.method_2174()) {
            return;
        }
        const var2 = Mouse.method_990();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_5936 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_5936;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_5936 = (var2 as { timeStamp: number }).timeStamp;
            let var4 = var2.position.y;
            if (var4 < 0) {
                var4 = 0;
            } else if (var4 > 65535) {
                var4 = 65535;
            }

            let var5 = var2.position.x;
            if (var5 < 0) {
                var5 = 0;
            } else if (var5 > 65535) {
                var5 = 65535;
            }

            let var6 = var2.button;
            if (var6 === Mouse.field_1003) {
                var6 = 1;
            }
            const var7 = var1.method_2087(ClientProt.field_1905) as
                | {
                      // 822 obf: bootstrap._ehr
                      packet: {
                          method_880: (arg0: number) => void;
                          method_862: (arg0: unknown) => void;
                          pos: number;
                          method_119: (arg0: unknown) => void;
                          method_118: (arg0: unknown) => void;
                          method_120: (arg0: number) => void;
                          method_827: (arg0: number) => void;
                          method_819: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_880(var5 | (var4 << 16));
            var7!.packet.method_862(var3 | (var6 << 15));
            var1.method_2088(var7);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_5931.field_1004 > 2e3) {
            let var8:
                | {
                      // 822 obf: bootstrap._ehr
                      packet: {
                          method_880: (arg0: number) => void;
                          method_862: (arg0: number) => void;
                          pos: number;
                          method_119: (arg0: number) => void;
                          method_118: (arg0: number) => void;
                          method_120: (arg0: number) => void;
                          method_827: (arg0: number) => void;
                          method_819: (arg0: number) => void;
                          pArrayBuffer: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                      };
                  }
                | undefined = undefined;
            let var9 = 0;
            let var10 = 0;
            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = Mouse.method_994();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_5931.x && var15.y === var15.y) {
                    var15 = Mouse.method_994();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_2087(ClientProt.field_1907) as
                        | {
                              // 822 obf: bootstrap._ehr
                              packet: {
                                  method_880: (arg0: number) => void;
                                  method_862: (arg0: unknown) => void;
                                  pos: number;
                                  method_119: (arg0: unknown) => void;
                                  method_118: (arg0: unknown) => void;
                                  method_120: (arg0: number) => void;
                                  method_827: (arg0: number) => void;
                                  method_819: (arg0: number) => void;
                                  pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_119(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_5931.x;
                var13 = var15.y - ClientWatch.#field_5931.y;
                if (ClientWatch.#field_5931.field_1004 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_1004: number }).field_1004 - ClientWatch.#field_5931.field_1004) / 20);
                    var10 += ((var15 as { field_1004: number }).field_1004 - ClientWatch.#field_5931.field_1004) % 20;
                }
                ClientWatch.#field_5931 = var15 as { x: number; y: number; field_1004: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_118((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_119(128 + var14);
                    var8!.packet.method_118((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_119(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_120(-0x80000000);
                    } else {
                        var8!.packet.method_120(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_118(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_120(-0x80000000);
                    } else {
                        var8!.packet.method_120(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_994();
            }
            if (var8 !== undefined) {
                var8.packet.method_827(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_119(Math.floor(var10 / var11));
                var8.packet.method_119(var10 % var11);
                var8.packet.pos = var16;
                var1.method_2088(var8);
            }
        }
        const var17 = ClientWatch.#field_5929.interfaceManager.method_809();
        if (var17 > 0) {
            const var18 = var1.method_2087(ClientProt.field_1904) as
                | {
                      // 822 obf: bootstrap._ehr
                      packet: {
                          method_880: (arg0: number) => void;
                          method_862: (arg0: unknown) => void;
                          pos: number;
                          method_119: (arg0: unknown) => void;
                          method_118: (arg0: unknown) => void;
                          method_120: (arg0: number) => void;
                          method_827: (arg0: number) => void;
                          method_819: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_118(var17 * 4);
            const var19 = ClientWatch.#field_5929.interfaceManager.method_2927();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_5935;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_5935 = var21.timeStamp;
                var18!.packet.method_119(var21.keyCode);
                var18!.packet.method_819(var22);
            }
            var1.method_2088(var18);
        }
        const var23 = ClientWatch.#field_5929.field_1653.method_2170();
        if (ClientWatch.#field_5937 > 0) {
            ClientWatch.#field_5937--;
        }
        if (var23.method_2638() && ClientWatch.#field_5937 <= 0 && var23.ready()) {
            ClientWatch.#field_5937 = ClientWatch.#field_5938;
            var23.method_2639(false);
            var23.method_2171(ClientWatch.#field_5932);
            ClientWatch.#field_5939 = CameraHelpers.method_1938(ClientWatch.#field_5932);
            const var24 = var1.method_2087(ClientProt.field_1910) as
                | {
                      // 822 obf: bootstrap._ehr
                      packet: {
                          method_880: (arg0: number) => void;
                          method_862: (arg0: unknown) => void;
                          pos: number;
                          method_119: (arg0: unknown) => void;
                          method_118: (arg0: unknown) => void;
                          method_120: (arg0: number) => void;
                          method_827: (arg0: number) => void;
                          method_819: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_118(ClientWatch.#field_5939.field_1856);
            var24!.packet.method_862(ClientWatch.#field_5939.field_1855);
            var1.method_2088(var24);
        }
        if (document.hasFocus() !== ClientWatch.#field_5930) {
            ClientWatch.#field_5930 = document.hasFocus();
            const var25 = var1.method_2087(ClientProt.field_1909) as
                | {
                      // 822 obf: bootstrap._ehr
                      packet: {
                          method_880: (arg0: number) => void;
                          method_862: (arg0: unknown) => void;
                          pos: number;
                          method_119: (arg0: unknown) => void;
                          method_118: (arg0: unknown) => void;
                          method_120: (arg0: number) => void;
                          method_827: (arg0: number) => void;
                          method_819: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_119(ClientWatch.#field_5930 ? 1 : 0);
            var1.method_2088(var25);
        }
        if (ClientWatch.method_2929() !== ClientWatch.#field_5940) {
            ClientWatch.method_2928();
        }
        if (!ClientWatch.#field_5941) {
            const var26 = var1.method_2087(ClientProt.field_1913) as
                | {
                      // 822 obf: bootstrap._ehr
                      packet: {
                          method_880: (arg0: number) => void;
                          method_862: (arg0: unknown) => void;
                          pos: number;
                          method_119: (arg0: unknown) => void;
                          method_118: (arg0: unknown) => void;
                          method_120: (arg0: number) => void;
                          method_827: (arg0: number) => void;
                          method_819: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_5929.method_2034() as (
                    { method_1026: () => { getPos: () => unknown; getData: () => unknown } } | { field_1028: { getValue: () => unknown } }
                ) & {
                    method_1026: () => Packet;
                }
            ).method_1026();
            var26!.packet.method_119(var27.getPos());
            var26!.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
            var1.method_2088(var26);
            ClientWatch.#field_5941 = true;
        }
    }

    // 822 obf: bootstrap.ib._nnq
    static method_2929(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 822 obf: bootstrap.ib._nns
    static method_2928(): undefined {
        const var1 = ClientWatch.#field_5929.field_2356.method_2343();
        if (var1 === undefined || !var1.method_2174()) {
            return;
        }
        const var2 = var1.method_2087(ClientProt.field_1912);
        const var3 = ClientWatch.method_2929();
        ClientWatch.#field_5940 = var3;
        var2.packet.method_119(var3 ? 3 : 2);
        {
            var2.packet.method_118(ClientWatch.#field_5929.field_236.getCanvasWidth());
            var2.packet.method_118(ClientWatch.#field_5929.field_236.getCanvasHeight());
            (var2.packet as { method_119: (arg0: unknown) => void }).method_119(
                (
                    ClientWatch.#field_5929.method_2034() as (
                        | { method_1026: () => { getPos: () => unknown; getData: () => unknown } }
                        | { field_1028: { getValue: () => unknown } }
                    ) & { field_1028: { getValue: () => unknown } }
                ).field_1028.getValue()
            );
        }
        var1.method_2088(var2);
    }

    // 822 obf: bootstrap.ib._cpf
    static method_2355(arg0: boolean): void {
        ClientWatch.#field_5941 = arg0;
    }
}
