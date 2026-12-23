// 858 bootstrap.we (module 726)
const a = 10;
const b = 8;
const c = -1;

export class TelemetryGridGroup {
    readonly id: number;

    private readonly v: number;

    private readonly i: number[] = [];
    private readonly q: number[] = [];
    private readonly h: number[] = [];
    private readonly o: (number | null)[][] = [];

    constructor(groupId: number) {
        this.v = groupId;
        this.id = groupId;
    }

    member9176() {
        return this.i;
    }

    member9172() {
        return this.q;
    }

    member9173(I: number) {
        return this.q.indexOf(I);
    }

    member9174(I: number) {
        this.D(this.q, I);
        return this.q[I];
    }

    member9177(I: number) {
        return this.i.indexOf(I);
    }

    member9178(I: number) {
        this.D(this.i, I);
        return this.i[I];
    }

    member10069(J: number, I: boolean) {
        this.D(this.q, J);
        this.h[J] = I ? J : c;
    }

    member9175(I: number) {
        this.D(this.q, I);
        return this.h[I] !== c;
    }

    member10070(L: number, K?: number) {
        if (K < -1 || K > this.i.length) {
            throw new Error('1650 ');
        }
        if (this.i.length === b) {
            throw new Error('1651 ');
        }
        if (this.member9177(L) !== -1) {
            throw new Error('1652 ' + L + '1652 ' + this.v);
        }
        if (K === undefined || K === null || K === -1) {
            K = this.i.length;
        }
        this.i.splice(K, 0, L);
        for (let I = 0; I < this.o.length; I++) {
            const J = this.o[I];
            J.splice(K, 0, null);
        }
        return K;
    }

    member10071(K: number) {
        this.D(this.i, K);
        this.i.splice(K, 1);
        for (let I = 0; I < this.o.length; I++) {
            const J = this.o[I];
            J.splice(K, 1);
        }
    }

    member10072(L: number, K: number) {
        this.D(this.q, L);
        this.D(this.q, K);
        if (K === this.q.length) {
            throw new Error('1653 ');
        }
        this.A(L, K);
        for (let I = 0; I < this.h.length; I++) {
            const J = this.h[I];
            if (J === c) {
                continue;
            }
            if (J !== I) {
                this.h[I] = I;
            }
        }
    }

    member10073(L: number, K?: number) {
        if (K < -1 || K > this.q.length) {
            throw new Error('1654 ');
        }
        if (this.q.length === a) {
            throw new Error('1655 ');
        }
        if (this.member9173(L) !== -1) {
            throw new Error('1656 ' + L + '1656 ' + this.v);
        }
        if (K === undefined || K === -1) {
            K = this.q.length;
        }
        this.n(L, K);
        for (let I = K + 1; I < this.q.length; I++) {
            const J = this.h[I];
            if (J !== c && J < I) {
                this.A(I, I - 1);
            }
        }
        return this.member9173(L);
    }

    member10074(K: number) {
        this.D(this.q, K);
        this.u(K);
        let J = K;
        for (let I = K; I < this.q.length; I++) {
            if (!this.member9175(I)) {
                if (I !== J) {
                    this.A(I, J);
                }
                J = I + 1;
            }
        }
    }

    member10075(K: number, J: number) {
        this.D(this.i, K);
        this.D(this.i, J);
        if (J === this.i.length) {
            throw new Error('1657 ');
        }
        this.i.splice(J, 0, this.i.splice(K, 1)[0]);
        for (let I = 0; I < this.o.length; I++) {
            const L = this.o[I];
            L.splice(J, 0, L.splice(K, 1)[0]);
        }
    }

    member9179(J: number, I: number) {
        this.D(this.q, J);
        this.D(this.i, I);
        return this.o[J][I];
    }

    member10076(K: number, I: number, J: number | null) {
        this.D(this.q, K);
        this.D(this.i, I);
        this.o[K][I] = J;
    }

    private D(J: number[], I: number) {
        if (I < 0 || I >= J.length) {
            throw new Error('1649 ');
        }
    }

    private A(J: number, I: number) {
        this.q.splice(I, 0, this.q.splice(J, 1)[0]);
        this.h.splice(I, 0, this.h.splice(J, 1)[0]);
        this.o.splice(I, 0, this.o.splice(J, 1)[0]);
    }

    private n(L: number, J: number) {
        this.q.splice(J, 0, L);
        this.h.splice(J, 0, c);
        const K: (number | null)[] = [];
        for (let I = 0; I < this.i.length; I++) {
            K[I] = null;
        }
        this.o.splice(J, 0, K);
    }

    private u(I: number) {
        this.q.splice(I, 1);
        this.h.splice(I, 1);
        this.o.splice(I, 1);
    }
}
