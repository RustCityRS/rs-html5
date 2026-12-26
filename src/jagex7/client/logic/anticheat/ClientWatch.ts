import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// Candidate method: _nsm = isFullScreen

// 854 obf: bootstrap.gb.d
// 854 obf: bootstrap.gb
export class ClientWatch {
    // 854 obf: bootstrap.gb.j
    static #field_6971: {
        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getWorldConnection: () => {
                method_2917: () => boolean;
                method_2435: (arg0: unknown) => unknown;
                method_2436: (arg0: { packet: unknown } | undefined) => void;
            };
            getConnection: () => ServerConnection;
        };
        // 854 obf: bootstrap._cpi
        interfaceManager: { method_1170: () => number; method_3532: () => { timeStamp: number; keyCode: unknown }[] };
        // 854 obf: bootstrap._coq
        field_2582: {
            method_2360: () => {
                method_3415: () => boolean;
                ready: () => boolean;
                method_3416: (arg0: boolean) => void;
                method_2363: (arg0: Float32Array) => void;
            };
        };

        // 854 obf: bootstrap._cld
        method_1704: () => { encode$0: () => Packet } | { field_1410: { getValue: () => unknown } };
        // 854 obf: bootstrap._bi
        field_261: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 854 obf: bootstrap.gb.t
    static #field_6972 = true;

    // 854 obf: bootstrap.gb.h
    static #field_6973 = {
        // 854 obf: bootstrap.gb.x
        x: 0,
        // 854 obf: bootstrap.gb.y
        y: 0,
        // 854 obf: bootstrap.gb._bdu
        field_68: -1
    };

    // 854 obf: bootstrap.gb.b
    static readonly #field_6974 = quat4.create();

    // 854 obf: bootstrap.gb.i
    static readonly #field_6975 = vec3.create();

    // 854 obf: bootstrap.gb.k
    static readonly #field_6976 = vec2.create();

    // 854 obf: bootstrap.gb.s
    static #field_6977 = -1;

    // 854 obf: bootstrap.gb.g
    static #field_6978 = -1;

    // 854 obf: bootstrap.gb.r
    static #field_6979 = 0;

    // 854 obf: bootstrap.gb.e
    static readonly #field_6980 = 20;

    // 854 obf: bootstrap.gb.c
    static #field_6981: {
        // 854 obf: bootstrap._cyf
        field_1881: unknown;
        // 854 obf: bootstrap._cyg
        field_1882: unknown;
    };

    // 854 obf: bootstrap.gb.q
    static #field_6982 = false;

    // 854 obf: bootstrap.gb.n
    static #field_6983 = true;

    private constructor() {}

    // 854 obf: bootstrap.gb._bg
    // 854 obf: bootstrap.gb.a
    static method_1(arg0: {
        // 854 obf: bootstrap._ckn
        getMainState: () => number;
        // 854 obf: bootstrap._cmn
        field_3052: {
            getWorldConnection: () => {
                method_2917: () => boolean;
                method_2435: (arg0: unknown) => unknown;
                method_2436: (arg0: { packet: unknown } | undefined) => void;
            };
            getConnection: () => ServerConnection;
        };
        // 854 obf: bootstrap._cpi
        interfaceManager: { method_1170: () => number; method_3532: () => { timeStamp: number; keyCode: unknown }[] };
        // 854 obf: bootstrap._coq
        field_2582: {
            method_2360: () => {
                method_3415: () => boolean;
                ready: () => boolean;
                method_3416: (arg0: boolean) => void;
                method_2363: (arg0: Float32Array) => void;
            };
        };

        // 854 obf: bootstrap._cld
        method_1704: () => { encode$0: () => Packet } | { field_1410: { getValue: () => unknown } };
        // 854 obf: bootstrap._bi
        field_261: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_6971 = arg0;
    }

    // 854 obf: bootstrap.gb._cau
    // 854 obf: bootstrap.gb.o
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_3411) {
            ClientWatch.method_2347();
        }
    }

    // 854 obf: bootstrap.gb._rz
    static method_291(): void {
        if (ClientWatch.#field_6971.getMainState() !== ClientState.field_3411) {
            return;
        }
        const var1 = ClientWatch.#field_6971.field_3052.getWorldConnection();
        if (!var1.method_2917()) {
            return;
        }
        const var2 = Mouse.method_1108();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_6978 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_6978;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_6978 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_1132) {
                var6 = 1;
            }
            const var7 = var1.method_2435(ClientProt.field_2937) as
                | {
                      // 854 obf: bootstrap._efe
                      packet: {
                          method_151: (arg0: number) => void;
                          method_215: (arg0: number) => void;
                          pos: number;
                          method_149: (arg0: unknown) => void;
                          method_153: (arg0: number) => void;
                          method_161: (arg0: number) => void;
                          method_152: (arg0: number) => void;
                          method_196: (arg0: unknown) => void;
                          method_197: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_151(var3 | (var6 << 15));
            var7!.packet.method_215(var5 | (var4 << 16));
            var1.method_2436(var7);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_6973.field_68 > 2e3) {
            let var8:
                | {
                      // 854 obf: bootstrap._efe
                      packet: {
                          method_151: (arg0: number) => void;
                          method_215: (arg0: number) => void;
                          pos: number;
                          method_149: (arg0: number) => void;
                          method_153: (arg0: number) => void;
                          method_161: (arg0: number) => void;
                          method_152: (arg0: number) => void;
                          method_196: (arg0: number) => void;
                          method_197: (arg0: number) => void;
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
            let var15 = Mouse.method_1112();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_6973.x && var15.y === var15.y) {
                    var15 = Mouse.method_1112();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_2435(ClientProt.field_2939) as
                        | {
                              // 854 obf: bootstrap._efe
                              packet: {
                                  method_151: (arg0: number) => void;
                                  method_215: (arg0: number) => void;
                                  pos: number;
                                  method_149: (arg0: unknown) => void;
                                  method_153: (arg0: number) => void;
                                  method_161: (arg0: number) => void;
                                  method_152: (arg0: number) => void;
                                  method_196: (arg0: unknown) => void;
                                  method_197: (arg0: unknown) => void;
                                  pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_149(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_6973.x;
                var13 = var15.y - ClientWatch.#field_6973.y;
                if (ClientWatch.#field_6973.field_68 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_68: number }).field_68 - ClientWatch.#field_6973.field_68) / 20);
                    var10 += ((var15 as { field_68: number }).field_68 - ClientWatch.#field_6973.field_68) % 20;
                }
                ClientWatch.#field_6973 = var15 as { x: number; y: number; field_68: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_151((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_149(128 + var14);
                    var8!.packet.method_151((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_149(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_153(-0x80000000);
                    } else {
                        var8!.packet.method_153(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_151(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_153(-0x80000000);
                    } else {
                        var8!.packet.method_153(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_1112();
            }
            if (var8 !== undefined) {
                var8.packet.method_161(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_149(Math.floor(var10 / var11));
                var8.packet.method_149(var10 % var11);
                var8.packet.pos = var16;
                var1.method_2436(var8);
            }
        }
        const var17 = ClientWatch.#field_6971.interfaceManager.method_1170();
        if (var17 > 0) {
            const var18 = var1.method_2435(ClientProt.field_2936) as
                | {
                      // 854 obf: bootstrap._efe
                      packet: {
                          method_151: (arg0: number) => void;
                          method_215: (arg0: number) => void;
                          pos: number;
                          method_149: (arg0: unknown) => void;
                          method_153: (arg0: number) => void;
                          method_161: (arg0: number) => void;
                          method_152: (arg0: number) => void;
                          method_196: (arg0: unknown) => void;
                          method_197: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_151(var17 * 4);
            const var19 = ClientWatch.#field_6971.interfaceManager.method_3532();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_6977;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_6977 = var21.timeStamp;
                var18!.packet.method_149(var21.keyCode);
                var18!.packet.method_152(var22);
            }
            var1.method_2436(var18);
        }
        const var23 = ClientWatch.#field_6971.field_2582.method_2360();
        if (ClientWatch.#field_6979 > 0) {
            ClientWatch.#field_6979--;
        }
        if (var23.method_3415() && ClientWatch.#field_6979 <= 0 && var23.ready()) {
            ClientWatch.#field_6979 = ClientWatch.#field_6980;
            var23.method_3416(false);
            var23.method_2363(ClientWatch.#field_6974);
            ClientWatch.#field_6981 = CameraHelpers.method_1941(ClientWatch.#field_6974);
            const var24 = var1.method_2435(ClientProt.field_2942) as
                | {
                      // 854 obf: bootstrap._efe
                      packet: {
                          method_151: (arg0: number) => void;
                          method_215: (arg0: number) => void;
                          pos: number;
                          method_149: (arg0: unknown) => void;
                          method_153: (arg0: number) => void;
                          method_161: (arg0: number) => void;
                          method_152: (arg0: number) => void;
                          method_196: (arg0: unknown) => void;
                          method_197: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_196(ClientWatch.#field_6981.field_1881);
            var24!.packet.method_197(ClientWatch.#field_6981.field_1882);
            var1.method_2436(var24);
        }
        if (document.hasFocus() !== ClientWatch.#field_6972) {
            ClientWatch.#field_6972 = document.hasFocus();
            const var25 = var1.method_2435(ClientProt.field_2941) as
                | {
                      // 854 obf: bootstrap._efe
                      packet: {
                          method_151: (arg0: number) => void;
                          method_215: (arg0: number) => void;
                          pos: number;
                          method_149: (arg0: unknown) => void;
                          method_153: (arg0: number) => void;
                          method_161: (arg0: number) => void;
                          method_152: (arg0: number) => void;
                          method_196: (arg0: unknown) => void;
                          method_197: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_149(ClientWatch.#field_6972 ? 1 : 0);
            var1.method_2436(var25);
        }
        if (ClientWatch.method_3933() !== ClientWatch.#field_6982) {
            ClientWatch.method_2347();
        }
        if (!ClientWatch.#field_6983) {
            const var26 = var1.method_2435(ClientProt.field_2945) as
                | {
                      // 854 obf: bootstrap._efe
                      packet: {
                          method_151: (arg0: number) => void;
                          method_215: (arg0: number) => void;
                          pos: number;
                          method_149: (arg0: unknown) => void;
                          method_153: (arg0: number) => void;
                          method_161: (arg0: number) => void;
                          method_152: (arg0: number) => void;
                          method_196: (arg0: unknown) => void;
                          method_197: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_6971.method_1704() as (
                    { encode$0: () => { getPos: () => unknown; getData: () => unknown } } | { field_1410: { getValue: () => unknown } }
                ) & { encode$0: () => Packet }
            ).encode$0();
            var26!.packet.method_149(var27.getPos());
            var26!.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
            var1.method_2436(var26);
            ClientWatch.#field_6983 = true;
        }
    }

    // 854 obf: bootstrap.gb._nsm
    static method_3933(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 854 obf: bootstrap.gb._nso
    static method_2347(): undefined {
        const var1 = ClientWatch.#field_6971.field_3052.getConnection();
        if (var1 === undefined || !var1.method_2917()) {
            return;
        }
        const var2 = var1.method_2435(ClientProt.field_2944);
        const var3 = ClientWatch.method_3933();
        ClientWatch.#field_6982 = var3;
        var2.packet.method_149(var3 ? 3 : 2);
        {
            var2.packet.method_151(ClientWatch.#field_6971.field_261.getCanvasWidth());
            var2.packet.method_151(ClientWatch.#field_6971.field_261.getCanvasHeight());
            (var2.packet as { method_149: (arg0: unknown) => void }).method_149(
                (
                    ClientWatch.#field_6971.method_1704() as (
                        { encode$0: () => { getPos: () => unknown; getData: () => unknown } } | { field_1410: { getValue: () => unknown } }
                    ) & { field_1410: { getValue: () => unknown } }
                ).field_1410.getValue()
            );
        }
        var1.method_2436(var2);
    }

    // 854 obf: bootstrap.gb._cpn
    static method_2346(arg0: boolean): void {
        ClientWatch.#field_6983 = arg0;
    }
}
