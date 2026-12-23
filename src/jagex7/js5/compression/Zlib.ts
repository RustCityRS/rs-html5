// 858 h.hak, bootstrap.btr (module 207)

/** Buffered byte reader shared by the PNG inflater and its decoded substreams. */
class DecodeStream {
    pos = 0;
    bufferLength = 0;
    eof = false;
    buffer: Uint8Array<ArrayBuffer> | null = null;
    dict?: unknown;

    readBlock(): void {
        throw new TypeError('A decoder is required to read more data');
    }

    ensureBuffer(requested: number): Uint8Array<ArrayBuffer> {
        if (this.buffer && requested < this.buffer.byteLength) {
            return this.buffer;
        }
        let capacity = 512;
        while (capacity < requested) {
            capacity <<= 1;
        }
        const next = new Uint8Array(capacity);
        if (this.buffer) {
            next.set(this.buffer);
        }
        this.buffer = next;
        return next;
    }

    getByte(): number | null {
        while (this.bufferLength <= this.pos) {
            if (this.eof) {
                return null;
            }
            this.readBlock();
        }
        return this.buffer![this.pos++];
    }

    getBytes(length?: number): Uint8Array<ArrayBuffer> {
        const start = this.pos;
        if (length) {
            const end = start + length;
            this.ensureBuffer(end);
            while (!this.eof && this.bufferLength < end) {
                this.readBlock();
            }
            this.pos = Math.min(end, this.bufferLength);
        } else {
            while (!this.eof) {
                this.readBlock();
            }
            this.pos = this.bufferLength;
        }
        return this.buffer!.subarray(start, this.pos);
    }

    lookChar(): string | null {
        while (this.bufferLength <= this.pos) {
            if (this.eof) {
                return null;
            }
            this.readBlock();
        }
        return String.fromCharCode(this.buffer![this.pos]);
    }

    getChar(): string | null {
        const byte = this.getByte();
        return byte === null ? null : String.fromCharCode(byte);
    }

    makeSubStream(start: number, length: number, dict?: unknown): DecodeStream {
        const end = start + length;
        while (this.bufferLength <= end && !this.eof) {
            this.readBlock();
        }
        const stream = new DecodeStream();
        stream.buffer = this.buffer!.subarray(start, end);
        stream.bufferLength = stream.buffer.length;
        stream.dict = dict;
        stream.eof = true;
        return stream;
    }

    skip(count?: number): void {
        this.pos += count || 1;
    }

    reset(): void {
        this.pos = 0;
    }
}

// The high word holds the number of bits and the low word holds the symbol or base value.
type HuffmanTable = readonly [codes: Uint32Array, maxBits: number];

