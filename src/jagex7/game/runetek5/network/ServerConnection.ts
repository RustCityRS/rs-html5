import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 789 obf: bootstrap.bww
export class ServerConnection {
    // 789 obf: bootstrap.bww._dxh
    readonly method_2252: () => void;
    readonly #method_7861: () => void;
    readonly #field_2: {
        // 789 obf: bootstrap._dyf
        field_2151: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 789 obf: bootstrap._dwx
              field_2252: number;
              // 789 obf: bootstrap._dwz
              field_2251: string;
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

    // 789 obf: bootstrap.bww.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._dwn
        field_4049: { field_2151: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_2077: () => unknown; method_541: () => void }>(100);
        this.#field_15 = new Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_4049 === undefined) {
            throw new Error('542 ');
        }
        this.#field_2 = arg0.field_4049;
        this.#method_7861 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_2214(var2.packet.getData(), var2.method_2077());
                    var2.method_541();
                }
                this.#field_3.method_2216();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_2252 = this.#method_7861;
    }

    // 789 obf: bootstrap.bww.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 789 obf: bootstrap.bww._dwi
    method_2749(): number {
        return this.#field_13;
    }

    // 789 obf: bootstrap.bww._dwj
    method_3779(): Packet {
        return this.#field_15;
    }

    // 789 obf: bootstrap.bww._dwl
    method_3780(): number {
        return this.#field_17;
    }

    // 789 obf: bootstrap.bww._dwm
    method_3781(): number {
        return this.#field_18;
    }

    // 789 obf: bootstrap.bww._dwo
    method_2249(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('543 ');
        }
        this.#field_3 = new ClientSocket({
            inBufferSize: 1e6,
            outBufferSize: 1e5,
            bufferWrites: true,
            url: (arg2 ? 'wss://' : 'ws://') + arg0 + ':' + arg1,
            protocol: 'jagex'
        });
    }

    // 789 obf: bootstrap.bww._dwp
    method_2255(arg0: Isaac | undefined, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_277(this.#field_14);
    }

    // 789 obf: bootstrap.bww._dwr
    method_2250(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_2213() === this.#field_3.field_2480;
        }
    }

    // 789 obf: bootstrap.bww._dwt
    method_3782(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_2213() === this.#field_3.field_2479;
        }
    }

    // 789 obf: bootstrap.bww._dwu
    method_2253(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_2079();
        }
    }

    // 789 obf: bootstrap.bww._dwv
    method_2254(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('544 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 789 obf: bootstrap.bww._dxa
    method_3783(): {
        field_2251:
            | {
                  // 789 obf: bootstrap._dwx
                  field_2252: number;
                  // 789 obf: bootstrap._dwz
                  field_2251: string;
              }
            | undefined;
        field_2252: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_2079() < 1) {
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
                    if (this.#field_15.method_301()) {
                        if (this.#field_3.method_2079() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_300();
                } else {
                    if (this.#field_15.method_297()) {
                        if (this.#field_3.method_2079() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_296();
                }
                this.#field_6 = this.#field_2.field_2151[var1] as
                    | {
                          // 789 obf: bootstrap._dwx
                          field_2252: number;
                          // 789 obf: bootstrap._dwz
                          field_2251: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('545 ' + var1 + '545 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_2252;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_2079() < 1) {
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
                if (this.#field_3.method_2079() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_46();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_2079() < this.#field_7) {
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
            field_2251: this.#field_6,
            field_2252: this.#field_7
        };
    }

    // 789 obf: bootstrap.bww._dxc
    method_3765(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_2251;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 789 obf: bootstrap.bww._dxd
    method_2248(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7861();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 789 obf: bootstrap.bww._dxe
    method_3784(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_2215();
        }
    }

    // 789 obf: bootstrap.bww._dxf
    method_2082(arg0: {
        // 789 obf: bootstrap._dwz
        field_2251: number;
        // 789 obf: bootstrap._dwx
        field_2252: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_2251, arg0.field_2252, this.#field_10);
    }

    // 789 obf: bootstrap.bww._dxg
    method_2083(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_2078: (arg0: number) => void;
        method_2077: () => unknown;
        method_541: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_2078(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 789 obf: bootstrap.bww._dxj
    method_2251(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
