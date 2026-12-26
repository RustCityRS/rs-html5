import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 831 obf: bootstrap.qc
export class ServerConnection {
    // 831 obf: bootstrap.qc._dzz
    readonly method_2386: () => void;
    readonly #method_7856: () => void;
    readonly #field_2: {
        // 831 obf: bootstrap._eas
        field_285: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 831 obf: bootstrap._dzo
              field_106: number;
              // 831 obf: bootstrap._dzq
              field_105: string;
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

    // 831 obf: bootstrap.qc.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._dzc
        field_2817: { field_285: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_2368: () => unknown; method_1007: () => void }>(100);
        this.#field_15 = new Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_2817 === undefined) {
            throw new Error('107 ');
        }
        this.#field_2 = arg0.field_2817;
        this.#method_7856 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_1203(var2.packet.getData(), var2.method_2368());
                    var2.method_1007();
                }
                this.#field_3.method_1205();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_2386 = this.#method_7856;
    }

    // 831 obf: bootstrap.qc.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 831 obf: bootstrap.qc._dyv
    method_2370(): number {
        return this.#field_13;
    }

    // 831 obf: bootstrap.qc._dyx
    method_2371(): Packet {
        return this.#field_15;
    }

    // 831 obf: bootstrap.qc._dyz
    method_2372(): number {
        return this.#field_17;
    }

    // 831 obf: bootstrap.qc._dza
    method_2373(): number {
        return this.#field_18;
    }

    // 831 obf: bootstrap.qc._dze
    method_2374(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('108 ');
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

    // 831 obf: bootstrap.qc._dzg
    method_2375(arg0: Isaac | undefined, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_208(this.#field_14);
    }

    // 831 obf: bootstrap.qc._dzh
    method_2376(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1202() === this.#field_3.field_1642;
        }
    }

    // 831 obf: bootstrap.qc._dzj
    method_2377(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1202() === this.#field_3.field_1641;
        }
    }

    // 831 obf: bootstrap.qc._dzk
    method_2378(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_1197();
        }
    }

    // 831 obf: bootstrap.qc._dzm
    method_2379(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('109 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 831 obf: bootstrap.qc._dzr
    method_2380(): {
        field_105:
            | {
                  // 831 obf: bootstrap._dzo
                  field_106: number;
                  // 831 obf: bootstrap._dzq
                  field_105: string;
              }
            | undefined;
        field_106: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_1197() < 1) {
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
                    if (this.#field_15.method_237()) {
                        if (this.#field_3.method_1197() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_236();
                } else {
                    if (this.#field_15.method_233()) {
                        if (this.#field_3.method_1197() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_232();
                }
                this.#field_6 = this.#field_2.field_285[var1] as
                    | {
                          // 831 obf: bootstrap._dzo
                          field_106: number;
                          // 831 obf: bootstrap._dzq
                          field_105: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('110 ' + var1 + '110 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_106;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_1197() < 1) {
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
                if (this.#field_3.method_1197() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_226();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_1197() < this.#field_7) {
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
            field_105: this.#field_6,
            field_106: this.#field_7
        };
    }

    // 831 obf: bootstrap.qc._dzt
    method_2381(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_105;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 831 obf: bootstrap.qc._dzu
    method_2382(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7856();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 831 obf: bootstrap.qc._dzv
    method_2383(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_1204();
        }
    }

    // 831 obf: bootstrap.qc._dzx
    method_2384(arg0: {
        // 831 obf: bootstrap._dzq
        field_105: number;
        // 831 obf: bootstrap._dzo
        field_106: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_105, arg0.field_106, this.#field_10);
    }

    // 831 obf: bootstrap.qc._dzy
    method_2385(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_2369: (arg0: number) => void;
        method_2368: () => unknown;
        method_1007: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_2369(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 831 obf: bootstrap.qc._eaa
    method_2387(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
