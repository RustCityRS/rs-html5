import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 858 obf: bootstrap.bys
export class ServerConnection {
    // 858 obf: bootstrap.bys._dxe
    readonly flush: () => void;
    readonly #method_6697: () => void;
    readonly #field_2: {
        // 858 obf: bootstrap._sb
        byId: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 858 obf: bootstrap._dws
              protSize: number;
              // 858 obf: bootstrap._dwt
              protID: string;
          }
        | undefined;
    #field_7 = -1;
    #field_8 = true;
    #field_9 = false;
    #field_10: Isaac | undefined;
    readonly #field_11;
    #field_12 = 0;
    #field_13 = 0;
    #field_14: Isaac | undefined;
    readonly #field_15;
    #field_16: string | undefined;
    #field_17 = 0;
    #field_18 = 0;

    // 858 obf: bootstrap.bys.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._dwk
        field_2325: { byId: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_1430: () => unknown; recycle: () => void }>(100);
        this.#field_15 = new Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_2325 === undefined) {
            throw new Error('971 ');
        }
        this.#field_2 = arg0.field_2325;
        this.#method_6697 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_1023(var2.packet.getData(), var2.method_1430());
                    var2.recycle();
                }
                this.#field_3.method_1016();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.flush = this.#method_6697;
    }

    // 858 obf: bootstrap.bys.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 858 obf: bootstrap.bys._dwf
    method_2779(): number {
        return this.#field_13;
    }

    // 858 obf: bootstrap.bys._dwg
    method_2007(): Packet {
        return this.#field_15;
    }

    // 858 obf: bootstrap.bys._dwh
    getSentBytes(): number {
        return this.#field_17;
    }

    // 858 obf: bootstrap.bys._dwi
    getReceivedBytes(): number {
        return this.#field_18;
    }

    // 858 obf: bootstrap.bys._dwl
    method_2003(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('972 ');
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

    // 858 obf: bootstrap.bys._dwm
    setCiphers(arg0: Isaac | undefined, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.setCipher(this.#field_14);
    }

    // 858 obf: bootstrap.bys._dwo
    isConnected(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.getStatus() === this.#field_3.field_1031;
        }
    }

    // 858 obf: bootstrap.bys._dwp
    method_2012(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.getStatus() === this.#field_3.field_1030;
        }
    }

    // 858 obf: bootstrap.bys._dwq
    method_2005(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_1017();
        }
    }

    // 858 obf: bootstrap.bys._dwr
    method_2006(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('973 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 858 obf: bootstrap.bys._dwv
    method_2780(): {
        protID:
            | {
                  // 858 obf: bootstrap._dws
                  protSize: number;
                  // 858 obf: bootstrap._dwt
                  protID: string;
              }
            | undefined;
        protSize: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_1017() < 1) {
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
                    if (this.#field_15.checkSmart1or2enc()) {
                        if (this.#field_3.method_1017() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.gSmart1or2enc();
                } else {
                    if (this.#field_15.checkSmart1or2()) {
                        if (this.#field_3.method_1017() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.gSmart1or2();
                }
                this.#field_6 = this.#field_2.byId[var1] as
                    | {
                          // 858 obf: bootstrap._dws
                          protSize: number;
                          // 858 obf: bootstrap._dwt
                          protID: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('974 ' + var1 + '974 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.protSize;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_1017() < 1) {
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
                if (this.#field_3.method_1017() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.g2();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_1017() < this.#field_7) {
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
            protID: this.#field_6,
            protSize: this.#field_7
        };
    }

    // 858 obf: bootstrap.bys._dww
    method_2684(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.protID;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 858 obf: bootstrap.bys._dwy
    method_2002(): void {
        if (this.#field_3 !== undefined) {
            this.#method_6697();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 858 obf: bootstrap.bys._dxa
    method_2781(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_1024();
        }
    }

    // 858 obf: bootstrap.bys._dxb
    createGameMessage(arg0: {
        // 858 obf: bootstrap._dwt
        protID: number;
        // 858 obf: bootstrap._dws
        protSize: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.protID, arg0.protSize, this.#field_10);
    }

    // 858 obf: bootstrap.bys._dxd
    sendClientMessage(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_1431: (arg0: number) => void;
        method_1430: () => unknown;
        recycle: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_1431(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 858 obf: bootstrap.bys._dxf
    method_2004(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
