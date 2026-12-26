import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// 858 obf: bootstrap.cas.g
// 858 obf: bootstrap.cas
export class ClientWatch {
    // 858 obf: bootstrap.cas.a
    static #field_4786: {
        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getWorldConnection: () => {
                isConnected: () => boolean;
                createGameMessage: (arg0: unknown) => unknown;
                sendClientMessage: (arg0: { packet: unknown } | undefined) => void;
            };
            getConnection: () => {
                isConnected: () => boolean;
                createGameMessage: (arg0: unknown) => { packet: unknown };
                sendClientMessage: (arg0: { packet: unknown }) => void;
            };
        };
        // 858 obf: bootstrap._cpt
        interfaceManager: { method_666: () => number; method_2445: () => { timeStamp: number; keyCode: number }[] };
        // 858 obf: bootstrap._cpb
        mainLogicManager: {
            method_2342: () => {
                method_2324: () => boolean;
                ready: () => boolean;
                method_2325: (arg0: boolean) => void;
                method_2247: (arg0: Float32Array) => void;
            };
        };

        // 858 obf: bootstrap._clx
        getOptions: () => { encode$0: () => Packet } | { antialiasing: { getValue: () => number } };
        // 858 obf: bootstrap._bg
        field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 858 obf: bootstrap.cas.t
    static #field_4787 = true;

    // 858 obf: bootstrap.cas.i
    static #field_4788 = {
        // 858 obf: bootstrap.cas.x
        x: 0,
        // 858 obf: bootstrap.cas.y
        y: 0,
        // 858 obf: bootstrap.cas._bee
        field_914: -1
    };

    // 858 obf: bootstrap.cas.c
    static readonly #field_4789 = quat4.create();

    // 858 obf: bootstrap.cas.j
    static readonly #field_4790 = vec3.create();

    // 858 obf: bootstrap.cas.k
    static readonly #field_4791 = vec2.create();

    // 858 obf: bootstrap.cas.s
    static #field_4792 = -1;

    // 858 obf: bootstrap.cas.d
    static #field_4793 = -1;

    // 858 obf: bootstrap.cas.r
    static #field_4794 = 0;

    // 858 obf: bootstrap.cas.h
    static readonly #field_4795 = 20;

    // 858 obf: bootstrap.cas.e
    static #field_4796: {
        // 858 obf: bootstrap._cyp
        field_1421: number;
        // 858 obf: bootstrap._cyq
        field_1422: number;
    };

    // 858 obf: bootstrap.cas.q
    static #field_4797 = false;

    // 858 obf: bootstrap.cas.n
    static #field_4798 = true;

    private constructor() {}

    // 858 obf: bootstrap.cas._bf
    // 858 obf: bootstrap.cas.b
    static method_7(arg0: {
        // 858 obf: bootstrap._cli
        getMainState: () => number;
        // 858 obf: bootstrap._cnd
        connectionManager: {
            getWorldConnection: () => {
                isConnected: () => boolean;
                createGameMessage: (arg0: unknown) => unknown;
                sendClientMessage: (arg0: { packet: unknown } | undefined) => void;
            };
            getConnection: () => {
                isConnected: () => boolean;
                createGameMessage: (arg0: unknown) => { packet: unknown };
                sendClientMessage: (arg0: { packet: unknown }) => void;
            };
        };
        // 858 obf: bootstrap._cpt
        interfaceManager: { method_666: () => number; method_2445: () => { timeStamp: number; keyCode: number }[] };
        // 858 obf: bootstrap._cpb
        mainLogicManager: {
            method_2342: () => {
                method_2324: () => boolean;
                ready: () => boolean;
                method_2325: (arg0: boolean) => void;
                method_2247: (arg0: Float32Array) => void;
            };
        };

        // 858 obf: bootstrap._clx
        getOptions: () => { encode$0: () => Packet } | { antialiasing: { getValue: () => number } };
        // 858 obf: bootstrap._bg
        field_33: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_4786 = arg0;
    }

    // 858 obf: bootstrap.cas._cbq
    // 858 obf: bootstrap.cas.m
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.GAME) {
            ClientWatch.method_2584();
        }
    }

    // 858 obf: bootstrap.cas._rv
    static mainLogic(): void {
        if (ClientWatch.#field_4786.getMainState() !== ClientState.GAME) {
            return;
        }
        const var1 = ClientWatch.#field_4786.connectionManager.getWorldConnection();
        if (!var1.isConnected()) {
            return;
        }
        const var2 = Mouse.method_857();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_4793 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_4793;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_4793 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_913) {
                var6 = 1;
            }
            const var7 = var1.createGameMessage(ClientProt.EVENT_MOUSE_CLICK) as
                | {
                      // 858 obf: bootstrap._efb
                      packet: {
                          p4_alt1: (arg0: number) => void;
                          p2_alt1: (arg0: number) => void;
                          pos: number;
                          p1: (arg0: number) => void;
                          p2: (arg0: number) => void;
                          p4: (arg0: number) => void;
                          psize1: (arg0: number) => void;
                          p3: (arg0: number) => void;
                          p2_alt3: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.p4_alt1(var5 | (var4 << 16));
            var7!.packet.p2_alt1(var3 | (var6 << 15));
            var1.sendClientMessage(var7);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_4788.field_914 > 2e3) {
            let var8:
                | {
                      // 858 obf: bootstrap._efb
                      packet: {
                          p4_alt1: (arg0: number) => void;
                          p2_alt1: (arg0: number) => void;
                          pos: number;
                          p1: (arg0: number) => void;
                          p2: (arg0: number) => void;
                          p4: (arg0: number) => void;
                          psize1: (arg0: number) => void;
                          p3: (arg0: number) => void;
                          p2_alt3: (arg0: number) => void;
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
            let var15 = Mouse.method_861();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_4788.x && var15.y === var15.y) {
                    var15 = Mouse.method_861();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.createGameMessage(ClientProt.EVENT_MOUSE_MOVE) as
                        | {
                              // 858 obf: bootstrap._efb
                              packet: {
                                  p4_alt1: (arg0: number) => void;
                                  p2_alt1: (arg0: number) => void;
                                  pos: number;
                                  p1: (arg0: number) => void;
                                  p2: (arg0: number) => void;
                                  p4: (arg0: number) => void;
                                  psize1: (arg0: number) => void;
                                  p3: (arg0: number) => void;
                                  p2_alt3: (arg0: number) => void;
                                  pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.p1(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_4788.x;
                var13 = var15.y - ClientWatch.#field_4788.y;
                if (ClientWatch.#field_4788.field_914 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_914: number }).field_914 - ClientWatch.#field_4788.field_914) / 20);
                    var10 += ((var15 as { field_914: number }).field_914 - ClientWatch.#field_4788.field_914) % 20;
                }
                ClientWatch.#field_4788 = var15 as { x: number; y: number; field_914: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.p2((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.p1(128 + var14);
                    var8!.packet.p2((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.p1(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.p4(-0x80000000);
                    } else {
                        var8!.packet.p4(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.p2(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.p4(-0x80000000);
                    } else {
                        var8!.packet.p4(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_861();
            }
            if (var8 !== undefined) {
                var8.packet.psize1(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.p1(Math.floor(var10 / var11));
                var8.packet.p1(var10 % var11);
                var8.packet.pos = var16;
                var1.sendClientMessage(var8);
            }
        }
        const var17 = ClientWatch.#field_4786.interfaceManager.method_666();
        if (var17 > 0) {
            const var18 = var1.createGameMessage(ClientProt.EVENT_KEYBOARD) as
                | {
                      // 858 obf: bootstrap._efb
                      packet: {
                          p4_alt1: (arg0: number) => void;
                          p2_alt1: (arg0: number) => void;
                          pos: number;
                          p1: (arg0: number) => void;
                          p2: (arg0: number) => void;
                          p4: (arg0: number) => void;
                          psize1: (arg0: number) => void;
                          p3: (arg0: number) => void;
                          p2_alt3: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.p2(var17 * 4);
            const var19 = ClientWatch.#field_4786.interfaceManager.method_2445();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_4792;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_4792 = var21.timeStamp;
                var18!.packet.p1(var21.keyCode);
                var18!.packet.p3(var22);
            }
            var1.sendClientMessage(var18);
        }
        const var23 = ClientWatch.#field_4786.mainLogicManager.method_2342();
        if (ClientWatch.#field_4794 > 0) {
            ClientWatch.#field_4794--;
        }
        if (var23.method_2324() && ClientWatch.#field_4794 <= 0 && var23.ready()) {
            ClientWatch.#field_4794 = ClientWatch.#field_4795;
            var23.method_2325(false);
            var23.method_2247(ClientWatch.#field_4789);
            ClientWatch.#field_4796 = CameraHelpers.method_1390(ClientWatch.#field_4789);
            const var24 = var1.createGameMessage(ClientProt.EVENT_CAMERA_POSITION) as
                | {
                      // 858 obf: bootstrap._efb
                      packet: {
                          p4_alt1: (arg0: number) => void;
                          p2_alt1: (arg0: number) => void;
                          pos: number;
                          p1: (arg0: number) => void;
                          p2: (arg0: number) => void;
                          p4: (arg0: number) => void;
                          psize1: (arg0: number) => void;
                          p3: (arg0: number) => void;
                          p2_alt3: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.p2(ClientWatch.#field_4796.field_1421);
            var24!.packet.p2_alt3(ClientWatch.#field_4796.field_1422);
            var1.sendClientMessage(var24);
        }
        if (document.hasFocus() !== ClientWatch.#field_4787) {
            ClientWatch.#field_4787 = document.hasFocus();
            const var25 = var1.createGameMessage(ClientProt.EVENT_APPLET_FOCUS) as
                | {
                      // 858 obf: bootstrap._efb
                      packet: {
                          p4_alt1: (arg0: number) => void;
                          p2_alt1: (arg0: number) => void;
                          pos: number;
                          p1: (arg0: number) => void;
                          p2: (arg0: number) => void;
                          p4: (arg0: number) => void;
                          psize1: (arg0: number) => void;
                          p3: (arg0: number) => void;
                          p2_alt3: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.p1(ClientWatch.#field_4787 ? 1 : 0);
            var1.sendClientMessage(var25);
        }
        if (ClientWatch.isFullScreen() !== ClientWatch.#field_4797) {
            ClientWatch.method_2584();
        }
        if (!ClientWatch.#field_4798) {
            const var26 = var1.createGameMessage(ClientProt.CLIENT_DETAILOPTIONS_STATUS) as
                | {
                      // 858 obf: bootstrap._efb
                      packet: {
                          p4_alt1: (arg0: number) => void;
                          p2_alt1: (arg0: number) => void;
                          pos: number;
                          p1: (arg0: number) => void;
                          p2: (arg0: number) => void;
                          p4: (arg0: number) => void;
                          psize1: (arg0: number) => void;
                          p3: (arg0: number) => void;
                          p2_alt3: (arg0: number) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_4786.getOptions() as (
                    { encode$0: () => { getPos: () => unknown; getData: () => unknown } } | { antialiasing: { getValue: () => number } }
                ) & { encode$0: () => Packet }
            ).encode$0();
            var26!.packet.p1((var27 as { getPos: () => number }).getPos());
            var26!.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
            var1.sendClientMessage(var26);
            ClientWatch.#field_4798 = true;
        }
    }

    // 858 obf: bootstrap.cas._nso
    static isFullScreen(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 858 obf: bootstrap.cas._nsq
    static method_2584(): undefined {
        const var1 = ClientWatch.#field_4786.connectionManager.getConnection();
        if (var1 === undefined || !var1.isConnected()) {
            return;
        }
        const var2 = var1.createGameMessage(ClientProt.WINDOW_STATUS);
        const var3 = ClientWatch.isFullScreen();
        ClientWatch.#field_4797 = var3;
        (var2.packet as { p1: (arg0: number) => void }).p1(var3 ? 3 : 2);
        {
            (var2.packet as { p2: (arg0: number) => void }).p2(ClientWatch.#field_4786.field_33.getCanvasWidth());
            (var2.packet as { p2: (arg0: number) => void }).p2(ClientWatch.#field_4786.field_33.getCanvasHeight());
            (var2.packet as { p1: (arg0: unknown) => void }).p1(
                (
                    ClientWatch.#field_4786.getOptions() as (
                        { encode$0: () => { getPos: () => unknown; getData: () => unknown } } | { antialiasing: { getValue: () => number } }
                    ) & { antialiasing: { getValue: () => unknown } }
                ).antialiasing.getValue()
            );
        }
        var1.sendClientMessage(var2);
    }

    // 858 obf: bootstrap.cas._cpx
    static setDetailsTransmitted(arg0: boolean): void {
        ClientWatch.#field_4798 = arg0;
    }
}
