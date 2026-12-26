import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 854 obf: bootstrap.bwq
export class ServerConnection {
    // 854 obf: bootstrap.bwq._dxg
    readonly method_3476: () => void;
    readonly #method_7941: () => void;
    readonly #field_2: {
        // 854 obf: bootstrap._dxy
        field_2580: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 854 obf: bootstrap._dwu
              field_2391: number;
              // 854 obf: bootstrap._dwv
              field_2390: string;
          }
        | undefined;
    #field_7 = -1;
    #field_8 = true;
    #field_9 = false;
    #field_10: unknown;
    readonly #field_11;
    #field_12 = 0;
    #field_13 = 0;
    #field_14: Isaac | undefined;
    readonly #field_15;
    #field_16: string | undefined;
    #field_17 = 0;
    #field_18 = 0;

    // 854 obf: bootstrap.bwq.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._dwj
        field_3735: { field_2580: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_2931: () => unknown; method_82: () => void }>(100);
        this.#field_15 = Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_3735 === undefined) {
            throw new Error('1107 ');
        }
        this.#field_2 = arg0.field_3735;
        this.#method_7941 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_1074(var2.packet.getData(), var2.method_2931());
                    var2.method_82();
                }
                this.#field_3.method_1076();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_3476 = this.#method_7941;
    }

    // 854 obf: bootstrap.bwq.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 854 obf: bootstrap.bwq._dwe
    method_2965(): number {
        return this.#field_13;
    }

    // 854 obf: bootstrap.bwq._dwf
    method_3465(): Packet {
        return this.#field_15;
    }

    // 854 obf: bootstrap.bwq._dwg
    method_3466(): number {
        return this.#field_17;
    }

    // 854 obf: bootstrap.bwq._dwi
    method_3467(): number {
        return this.#field_18;
    }

    // 854 obf: bootstrap.bwq._dwl
    method_3468(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('1108 ');
        }
        this.#field_3 = (
            ClientSocket as ((arg0: {
                inBufferSize: number;
                outBufferSize: number;
                bufferWrites: true;
                url: string;
                protocol: string;
            }) => ClientSocket) &
                typeof ClientSocket
        )({
            inBufferSize: 1e6,
            outBufferSize: 1e5,
            bufferWrites: true,
            url: (arg2 ? 'wss://' : 'ws://') + arg0 + ':' + arg1,
            protocol: 'jagex'
        });
    }

    // 854 obf: bootstrap.bwq._dwm
    method_3469(arg0: unknown, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_147(this.#field_14);
    }

    // 854 obf: bootstrap.bwq._dwo
    method_2917(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_974() === this.#field_3.field_1117;
        }
    }

    // 854 obf: bootstrap.bwq._dwq
    method_3470(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_974() === this.#field_3.field_1116;
        }
    }

    // 854 obf: bootstrap.bwq._dwr
    method_3471(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_1072();
        }
    }

    // 854 obf: bootstrap.bwq._dws
    method_3472(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('1109 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 854 obf: bootstrap.bwq._dww
    method_3473(): {
        field_2390:
            | {
                  // 854 obf: bootstrap._dwu
                  field_2391: number;
                  // 854 obf: bootstrap._dwv
                  field_2390: string;
              }
            | undefined;
        field_2391: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_1072() < 1) {
                        return null;
                    }
                    this.#field_15.setPos(0);
                    this.#field_3.read(this.#field_15, 1);
                    this.#field_18++;
                    this.#field_4 = 0;
                    this.#field_8 = false;
                }
                this.#field_15.setPos(0);
                let var1: number;
                if (this.#field_14 !== undefined) {
                    if (this.#field_15.method_171()) {
                        if (this.#field_3.method_1072() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_170();
                } else {
                    if (this.#field_15.method_168()) {
                        if (this.#field_3.method_1072() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_167();
                }
                this.#field_6 = this.#field_2.field_2580[var1] as
                    | {
                          // 854 obf: bootstrap._dwu
                          field_2391: number;
                          // 854 obf: bootstrap._dwv
                          field_2390: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('1110 ' + var1 + '1110 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_2391;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_1072() < 1) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 1);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.g1();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 === -2) {
                if (this.#field_3.method_1072() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_112();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_1072() < this.#field_7) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, this.#field_7);
                this.#field_15.setPos(0);
                this.#field_18 += this.#field_7;
                this.#field_4 = 0;
                this.#field_9 = true;
            }
        } else {
            this.#field_15.setPos(0);
        }
        return {
            field_2390: this.#field_6,
            field_2391: this.#field_7
        };
    }

    // 854 obf: bootstrap.bwq._dwy
    method_3291(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_2390;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 854 obf: bootstrap.bwq._dwz
    method_3474(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7941();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 854 obf: bootstrap.bwq._dxa
    method_3475(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_1075();
        }
    }

    // 854 obf: bootstrap.bwq._dxc
    method_2435(arg0: {
        // 854 obf: bootstrap._dwv
        field_2390: number;
        // 854 obf: bootstrap._dwu
        field_2391: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_2390, arg0.field_2391, this.#field_10);
    }

    // 854 obf: bootstrap.bwq._dxe
    method_2436(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_2932: (arg0: number) => void;
        method_2931: () => unknown;
        method_82: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_2932(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 854 obf: bootstrap.bwq._dxh
    method_3477(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