const codeLenCodeMap = new Uint32Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
const lengthDecode = new Uint32Array([
    3, 4, 5, 6, 7, 8, 9, 10, 65547, 65549, 65551, 65553, 131091, 131095, 131099, 131103, 196643, 196651, 196659, 196667, 262211, 262227,
    262243, 262259, 327811, 327843, 327875, 327907, 258, 258, 258
]);
const distDecode = new Uint32Array([
    1, 2, 3, 4, 65541, 65543, 131081, 131085, 196625, 196633, 262177, 262193, 327745, 327777, 393345, 393409, 459009, 459137, 524801,
    525057, 590849, 591361, 657409, 658433, 724993, 727041, 794625, 798721, 868353, 876545
]);
const fixedLitCodeTab: HuffmanTable = [
    new Uint32Array([
        459008, 524368, 524304, 524568, 459024, 524400, 524336, 590016, 459016, 524384, 524320, 589984, 524288, 524416, 524352, 590048,
        459012, 524376, 524312, 589968, 459028, 524408, 524344, 590032, 459020, 524392, 524328, 590000, 524296, 524424, 524360, 590064,
        459010, 524372, 524308, 524572, 459026, 524404, 524340, 590024, 459018, 524388, 524324, 589992, 524292, 524420, 524356, 590056,
        459014, 524380, 524316, 589976, 459030, 524412, 524348, 590040, 459022, 524396, 524332, 590008, 524300, 524428, 524364, 590072,
        459009, 524370, 524306, 524570, 459025, 524402, 524338, 590020, 459017, 524386, 524322, 589988, 524290, 524418, 524354, 590052,
        459013, 524378, 524314, 589972, 459029, 524410, 524346, 590036, 459021, 524394, 524330, 590004, 524298, 524426, 524362, 590068,
        459011, 524374, 524310, 524574, 459027, 524406, 524342, 590028, 459019, 524390, 524326, 589996, 524294, 524422, 524358, 590060,
        459015, 524382, 524318, 589980, 459031, 524414, 524350, 590044, 459023, 524398, 524334, 590012, 524302, 524430, 524366, 590076,
        459008, 524369, 524305, 524569, 459024, 524401, 524337, 590018, 459016, 524385, 524321, 589986, 524289, 524417, 524353, 590050,
        459012, 524377, 524313, 589970, 459028, 524409, 524345, 590034, 459020, 524393, 524329, 590002, 524297, 524425, 524361, 590066,
        459010, 524373, 524309, 524573, 459026, 524405, 524341, 590026, 459018, 524389, 524325, 589994, 524293, 524421, 524357, 590058,
        459014, 524381, 524317, 589978, 459030, 524413, 524349, 590042, 459022, 524397, 524333, 590010, 524301, 524429, 524365, 590074,
        459009, 524371, 524307, 524571, 459025, 524403, 524339, 590022, 459017, 524387, 524323, 589990, 524291, 524419, 524355, 590054,
        459013, 524379, 524315, 589974, 459029, 524411, 524347, 590038, 459021, 524395, 524331, 590006, 524299, 524427, 524363, 590070,
        459011, 524375, 524311, 524575, 459027, 524407, 524343, 590030, 459019, 524391, 524327, 589998, 524295, 524423, 524359, 590062,
        459015, 524383, 524319, 589982, 459031, 524415, 524351, 590046, 459023, 524399, 524335, 590014, 524303, 524431, 524367, 590078,
        459008, 524368, 524304, 524568, 459024, 524400, 524336, 590017, 459016, 524384, 524320, 589985, 524288, 524416, 524352, 590049,
        459012, 524376, 524312, 589969, 459028, 524408, 524344, 590033, 459020, 524392, 524328, 590001, 524296, 524424, 524360, 590065,
        459010, 524372, 524308, 524572, 459026, 524404, 524340, 590025, 459018, 524388, 524324, 589993, 524292, 524420, 524356, 590057,
        459014, 524380, 524316, 589977, 459030, 524412, 524348, 590041, 459022, 524396, 524332, 590009, 524300, 524428, 524364, 590073,
        459009, 524370, 524306, 524570, 459025, 524402, 524338, 590021, 459017, 524386, 524322, 589989, 524290, 524418, 524354, 590053,
        459013, 524378, 524314, 589973, 459029, 524410, 524346, 590037, 459021, 524394, 524330, 590005, 524298, 524426, 524362, 590069,
        459011, 524374, 524310, 524574, 459027, 524406, 524342, 590029, 459019, 524390, 524326, 589997, 524294, 524422, 524358, 590061,
        459015, 524382, 524318, 589981, 459031, 524414, 524350, 590045, 459023, 524398, 524334, 590013, 524302, 524430, 524366, 590077,
        459008, 524369, 524305, 524569, 459024, 524401, 524337, 590019, 459016, 524385, 524321, 589987, 524289, 524417, 524353, 590051,
        459012, 524377, 524313, 589971, 459028, 524409, 524345, 590035, 459020, 524393, 524329, 590003, 524297, 524425, 524361, 590067,
        459010, 524373, 524309, 524573, 459026, 524405, 524341, 590027, 459018, 524389, 524325, 589995, 524293, 524421, 524357, 590059,
        459014, 524381, 524317, 589979, 459030, 524413, 524349, 590043, 459022, 524397, 524333, 590011, 524301, 524429, 524365, 590075,
        459009, 524371, 524307, 524571, 459025, 524403, 524339, 590023, 459017, 524387, 524323, 589991, 524291, 524419, 524355, 590055,
        459013, 524379, 524315, 589975, 459029, 524411, 524347, 590039, 459021, 524395, 524331, 590007, 524299, 524427, 524363, 590071,
        459011, 524375, 524311, 524575, 459027, 524407, 524343, 590031, 459019, 524391, 524327, 589999, 524295, 524423, 524359, 590063,
        459015, 524383, 524319, 589983, 459031, 524415, 524351, 590047, 459023, 524399, 524335, 590015, 524303, 524431, 524367, 590079
    ]),
    9
];
const fixedDistCodeTab: HuffmanTable = [
    new Uint32Array([
        327680, 327696, 327688, 327704, 327684, 327700, 327692, 327708, 327682, 327698, 327690, 327706, 327686, 327702, 327694, 0, 327681,
        327697, 327689, 327705, 327685, 327701, 327693, 327709, 327683, 327699, 327691, 327707, 327687, 327703, 327695, 0
    ]),
    5
];

