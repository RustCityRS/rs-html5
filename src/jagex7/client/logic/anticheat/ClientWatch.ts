import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// Candidate method: _nts = isFullScreen

// 831 obf: bootstrap.blr.e
// 831 obf: bootstrap.blr
export class ClientWatch {
    // 831 obf: bootstrap.blr.m
    static #field_6753: {
        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3069: () => {
                method_2376: () => boolean;
                method_2384: (arg0: unknown) => unknown;
                method_2385: (arg0: { packet: unknown } | undefined) => void;
            };
            method_2754: () => ServerConnection;
        };
        // 831 obf: bootstrap._cpq
        interfaceManager: { method_69: () => number; method_3888: () => { timeStamp: number; keyCode: unknown }[] };
        // 831 obf: bootstrap._coy
        field_2255: {
            method_2734: () => {
                method_3057: () => boolean;
                ready: () => boolean;
                method_3058: (arg0: boolean) => void;
                method_2991: (arg0: Float32Array) => void;
            };
        };

        // 831 obf: bootstrap._clk
        method_2743: () => { method_1421: () => Packet } | { field_1880: { getValue: () => unknown } };
        // 831 obf: bootstrap._bh
        field_936: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 831 obf: bootstrap.blr.t
    static #field_6754 = true;

    // 831 obf: bootstrap.blr.h
    static #field_6755 = {
        // 831 obf: bootstrap.blr.x
        x: 0,
        // 831 obf: bootstrap.blr.y
        y: 0,
        // 831 obf: bootstrap.blr._ben
        field_550: -1
    };

    // 831 obf: bootstrap.blr.c
    static readonly #field_6756 = quat4.create();

    // 831 obf: bootstrap.blr.i
    static readonly #field_6757 = vec3.create();

    // 831 obf: bootstrap.blr.j
    static readonly #field_6758 = vec2.create();

    // 831 obf: bootstrap.blr.s
    static #field_6759 = -1;

    // 831 obf: bootstrap.blr.o
    static #field_6760 = -1;

    // 831 obf: bootstrap.blr.r
    static #field_6761 = 0;

    // 831 obf: bootstrap.blr.g
    static readonly #field_6762 = 20;

    // 831 obf: bootstrap.blr.d
    static #field_6763: {
        // 831 obf: bootstrap._cyg
        field_3194: unknown;
        // 831 obf: bootstrap._cyi
        field_3195: unknown;
    };

    // 831 obf: bootstrap.blr.q
    static #field_6764 = false;

    // 831 obf: bootstrap.blr.n
    static #field_6765 = true;

    private constructor() {}

    // 831 obf: bootstrap.blr._bg
    // 831 obf: bootstrap.blr.a
    static method_21(arg0: {
        // 831 obf: bootstrap._cky
        getMainState: () => number;
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3069: () => {
                method_2376: () => boolean;
                method_2384: (arg0: unknown) => unknown;
                method_2385: (arg0: { packet: unknown } | undefined) => void;
            };
            method_2754: () => ServerConnection;
        };
        // 831 obf: bootstrap._cpq
        interfaceManager: { method_69: () => number; method_3888: () => { timeStamp: number; keyCode: unknown }[] };
        // 831 obf: bootstrap._coy
        field_2255: {
            method_2734: () => {
                method_3057: () => boolean;
                ready: () => boolean;
                method_3058: (arg0: boolean) => void;
                method_2991: (arg0: Float32Array) => void;
            };
        };

        // 831 obf: bootstrap._clk
        method_2743: () => { method_1421: () => Packet } | { field_1880: { getValue: () => unknown } };
        // 831 obf: bootstrap._bh
        field_936: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_6753 = arg0;
    }

    // 831 obf: bootstrap.blr._cbr
    // 831 obf: bootstrap.blr.k
    static method_1898(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_557) {
            ClientWatch.method_2747();
        }
    }

    // 831 obf: bootstrap.blr._sg
    static method_434(): void {
        if (ClientWatch.#field_6753.getMainState() !== ClientState.field_557) {
            return;
        }
        const var1 = ClientWatch.#field_6753.field_3318.method_3069();
        if (!var1.method_2376()) {
            return;
        }
        const var2 = Mouse.method_110();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_6760 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_6760;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_6760 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_549) {
                var6 = 1;
            }
            const var7 = var1.method_2384(ClientProt.field_3203) as
                | {
                      // 831 obf: bootstrap._eib
                      packet: {
                          method_214: (arg0: number) => void;
                          method_265: (arg0: number) => void;
                          pos: number;
                          method_210: (arg0: unknown) => void;
                          method_212: (arg0: unknown) => void;
                          method_223: (arg0: number) => void;
                          method_213: (arg0: number) => void;
                          method_264: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_214(var5 | (var4 << 16));
            var7!.packet.method_265(var3 | (var6 << 15));
            var1.method_2385(var7);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_6755.field_550 > 2e3) {
            let var8:
                | {
                      // 831 obf: bootstrap._eib
                      packet: {
                          method_214: (arg0: number) => void;
                          method_265: (arg0: number) => void;
                          pos: number;
                          method_210: (arg0: number) => void;
                          method_212: (arg0: number) => void;
                          method_223: (arg0: number) => void;
                          method_213: (arg0: number) => void;
                          method_264: (arg0: number) => void;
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
            let var15 = Mouse.method_114();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_6755.x && var15.y === var15.y) {
                    var15 = Mouse.method_114();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_2384(ClientProt.field_3205) as
                        | {
                              // 831 obf: bootstrap._eib
                              packet: {
                                  method_214: (arg0: number) => void;
                                  method_265: (arg0: number) => void;
                                  pos: number;
                                  method_210: (arg0: unknown) => void;
                                  method_212: (arg0: unknown) => void;
                                  method_223: (arg0: number) => void;
                                  method_213: (arg0: number) => void;
                                  method_264: (arg0: unknown) => void;
                                  pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_210(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_6755.x;
                var13 = var15.y - ClientWatch.#field_6755.y;
                if (ClientWatch.#field_6755.field_550 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_550: number }).field_550 - ClientWatch.#field_6755.field_550) / 20);
                    var10 += ((var15 as { field_550: number }).field_550 - ClientWatch.#field_6755.field_550) % 20;
                }
                ClientWatch.#field_6755 = var15 as { x: number; y: number; field_550: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_212((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_210(128 + var14);
                    var8!.packet.method_212((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_210(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_214(-0x80000000);
                    } else {
                        var8!.packet.method_214(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_212(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_214(-0x80000000);
                    } else {
                        var8!.packet.method_214(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_114();
            }
            if (var8 !== undefined) {
                var8.packet.method_223(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_210(Math.floor(var10 / var11));
                var8.packet.method_210(var10 % var11);
                var8.packet.pos = var16;
                var1.method_2385(var8);
            }
        }
        const var17 = ClientWatch.#field_6753.interfaceManager.method_69();
        if (var17 > 0) {
            const var18 = var1.method_2384(ClientProt.field_3202) as
                | {
                      // 831 obf: bootstrap._eib
                      packet: {
                          method_214: (arg0: number) => void;
                          method_265: (arg0: number) => void;
                          pos: number;
                          method_210: (arg0: unknown) => void;
                          method_212: (arg0: unknown) => void;
                          method_223: (arg0: number) => void;
                          method_213: (arg0: number) => void;
                          method_264: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_212(var17 * 4);
            const var19 = ClientWatch.#field_6753.interfaceManager.method_3888();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_6759;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_6759 = var21.timeStamp;
                var18!.packet.method_210(var21.keyCode);
                var18!.packet.method_213(var22);
            }
            var1.method_2385(var18);
        }
        const var23 = ClientWatch.#field_6753.field_2255.method_2734();
        if (ClientWatch.#field_6761 > 0) {
            ClientWatch.#field_6761--;
        }
        if (var23.method_3057() && ClientWatch.#field_6761 <= 0 && var23.ready()) {
            ClientWatch.#field_6761 = ClientWatch.#field_6762;
            var23.method_3058(false);
            var23.method_2991(ClientWatch.#field_6756);
            ClientWatch.#field_6763 = CameraHelpers.method_2729(ClientWatch.#field_6756);
            const var24 = var1.method_2384(ClientProt.field_3208) as
                | {
                      // 831 obf: bootstrap._eib
                      packet: {
                          method_214: (arg0: number) => void;
                          method_265: (arg0: number) => void;
                          pos: number;
                          method_210: (arg0: unknown) => void;
                          method_212: (arg0: unknown) => void;
                          method_223: (arg0: number) => void;
                          method_213: (arg0: number) => void;
                          method_264: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_212(ClientWatch.#field_6763.field_3194);
            var24!.packet.method_264(ClientWatch.#field_6763.field_3195);
            var1.method_2385(var24);
        }
        if (document.hasFocus() !== ClientWatch.#field_6754) {
            ClientWatch.#field_6754 = document.hasFocus();
            const var25 = var1.method_2384(ClientProt.field_3207) as
                | {
                      // 831 obf: bootstrap._eib
                      packet: {
                          method_214: (arg0: number) => void;
                          method_265: (arg0: number) => void;
                          pos: number;
                          method_210: (arg0: unknown) => void;
                          method_212: (arg0: unknown) => void;
                          method_223: (arg0: number) => void;
                          method_213: (arg0: number) => void;
                          method_264: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_210(ClientWatch.#field_6754 ? 1 : 0);
            var1.method_2385(var25);
        }
        if (ClientWatch.method_3889() !== ClientWatch.#field_6764) {
            ClientWatch.method_2747();
        }
        if (!ClientWatch.#field_6765) {
            const var26 = var1.method_2384(ClientProt.field_3211) as
                | {
                      // 831 obf: bootstrap._eib
                      packet: {
                          method_214: (arg0: number) => void;
                          method_265: (arg0: number) => void;
                          pos: number;
                          method_210: (arg0: unknown) => void;
                          method_212: (arg0: unknown) => void;
                          method_223: (arg0: number) => void;
                          method_213: (arg0: number) => void;
                          method_264: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_6753.method_2743() as (
                    { method_1421: () => { getPos: () => unknown; getData: () => unknown } } | { field_1880: { getValue: () => unknown } }
                ) & {
                    method_1421: () => Packet;
                }
            ).method_1421();
            var26!.packet.method_210(var27.getPos());
            var26!.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
            var1.method_2385(var26);
            ClientWatch.#field_6765 = true;
        }
    }

    // 831 obf: bootstrap.blr._nts
    static method_3889(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 831 obf: bootstrap.blr._ntu
    static method_2747(): undefined {
        const var1 = ClientWatch.#field_6753.field_3318.method_2754();
        if (var1 === undefined || !var1.method_2376()) {
            return;
        }
        const var2 = var1.method_2384(ClientProt.field_3210);
        const var3 = ClientWatch.method_3889();
        ClientWatch.#field_6764 = var3;
        var2.packet.method_210(var3 ? 3 : 2);
        {
            var2.packet.method_212(ClientWatch.#field_6753.field_936.getCanvasWidth());
            var2.packet.method_212(ClientWatch.#field_6753.field_936.getCanvasHeight());
            (var2.packet as { method_210: (arg0: unknown) => void }).method_210(
                (
                    ClientWatch.#field_6753.method_2743() as (
                        | { method_1421: () => { getPos: () => unknown; getData: () => unknown } }
                        | { field_1880: { getValue: () => unknown } }
                    ) & { field_1880: { getValue: () => unknown } }
                ).field_1880.getValue()
            );
        }
        var1.method_2385(var2);
    }

    // 831 obf: bootstrap.blr._cpx
    static method_2746(arg0: boolean): void {
        ClientWatch.#field_6765 = arg0;
    }
}
