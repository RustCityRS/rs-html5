import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 783 obf: bootstrap.iv
export class ServerConnection {
    // 783 obf: bootstrap.iv._dwc
    readonly method_2859: () => void;
    readonly #method_7641: () => void;
    readonly #field_2: {
        // 783 obf: bootstrap._fmu
        field_820: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 783 obf: bootstrap._dvr
              field_2067: number;
              // 783 obf: bootstrap._dvs
              field_2066: string;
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

    // 783 obf: bootstrap.iv.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._dvg
        field_3557: { field_820: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_2582: () => unknown; method_1261: () => void }>(100);
        this.#field_15 = new Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_3557 === undefined) {
            throw new Error('1004 ');
        }
        this.#field_2 = arg0.field_3557;
        this.#method_7641 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_2844(var2.packet.getData(), var2.method_2582());
                    var2.method_1261();
                }
                this.#field_3.method_2683();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_2859 = this.#method_7641;
    }

    // 783 obf: bootstrap.iv.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 783 obf: bootstrap.iv._dva
    method_2621(): number {
        return this.#field_13;
    }

    // 783 obf: bootstrap.iv._dvb
    method_3264(): Packet {
        return this.#field_15;
    }

    // 783 obf: bootstrap.iv._dvd
    method_3265(): number {
        return this.#field_17;
    }

    // 783 obf: bootstrap.iv._dvf
    method_3266(): number {
        return this.#field_18;
    }

    // 783 obf: bootstrap.iv._dvh
    method_2857(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('1005 ');
        }
        this.#field_3 = new ClientSocket({
            inBufferSize: 1e6,
            outBufferSize: 1e5,
            bufferWrites: true,
            url: (arg2 ? 'wss://' : 'ws://') + arg0 + ':' + arg1,
            protocol: 'jagex'
        });
    }

    // 783 obf: bootstrap.iv._dvj
    method_2862(arg0: Isaac | undefined, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_452(this.#field_14);
    }

    // 783 obf: bootstrap.iv._dvk
    method_2259(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1769() === this.#field_3.field_3202;
        }
    }

    // 783 obf: bootstrap.iv._dvm
    method_3267(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1769() === this.#field_3.field_3201;
        }
    }

    // 783 obf: bootstrap.iv._dvn
    method_2860(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_1762();
        }
    }

    // 783 obf: bootstrap.iv._dvp
    method_2861(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('1006 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 783 obf: bootstrap.iv._dvt
    method_3268(): {
        field_2066:
            | {
                  // 783 obf: bootstrap._dvr
                  field_2067: number;
                  // 783 obf: bootstrap._dvs
                  field_2066: string;
              }
            | undefined;
        field_2067: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_1762() < 1) {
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
                    if (this.#field_15.method_478()) {
                        if (this.#field_3.method_1762() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_477();
                } else {
                    if (this.#field_15.method_474()) {
                        if (this.#field_3.method_1762() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_473();
                }
                this.#field_6 = this.#field_2.field_820[var1] as
                    | {
                          // 783 obf: bootstrap._dvr
                          field_2067: number;
                          // 783 obf: bootstrap._dvs
                          field_2066: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('1007 ' + var1 + '1007 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_2067;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_1762() < 1) {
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
                if (this.#field_3.method_1762() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_171();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_1762() < this.#field_7) {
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
            field_2066: this.#field_6,
            field_2067: this.#field_7
        };
    }

    // 783 obf: bootstrap.iv._dvu
    method_2682(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_2066;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 783 obf: bootstrap.iv._dvw
    method_2856(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7641();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 783 obf: bootstrap.iv._dvx
    method_3269(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_2845();
        }
    }

    // 783 obf: bootstrap.iv._dvz
    method_2172(arg0: {
        // 783 obf: bootstrap._dvs
        field_2066: number;
        // 783 obf: bootstrap._dvr
        field_2067: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_2066, arg0.field_2067, this.#field_10);
    }

    // 783 obf: bootstrap.iv._dwb
    method_2173(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_2583: (arg0: number) => void;
        method_2582: () => unknown;
        method_1261: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_2583(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 783 obf: bootstrap.iv._dwd
    method_2858(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
