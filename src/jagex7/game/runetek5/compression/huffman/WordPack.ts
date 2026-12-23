// 858 bootstrap.cby (module 791)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Packet } from '../../../../bytepacking/Packet';
import { Huffman } from './Huffman';
import { CP1252 } from '../../../../core/stringtools/CP1252';

export class WordPack {
    static init(j: typeof Js5ResourceProvider, i: Js5ArchiveSettings, h: string) {
        huffman = Huffman;
        huffman.init(j, i, h);
        huffman.ready();
    }

    static encode$1(packet: Packet, i: string) {
        if (!huffman.ready()) {
            throw new Error('1823 ');
        }
        const pos = packet.getPos();
        const encoded = CP1252.encodeString(i);
        packet.pSmart1or2(encoded.length);
        const h = huffman.encode$2(encoded, 0, encoded.length, new Uint8Array(packet.getData()), packet.getPos());
        packet.setPos(packet.getPos() + h);
        return packet.getPos() - pos;
    }

    static decode(packet: Packet) {
        if (!huffman.ready()) {
            throw new Error('1824 ');
        }
        const h = packet.gSmart1or2();
        const i = new Uint8Array(h);
        const j = huffman.decode(new Uint8Array(packet.getData()), packet.getPos(), i, 0, h);
        packet.setPos(packet.getPos() + j);
        return CP1252.decodeString(i);
    }

    static ready() {
        return huffman.ready();
    }
}
let huffman: typeof Huffman;
