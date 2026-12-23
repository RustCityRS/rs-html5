// 858 h.has, bootstrap.caw (module 208)
export class Bz2State {
    member2636: Uint8Array | null;
    member2637: number;
    member2638: number | null;
    member2639: number | null;
    member2640: number | null;
    member2641: Uint8Array | null;
    member2642: number;
    member2643: number | null;
    member2644: number | null;
    member2645: number | null;
    member2646: number | null;
    member2647: number | null;
    member2648: boolean | null;
    member2649: number | null;
    member2650: number | null;
    member2651: number | null;
    member2652: number | null;
    member2653: number | null;
    member2654: number | null;
    member2655: number | null;

    readonly member2656: Uint32Array;

    member2657: number | null;

    readonly member2658: Uint32Array;
    readonly member2659: Uint32Array;

    member2660: Uint32Array | null;
    member2661: number | null;

    readonly member2662: Uint8Array;
    readonly member2663: Uint8Array;
    readonly member2664: Uint8Array;
    readonly member2665: Uint8Array;
    readonly member2666: Uint32Array;
    readonly member2667: Uint8Array;
    readonly member2668: Uint8Array;
    readonly member2669: Uint8Array[];
    readonly member2670: Uint32Array[];
    readonly base: Uint32Array[];
    readonly member2671: Uint32Array[];
    readonly member2672: Uint32Array;

    member2673: number | null;

    constructor() {
        const E = 4096;
        const g = 16;
        const C = 258;
        const b = 6;
        const A = 50;
        const T = 2 + 900000 / A;
        this.member2636 = null;

        this.member2637 = 0;

        this.member2638 = null;

        this.member2639 = null;

        this.member2640 = null;

        this.member2641 = null;

        this.member2642 = 0;

        this.member2643 = null;

        this.member2644 = null;

        this.member2645 = null;

        this.member2646 = null;

        this.member2647 = null;

        this.member2648 = null;

        this.member2649 = null;

        this.member2650 = null;

        this.member2651 = null;

        this.member2652 = null;

        this.member2653 = null;

        this.member2654 = null;

        this.member2655 = null;

        this.member2656 = new Uint32Array(new ArrayBuffer(256 * 4));

        this.member2657 = null;

        this.member2658 = new Uint32Array(new ArrayBuffer(257 * 4));

        this.member2659 = new Uint32Array(new ArrayBuffer(257 * 4));

        this.member2660 = null;

        this.member2661 = null;

        this.member2662 = new Uint8Array(new ArrayBuffer(256));

        this.member2663 = new Uint8Array(new ArrayBuffer(16));

        this.member2664 = new Uint8Array(new ArrayBuffer(256));

        let Z: number;
        this.member2665 = new Uint8Array(new ArrayBuffer(E));

        this.member2666 = new Uint32Array(new ArrayBuffer((4 * 256) / g));

        this.member2667 = new Uint8Array(new ArrayBuffer(T));

        this.member2668 = new Uint8Array(new ArrayBuffer(T));

        this.member2669 = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.member2669[Z] = new Uint8Array(new ArrayBuffer(C));
        }

        this.member2670 = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.member2670[Z] = new Uint32Array(new ArrayBuffer(C * 4));
        }

        this.base = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.base[Z] = new Uint32Array(new ArrayBuffer(C * 4));
        }

        this.member2671 = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.member2671[Z] = new Uint32Array(new ArrayBuffer(C * 4));
        }

        this.member2672 = new Uint32Array(new ArrayBuffer(b * 4));

        this.member2673 = null;
    }
}
