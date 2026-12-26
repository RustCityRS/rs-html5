import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// 783 obf: bootstrap.de.f
// 783 obf: bootstrap.de
export class ClientWatch {
    // 783 obf: bootstrap.de.n
    static #field_6618: {
        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2258: () =>
                | {
                      method_2259: () => boolean;
                      method_2172: (arg0: unknown) => unknown;
                      method_2173: (arg0: { packet: unknown } | undefined) => void;
                  }
                | {
                      method_2259: () => boolean;
                      method_2172: (arg0: unknown) => { packet: unknown };
                      method_2173: (arg0: { packet: unknown }) => void;
                  };
        };
        // 783 obf: bootstrap._ckj
        field_1694: { method_327: () => number; method_3568: () => { timeStamp: number; keyCode: unknown }[] };
        // 783 obf: bootstrap._cmu
        field_1691: {
            method_1682: () => {
                method_3539: () => boolean;
                ready: () => boolean;
                method_2855: (arg0: boolean) => void;
                method_1685: (arg0: Float32Array) => void;
            };
        };

        // 783 obf: bootstrap._cjm
        method_2116: () => { method_1588: () => Packet } | { field_1605: { getValue: () => unknown } };
        // 783 obf: bootstrap._bh
        field_159: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 783 obf: bootstrap.de.s
    static #field_6619 = true;

    // 783 obf: bootstrap.de.h
    static #field_6620 = {
        // 783 obf: bootstrap.de.x
        x: 0,
        // 783 obf: bootstrap.de.y
        y: 0,
        // 783 obf: bootstrap.de._bdt
        field_515: -1
    };

    // 783 obf: bootstrap.de.c
    static readonly #field_6621 = quat4.create();

    // 783 obf: bootstrap.de.j
    static readonly #field_6622 = vec3.create();

    // 783 obf: bootstrap.de.k
    static readonly #field_6623 = vec2.create();

    // 783 obf: bootstrap.de.r
    static #field_6624 = -1;

    // 783 obf: bootstrap.de.e
    static #field_6625 = -1;

    // 783 obf: bootstrap.de.q
    static #field_6626 = 0;

    // 783 obf: bootstrap.de.g
    static readonly #field_6627 = 20;

    // 783 obf: bootstrap.de.d
    static #field_6628: {
        // 783 obf: bootstrap._cwk
        field_1690: unknown;
        // 783 obf: bootstrap._cwj
        field_1689: unknown;
    };

    // 783 obf: bootstrap.de.o
    static #field_6629 = false;

    // 783 obf: bootstrap.de.m
    static #field_6630 = true;

    private constructor() {}

    // 783 obf: bootstrap.de._bg
    // 783 obf: bootstrap.de.b
    static method_1(arg0: {
        // 783 obf: bootstrap._cjb
        getMainState: () => number;
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2258: () =>
                | {
                      method_2259: () => boolean;
                      method_2172: (arg0: unknown) => unknown;
                      method_2173: (arg0: { packet: unknown } | undefined) => void;
                  }
                | {
                      method_2259: () => boolean;
                      method_2172: (arg0: unknown) => { packet: unknown };
                      method_2173: (arg0: { packet: unknown }) => void;
                  };
        };
        // 783 obf: bootstrap._ckj
        field_1694: { method_327: () => number; method_3568: () => { timeStamp: number; keyCode: unknown }[] };
        // 783 obf: bootstrap._cmu
        field_1691: {
            method_1682: () => {
                method_3539: () => boolean;
                ready: () => boolean;
                method_2855: (arg0: boolean) => void;
                method_1685: (arg0: Float32Array) => void;
            };
        };

        // 783 obf: bootstrap._cjm
        method_2116: () => { method_1588: () => Packet } | { field_1605: { getValue: () => unknown } };
        // 783 obf: bootstrap._bh
        field_159: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_6618 = arg0;
    }

    // 783 obf: bootstrap.de._cag
    // 783 obf: bootstrap.de.i
    static method_2501(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3067) {
            ClientWatch.method_2663();
        }
    }

    // 783 obf: bootstrap.de._rq
    static method_698(): void {
        if (ClientWatch.#field_6618.getMainState() !== ClientState.field_3067) {
            return;
        }
        const var1 = ClientWatch.#field_6618.field_2649.method_2258();
        if (!var1.method_2259()) {
            return;
        }
        const var2 = Mouse.method_333();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_6625 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_6625;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_6625 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_514) {
                var6 = 1;
            }
            const var7 = var1.method_2172(ClientProt.field_2372) as
                | {
                      // 783 obf: bootstrap._eci
                      packet: {
                          method_458: (arg0: number) => void;
                          method_505: (arg0: number) => void;
                          pos: number;
                          method_454: (arg0: unknown) => void;
                          method_456: (arg0: unknown) => void;
                          method_468: (arg0: number) => void;
                          method_457: (arg0: number) => void;
                          method_504: (arg0: unknown) => void;
                          method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_458(var5 | (var4 << 16));
            var7!.packet.method_505(var3 | (var6 << 15));
            var1.method_2173(var7!);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_6620.field_515 > 2e3) {
            let var8:
                | {
                      // 783 obf: bootstrap._eci
                      packet: {
                          method_458: (arg0: number) => void;
                          method_505: (arg0: number) => void;
                          pos: number;
                          method_454: (arg0: number) => void;
                          method_456: (arg0: number) => void;
                          method_468: (arg0: number) => void;
                          method_457: (arg0: number) => void;
                          method_504: (arg0: number) => void;
                          method_467: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                      };
                  }
                | undefined = undefined;
            let var9 = 0;
            let var10 = 0;
            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = Mouse.method_337();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_6620.x && var15.y === var15.y) {
                    var15 = Mouse.method_337();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_2172(ClientProt.field_2374) as
                        | {
                              // 783 obf: bootstrap._eci
                              packet: {
                                  method_458: (arg0: number) => void;
                                  method_505: (arg0: number) => void;
                                  pos: number;
                                  method_454: (arg0: unknown) => void;
                                  method_456: (arg0: unknown) => void;
                                  method_468: (arg0: number) => void;
                                  method_457: (arg0: number) => void;
                                  method_504: (arg0: unknown) => void;
                                  method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_454(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_6620.x;
                var13 = var15.y - ClientWatch.#field_6620.y;
                if (ClientWatch.#field_6620.field_515 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_515: number }).field_515 - ClientWatch.#field_6620.field_515) / 20);
                    var10 += ((var15 as { field_515: number }).field_515 - ClientWatch.#field_6620.field_515) % 20;
                }
                ClientWatch.#field_6620 = var15 as { x: number; y: number; field_515: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_456((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_454(128 + var14);
                    var8!.packet.method_456((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_454(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_458(-0x80000000);
                    } else {
                        var8!.packet.method_458(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_456(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_458(-0x80000000);
                    } else {
                        var8!.packet.method_458(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_337();
            }
            if (var8 !== undefined) {
                var8.packet.method_468(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_454(Math.floor(var10 / var11));
                var8.packet.method_454(var10 % var11);
                var8.packet.pos = var16;
                var1.method_2173(var8);
            }
        }
        const var17 = ClientWatch.#field_6618.field_1694.method_327();
        if (var17 > 0) {
            const var18 = var1.method_2172(ClientProt.field_2371) as
                | {
                      // 783 obf: bootstrap._eci
                      packet: {
                          method_458: (arg0: number) => void;
                          method_505: (arg0: number) => void;
                          pos: number;
                          method_454: (arg0: unknown) => void;
                          method_456: (arg0: unknown) => void;
                          method_468: (arg0: number) => void;
                          method_457: (arg0: number) => void;
                          method_504: (arg0: unknown) => void;
                          method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_456(var17 * 4);
            const var19 = ClientWatch.#field_6618.field_1694.method_3568();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_6624;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_6624 = var21.timeStamp;
                var18!.packet.method_454(var21.keyCode);
                var18!.packet.method_457(var22);
            }
            var1.method_2173(var18!);
        }
        const var23 = ClientWatch.#field_6618.field_1691.method_1682();
        if (ClientWatch.#field_6626 > 0) {
            ClientWatch.#field_6626--;
        }
        if (var23.method_3539() && ClientWatch.#field_6626 <= 0 && var23.ready()) {
            ClientWatch.#field_6626 = ClientWatch.#field_6627;
            var23.method_2855(false);
            var23.method_1685(ClientWatch.#field_6621);
            ClientWatch.#field_6628 = CameraHelpers.method_1676(ClientWatch.#field_6621);
            const var24 = var1.method_2172(ClientProt.field_2377) as
                | {
                      // 783 obf: bootstrap._eci
                      packet: {
                          method_458: (arg0: number) => void;
                          method_505: (arg0: number) => void;
                          pos: number;
                          method_454: (arg0: unknown) => void;
                          method_456: (arg0: unknown) => void;
                          method_468: (arg0: number) => void;
                          method_457: (arg0: number) => void;
                          method_504: (arg0: unknown) => void;
                          method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_504(ClientWatch.#field_6628.field_1690);
            var24!.packet.method_456(ClientWatch.#field_6628.field_1689);
            var1.method_2173(var24!);
        }
        if (document.hasFocus() !== ClientWatch.#field_6619) {
            ClientWatch.#field_6619 = document.hasFocus();
            const var25 = var1.method_2172(ClientProt.field_2376) as
                | {
                      // 783 obf: bootstrap._eci
                      packet: {
                          method_458: (arg0: number) => void;
                          method_505: (arg0: number) => void;
                          pos: number;
                          method_454: (arg0: unknown) => void;
                          method_456: (arg0: unknown) => void;
                          method_468: (arg0: number) => void;
                          method_457: (arg0: number) => void;
                          method_504: (arg0: unknown) => void;
                          method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_454(ClientWatch.#field_6619 ? 1 : 0);
            var1.method_2173(var25!);
        }
        if (ClientWatch.method_2848() !== ClientWatch.#field_6629) {
            ClientWatch.method_2663();
        }
        if (!ClientWatch.#field_6630) {
            const var26 = var1.method_2172(ClientProt.field_2380) as
                | {
                      // 783 obf: bootstrap._eci
                      packet: {
                          method_458: (arg0: number) => void;
                          method_505: (arg0: number) => void;
                          pos: number;
                          method_454: (arg0: unknown) => void;
                          method_456: (arg0: unknown) => void;
                          method_468: (arg0: number) => void;
                          method_457: (arg0: number) => void;
                          method_504: (arg0: unknown) => void;
                          method_467: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_6618.method_2116() as (
                    { method_1588: () => { getPos: () => unknown; getData: () => unknown } } | { field_1605: { getValue: () => unknown } }
                ) & {
                    method_1588: () => Packet;
                }
            ).method_1588();
            var26!.packet.method_454(var27.getPos());
            var26!.packet.method_467(var27.getData(), 0, var27.getPos());
            var1.method_2173(var26!);
            ClientWatch.#field_6630 = true;
        }
    }

    // 783 obf: bootstrap.de._myg
    static method_2848(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 783 obf: bootstrap.de._myh
    static method_2663(): undefined {
        const var1 = ClientWatch.#field_6618.field_2649.method_2258();
        if (!var1.method_2259()) {
            return;
        }
        const var2 = var1.method_2172(ClientProt.field_2379);
        const var3 = ClientWatch.method_2848();
        ClientWatch.#field_6629 = var3;
        (var2 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(var3 ? 3 : 2);
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(ClientWatch.#field_6618.field_159.getCanvasWidth());
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(
            ClientWatch.#field_6618.field_159.getCanvasHeight()
        );
        (var2 as { packet: { method_454: (arg0: unknown) => void } }).packet.method_454(
            (
                ClientWatch.#field_6618.method_2116() as (
                    { method_1588: () => { getPos: () => unknown; getData: () => unknown } } | { field_1605: { getValue: () => unknown } }
                ) & {
                    field_1605: { getValue: () => unknown };
                }
            ).field_1605.getValue()
        );
        var1.method_2173(var2 as { packet: unknown });
    }

    // 783 obf: bootstrap.de._myj
    static method_2664(arg0: boolean): void {
        ClientWatch.#field_6630 = arg0;
    }
}
