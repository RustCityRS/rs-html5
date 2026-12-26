import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// 780 obf: bootstrap.qe.g
// 780 obf: bootstrap.qe
export class ClientWatch {
    // 780 obf: bootstrap.qe.b
    static #field_6513: {
        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._clm
        field_2013: {
            method_2633: () =>
                | {
                      method_1556: () => boolean;
                      method_1557: (arg0: unknown) => unknown;
                      method_1558: (arg0: { packet: unknown } | undefined) => void;
                  }
                | {
                      method_1556: () => boolean;
                      method_1557: (arg0: unknown) => { packet: unknown };
                      method_1558: (arg0: { packet: unknown }) => void;
                  };
        };
        // 780 obf: bootstrap._cku
        field_3094: { method_395: () => number; method_2704: () => { timeStamp: number; keyCode: unknown }[] };
        // 780 obf: bootstrap._cnh
        field_1689: {
            method_2643: () => {
                method_2397: () => boolean;
                ready: () => boolean;
                method_2398: (arg0: boolean) => void;
                method_2329: (arg0: Float32Array) => void;
            };
        };

        // 780 obf: bootstrap._cjx
        method_2625: () => { method_1324: () => Packet } | { field_1305: { getValue: () => unknown } };
        // 780 obf: bootstrap._bk
        field_266: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 780 obf: bootstrap.qe.q
    static #field_6514 = true;

