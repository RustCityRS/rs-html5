// 858 bootstrap.bre (module 533)
import type { QuickChatPhraseTypeList } from './QuickChatPhraseTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { QuickChatDynamicCommand } from '../../../shared/framework/chat/QuickChatDynamicCommand';

export const GLOBAL_PHRASE_BASE = 0x8000;

export class QuickChatPhraseType {
    readonly myID: number;
    readonly myList: QuickChatPhraseTypeList;

    searchable = true;
    fragments: string[] | undefined;
    responses: Uint16Array | undefined;
    commands: Uint16Array | undefined;
    params: Uint16Array[] | undefined;

    constructor(id: number, list: QuickChatPhraseTypeList) {
        this.myID = id;
        this.myList = list;
    }

    decode(packet: Packet): void {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === undefined) {
                throw new Error('1411 ');
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.fragments = packet.gjstr().split('<');
        } else if (opcode === 2) {
            this.responses = new Uint16Array(packet.g1());
            for (let i = 0; i < this.responses.length; i++) {
                this.responses[i] = packet.g2();
            }
        } else if (opcode === 3) {
            const count = packet.g1();
            this.commands = new Uint16Array(count);
            this.params = new Array<Uint16Array>(count);
            for (let i = 0; i < count; i++) {
                const id = packet.g2();
                const command = QuickChatDynamicCommand.getByID(id);
                if (command !== undefined) {
                    this.commands[i] = id;
                    const params = new Uint16Array(command.paramCount);
                    for (let param = 0; param < params.length; param++) {
                        params[param] = packet.g2();
                    }
                    this.params[i] = params;
                }
            }
        } else if (opcode === 4) {
            this.searchable = false;
        }
    }

    postDecode(): void {
        if (this.responses !== undefined && this.myID > GLOBAL_PHRASE_BASE) {
            for (let i = 0; i < this.responses.length; i++) {
                this.responses[i] += GLOBAL_PHRASE_BASE;
            }
        }
    }

    commandCount(): number {
        return this.commands?.length ?? 0;
    }

    getDynamicCommand(index: number): QuickChatDynamicCommand | undefined {
        if (this.commands === undefined || index < 0 || index >= this.commands.length) {
            return undefined;
        }
        return QuickChatDynamicCommand.getByID(this.commands[index]);
    }

    getDynamicCommandParameter(index: number, param: number): number {
        if (this.commands === undefined || index < 0 || index >= this.commands.length) {
            return -1;
        }
        if (this.params === undefined || param < 0 || param >= this.params.length) {
            return -1;
        }
        return this.params[index][param];
    }

    getAutoResponse(index: number): number {
        if (this.responses === undefined || index < 0 || index >= this.responses.length) {
            return -1;
        }
        return this.responses[index];
    }

    getAutoResponseCount(): number {
        return this.responses?.length ?? 0;
    }

    getText(packet: Packet): string {
        let text = '';
        for (let index = 0; index < this.commandCount(); index++) {
            const command = this.getDynamicCommand(index);
            text += this.fragments[index];
            text += this.myList.getDynamicText(command, this.params[index], packet.gVarIntBytes(command.receiveWidth));
        }
        return text + this.fragments[this.fragments.length - 1];
    }

    getTextDisplay(): string {
        return this.fragments?.join('...') ?? '';
    }

    packTransmitValues(packet: Packet, values: number[]): void {
        for (let index = 0; index < this.commandCount() && index < values.length; index++) {
            const width = this.getDynamicCommand(index).transmitWidth;
            if (width > 0) {
                packet.pVarIntBytes(values[index], width);
            }
        }
    }
}
