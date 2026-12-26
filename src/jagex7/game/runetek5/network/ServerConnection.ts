import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 780 obf: bootstrap.bdp
export class ServerConnection {
    // 780 obf: bootstrap.bdp._dwx
    readonly method_2930: () => void;
    readonly #method_7653: () => void;
    readonly #field_2: {
        // 780 obf: bootstrap._fmy
        field_1492: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 780 obf: bootstrap._dwm
              field_1477: number;
              // 780 obf: bootstrap._dwn
              field_1535: string;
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

    // 780 obf: bootstrap.bdp.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._dwa
        field_3278: { field_1492: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_2788: () => unknown; method_1038: () => void }>(100);
        this.#field_15 = new Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_3278 === undefined) {
            throw new Error('728 ');
        }
        this.#field_2 = arg0.field_3278;
        this.#method_7653 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_2915(var2.packet.getData(), var2.method_2788());
                    var2.method_1038();
                }
                this.#field_3.method_2892();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_2930 = this.#method_7653;
    }

    // 780 obf: bootstrap.bdp.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 780 obf: bootstrap.bdp._dvt
    method_2918(): number {
        return this.#field_13;
    }

    // 780 obf: bootstrap.bdp._dvu
    method_2919(): Packet {
        return this.#field_15;
    }

    // 780 obf: bootstrap.bdp._dvw
    method_2920(): number {
        return this.#field_17;
    }

    // 780 obf: bootstrap.bdp._dvy
    method_2921(): number {
        return this.#field_18;
    }

    // 780 obf: bootstrap.bdp._dwc
    method_2922(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('729 ');
        }
        this.#field_3 = new ClientSocket({
            inBufferSize: 1e6,
            outBufferSize: 1e5,
            bufferWrites: true,
            url: (arg2 ? 'wss://' : 'ws://') + arg0 + ':' + arg1,
            protocol: 'jagex'
        });
    }

    // 780 obf: bootstrap.bdp._dwd
    method_2923(arg0: Isaac | undefined, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_284(this.#field_14);
    }

    // 780 obf: bootstrap.bdp._dwe
    method_1556(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1771() === this.#field_3.field_3274;
        }
    }

    // 780 obf: bootstrap.bdp._dwg
    method_2924(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1771() === this.#field_3.field_3273;
        }
    }

    // 780 obf: bootstrap.bdp._dwi
    method_2925(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_2913();
        }
    }

    // 780 obf: bootstrap.bdp._dwk
    method_2926(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('730 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 780 obf: bootstrap.bdp._dwo
    method_2927(): {
        field_1535:
            | {
                  // 780 obf: bootstrap._dwm
                  field_1477: number;
                  // 780 obf: bootstrap._dwn
                  field_1535: string;
              }
            | undefined;
        field_1477: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_2913() < 1) {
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
                    if (this.#field_15.method_311()) {
                        if (this.#field_3.method_2913() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_310();
                } else {
                    if (this.#field_15.method_307()) {
                        if (this.#field_3.method_2913() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_306();
                }
                this.#field_6 = this.#field_2.field_1492[var1] as
                    | {
                          // 780 obf: bootstrap._dwm
                          field_1477: number;
                          // 780 obf: bootstrap._dwn
                          field_1535: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('731 ' + var1 + '731 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_1477;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_2913() < 1) {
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
                if (this.#field_3.method_2913() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_69();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_2913() < this.#field_7) {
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
            field_1535: this.#field_6,
            field_1477: this.#field_7
        };
    }

    // 780 obf: bootstrap.bdp._dwq
    method_2891(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_1535;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 780 obf: bootstrap.bdp._dwr
    method_2928(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7653();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 780 obf: bootstrap.bdp._dws
    method_2929(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_2916();
        }
    }

    // 780 obf: bootstrap.bdp._dwu
    method_1557(arg0: {
        // 780 obf: bootstrap._dwn
        field_1535: number;
        // 780 obf: bootstrap._dwm
        field_1477: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_1535, arg0.field_1477, this.#field_10);
    }

    // 780 obf: bootstrap.bdp._dww
    method_1558(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_2789: (arg0: number) => void;
        method_2788: () => unknown;
        method_1038: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_2789(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 780 obf: bootstrap.bdp._dwy
    method_2931(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