class FlateStream extends DecodeStream {
    readonly bytes: Uint8Array;

    bytesPos = 2;
    codeSize = 0;
    codeBuf = 0;

    constructor(bytes: Uint8Array) {
        super();
        const method = bytes[0];
        const flags = bytes[1];
        if (method === -1 || flags === -1) {
            throw new Error('1304 ');
        }
        if ((method & 15) !== 8) {
            throw new Error('1305 ');
        }
        if (((method << 8) + flags) % 31 !== 0) {
            throw new Error('1306 ');
        }
        if (flags & 32) {
            throw new Error('1307 ');
        }
        this.bytes = bytes;
    }

    getBits(count: number): number {
        let size = this.codeSize;
        let bits = this.codeBuf;
        let pos = this.bytesPos;
        while (size < count) {
            const byte = this.bytes[pos++];
            if (byte === undefined) {
                throw new Error('1308 ');
            }
            bits |= byte << size;
            size += 8;
        }
        this.codeBuf = bits >> count;
        this.codeSize = size - count;
        this.bytesPos = pos;
        return bits & ((1 << count) - 1);
    }

    getCode([codes, maxBits]: HuffmanTable): number {
        let size = this.codeSize;
        let bits = this.codeBuf;
        let pos = this.bytesPos;
        while (size < maxBits) {
            const byte = this.bytes[pos++];
            if (byte === undefined) {
                throw new Error('1309 ');
            }
            bits |= byte << size;
            size += 8;
        }
        const entry = codes[bits & ((1 << maxBits) - 1)];
        const length = entry >> 16;
        if (size === 0 || size < length || length === 0) {
            throw new Error('1310 ');
        }
        this.codeBuf = bits >> length;
        this.codeSize = size - length;
        this.bytesPos = pos;
        return entry & 0xffff;
    }

    generateHuffmanTable(lengths: number[]): HuffmanTable {
        let maxBits = 0;
        for (const length of lengths) {
            if (length > maxBits) {
                maxBits = length;
            }
        }
        const table = new Uint32Array(1 << maxBits);
        for (let length = 1, code = 0; length <= maxBits; length++, code <<= 1) {
            for (let symbol = 0; symbol < lengths.length; symbol++) {
                if (lengths[symbol] !== length) {
                    continue;
                }
                // DEFLATE transmits canonical codes in reverse bit order.
                let reversed = 0;
                let bits = code++;
                for (let bit = 0; bit < length; bit++) {
                    reversed = (reversed << 1) | (bits & 1);
                    bits >>= 1;
                }
                for (let index = reversed; index < table.length; index += 1 << length) {
                    table[index] = (length << 16) | symbol;
                }
            }
        }
        return [table, maxBits];
    }

