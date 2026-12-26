import type { ServerConnection } from '../../../game/runetek5/network/ServerConnection';
import type { Packet } from '../../../bytepacking/Packet';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { quat4 } from '../../../glMatrix/quat4';
import { vec2 } from '../../../glMatrix/vec2';
import { vec3 } from '../../../glMatrix/vec3';
import { ClientState } from '../../ClientState';

// Candidate method: _nss = isFullScreen

// 855 obf: bootstrap.bsr.e
// 855 obf: bootstrap.bsr
export class ClientWatch {
    // 855 obf: bootstrap.bsr.m
    static #field_6173: {
        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1155: () => {
                method_2383: () => boolean;
                method_1157: (arg0: unknown) => unknown;
                method_1156: (arg0: { packet: unknown } | undefined) => void;
            };
            method_1256: () => ServerConnection;
        };
        // 855 obf: bootstrap._coj
        interfaceManager: { method_289: () => number; method_3306: () => { timeStamp: number; keyCode: unknown }[] };
        // 855 obf: bootstrap._cnr
        field_2774: {
            method_2393: () => {
                method_2361: () => boolean;
                ready: () => boolean;
                method_2362: (arg0: boolean) => void;
                method_2208: (arg0: Float32Array) => void;
            };
        };

        // 855 obf: bootstrap._ckn
        method_1315: () => { encode$0: () => Packet } | { field_1904: { getValue: () => unknown } };
        // 855 obf: bootstrap._bi
        field_129: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    };

    // 855 obf: bootstrap.bsr.t
    static #field_6174 = true;

    // 855 obf: bootstrap.bsr.h
    static #field_6175 = {
        // 855 obf: bootstrap.bsr.x
        x: 0,
        // 855 obf: bootstrap.bsr.y
        y: 0,
        // 855 obf: bootstrap.bsr._bdq
        field_429: -1
    };

    // 855 obf: bootstrap.bsr.c
    static readonly #field_6176 = quat4.create();

    // 855 obf: bootstrap.bsr.j
    static readonly #field_6177 = vec3.create();

    // 855 obf: bootstrap.bsr.k
    static readonly #field_6178 = vec2.create();

    // 855 obf: bootstrap.bsr.s
    static #field_6179 = -1;

    // 855 obf: bootstrap.bsr.b
    static #field_6180 = -1;

    // 855 obf: bootstrap.bsr.r
    static #field_6181 = 0;

    // 855 obf: bootstrap.bsr.g
    static readonly #field_6182 = 20;

    // 855 obf: bootstrap.bsr.d
    static #field_6183: {
        // 855 obf: bootstrap._cxv
        field_2434: unknown;
        // 855 obf: bootstrap._cxu
        field_2433: unknown;
    };

    // 855 obf: bootstrap.bsr.q
    static #field_6184 = false;

    // 855 obf: bootstrap.bsr.n
    static #field_6185 = true;

    private constructor() {}

    // 855 obf: bootstrap.bsr._bg
    // 855 obf: bootstrap.bsr.a
    static method_1(arg0: {
        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._clt
        field_1579: {
            method_1155: () => {
                method_2383: () => boolean;
                method_1157: (arg0: unknown) => unknown;
                method_1156: (arg0: { packet: unknown } | undefined) => void;
            };
            method_1256: () => ServerConnection;
        };
        // 855 obf: bootstrap._coj
        interfaceManager: { method_289: () => number; method_3306: () => { timeStamp: number; keyCode: unknown }[] };
        // 855 obf: bootstrap._cnr
        field_2774: {
            method_2393: () => {
                method_2361: () => boolean;
                ready: () => boolean;
                method_2362: (arg0: boolean) => void;
                method_2208: (arg0: Float32Array) => void;
            };
        };

        // 855 obf: bootstrap._ckn
        method_1315: () => { encode$0: () => Packet } | { field_1904: { getValue: () => unknown } };
        // 855 obf: bootstrap._bi
        field_129: { getCanvasWidth: () => number; getCanvasHeight: () => number };
    }): void {
        ClientWatch.#field_6173 = arg0;
    }

    // 855 obf: bootstrap.bsr._cag
    // 855 obf: bootstrap.bsr.i
    static changeMainState(arg0: unknown, arg1: number): void {
        if (arg1 === ClientState.field_787) {
            ClientWatch.method_3491();
        }
    }

    // 855 obf: bootstrap.bsr._rw
    static method_124(): void {
        if (ClientWatch.#field_6173.getMainState() !== ClientState.field_787) {
            return;
        }
        const var1 = ClientWatch.#field_6173.field_1579.method_1155();
        if (!var1.method_2383()) {
            return;
        }
        const var2 = Mouse.method_223();
        if (var2 !== undefined) {
            let var3 = 32767;
            if (ClientWatch.#field_6180 !== -1) {
                var3 = (var2 as { timeStamp: number }).timeStamp - ClientWatch.#field_6180;
                if (var3 > 32767) {
                    var3 = 32767;
                }
            }
            ClientWatch.#field_6180 = (var2 as { timeStamp: number }).timeStamp;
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
            if (var6 === Mouse.field_428) {
                var6 = 1;
            }
            const var7 = var1.method_1157(ClientProt.field_1438) as
                | {
                      // 855 obf: bootstrap._eem
                      packet: {
                          method_188: (arg0: number) => void;
                          method_685: (arg0: number) => void;
                          pos: number;
                          method_179: (arg0: unknown) => void;
                          method_178: (arg0: number) => void;
                          method_645: (arg0: number) => void;
                          method_636: (arg0: number) => void;
                          method_683: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var7!.packet.method_188(var5 | (var4 << 16));
            var7!.packet.method_685(var3 | (var6 << 15));
            var1.method_1156(var7);
        }
        if (var2 !== undefined || Date.now() - ClientWatch.#field_6175.field_429 > 2e3) {
            let var8:
                | {
                      // 855 obf: bootstrap._eem
                      packet: {
                          method_188: (arg0: number) => void;
                          method_685: (arg0: number) => void;
                          pos: number;
                          method_179: (arg0: number) => void;
                          method_178: (arg0: number) => void;
                          method_645: (arg0: number) => void;
                          method_636: (arg0: number) => void;
                          method_683: (arg0: number) => void;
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
            let var15 = Mouse.method_227();
            while (var15 !== undefined) {
                if (var8 !== undefined && var8.packet.pos - var9 >= 246) {
                    break;
                }
                var15.x = Math.max(-1, Math.min(65534, var15.x));
                var15.y = Math.max(-1, Math.min(65534, var15.y));
                if (var15.x === ClientWatch.#field_6175.x && var15.y === var15.y) {
                    var15 = Mouse.method_227();
                    continue;
                }
                if (var8 === undefined) {
                    var8 = var1.method_1157(ClientProt.field_1440) as
                        | {
                              // 855 obf: bootstrap._eem
                              packet: {
                                  method_188: (arg0: number) => void;
                                  method_685: (arg0: number) => void;
                                  pos: number;
                                  method_179: (arg0: unknown) => void;
                                  method_178: (arg0: number) => void;
                                  method_645: (arg0: number) => void;
                                  method_636: (arg0: number) => void;
                                  method_683: (arg0: unknown) => void;
                                  pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                              };
                          }
                        | undefined;
                    var8!.packet.method_179(0);
                    var9 = var8!.packet.pos;
                    var8!.packet.pos += 2;
                    var10 = 0;
                    var11 = 0;
                }
                var12 = var15.x - ClientWatch.#field_6175.x;
                var13 = var15.y - ClientWatch.#field_6175.y;
                if (ClientWatch.#field_6175.field_429 === -1) {
                    var12 = var15.x;
                    var13 = var15.y;
                    var14 = 8191;
                } else {
                    var14 = Math.floor(((var15 as { field_429: number }).field_429 - ClientWatch.#field_6175.field_429) / 20);
                    var10 += ((var15 as { field_429: number }).field_429 - ClientWatch.#field_6175.field_429) % 20;
                }
                ClientWatch.#field_6175 = var15 as { x: number; y: number; field_429: number };
                if (var14 < 8 && var12 >= -32 && var12 <= 31 && var13 >= -32 && var13 <= 31) {
                    var12 += 32;
                    var13 += 32;
                    var8!.packet.method_178((var14 << 12) + (var12 << 6) + var13);
                } else if (var14 < 32 && var12 >= -128 && var12 <= 127 && var13 >= -128 && var13 <= 127) {
                    var12 += 128;
                    var13 += 128;
                    var8!.packet.method_179(128 + var14);
                    var8!.packet.method_178((var12 << 8) + var13);
                } else if (var14 < 32) {
                    var8!.packet.method_179(192 + var14);
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_188(-0x80000000);
                    } else {
                        var8!.packet.method_188(var15.x | (var15.y << 16));
                    }
                } else {
                    var8!.packet.method_178(57344 + (var14 & 8191));
                    if (var15.x === -1 || var15.y === -1) {
                        var8!.packet.method_188(-0x80000000);
                    } else {
                        var8!.packet.method_188(var15.x | (var15.y << 16));
                    }
                }

                var11++;
                var15 = Mouse.method_227();
            }
            if (var8 !== undefined) {
                var8.packet.method_645(var8.packet.pos - var9);
                const var16 = var8.packet.pos;
                var8.packet.pos = var9;
                var8.packet.method_179(Math.floor(var10 / var11));
                var8.packet.method_179(var10 % var11);
                var8.packet.pos = var16;
                var1.method_1156(var8);
            }
        }
        const var17 = ClientWatch.#field_6173.interfaceManager.method_289();
        if (var17 > 0) {
            const var18 = var1.method_1157(ClientProt.field_1437) as
                | {
                      // 855 obf: bootstrap._eem
                      packet: {
                          method_188: (arg0: number) => void;
                          method_685: (arg0: number) => void;
                          pos: number;
                          method_179: (arg0: unknown) => void;
                          method_178: (arg0: number) => void;
                          method_645: (arg0: number) => void;
                          method_636: (arg0: number) => void;
                          method_683: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var18!.packet.method_178(var17 * 4);
            const var19 = ClientWatch.#field_6173.interfaceManager.method_3306();
            for (let var20 = 0; var20 < var17; var20++) {
                const var21 = var19[var20];
                let var22 = var21.timeStamp - ClientWatch.#field_6179;
                if (var22 > 0xffffff) {
                    var22 = 0xffffff;
                }
                ClientWatch.#field_6179 = var21.timeStamp;
                var18!.packet.method_179(var21.keyCode);
                var18!.packet.method_636(var22);
            }
            var1.method_1156(var18);
        }
        const var23 = ClientWatch.#field_6173.field_2774.method_2393();
        if (ClientWatch.#field_6181 > 0) {
            ClientWatch.#field_6181--;
        }
        if (var23.method_2361() && ClientWatch.#field_6181 <= 0 && var23.ready()) {
            ClientWatch.#field_6181 = ClientWatch.#field_6182;
            var23.method_2362(false);
            var23.method_2208(ClientWatch.#field_6176);
            ClientWatch.#field_6183 = CameraHelpers.method_2201(ClientWatch.#field_6176);
            const var24 = var1.method_1157(ClientProt.field_1443) as
                | {
                      // 855 obf: bootstrap._eem
                      packet: {
                          method_188: (arg0: number) => void;
                          method_685: (arg0: number) => void;
                          pos: number;
                          method_179: (arg0: unknown) => void;
                          method_178: (arg0: number) => void;
                          method_645: (arg0: number) => void;
                          method_636: (arg0: number) => void;
                          method_683: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var24!.packet.method_683(ClientWatch.#field_6183.field_2434);
            var24!.packet.method_683(ClientWatch.#field_6183.field_2433);
            var1.method_1156(var24);
        }
        if (document.hasFocus() !== ClientWatch.#field_6174) {
            ClientWatch.#field_6174 = document.hasFocus();
            const var25 = var1.method_1157(ClientProt.field_1442) as
                | {
                      // 855 obf: bootstrap._eem
                      packet: {
                          method_188: (arg0: number) => void;
                          method_685: (arg0: number) => void;
                          pos: number;
                          method_179: (arg0: unknown) => void;
                          method_178: (arg0: number) => void;
                          method_645: (arg0: number) => void;
                          method_636: (arg0: number) => void;
                          method_683: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            var25!.packet.method_179(ClientWatch.#field_6174 ? 1 : 0);
            var1.method_1156(var25);
        }
        if (ClientWatch.method_3492() !== ClientWatch.#field_6184) {
            ClientWatch.method_3491();
        }
        if (!ClientWatch.#field_6185) {
            const var26 = var1.method_1157(ClientProt.field_1446) as
                | {
                      // 855 obf: bootstrap._eem
                      packet: {
                          method_188: (arg0: number) => void;
                          method_685: (arg0: number) => void;
                          pos: number;
                          method_179: (arg0: unknown) => void;
                          method_178: (arg0: number) => void;
                          method_645: (arg0: number) => void;
                          method_636: (arg0: number) => void;
                          method_683: (arg0: unknown) => void;
                          pArrayBuffer: (arg0: unknown, arg1: number, arg2: unknown) => void;
                      };
                  }
                | undefined;
            const var27 = (
                ClientWatch.#field_6173.method_1315() as (
                    { encode$0: () => { getPos: () => unknown; getData: () => unknown } } | { field_1904: { getValue: () => unknown } }
                ) & { encode$0: () => Packet }
            ).encode$0();
            var26!.packet.method_179(var27.getPos());
            var26!.packet.pArrayBuffer(var27.getData(), 0, var27.getPos());
            var1.method_1156(var26);
            ClientWatch.#field_6185 = true;
        }
    }

    // 855 obf: bootstrap.bsr._nss
    static method_3492(): boolean {
        return Boolean(
            document.fullscreenElement ??
            (document as typeof document & { fullScreen: boolean | undefined }).fullScreen ??
            (document as typeof document & { webkitIsFullScreen: boolean | undefined }).webkitIsFullScreen ??
            (document as typeof document & { mozFullScreen: boolean | undefined }).mozFullScreen
        );
    }

    // 855 obf: bootstrap.bsr._nst
    static method_3491(): undefined {
        const var1 = ClientWatch.#field_6173.field_1579.method_1256();
        if (var1 === undefined || !var1.method_2383()) {
            return;
        }
        const var2 = var1.method_1157(ClientProt.field_1445);
        const var3 = ClientWatch.method_3492();
        ClientWatch.#field_6184 = var3;
        var2.packet.method_179(var3 ? 3 : 2);
        {
            var2.packet.method_178(ClientWatch.#field_6173.field_129.getCanvasWidth());
            var2.packet.method_178(ClientWatch.#field_6173.field_129.getCanvasHeight());
            (var2.packet as { method_179: (arg0: unknown) => void }).method_179(
                (
                    ClientWatch.#field_6173.method_1315() as (
                        { encode$0: () => { getPos: () => unknown; getData: () => unknown } } | { field_1904: { getValue: () => unknown } }
                    ) & { field_1904: { getValue: () => unknown } }
                ).field_1904.getValue()
            );
        }
        var1.method_1156(var2);
    }

    // 855 obf: bootstrap.bsr._cou
    static method_3493(arg0: boolean): void {
        ClientWatch.#field_6185 = arg0;
    }
}
