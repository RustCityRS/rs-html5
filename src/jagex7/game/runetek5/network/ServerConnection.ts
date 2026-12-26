import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 855 obf: bootstrap.jc
export class ServerConnection {
    // 855 obf: bootstrap.jc._dwp
    readonly method_3127: () => void;
    readonly #method_7940: () => void;
    readonly #field_2: {
        // 855 obf: bootstrap._dxj
        field_1556: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 855 obf: bootstrap._dwc
              field_1436: number;
              // 855 obf: bootstrap._dwe
              field_1435: string;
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

    // 855 obf: bootstrap.jc.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._dvs
        field_3662: { field_1556: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_3119: () => unknown; method_942: () => void }>(100);
        this.#field_15 = Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_3662 === undefined) {
            throw new Error('898 ');
        }
        this.#field_2 = arg0.field_3662;
        this.#method_7940 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_1508(var2.packet.getData(), var2.method_3119());
                    var2.method_942();
                }
                this.#field_3.method_1510();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_3127 = this.#method_7940;
    }

    // 855 obf: bootstrap.jc.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 855 obf: bootstrap.jc._dvl
    method_3536(): number {
        return this.#field_13;
    }

    // 855 obf: bootstrap.jc._dvn
    method_3131(): Packet {
        return this.#field_15;
    }

    // 855 obf: bootstrap.jc._dvp
    method_3616(): number {
        return this.#field_17;
    }

    // 855 obf: bootstrap.jc._dvr
    method_3617(): number {
        return this.#field_18;
    }

    // 855 obf: bootstrap.jc._dvu
    method_3125(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('899 ');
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

    // 855 obf: bootstrap.jc._dvv
    method_3130(arg0: unknown, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_633(this.#field_14);
    }

    // 855 obf: bootstrap.jc._dvx
    method_2383(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1507() === this.#field_3.field_1692;
        }
    }

    // 855 obf: bootstrap.jc._dvz
    method_3141(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1507() === this.#field_3.field_1691;
        }
    }

    // 855 obf: bootstrap.jc._dwa
    method_3128(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_1505();
        }
    }

    // 855 obf: bootstrap.jc._dwb
    method_3129(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('900 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 855 obf: bootstrap.jc._dwf
    method_3618(): {
        field_1435:
            | {
                  // 855 obf: bootstrap._dwc
                  field_1436: number;
                  // 855 obf: bootstrap._dwe
                  field_1435: string;
              }
            | undefined;
        field_1436: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_1505() < 1) {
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
                    if (this.#field_15.method_657()) {
                        if (this.#field_3.method_1505() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_656();
                } else {
                    if (this.#field_15.method_653()) {
                        if (this.#field_3.method_1505() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_652();
                }
                this.#field_6 = this.#field_2.field_1556[var1] as
                    | {
                          // 855 obf: bootstrap._dwc
                          field_1436: number;
                          // 855 obf: bootstrap._dwe
                          field_1435: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('901 ' + var1 + '901 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_1436;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_1505() < 1) {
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
                if (this.#field_3.method_1505() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_142();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_1505() < this.#field_7) {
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
            field_1435: this.#field_6,
            field_1436: this.#field_7
        };
    }

    // 855 obf: bootstrap.jc._dwh
    method_2807(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_1435;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 855 obf: bootstrap.jc._dwj
    method_3124(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7940();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 855 obf: bootstrap.jc._dwk
    method_3619(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_1509();
        }
    }

    // 855 obf: bootstrap.jc._dwl
    method_1157(arg0: {
        // 855 obf: bootstrap._dwe
        field_1435: number;
        // 855 obf: bootstrap._dwc
        field_1436: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_1435, arg0.field_1436, this.#field_10);
    }

    // 855 obf: bootstrap.jc._dwn
    method_1156(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_3120: (arg0: number) => void;
        method_3119: () => unknown;
        method_942: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_3120(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 855 obf: bootstrap.jc._dwr
    method_3126(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
