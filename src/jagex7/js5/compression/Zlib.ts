// 858 h.hak, bootstrap.btr (module 207)
export const Zlib = {} as { DecodeStream: any; FlateStream: any };
Zlib.DecodeStream = (function () {
    function constructor() {
        this.pos = 0;
        this.bufferLength = 0;
        this.eof = false;
        this.buffer = null;
    }
    constructor.prototype = {
        ensureBuffer: function decodestream_ensureBuffer(requested) {
            const o = this.buffer;
            const r = o ? o.byteLength : 0;
            if (requested < r) {
                return o;
            }
            let size = 512;
            while (size < requested) {
                size <<= 1;
            }
            const n = new Uint8Array(size);
            for (let m = 0; m < r; ++m) {
                n[m] = o[m];
            }
            return (this.buffer = n);
        },
        getByte: function constructor() {
            const m = this.pos;
            while (this.bufferLength <= m) {
                if (this.eof) {
                    return null;
                }
                this.readBlock();
            }
            return this.buffer[this.pos++];
        },
        getBytes: function decodestream_getBytes(q) {
            const o = this.pos;
            if (q) {
                this.ensureBuffer(o + q);
                var n = o + q;
                while (!this.eof && this.bufferLength < n) {
                    this.readBlock();
                }
                const m = this.bufferLength;
                if (n > m) {
                    n = m;
                }
            } else {
                while (!this.eof) {
                    this.readBlock();
                }
                var n = this.bufferLength;
            }
            this.pos = n;
            return this.buffer.subarray(o, n);
        },
        lookChar: function decodestream_lookChar() {
            const m = this.pos;
            while (this.bufferLength <= m) {
                if (this.eof) {
                    return null;
                }
                this.readBlock();
            }
            return String.fromCharCode(this.buffer[this.pos]);
        },
        getChar: function decodestream_getChar() {
            const m = this.pos;
            while (this.bufferLength <= m) {
                if (this.eof) {
                    return null;
                }
                this.readBlock();
            }
            return String.fromCharCode(this.buffer[this.pos++]);
        },
        makeSubStream: function decodestream_makeSubstream(q, n, o) {
            const m = q + n;
            while (this.bufferLength <= m && !this.eof) {
                this.readBlock();
            }
            const stream = new Zlib.DecodeStream();
            stream.buffer = this.buffer.subarray(q, m);
            stream.bufferLength = stream.buffer.length;
            stream.dict = o;
            stream.eof = true;
            return stream;
        },
        skip: function decodestream_skip(m) {
            if (!m) {
                m = 1;
            }
            this.pos += m;
        },
        reset: function decodestream_reset() {
            this.pos = 0;
        }
    };
    return constructor;
})();
Zlib.FlateStream = (function () {
    const codeLenCodeMap = new Uint32Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
    const lengthDecode = new Uint32Array([
        3, 4, 5, 6, 7, 8, 9, 10, 65547, 65549, 65551, 65553, 131091, 131095, 131099, 131103, 196643, 196651, 196659, 196667, 262211, 262227,
        262243, 262259, 327811, 327843, 327875, 327907, 258, 258, 258
    ]);
    const distDecode = new Uint32Array([
        1, 2, 3, 4, 65541, 65543, 131081, 131085, 196625, 196633, 262177, 262193, 327745, 327777, 393345, 393409, 459009, 459137, 524801,
        525057, 590849, 591361, 657409, 658433, 724993, 727041, 794625, 798721, 868353, 876545
    ]);
    const fixedLitCodeTab = [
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
    const fixedDistCodeTab = [
        new Uint32Array([
            327680, 327696, 327688, 327704, 327684, 327700, 327692, 327708, 327682, 327698, 327690, 327706, 327686, 327702, 327694, 0,
            327681, 327697, 327689, 327705, 327685, 327701, 327693, 327709, 327683, 327699, 327691, 327707, 327687, 327703, 327695, 0
        ]),
        5
    ];
    function constructor(j) {
        let m = 0;
        const k = j[m++];
        const i = j[m++];
        if (k == -1 || i == -1) {
            throw new Error('1304 ');
        }
        if ((k & 15) != 8) {
            throw new Error('1305 ');
        }
        if (((k << 8) + i) % 31 != 0) {
            throw new Error('1306 ');
        }
        if (i & 32) {
            throw new Error('1307 ');
        }
        this.bytes = j;
        this.bytesPos = m;
        this.codeSize = 0;
        this.codeBuf = 0;
        return Zlib.DecodeStream.call(this);
    }
    constructor.prototype = Object.create(Zlib.DecodeStream.prototype);
    constructor.prototype.getBits = function (n) {
        let k = this.codeSize;
        let m = this.codeBuf;
        const j = this.bytes;
        let o = this.bytesPos;
        let i;
        while (k < n) {
            if (typeof (i = j[o++]) == 'undefined') {
                throw new Error('1308 ');
            }
            m |= i << k;
            k += 8;
        }
        i = m & ((1 << n) - 1);
        this.codeBuf = m >> n;
        this.codeSize = k -= n;
        this.bytesPos = o;
        return i;
    };
    constructor.prototype.getCode = function (table) {
        const i = table[0];
        const j = table[1];
        let m = this.codeSize;
        let s = this.codeBuf;
        const u = this.bytes;
        let o = this.bytesPos;
        while (m < j) {
            var q;
            if (typeof (q = u[o++]) == 'undefined') {
                throw new Error('1309 ');
            }
            s |= q << m;
            m += 8;
        }
        const n = i[s & ((1 << j) - 1)];
        const k = n >> 16;
        const t = n & 65535;
        if (m == 0 || m < k || k == 0) {
            throw new Error('1310 ');
        }
        this.codeBuf = s >> k;
        this.codeSize = m - k;
        this.bytesPos = o;
        return t;
    };
    constructor.prototype.generateHuffmanTable = function (lengths) {
        const k = lengths.length;
        let o = 0;
        for (var q = 0; q < k; ++q) {
            if (lengths[q] > o) {
                o = lengths[q];
            }
        }
        const y = 1 << o;
        const i = new Uint32Array(y);
        for (let repeat = 1, r = 0, u = 2; repeat <= o; ++repeat, r <<= 1, u <<= 1) {
            for (var j = 0; j < k; ++j) {
                if (lengths[j] == repeat) {
                    var s = 0;
                    var v = r;
                    for (var q = 0; q < repeat; ++q) {
                        s = (s << 1) | (v & 1);
                        v >>= 1;
                    }
                    for (var q = s; q < y; q += u) {
                        i[q] = (repeat << 16) | j;
                    }
                    ++r;
                }
            }
        }
        return [i, o];
    };
    constructor.prototype.readBlock = function () {
        function repeat(S, T, n, R, Q) {
            let P = S.getBits(n) + R;
            while (P-- > 0) {
                T[O++] = Q;
            }
        }
        let k = this.getBits(3);
        if (k & 1) {
            this.eof = true;
        }
        k >>= 1;
        if (k == 0) {
            const C = this.bytes;
            var v = this.bytesPos;
            var L;
            if (typeof (L = C[v++]) == 'undefined') {
                throw new Error('1311 ');
            }
            var F = L;
            if (typeof (L = C[v++]) == 'undefined') {
                throw new Error('1312 ');
            }
            F |= L << 8;
            if (typeof (L = C[v++]) == 'undefined') {
                throw new Error('1313 ');
            }
            var K = L;
            if (typeof (L = C[v++]) == 'undefined') {
                throw new Error('1314 ');
            }
            K |= L << 8;
            if (K != (~F & 65535)) {
                throw new Error('1315 ');
            }
            this.codeBuf = 0;
            this.codeSize = 0;
            const D = this.bufferLength;
            var G = this.ensureBuffer(D + F);
            const o = D + F;
            this.bufferLength = o;
            for (let E = D; E < o; ++E) {
                if (typeof (L = C[v++]) == 'undefined') {
                    this.eof = true;
                    break;
                }
                G[E] = L;
            }
            this.bytesPos = v;
            return;
        }
        let t;
        let u;
        if (k == 1) {
            t = fixedLitCodeTab;
            u = fixedDistCodeTab;
        } else if (k == 2) {
            const N = this.getBits(5) + 257;
            const y = this.getBits(5) + 1;
            const i = this.getBits(4) + 4;
            const q = Array(codeLenCodeMap.length);
            var O = 0;
            while (O < i) {
                q[codeLenCodeMap[O++]] = this.getBits(3);
            }
            const B = this.generateHuffmanTable(q);
            var A = 0;
            var O = 0;
            const J = N + y;
            const I = new Array(J);
            while (O < J) {
                var j = this.getCode(B);
                if (j == 16) {
                    repeat(this, I, 2, 3, A);
                } else if (j == 17) {
                    repeat(this, I, 3, 3, (A = 0));
                } else if (j == 18) {
                    repeat(this, I, 7, 11, (A = 0));
                } else {
                    I[O++] = A = j;
                }
            }
            t = this.generateHuffmanTable(I.slice(0, N));
            u = this.generateHuffmanTable(I.slice(N, J));
        } else {
            throw new Error('1316 ');
        }
        var G = this.buffer;
        let H = G ? G.length : 0;
        let M = this.bufferLength;
        while (true) {
            var s = this.getCode(t);
            if (s < 256) {
                if (M + 1 >= H) {
                    G = this.ensureBuffer(M + 1);
                    H = G.length;
                }
                G[M++] = s;
                continue;
            }
            if (s == 256) {
                this.bufferLength = M;
                return;
            }
            s -= 257;
            s = lengthDecode[s];
            var r = s >> 16;
            if (r > 0) {
                r = this.getBits(r);
            }
            var A = (s & 65535) + r;
            s = this.getCode(u);
            s = distDecode[s];
            r = s >> 16;
            if (r > 0) {
                r = this.getBits(r);
            }
            var z = (s & 65535) + r;
            if (M + A >= H) {
                G = this.ensureBuffer(M + A);
                H = G.length;
            }
            for (var m = 0; m < A; ++m, ++M) {
                G[M] = G[M - z];
            }
        }
    };
    return constructor;
})();
