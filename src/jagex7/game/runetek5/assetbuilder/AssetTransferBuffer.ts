// 858 g.fso, bootstrap.nc (module 204)
import { Packet } from '../../../bytepacking/Packet';

const a = 1 * 1024 * 1024;
const i = 4;
const d = 2;
const e = new Array<Packet>(10);
let g = 0;
let c = 0;

function k() {
    if (g === 0) {
        c++;
        return new Packet(a);
    } else {
        return e[--g];
    }
}
function m(n: Packet) {
    e[g++] = n;
}

export class AssetTransferBuffer {
    static sizejstr(n: string) {
        return Packet.sizejstr(n) + 2;
    }

    readonly member2570: (buffer: ArrayBuffer) => void;
    readonly member2571: Packet[];

    member2572: number = 0;
    member2573: number = 0;
    member2576: boolean;
    member2577: number;
    member2578: number;
    member2579: number | undefined;
    member2580: Packet | undefined;

    readonly member2581: Packet[];

    member2582: number;
    member2584: Packet;

    constructor(releaseBuffer: (data: ArrayBuffer) => void) {
        this.member2570 = releaseBuffer;
        this.member2571 = new Array(10);
        this.member2574();
        this.member2575();
        this.member2576 = false;
        this.member2577 = 0;
        this.member2578 = 0;
        this.member2579 = undefined;
        this.member2580 = undefined;
        this.member2581 = new Array(10);
        this.member2582 = 0;
    }

    service() {
        if (g > c + d) {
            const packet = k();
            packet.setPos(0);
            packet.p4(-1);
            this.member2570(packet.getData());
        }
    }

    member2583() {
        if (this.member2584.getPos() === i) {
            return;
        }
        if (this.member2573 === this.member2572 - 1) {
            const n = this.member2584.getPos() - i;
            this.member2584.setPos(0);
            this.member2584.p4(n);
            this.member2584.setPos(i + n);
            if (this.member2576) {
                this.member2574();
                this.member2573++;
                this.member2575();
            } else {
                this.flush();
            }
        } else {
            this.member2573++;
            this.member2575();
        }
    }

    flush() {
        this.member2570(this.member2584.getData());
        for (let n = 1; n < this.member2572; n++) {
            this.member2571[n - 1] = this.member2571[n];
        }
        this.member2572--;
        this.member2574();
        this.member2575();
    }

    member2586(o: ArrayBuffer) {
        const packet = new Packet(undefined, o);
        const q = packet.g4s();
        if (q === -1) {
            m(packet);
            return;
        }
        this.member2581[this.member2582++] = packet;
        this.member2578 += q;
        if (this.member2580 === undefined) {
            this.member2580 = packet;
            this.member2579 = this.member2578;
        }
    }

    member2587(n: number) {
        if (n <= this.member2578) {
            return true;
        } else {
            return false;
        }
    }

    member2588() {
        this.member2576 = true;
    }

    getPos() {
        return this.member2577;
    }

    setPos(n: number) {
        this.member2589(n - this.member2577);
    }

    member2590() {
        return this.member2577;
    }

    member2589(o: number) {
        let r: number;
        let n: number;

        this.member2577 += o;
        if (o < 0) {
            while (true) {
                r = this.member2584.getPos() - i;
                if (r > -o) {
                    this.member2584.setPos(this.member2584.getPos() + o);
                    return;
                } else {
                    o += r;
                    this.member2584.setPos(i);
                    this.member2573--;
                    this.member2575();
                }
            }
        } else {
            while (true) {
                const pos = this.member2584.getPos();

                if (this.member2573 === this.member2572 - 1) {
                    n = a - i;
                } else {
                    this.member2584.setPos(0);
                    n = this.member2584.g4();
                }
                r = n - (pos - i);
                if (r >= o) {
                    this.member2584.setPos(pos + o);
                    return;
                } else {
                    this.member2584.setPos(i + n);
                    o -= r;
                    this.member2573++;
                    this.member2575();
                }
            }
        }
        throw new Error('1648 ');
    }

    member2591() {
        this.member2576 = false;
        for (let n = 0; n < this.member2572 - 1; n++) {
            this.member2570(this.member2571[n].getData());
        }
        this.member2571[0] = this.member2571[this.member2572 - 1];
        this.member2572 = 1;
        this.member2573 = 0;
        this.member2575();
    }