    // 780 obf: bootstrap.qe.i
    static #field_6515 = {
        // 780 obf: bootstrap.qe.x
        x: 0,
        // 780 obf: bootstrap.qe.y
        y: 0,
        // 780 obf: bootstrap.qe._bec
        field_662: -1
    };

    // 780 obf: bootstrap.qe.e
    static readonly #field_6516 = quat4.create();

    // 780 obf: bootstrap.qe.j
    static readonly #field_6517 = vec3.create();

    // 780 obf: bootstrap.qe.k
    static readonly #field_6518 = vec2.create();

    // 780 obf: bootstrap.qe.p
    static #field_6519 = -1;

    // 780 obf: bootstrap.qe.a
    static #field_6520 = -1;

    // 780 obf: bootstrap.qe.o
    static #field_6521 = 0;

    // 780 obf: bootstrap.qe.h
    static readonly #field_6522 = 20;

    // 780 obf: bootstrap.qe.f
    static #field_6523: {
        // 780 obf: bootstrap._cwj
        field_2871: unknown;
        // 780 obf: bootstrap._cwk
        field_2872: unknown;
    };

    // 780 obf: bootstrap.qe.n
    static #field_6524 = false;

    // 780 obf: bootstrap.qe.m
    static #field_6525 = true;

    private constructor() {}

    // 780 obf: bootstrap.qe._bi
    // 780 obf: bootstrap.qe.r
    static method_7(arg0: {
        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._clm
        field_2013: {
            method_2633: () =>
                | {
                      method_1556: () => boolean;
                      method_1557: (arg0: unknown) => unknown;
                      method_1558: (arg0: { packet: unknown } | undefined) => void;
                  }
                | {
                      method_1556: () => boolean;
                      method_1557: (arg0: unknown) => { packet: unknown };
                      method_1558: (arg0: { packet: unknown }) => void;
                  };
        };
        // 780 obf: bootstrap._cku
        field_3094: { method_395: () => number; method_2704: () => { timeStamp: number; keyCode: unknown }[] };
        // 780 obf: bootstrap._cnh
        field_1689: {
            method_2643: () => {
                method_2397: () => boolean;
                ready: () => boolean;
                method_2398: (arg0: boolean) => void;
                method_2329: (arg0: Float32Array) => void;
            };
        };

        // 780 obf: bootstrap._cjx
        method_2625: () => { method_1324: () => Packet } | { field_1305: { getValue: () => unknown } };
        // 780 obf: bootstrap._bk
        field_266: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_6513 = arg0;
    }

    // 780 obf: bootstrap.qe._can
    // 780 obf: bootstrap.qe.d
    static method_1549(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3078) {
            ClientWatch.method_3183();
        }
    }

    // 780 obf: bootstrap.qe._rn
    static method_567(): void {
        if (ClientWatch.#field_6513.getMainState() !== ClientState.field_3078) {
            return;
        }
        const var1 = ClientWatch.#field_6513.field_2013.method_2633();
        if (!var1.method_1556()) {
            return;
        }
        const var2 = Mouse.method_400();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_6520 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_6520;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_6520 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_661) {
                var6 = 1;
            }
            const var7 = var1.method_1557(ClientProt.field_1732) as
                | {
                      // 780 obf: bootstrap._ecy
                      packet: {
                          method_290: (arg0: number) => void;
                          method_337: (arg0: number) => void;
                          pos: number;
                          method_286: (arg0: unknown) => void;
                          method_288: (arg0: unknown) => void;
                          method_300: (arg0: number) => void;
                          method_289: (arg0: number) => void;
                          method_339: (arg0: unknown) => void;
                          method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_290(var5 | (var4 << 16));
            var7!.packet.method_337(var3 | (var6 << 15));
            var1.method_1558(var7!);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_6515.field_662 > 2e3) {
            let var8:
                | {
                      // 780 obf: bootstrap._ecy
                      packet: {
                          method_290: (arg0: number) => void;
                          method_337: (arg0: number) => void;
                          pos: number;
                          method_286: (arg0: number) => void;
                          method_288: (arg0: number) => void;
                          method_300: (arg0: number) => void;
                          method_289: (arg0: number) => void;
                          method_339: (arg0: number) => void;
                          method_299: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                      };
                  }
                | undefined = undefined;
            let var9 = 0;
            let var10 = 0;
            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = Mouse.method_404();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_6515.x && var15.y === var15.y) {
                    var15 = Mouse.method_404();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_1557(ClientProt.field_1734) as
                        | {
                              // 780 obf: bootstrap._ecy
                              packet: {
                                  method_290: (arg0: number) => void;
                                  method_337: (arg0: number) => void;
                                  pos: number;
                                  method_286: (arg0: unknown) => void;
                                  method_288: (arg0: unknown) => void;
                                  method_300: (arg0: number) => void;
                                  method_289: (arg0: number) => void;
                                  method_339: (arg0: unknown) => void;
                                  method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_286(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_6515.x;
                var13 = var15.y - ClientWatch.#field_6515.y;
                if (ClientWatch.#field_6515.field_662 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_662: number }).field_662 - ClientWatch.#field_6515.field_662) / 20);
                    var10 += ((var15 as { field_662: number }).field_662 - ClientWatch.#field_6515.field_662) % 20;
                }
                ClientWatch.#field_6515 = var15 as { x: number; y: number; field_662: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_288((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_286(128 + var14);
                    var8!.packet.method_288((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_286(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_290(-0x80000000);
                    } else {
                        var8!.packet.method_290(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_288(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_290(-0x80000000);
                    } else {
                        var8!.packet.method_290(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_404();
            }
            if (var8 !== undefined) {
                var8.packet.method_300(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_286(Math.floor(var10 / var11));
                var8.packet.method_286(var10 % var11);
                var8.packet.pos = var16;
                var1.method_1558(var8);
            }
        }
        const var17 = ClientWatch.#field_6513.field_3094.method_395();
        if (var17 > 0) {
            const var18 = var1.method_1557(ClientProt.field_1731) as
                | {
                      // 780 obf: bootstrap._ecy
                      packet: {
                          method_290: (arg0: number) => void;
                          method_337: (arg0: number) => void;
                          pos: number;
                          method_286: (arg0: unknown) => void;
                          method_288: (arg0: unknown) => void;
                          method_300: (arg0: number) => void;
                          method_289: (arg0: number) => void;
                          method_339: (arg0: unknown) => void;
                          method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_288(var17 * 4);
            const var19 = ClientWatch.#field_6513.field_3094.method_2704();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_6519;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_6519 = var21.timeStamp;
                var18!.packet.method_286(var21.keyCode);
                var18!.packet.method_289(var22);
            }
            var1.method_1558(var18!);
        }
        const var23 = ClientWatch.#field_6513.field_1689.method_2643();
        if (ClientWatch.#field_6521 > 0) {
            ClientWatch.#field_6521--;
        }
        if (var23.method_2397() && ClientWatch.#field_6521 <= 0 && var23.ready()) {
            ClientWatch.#field_6521 = ClientWatch.#field_6522;
            var23.method_2398(false);
            var23.method_2329(ClientWatch.#field_6516);
            ClientWatch.#field_6523 = CameraHelpers.method_2264(ClientWatch.#field_6516);
            const var24 = var1.method_1557(ClientProt.field_1737) as
                | {
                      // 780 obf: bootstrap._ecy
                      packet: {
                          method_290: (arg0: number) => void;
                          method_337: (arg0: number) => void;
                          pos: number;
                          method_286: (arg0: unknown) => void;
                          method_288: (arg0: unknown) => void;
                          method_300: (arg0: number) => void;
                          method_289: (arg0: number) => void;
                          method_339: (arg0: unknown) => void;
                          method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_288(ClientWatch.#field_6523.field_2871);
            var24!.packet.method_339(ClientWatch.#field_6523.field_2872);
            var1.method_1558(var24!);
        }
        if (document.hasFocus() !== ClientWatch.#field_6514) {
            ClientWatch.#field_6514 = document.hasFocus();
            const var25 = var1.method_1557(ClientProt.field_1736) as
                | {
                      // 780 obf: bootstrap._ecy
                      packet: {
                          method_290: (arg0: number) => void;
                          method_337: (arg0: number) => void;
                          pos: number;
                          method_286: (arg0: unknown) => void;
                          method_288: (arg0: unknown) => void;
                          method_300: (arg0: number) => void;
                          method_289: (arg0: number) => void;
                          method_339: (arg0: unknown) => void;
                          method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_286(ClientWatch.#field_6514 ? 1 : 0);
            var1.method_1558(var25!);
        }
        if (ClientWatch.method_3329() !== ClientWatch.#field_6524) {
            ClientWatch.method_3183();
        }
        if (!ClientWatch.#field_6525) {
            const var26 = var1.method_1557(ClientProt.field_1740) as
                | {
                      // 780 obf: bootstrap._ecy
                      packet: {
                          method_290: (arg0: number) => void;
                          method_337: (arg0: number) => void;
                          pos: number;
                          method_286: (arg0: unknown) => void;
                          method_288: (arg0: unknown) => void;
                          method_300: (arg0: number) => void;
                          method_289: (arg0: number) => void;
                          method_339: (arg0: unknown) => void;
                          method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_6513.method_2625() as (
                    { method_1324: () => { getPos: () => unknown; getData: () => unknown } } | { field_1305: { getValue: () => unknown } }
                ) & {
                    method_1324: () => Packet;
                }
            ).method_1324();
            var26!.packet.method_286(var27.getPos());
            var26!.packet.method_299(var27.getData(), 0, var27.getPos());
            var1.method_1558(var26!);
            ClientWatch.#field_6525 = true;
        }
    }

    // 780 obf: bootstrap.qe._mze
    static method_3329(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 780 obf: bootstrap.qe._mzf
    static method_3183(): undefined {
        const var1 = ClientWatch.#field_6513.field_2013.method_2633();
        if (!var1.method_1556()) {
            return;
        }
        const var2 = var1.method_1557(ClientProt.field_1739);
        const var3 = ClientWatch.method_3329();
        ClientWatch.#field_6524 = var3;
        (var2 as { packet: { method_286: (arg0: number) => void } }).packet.method_286(var3 ? 3 : 2);
        (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(ClientWatch.#field_6513.field_266.getCanvasWidth());
        (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(
            ClientWatch.#field_6513.field_266.getCanvasHeight()
        );
        (var2 as { packet: { method_286: (arg0: unknown) => void } }).packet.method_286(
            (
                ClientWatch.#field_6513.method_2625() as (
                    { method_1324: () => { getPos: () => unknown; getData: () => unknown } } | { field_1305: { getValue: () => unknown } }
                ) & {
                    field_1305: { getValue: () => unknown };
                }
            ).field_1305.getValue()
        );
        var1.method_1558(var2 as { packet: unknown });
    }

    // 780 obf: bootstrap.qe._mzh
    static method_3176(arg0: boolean): void {
        ClientWatch.#field_6525 = arg0;
    }
}
