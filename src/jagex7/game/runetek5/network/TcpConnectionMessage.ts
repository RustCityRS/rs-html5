// 858 bootstrap.bfb (module 489)
import type { PacketCipher } from '../../../bytepacking/Packet';
import { OutgoingMessage } from './OutgoingMessage';

export class TcpConnectionMessage {
    static createClientMessage(opcode: number, size: number, cipher?: PacketCipher): OutgoingMessage {
        let message: OutgoingMessage;
        if (poolSize === 0) {
            message = new OutgoingMessage();
            message.recycle = () => {
                if (poolSize < pool.length) {
                    pool[poolSize++] = message;
                }
            };
        } else {
            message = pool[--poolSize];
        }
        message.setup(opcode, size, cipher);
        return message;
    }
}

const pool = new Array<OutgoingMessage>(300);
let poolSize = 0;
