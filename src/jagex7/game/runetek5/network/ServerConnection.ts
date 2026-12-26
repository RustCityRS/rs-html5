import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

// 822 obf: bootstrap.bls
export class ServerConnection {
    // 822 obf: bootstrap.bls._dzp
    readonly method_3141: () => void;
    readonly #method_7899: () => void;
    readonly #field_2: {
        // 822 obf: bootstrap._eaj
        field_2023: unknown[];
    };
    #field_3: ClientSocket | undefined;
    #field_4 = 0;
    #field_6:
        | {
              // 822 obf: bootstrap._dzf
              field_1903: number;
              // 822 obf: bootstrap._dzh
              field_1902: string;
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

    // 822 obf: bootstrap.bls.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._dyu
        field_3416: { field_2023: unknown[] };
    }) {
        let var5 = 0;
        this.#field_11 = new Array<{ packet: { getData: () => unknown }; method_2991: () => unknown; method_639: () => void }>(100);
        this.#field_15 = new Packet(15e3);
        const var20 = 0;
        const var21 = 0;
        if (arg0.field_3416 === undefined) {
            throw new Error('846 ');
        }
        this.#field_2 = arg0.field_3416;
        this.#method_7899 = (): void => {
            if (this.#field_3 !== undefined && this.#field_12 > 0) {
                for (let var1 = 0; var1 < this.#field_12; var1++) {
                    const var2 = this.#field_11[var1];
                    this.#field_3.method_1421(var2.packet.getData(), var2.method_2991());
                    var2.method_639();
                }
                this.#field_3.method_1406();
                this.#field_17 += this.#field_13;
                this.#field_12 = 0;
                this.#field_13 = 0;
                var5 = 0;
            }
        };
        this.method_3141 = this.#method_7899;
    }

    // 822 obf: bootstrap.bls.setTimeout
    setTimeout(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 822 obf: bootstrap.bls._dym
    method_2983(): number {
        return this.#field_13;
    }

    // 822 obf: bootstrap.bls._dyo
    method_3130(): Packet {
        return this.#field_15;
    }

    // 822 obf: bootstrap.bls._dyq
    method_3131(): number {
        return this.#field_17;
    }

    // 822 obf: bootstrap.bls._dys
    method_3132(): number {
        return this.#field_18;
    }

    // 822 obf: bootstrap.bls._dyv
    method_3133(arg0: string, arg1: string, arg2: unknown): void {
        if (this.#field_3 !== undefined) {
            throw new Error('847 ');
        }
        this.#field_3 = ClientSocket({
            inBufferSize: 1e6,
            outBufferSize: 1e5,
            bufferWrites: true,
            url: (arg2 ? 'wss://' : 'ws://') + arg0 + ':' + arg1,
            protocol: 'jagex'
        });
    }

    // 822 obf: bootstrap.bls._dyw
    method_3134(arg0: Isaac | undefined, arg1: Isaac | undefined): void {
        this.#field_10 = arg0;
        this.#field_14 = arg1;
        this.#field_15.method_816(this.#field_14);
    }

    // 822 obf: bootstrap.bls._dyy
    method_2174(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1420() === this.#field_3.field_1359;
        }
    }

    // 822 obf: bootstrap.bls._dyz
    method_3135(): boolean {
        if (this.#field_3 === undefined) {
            return false;
        } else {
            return this.#field_3.method_1420() === this.#field_3.field_1358;
        }
    }

    // 822 obf: bootstrap.bls._dzb
    method_3136(): number {
        if (this.#field_3 === undefined) {
            return -1;
        } else {
            return this.#field_3.method_1407();
        }
    }

    // 822 obf: bootstrap.bls._dzd
    method_3137(arg0: number): Packet {
        this.#field_15.setPos(0);
        const var1 = this.#field_3!.read(this.#field_15, arg0);
        if (var1 < arg0) {
            throw new Error('848 ');
        } else {
            this.#field_15.setPos(0);
            return this.#field_15;
        }
    }

    // 822 obf: bootstrap.bls._dzi
    method_3138(): {
        field_1902:
            | {
                  // 822 obf: bootstrap._dzf
                  field_1903: number;
                  // 822 obf: bootstrap._dzh
                  field_1902: string;
              }
            | undefined;
        field_1903: number;
    } | null {
        if (this.#field_3 === undefined) {
            return null;
        }
        if (!this.#field_9) {
            if (this.#field_6 === undefined) {
                if (this.#field_8) {
                    if (this.#field_3.method_1407() < 1) {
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
                    if (this.#field_15.method_837()) {
                        if (this.#field_3.method_1407() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_836();
                } else {
                    if (this.#field_15.method_834()) {
                        if (this.#field_3.method_1407() < 1) {
                            return null;
                        }
                        this.#field_15.setPos(1);
                        this.#field_3.read(this.#field_15, 1);
                        this.#field_18++;
                        this.#field_4 = 0;
                    }
                    this.#field_8 = true;
                    this.#field_15.setPos(0);
                    var1 = this.#field_15.method_833();
                }
                this.#field_6 = this.#field_2.field_2023[var1] as
                    | {
                          // 822 obf: bootstrap._dzf
                          field_1903: number;
                          // 822 obf: bootstrap._dzh
                          field_1902: string;
                      }
                    | undefined;
                if (this.#field_6 === undefined) {
                    throw new Error('849 ' + var1 + '849 ' + this.#field_16);
                }
                this.#field_7 = this.#field_6.field_1903;
            }
            if (this.#field_7 === -1) {
                if (this.#field_3.method_1407() < 1) {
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
                if (this.#field_3.method_1407() < 2) {
                    return null;
                }
                this.#field_15.setPos(0);
                this.#field_3.read(this.#field_15, 2);
                this.#field_15.setPos(0);
                this.#field_7 = this.#field_15.method_116();
                this.#field_18++;
                this.#field_4 = 0;
            }
            if (this.#field_7 > 0) {
                if (this.#field_3.method_1407() < this.#field_7) {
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
            field_1902: this.#field_6,
            field_1903: this.#field_7
        };
    }

    // 822 obf: bootstrap.bls._dzj
    method_2464(): void {
        if (this.#field_6 !== undefined) {
            this.#field_16 = this.#field_6.field_1902;
        }
        this.#field_6 = undefined;
        this.#field_9 = false;
    }

    // 822 obf: bootstrap.bls._dzk
    method_3139(): void {
        if (this.#field_3 !== undefined) {
            this.#method_7899();
            this.#field_3.close();
            this.#field_3 = undefined;
        }
        this.#field_17 = 0;
        this.#field_18 = 0;
    }

    // 822 obf: bootstrap.bls._dzl
    method_3140(): void {
        if (this.#field_3 !== undefined) {
            this.#field_3.method_1422();
        }
    }

    // 822 obf: bootstrap.bls._dzn
    method_2087(arg0: {
        // 822 obf: bootstrap._dzh
        field_1902: number;
        // 822 obf: bootstrap._dzf
        field_1903: number;
    }) {
        return TcpConnectionMessage.createClientMessage(arg0.field_1902, arg0.field_1903, this.#field_10);
    }

    // 822 obf: bootstrap.bls._dzo
    method_2088(arg0: {
        packet: { getPos: () => number; setPos: (arg0: number) => void; getData: () => unknown };
        method_2992: (arg0: number) => void;
        method_2991: () => unknown;
        method_639: () => void;
    }): void {
        this.#field_11[this.#field_12++] = arg0;
        const var1 = arg0.packet.getPos();
        arg0.method_2992(var1);
        arg0.packet.setPos(0);
        this.#field_13 += var1;
    }

    // 822 obf: bootstrap.bls._dzq
    method_3142(): void {
        this.#field_12 = 0;
        this.#field_13 = 0;
    }
}
