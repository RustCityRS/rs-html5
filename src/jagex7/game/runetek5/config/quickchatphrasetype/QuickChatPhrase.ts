// 858 bootstrap.ow (module 525)
import type { QuickChatPhraseType } from './QuickChatPhraseType';
import type { Packet } from '../../../../bytepacking/Packet';

export class QuickChatPhrase {
    readonly id: number;
    readonly type: QuickChatPhraseType;
    readonly dynamicValues: number[];

    constructor(id: number, type: QuickChatPhraseType) {
        this.id = id;
        this.type = type;
        this.dynamicValues = new Array<number>(type.commandCount());
    }

    setDynamicValue(index: number, value: number): void {
        this.dynamicValues[index] = value;
    }

    encode(packet: Packet): void {
        packet.p2(this.id);
        this.type.packTransmitValues(packet, this.dynamicValues);
    }
}
