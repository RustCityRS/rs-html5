// LZMA1 decoder based on Igor Pavlov's public-domain LZMA SDK (https://www.7-zip.org/sdk.html).
// JS5 supplies the output length, so the output buffer can also serve as the sliding dictionary.
const MAX_OUTPUT = 64 * 1024 * 1024;
const END_MARKER = 0xffffffff;
const STATES = 12;
const POSITION_STATES = 16;

function probabilities(count: number): Uint16Array {
    return new Uint16Array(count).fill(1024);
}

class RangeDecoder {
    private readonly input: Uint8Array;

    private cursor: number;
    private range = 0xffffffff;
    private code: number;

    constructor(input: Uint8Array, offset: number) {
        if (input.length < offset + 5 || input[offset] !== 0) {
            throw new Error('Invalid LZMA range header');
        }
        this.input = input;
        this.cursor = offset + 5;
        this.code = new DataView(input.buffer, input.byteOffset + offset + 1, 4).getUint32(0);
        if (this.code === this.range) {
            throw new Error('Invalid LZMA code');
        }
    }

    finished(): boolean {
        return this.cursor === this.input.length && this.code === 0;
    }

    private normalize(): void {
        if (this.range >= 0x1000000) {
            return;
        }
        if (this.cursor === this.input.length) {
            throw new Error('Truncated LZMA stream');
        }
        this.range *= 256;
        this.code = this.code * 256 + this.input[this.cursor++];
    }

    bit(model: Uint16Array, index: number): number {
        const probability = model[index];
        const bound = (this.range >>> 11) * probability;
        const bit = this.code < bound ? 0 : 1;
        if (bit === 0) {
            this.range = bound;
            model[index] += (2048 - probability) >>> 5;
        } else {
            this.code -= bound;
            this.range -= bound;
            model[index] -= probability >>> 5;
        }
        this.normalize();
        return bit;
    }

    directBits(count: number): number {
        let value = 0;
        for (let var1 = 0; var1 < count; var1++) {
            this.range >>>= 1;
            const bit = this.code >= this.range ? 1 : 0;
            if (bit) {
                this.code -= this.range;
            }
            if (this.code === this.range) {
                throw new Error('Invalid LZMA direct bit');
            }
            value = (value << 1) | bit;
            this.normalize();
        }
        return value;
    }

    tree(model: Uint16Array, offset: number, bits: number): number {
        let node = 1;
        for (let var1 = 0; var1 < bits; var1++) {
            node = (node << 1) | this.bit(model, offset + node);
        }
        return node - (1 << bits);
    }

    reverseTree(model: Uint16Array, offset: number, bits: number): number {
        let node = 1;
        let value = 0;
        for (let var1 = 0; var1 < bits; var1++) {
            const bit = this.bit(model, offset + node);
            node = (node << 1) | bit;
            value |= bit << var1;
        }
        return value;
    }
}

class MatchLength {
    private readonly choice = probabilities(2);
    private readonly low = probabilities(POSITION_STATES * 8);
    private readonly middle = probabilities(POSITION_STATES * 8);
    private readonly high = probabilities(256);

    read(decoder: RangeDecoder, positionState: number): number {
        if (!decoder.bit(this.choice, 0)) {
            return 2 + decoder.tree(this.low, positionState * 8, 3);
        }
        if (!decoder.bit(this.choice, 1)) {
            return 10 + decoder.tree(this.middle, positionState * 8, 3);
        }
        return 18 + decoder.tree(this.high, 0, 8);
    }
}

class MatchDistance {
    private readonly slots = probabilities(4 * 64);
    private readonly distances = probabilities(114);
    private readonly alignment = probabilities(16);

    /** One less than the distance, or END_MARKER. Arithmetic stays unsigned for the largest slots. */
    read(decoder: RangeDecoder, length: number): number {
        const slot = decoder.tree(this.slots, Math.min(length - 2, 3) * 64, 6);
        if (slot < 4) {
            return slot;
        }
        const bits = (slot >>> 1) - 1;
        const base = (2 + (slot & 1)) * 2 ** bits;
        if (slot < 14) {
            return base + decoder.reverseTree(this.distances, base - slot - 1, bits);
        }
        return base + decoder.directBits(bits - 4) * 16 + decoder.reverseTree(this.alignment, 0, 4);
    }
}