    member2574() {
        this.member2571[this.member2572] = k();
        this.member2571[this.member2572].setPos(i);
        this.member2572++;
    }

    member2575() {
        this.member2584 = this.member2571[this.member2573];
    }

    member2592(n: number) {
        let r = this.member2579 - (this.member2580.getPos() - i);
        if (r >= n) {
            this.member2593(n);
            this.member2580.setPos(this.member2580.getPos() + n);
            return;
        } else {
            let q = 0;
            while (true) {
                const o = n - q;
                const s = r > o ? o : r;
                this.member2593(s);
                this.member2580.setPos(this.member2580.getPos() + s);
                q += s;
                if (q === n) {
                    return;
                }
                this.member2594(n - q);
                r = this.member2579 - (this.member2580.getPos() - i);
            }
        }
    }

    member2595(n: number) {
        this.member2577 += n;
        if (this.member2584.getPos() + n >= a) {
            this.member2583();
        }
    }

    p1(n: number) {
        this.member2595(1);
        this.member2584.p1(n);
    }

    p2(n: number) {
        this.member2595(2);
        this.member2584.p2(n);
    }

    p3(n: number) {
        this.member2595(3);
        this.member2584.p3(n);
    }

    p4(n: number) {
        this.member2595(4);
        this.member2584.p4(n);
    }

    pFloat(n: number) {
        this.member2595(4);
        this.member2584.pFloat(n);
    }

    pjstr(o: string) {
        const n = Packet.sizejstr(o);
        this.member2595(n + 2);
        this.member2584.p2(n);
        this.member2584.pjstr(o);
    }

    pArrayBuffer(u: ArrayBufferLike, t: number, r: number) {
        let remaining = this.member2584.getRemaining();
        if (remaining >= r) {
            this.member2584.pArrayBuffer(u, t, r);
            this.member2595(0);
        } else {
            let q = 0;
            while (q < r) {
                const s = r - q;
                const n = s > remaining ? remaining : s;
                this.member2584.pArrayBuffer(u, t + q, n);
                this.member2595(0);
                q += n;
                remaining = this.member2584.getRemaining();
            }
        }
        this.member2577 += r;
    }

    member2593(n: number) {
        if (this.member2580.getPos() - i + n > this.member2579) {
            this.member2594(n);
        }
        this.member2578 -= n;
    }

    member2594(_remaining: number) {
        m(this.member2580);
        for (let n = 1; n < this.member2582; n++) {
            this.member2581[n - 1] = this.member2581[n];
        }
        this.member2582--;
        if (this.member2582 > 0) {
            this.member2580 = this.member2581[0];
            this.member2580.setPos(0);
            this.member2579 = this.member2580.g4();
        } else {
            this.member2580 = this.member2579 = undefined;
        }
    }

    g1() {
        this.member2593(1);
        return this.member2580.g1();
    }

    g1s() {
        this.member2593(1);
        return this.member2580.g1s();
    }

    g2() {
        this.member2593(2);
        return this.member2580.g2();
    }

    g2s() {
        this.member2593(2);
        return this.member2580.g2s();
    }

    g3() {
        this.member2593(3);
        return this.member2580.g3();
    }

    g3s() {
        this.member2593(3);
        return this.member2580.g3s();
    }

    g4() {
        this.member2593(4);
        return this.member2580.g4();
    }

    g4s() {
        this.member2593(4);
        return this.member2580.g4s();
    }

    gFloat() {
        this.member2593(4);
        return this.member2580.gFloat();
    }

    gjstr() {
        this.member2593(2);
        const n = this.member2580.g2();
        this.member2593(n);
        return this.member2580.gjstr();
    }

    gArrayBuffer(u: ArrayBuffer, t: number, n: number) {
        let r = this.member2579 - (this.member2580.getPos() - i);
        if (r >= n) {
            this.member2593(n);
            this.member2580.gArrayBuffer(u, t, n);
            return;
        } else {
            let q = 0;
            while (true) {
                const o = n - q;
                const s = r > o ? o : r;
                this.member2593(s);
                this.member2580.gArrayBuffer(u, t + q, s);
                q += s;
                if (q === n) {
                    return;
                }
                this.member2594(n - q);
                r = this.member2579 - (this.member2580.getPos() - i);
            }
        }
    }
}