    override readBlock(): void {
        const header = this.getBits(3);
        if (header & 1) {
            this.eof = true;
        }
        const blockType = header >> 1;
        if (blockType === 0) {
            this.readStoredBlock();
            return;
        } else if (blockType === 1) {
            this.readCompressedBlock(fixedLitCodeTab, fixedDistCodeTab);
            return;
        } else if (blockType === 2) {
            const [literals, distances] = this.readDynamicTables();
            this.readCompressedBlock(literals, distances);
            return;
        } else {
            throw new Error('1316 ');
        }
    }

    private readStoredBlock(): void {
        let pos = this.bytesPos;
        const low = this.bytes[pos++];
        if (low === undefined) {
            throw new Error('1311 ');
        }
        const high = this.bytes[pos++];
        if (high === undefined) {
            throw new Error('1312 ');
        }
        const inverseLow = this.bytes[pos++];
        if (inverseLow === undefined) {
            throw new Error('1313 ');
        }
        const inverseHigh = this.bytes[pos++];
        if (inverseHigh === undefined) {
            throw new Error('1314 ');
        }
        const length = low | (high << 8);
        if ((inverseLow | (inverseHigh << 8)) !== (~length & 0xffff)) {
            throw new Error('1315 ');
        }

        this.codeBuf = 0;
        this.codeSize = 0;
        const start = this.bufferLength;
        const buffer = this.ensureBuffer(start + length);
        this.bufferLength = start + length;
        for (let i = start; i < this.bufferLength; i++) {
            const byte = this.bytes[pos++];
            if (byte === undefined) {
                this.eof = true;
                break;
            }
            buffer[i] = byte;
        }
        this.bytesPos = pos;
    }

    private readDynamicTables(): [HuffmanTable, HuffmanTable] {
        const literalCount = this.getBits(5) + 257;
        const distanceCount = this.getBits(5) + 1;
        const codeCount = this.getBits(4) + 4;
        const codeLengths = new Array<number>(codeLenCodeMap.length);
        for (let i = 0; i < codeCount; i++) {
            codeLengths[codeLenCodeMap[i]] = this.getBits(3);
        }
        const codes = this.generateHuffmanTable(codeLengths);

        const count = literalCount + distanceCount;
        const lengths = new Array<number>(count);
        let previous = 0;
        let index = 0;
        while (index < count) {
            const code = this.getCode(codes);
            let repeat = 1;
            if (code === 16) {
                repeat = this.getBits(2) + 3;
            } else if (code === 17) {
                previous = 0;
                repeat = this.getBits(3) + 3;
            } else if (code === 18) {
                previous = 0;
                repeat = this.getBits(7) + 11;
            } else {
                previous = code;
            }
            while (repeat-- > 0) {
                lengths[index++] = previous;
            }
        }
        return [this.generateHuffmanTable(lengths.slice(0, literalCount)), this.generateHuffmanTable(lengths.slice(literalCount, count))];
    }

    private readValue(entry: number): number {
        const extraBits = entry >> 16;
        return (entry & 0xffff) + (extraBits > 0 ? this.getBits(extraBits) : 0);
    }

    private readCompressedBlock(literals: HuffmanTable, distances: HuffmanTable): void {
        let buffer = this.buffer;
        let capacity = buffer?.length ?? 0;
        let pos = this.bufferLength;
        for (;;) {
            const symbol = this.getCode(literals);
            if (symbol < 256) {
                if (pos + 1 >= capacity) {
                    buffer = this.ensureBuffer(pos + 1);
                    capacity = buffer.length;
                }
                buffer![pos++] = symbol;
            } else if (symbol === 256) {
                this.bufferLength = pos;
                return;
            } else {
                const length = this.readValue(lengthDecode[symbol - 257]);
                const distance = this.readValue(distDecode[this.getCode(distances)]);
                if (pos + length >= capacity) {
                    buffer = this.ensureBuffer(pos + length);
                    capacity = buffer.length;
                }
                // Back references may overlap the bytes currently being copied.
                for (let i = 0; i < length; i++, pos++) {
                    buffer![pos] = buffer![pos - distance];
                }
            }
        }
    }
}

export const Zlib = { DecodeStream, FlateStream };
