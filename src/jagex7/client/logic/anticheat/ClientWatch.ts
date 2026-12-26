import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// 789 obf: bootstrap.bmi.d
// 789 obf: bootstrap.bmi
export class ClientWatch {
    // 789 obf: bootstrap.bmi.j
    static #field_6031: {
        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2228: () =>
                | {
                      method_2250: () => boolean;
                      method_2082: (arg0: unknown) => unknown;
                      method_2083: (arg0: { packet: unknown } | undefined) => void;
                  }
                | {
                      method_2250: () => boolean;
                      method_2082: (arg0: unknown) => { packet: unknown };
                      method_2083: (arg0: { packet: unknown }) => void;
                  };
        };
        // 789 obf: bootstrap._coj
        interfaceManager: { method_944: () => number; method_3156: () => { timeStamp: number; keyCode: unknown }[] };
        // 789 obf: bootstrap._cnp
        field_1706: {
            method_2246: () => {
                method_3027: () => boolean;
                ready: () => boolean;
                method_2247: (arg0: boolean) => void;
                method_2008: (arg0: Float32Array) => void;
            };
        };

        // 789 obf: bootstrap._cki
        method_2233: () => { method_1046: () => Packet } | { field_1112: { getValue: () => unknown } };
        // 789 obf: bootstrap._bj
        field_259: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 789 obf: bootstrap.bmi.r
    static #field_6032 = true;

    // 789 obf: bootstrap.bmi.f
    static #field_6033 = {
        // 789 obf: bootstrap.bmi.x
        x: 0,
        // 789 obf: bootstrap.bmi.y
        y: 0,
        // 789 obf: bootstrap.bmi._bdl
        field_762: -1
    };

    // 789 obf: bootstrap.bmi.a
    static readonly #field_6034 = quat4.create();

    // 789 obf: bootstrap.bmi.g
    static readonly #field_6035 = vec3.create();

    // 789 obf: bootstrap.bmi.h
    static readonly #field_6036 = vec2.create();

    // 789 obf: bootstrap.bmi.q
    static #field_6037 = -1;

    // 789 obf: bootstrap.bmi.m
    static #field_6038 = -1;

    // 789 obf: bootstrap.bmi.o
    static #field_6039 = 0;

    // 789 obf: bootstrap.bmi.e
    static readonly #field_6040 = 20;

    // 789 obf: bootstrap.bmi.c
    static #field_6041: {
        // 789 obf: bootstrap._cxj
        field_2171: unknown;
        // 789 obf: bootstrap._cxi
        field_2170: unknown;
    };

    // 789 obf: bootstrap.bmi.n
    static #field_6042 = false;

    // 789 obf: bootstrap.bmi.i
    static #field_6043 = true;

    private constructor() {}

    // 789 obf: bootstrap.bmi._bi
    // 789 obf: bootstrap.bmi.s
    static method_27(arg0: {
        // 789 obf: bootstrap._cjz
        getMainState: () => number;
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2228: () =>
                | {
                      method_2250: () => boolean;
                      method_2082: (arg0: unknown) => unknown;
                      method_2083: (arg0: { packet: unknown } | undefined) => void;
                  }
                | {
                      method_2250: () => boolean;
                      method_2082: (arg0: unknown) => { packet: unknown };
                      method_2083: (arg0: { packet: unknown }) => void;
                  };
        };
        // 789 obf: bootstrap._coj
        interfaceManager: { method_944: () => number; method_3156: () => { timeStamp: number; keyCode: unknown }[] };
        // 789 obf: bootstrap._cnp
        field_1706: {
            method_2246: () => {
                method_3027: () => boolean;
                ready: () => boolean;
                method_2247: (arg0: boolean) => void;
                method_2008: (arg0: Float32Array) => void;
            };
        };

        // 789 obf: bootstrap._cki
        method_2233: () => { method_1046: () => Packet } | { field_1112: { getValue: () => unknown } };
        // 789 obf: bootstrap._bj
        field_259: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_6031 = arg0;
    }

    // 789 obf: bootstrap.bmi._cav
    // 789 obf: bootstrap.bmi.k
    static method_1923(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_2241) {
            ClientWatch.method_2812();
        }
    }

    // 789 obf: bootstrap.bmi._rm
    static method_142(): void {
        if (ClientWatch.#field_6031.getMainState() !== ClientState.field_2241) {
            return;
        }
        const var1 = ClientWatch.#field_6031.field_2370.method_2228();
        if (!var1.method_2250()) {
            return;
        }
        const var2 = Mouse.method_721();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_6038 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_6038;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_6038 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_761) {
                var6 = 1;
            }
            const var7 = var1.method_2082(ClientProt.field_2254) as
                | {
                      // 789 obf: bootstrap._efg
                      packet: {
                          method_328: (arg0: number) => void;
                          method_347: (arg0: number) => void;
                          pos: number;
                          method_187: (arg0: unknown) => void;
                          method_186: (arg0: unknown) => void;
                          method_196: (arg0: number) => void;
                          method_290: (arg0: number) => void;
                          method_280: (arg0: number) => void;
                          method_327: (arg0: unknown) => void;
                          method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_328(var3 | (var6 << 15));
            var7!.packet.method_347(var5 | (var4 << 16));
            var1.method_2083(var7!);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_6033.field_762 > 2e3) {
            let var8:
                | {
                      // 789 obf: bootstrap._efg
                      packet: {
                          method_328: (arg0: number) => void;
                          method_347: (arg0: number) => void;
                          pos: number;
                          method_187: (arg0: number) => void;
                          method_186: (arg0: number) => void;
                          method_196: (arg0: number) => void;
                          method_290: (arg0: number) => void;
                          method_280: (arg0: number) => void;
                          method_327: (arg0: number) => void;
                          method_289: (arg0: ArrayBuffer, arg1: number, arg2: number) => void;
                      };
                  }
                | undefined = undefined;
            let var9 = 0;
            let var10 = 0;
            let var11 = 0;
            let var12 = 0;
            let var13 = 0;
            let var14 = 0;
            let var15 = Mouse.method_725();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_6033.x && var15.y === var15.y) {
                    var15 = Mouse.method_725();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_2082(ClientProt.field_2256) as
                        | {
                              // 789 obf: bootstrap._efg
                              packet: {
                                  method_328: (arg0: number) => void;
                                  method_347: (arg0: number) => void;
                                  pos: number;
                                  method_187: (arg0: unknown) => void;
                                  method_186: (arg0: unknown) => void;
                                  method_196: (arg0: number) => void;
                                  method_290: (arg0: number) => void;
                                  method_280: (arg0: number) => void;
                                  method_327: (arg0: unknown) => void;
                                  method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_187(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_6033.x;
                var13 = var15.y - ClientWatch.#field_6033.y;
                if (ClientWatch.#field_6033.field_762 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_762: number }).field_762 - ClientWatch.#field_6033.field_762) / 20);
                    var10 += ((var15 as { field_762: number }).field_762 - ClientWatch.#field_6033.field_762) % 20;
                }
                ClientWatch.#field_6033 = var15 as { x: number; y: number; field_762: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_186((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_187(128 + var14);
                    var8!.packet.method_186((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_187(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_196(-0x80000000);
                    } else {
                        var8!.packet.method_196(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_186(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_196(-0x80000000);
                    } else {
                        var8!.packet.method_196(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_725();
            }
            if (var8 !== undefined) {
                var8.packet.method_290(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_187(Math.floor(var10 / var11));
                var8.packet.method_187(var10 % var11);
                var8.packet.pos = var16;
                var1.method_2083(var8);
            }
        }
        const var17 = ClientWatch.#field_6031.interfaceManager.method_944();
        if (var17 > 0) {
            const var18 = var1.method_2082(ClientProt.field_2253) as
                | {
                      // 789 obf: bootstrap._efg
                      packet: {
                          method_328: (arg0: number) => void;
                          method_347: (arg0: number) => void;
                          pos: number;
                          method_187: (arg0: unknown) => void;
                          method_186: (arg0: unknown) => void;
                          method_196: (arg0: number) => void;
                          method_290: (arg0: number) => void;
                          method_280: (arg0: number) => void;
                          method_327: (arg0: unknown) => void;
                          method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_186(var17 * 4);
            const var19 = ClientWatch.#field_6031.interfaceManager.method_3156();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_6037;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_6037 = var21.timeStamp;
                var18!.packet.method_187(var21.keyCode);
                var18!.packet.method_280(var22);
            }
            var1.method_2083(var18!);
        }
        const var23 = ClientWatch.#field_6031.field_1706.method_2246();
        if (ClientWatch.#field_6039 > 0) {
            ClientWatch.#field_6039--;
        }
        if (var23.method_3027() && ClientWatch.#field_6039 <= 0 && var23.ready()) {
            ClientWatch.#field_6039 = ClientWatch.#field_6040;
            var23.method_2247(false);
            var23.method_2008(ClientWatch.#field_6034);
            ClientWatch.#field_6041 = CameraHelpers.method_1960(ClientWatch.#field_6034);
            const var24 = var1.method_2082(ClientProt.field_2259) as
                | {
                      // 789 obf: bootstrap._efg
                      packet: {
                          method_328: (arg0: number) => void;
                          method_347: (arg0: number) => void;
                          pos: number;
                          method_187: (arg0: unknown) => void;
                          method_186: (arg0: unknown) => void;
                          method_196: (arg0: number) => void;
                          method_290: (arg0: number) => void;
                          method_280: (arg0: number) => void;
                          method_327: (arg0: unknown) => void;
                          method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_327(ClientWatch.#field_6041.field_2171);
            var24!.packet.method_186(ClientWatch.#field_6041.field_2170);
            var1.method_2083(var24!);
        }
        if (document.hasFocus() !== ClientWatch.#field_6032) {
            ClientWatch.#field_6032 = document.hasFocus();
            const var25 = var1.method_2082(ClientProt.field_2258) as
                | {
                      // 789 obf: bootstrap._efg
                      packet: {
                          method_328: (arg0: number) => void;
                          method_347: (arg0: number) => void;
                          pos: number;
                          method_187: (arg0: unknown) => void;
                          method_186: (arg0: unknown) => void;
                          method_196: (arg0: number) => void;
                          method_290: (arg0: number) => void;
                          method_280: (arg0: number) => void;
                          method_327: (arg0: unknown) => void;
                          method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_187(ClientWatch.#field_6032 ? 1 : 0);
            var1.method_2083(var25!);
        }
        if (ClientWatch.method_2231() !== ClientWatch.#field_6042) {
            ClientWatch.method_2812();
        }
        if (!ClientWatch.#field_6043) {
            const var26 = var1.method_2082(ClientProt.field_2262) as
                | {
                      // 789 obf: bootstrap._efg
                      packet: {
                          method_328: (arg0: number) => void;
                          method_347: (arg0: number) => void;
                          pos: number;
                          method_187: (arg0: unknown) => void;
                          method_186: (arg0: unknown) => void;
                          method_196: (arg0: number) => void;
                          method_290: (arg0: number) => void;
                          method_280: (arg0: number) => void;
                          method_327: (arg0: unknown) => void;
                          method_289: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_6031.method_2233() as (
                    { method_1046: () => { getPos: () => unknown; getData: () => unknown } } | { field_1112: { getValue: () => unknown } }
                ) & {
                    method_1046: () => Packet;
                }
            ).method_1046();
            var26!.packet.method_187(var27.getPos());
            var26!.packet.method_289(var27.getData(), 0, var27.getPos());
            var1.method_2083(var26!);
            ClientWatch.#field_6043 = true;
        }
    }

    // 789 obf: bootstrap.bmi._ngh
    static method_2231(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 789 obf: bootstrap.bmi._ngj
    static method_2812(): undefined {
        const var1 = ClientWatch.#field_6031.field_2370.method_2228();
        if (!var1.method_2250()) {
            return;
        }
        const var2 = var1.method_2082(ClientProt.field_2261);
        const var3 = ClientWatch.method_2231();
        ClientWatch.#field_6042 = var3;
        (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(var3 ? 3 : 2);
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(ClientWatch.#field_6031.field_259.getCanvasWidth());
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(
            ClientWatch.#field_6031.field_259.getCanvasHeight()
        );
        (var2 as { packet: { method_187: (arg0: unknown) => void } }).packet.method_187(
            (
                ClientWatch.#field_6031.method_2233() as (
                    { method_1046: () => { getPos: () => unknown; getData: () => unknown } } | { field_1112: { getValue: () => unknown } }
                ) & {
                    field_1112: { getValue: () => unknown };
                }
            ).field_1112.getValue()
        );
        var1.method_2083(var2 as { packet: unknown });
    }

    // 789 obf: bootstrap.bmi._coq
    static method_2232(arg0: boolean): void {
        ClientWatch.#field_6043 = arg0;
    }
}
