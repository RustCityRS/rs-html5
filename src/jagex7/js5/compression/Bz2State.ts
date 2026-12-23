// 858 h.has, bootstrap.caw (module 208)
export class Bz2State {
    input: Uint8Array | null;
    nextIn: number;
    availableIn: number | null;
    totalInLo32: number | null;
    totalInHi32: number | null;
    output: Uint8Array | null;
    nextOut: number;
    availableOut: number | null;
    totalOutLo32: number | null;
    totalOutHi32: number | null;
    stateOutCh: number | null;
    stateOutLen: number | null;
    blockRandomised: boolean | null;
    bitBuffer: number | null;
    liveBits: number | null;
    blockSize100k: number | null;
    blockNumber: number | null;
    originalPointer: number | null;
    transformPosition: number | null;
    currentByte: number | null;

    readonly byteCounts: Uint32Array;

    usedBlockBytes: number | null;

    readonly cumulativeCounts: Uint32Array;
    readonly cumulativeCountsCopy: Uint32Array;

    transformTable: Uint32Array | null;
    inUseCount: number | null;

    readonly inUse: Uint8Array;
    readonly inUse16: Uint8Array;
    readonly seqToUnseq: Uint8Array;
    readonly mtfSymbols: Uint8Array;
    readonly mtfBase: Uint32Array;
    readonly selectors: Uint8Array;
    readonly selectorMtf: Uint8Array;
    readonly codeLengths: Uint8Array[];
    readonly limits: Uint32Array[];
    readonly base: Uint32Array[];
    readonly permutations: Uint32Array[];
    readonly minLengths: Uint32Array;

    blockLength: number | null;

    constructor() {
        const E = 4096;
        const g = 16;
        const C = 258;
        const b = 6;
        const A = 50;
        const T = 2 + 900000 / A;
        this.input = null;

        this.nextIn = 0;

        this.availableIn = null;

        this.totalInLo32 = null;

        this.totalInHi32 = null;

        this.output = null;

        this.nextOut = 0;

        this.availableOut = null;

        this.totalOutLo32 = null;

        this.totalOutHi32 = null;

        this.stateOutCh = null;

        this.stateOutLen = null;

        this.blockRandomised = null;

        this.bitBuffer = null;

        this.liveBits = null;

        this.blockSize100k = null;

        this.blockNumber = null;

        this.originalPointer = null;

        this.transformPosition = null;

        this.currentByte = null;

        this.byteCounts = new Uint32Array(new ArrayBuffer(256 * 4));

        this.usedBlockBytes = null;

        this.cumulativeCounts = new Uint32Array(new ArrayBuffer(257 * 4));

        this.cumulativeCountsCopy = new Uint32Array(new ArrayBuffer(257 * 4));

        this.transformTable = null;

        this.inUseCount = null;

        this.inUse = new Uint8Array(new ArrayBuffer(256));

        this.inUse16 = new Uint8Array(new ArrayBuffer(16));

        this.seqToUnseq = new Uint8Array(new ArrayBuffer(256));

        let Z: number;
        this.mtfSymbols = new Uint8Array(new ArrayBuffer(E));

        this.mtfBase = new Uint32Array(new ArrayBuffer((4 * 256) / g));

        this.selectors = new Uint8Array(new ArrayBuffer(T));

        this.selectorMtf = new Uint8Array(new ArrayBuffer(T));

        this.codeLengths = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.codeLengths[Z] = new Uint8Array(new ArrayBuffer(C));
        }

        this.limits = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.limits[Z] = new Uint32Array(new ArrayBuffer(C * 4));
        }

        this.base = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.base[Z] = new Uint32Array(new ArrayBuffer(C * 4));
        }

        this.permutations = new Array(b);
        for (Z = 0; Z < b; Z++) {
            this.permutations[Z] = new Uint32Array(new ArrayBuffer(C * 4));
        }

        this.minLengths = new Uint32Array(new ArrayBuffer(b * 4));

        this.blockLength = null;
    }
}