function readLiteral(decoder: RangeDecoder, literals: Uint16Array, context: number, match: number | undefined): number {
    const offset = context * 0x300;
    let node = 1;
    // After a match, use a separate tree until the first bit differing from the predicted byte.
    if (match !== undefined) {
        for (let var1 = 7; var1 >= 0; var1--) {
            const predicted = (match >>> var1) & 1;
            const bit = decoder.bit(literals, offset + ((predicted + 1) << 8) + node);
            node = (node << 1) | bit;
            if (predicted !== bit) {
                break;
            }
        }
    }
    while (node < 256) {
        node = (node << 1) | decoder.bit(literals, offset + node);
    }
    return node - 256;
}

export function decompressLzma(payload: Uint8Array, size: number): ArrayBuffer {
    if (size < 0 || size > MAX_OUTPUT) {
        throw new Error('Invalid LZMA output size');
    }
    if (payload.length < 10 || payload[0] >= 9 * 5 * 5) {
        throw new Error('Invalid LZMA properties');
    }
    const lc = payload[0] % 9;
    const lp = Math.floor(payload[0] / 9) % 5;
    const pb = Math.floor(payload[0] / 45);
    const header = new DataView(payload.buffer, payload.byteOffset, payload.length);
    const dictionarySize = Math.max(4096, header.getUint32(1, true));

    // JS5 normally omits the LZMA-Alone size. rs-io retains eight 0xff bytes
    // for an unspecified size. A raw range stream must start with zero.
    const unknownSize = payload.length >= 13 && header.getUint32(5) === 0xffffffff && header.getUint32(9) === 0xffffffff;
    const decoder = new RangeDecoder(payload, unknownSize ? 13 : 5);
    const output = new Uint8Array(size);
    const literals = probabilities(0x300 << (lc + lp));
    const isMatch = probabilities(STATES * POSITION_STATES);
    const isRepeat = probabilities(STATES);
    const repeat0 = probabilities(STATES);
    const repeat1 = probabilities(STATES);
    const repeat2 = probabilities(STATES);
    const isLongRepeat = probabilities(STATES * POSITION_STATES);
    const matchLength = new MatchLength();
    const repeatLength = new MatchLength();
    const distance = new MatchDistance();

    let position = 0;
    let state = 0;
    const history = [1, 1, 1, 1];
    for (;;) {
        // A known-size stream may finish without the optional end marker.
        if (!unknownSize && position === size && decoder.finished()) {
            return output.buffer;
        }
        const positionState = position & ((1 << pb) - 1);
        const stateIndex = state * POSITION_STATES + positionState;
        if (!decoder.bit(isMatch, stateIndex)) {
            if (position === size) {
                throw new Error('LZMA output exceeds declared size');
            }
            const previous = position === 0 ? 0 : output[position - 1];
            const context = ((position & ((1 << lp) - 1)) << lc) + (previous >>> (8 - lc));
            const match = state < 7 ? undefined : output[position - history[0]];
            output[position++] = readLiteral(decoder, literals, context, match);
            state = state < 4 ? 0 : state < 10 ? state - 3 : state - 6;
            continue;
        }

        let length: number;
        if (!decoder.bit(isRepeat, state)) {
            length = matchLength.read(decoder, positionState);
            const encoded = distance.read(decoder, length);
            if (encoded === END_MARKER) {
                if (position !== size || !decoder.finished()) {
                    throw new Error('Invalid LZMA end marker or output length');
                }
                return output.buffer;
            }
            history[3] = history[2];
            history[2] = history[1];
            history[1] = history[0];
            history[0] = encoded + 1;
            state = state < 7 ? 7 : 10;
        } else {
            const recent = !decoder.bit(repeat0, state);
            if (recent && !decoder.bit(isLongRepeat, stateIndex)) {
                length = 1;
                state = state < 7 ? 9 : 11;
            } else {
                if (!recent) {
                    const index = !decoder.bit(repeat1, state) ? 1 : 2 + decoder.bit(repeat2, state);
                    const selected = history[index];
                    for (let var1 = index; var1 > 0; var1--) {
                        history[var1] = history[var1 - 1];
                    }
                    history[0] = selected;
                }
                length = repeatLength.read(decoder, positionState);
                state = state < 7 ? 8 : 11;
            }
        }
        const back = history[0];
        if (back > position || back > dictionarySize) {
            throw new Error('Invalid LZMA match distance');
        }
        if (position + length > size) {
            throw new Error('LZMA match exceeds declared size');
        }
        // Match copies may overlap, including runs with distance one.
        for (let var2 = 0; var2 < length; var2++, position++) {
            output[position] = output[position - back];
        }
    }
}
