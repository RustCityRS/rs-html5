import assert from 'node:assert/strict';
import { test } from 'node:test';
import { load } from './classic.mjs';

// VoiceInstance, mixer and node methods in each captured client. The first
// client has no pause or resume API.
const bindings = [
    [780, '_bi _pjp _pis _tgg _nmn _bue - - _jpw _jpx _jpc _jpr _jos _joq _joi'],
    [783, '_bg _pjf _pik _thg _nmc _bty _thl _thp _jqa _jqc _jpf _jpw _jow _jou _jok _mjl _fqd _jot'],
    [789, '_bi _pqr _ppu _tso _ntj _buh _tss _tsv _jsu _jsw _jsa _jsq _jrp _jrn _jrd _mom _fsp _jrl'],
    [822, '_bg _pzb _pya _uhe _obi _bul _uhj _uhl _jxf _jxh _jwl _jxa _jwe _jwc _jvs _mth _fvx _jwa'],
    [831, '_bg _qgn _qfs _uri _ohb _bvb _urm _urp _kdb _kdd _kce _kcv _kbu _kbt _kbk _nab _fwu _kbr'],
    [854, '_bg _qif _qhg _uug _ogo _bur _uuk _uum _kam _kao _jzq _kah _jzg _jzf _jyx _myo _fue _jze'],
    [855, '_bg _qip _qhr _uue _ohh _bub _uuh _uuj _kay _kba _kac _kau _jzu _jzt _jzj _myo _fue _jzr'],
    [858, '_bf _qhk _qgm _usn _ogk updateData _usr _usu _kba _kbc _kaf _kaw _jzy _jzw _jzm _mym getNode _jzv']
];

for (const [revision, names] of bindings) {
    test(revision + ' keeps packet timing at double speed through late decodes', () => {
        const [init, bind, resource, configure, priority, tick, pause, resume, clock, complete, gain, peak, ended, active, play, lookup, get, stop] =
            names.split(' ');
        const { VoiceInstance } = load('client', 'VoiceInstance', revision);
        const voice = VoiceInstance();
        const count = 8;
        const groups = Array.from({ length: count }, () => new ArrayBuffer(64));
        groups[0] = new ArrayBuffer(24 + count * 8 + 64);
        const header = new DataView(groups[0]);
        [0x4a414741, 0, 22050 * count, 22050, 2, count].forEach((value, i) => header.setUint32(i * 4, value));
        for (let id = 0; id < count; id++) {
            header.setUint32(24 + id * 8, 64);
            header.setUint32(28 + id * 8, id);
        }
        let now = 0;
        const packets = [];
        const starts = [];
        const mixer = {
            [clock]: () => now,
            [complete]: () => true,
            [gain]() {},
            [peak]: () => 1,
            [ended]: (entry) => entry.endTime <= now,
            [active]: (entry) => entry.endTime > now,
            [stop]() {},
            [play](buffer, start, endTime, offset) {
                starts.push([start, offset]);
                const node = { buffer, scheduledStart: start, endTime, bufferOffset: offset };
                return { endTime, [lookup]: () => ({ [get]: () => node }) };
            },
            decodeAudioData(owner, loop, input, success) {
                assert.equal(input.byteLength, 64);
                structuredClone(input, { transfer: [input] });
                packets.push(() => success({ duration: 1, sampleRate: 22050, length: 22050 }));
            }
        };
        voice[init](3, 1, mixer, false);
        voice[bind]({ [resource]: () => ({}) });
        voice[configure](undefined, (id) => groups[id], { [priority]: () => 1 }, 1, false, false, 0, 2);
        voice.start();
        voice[tick]();
        voice[tick]();
        assert.equal(packets.length, 3);
        if (pause !== '-') voice[pause]();
        for (const decode of packets.splice(0)) decode();
        if (pause !== '-') voice[resume]();
        voice[tick]();
        assert.deepEqual(starts.splice(0), [[0, 0], [0.5, 0], [1, 0]]);
        if (pause !== '-') {
            now = 0.25;
            voice[pause]();
            now = 1.25;
            voice[resume]();
            assert.deepEqual(starts.splice(0), [[1.25, 0.5], [1.5, 0], [2, 0]]);
        }
        now = pause === '-' ? 0.6 : 1.6;
        for (let i = 0; i < 8; i++) voice[tick]();
        assert.equal(packets.length, 1, 'each expired slot is counted once');
        now = 5;
        for (let i = 0; i < 3; i++) voice[tick]();
        packets.shift()();
        packets.shift()();
        assert.deepEqual(starts, [[5, 0], [5.5, 0]]);
        assert.ok(groups.every((buffer) => buffer.byteLength > 0));
    });
}
