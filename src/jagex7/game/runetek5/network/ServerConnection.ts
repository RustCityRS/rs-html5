// 858 bootstrap.bys (module 729)
import type { ServerProt } from './protocol/ServerProt';
import type { ClientProt } from './protocol/ClientProt';
import type { OutgoingMessage } from './OutgoingMessage';
import { Packet, type PacketCipher } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';

export class ServerConnection {
    private socket: ClientSocket | undefined;
    private currentMessage: ServerProt | undefined;
    private messageSize = -1;
    private readOpcode = true;
    private payloadReady = false;
    private clientCipher: PacketCipher | undefined;

    private readonly queue = new Array<OutgoingMessage>(100);

    private queueSize = 0;
    private queuedBytes = 0;
    private serverCipher: PacketCipher | undefined;

    private readonly packet = new Packet(15000);

    private lastOpcode: number | undefined;
    private sentBytes = 0;
    private receivedBytes = 0;

    member10412?: number;

    constructor(private readonly protocol: typeof ServerProt) {}

    getQueuedBytes() {
        return this.queuedBytes;
    }

    getPacket() {
        return this.packet;
    }

    getSentBytes() {
        return this.sentBytes;
    }

    getReceivedBytes() {
        return this.receivedBytes;
    }

    member8150(L: string, N: number, M: boolean) {
        if (this.socket !== undefined) {
            throw new Error('972 ');
        }
        this.socket = new ClientSocket({
            inBufferSize: 1000000,
            outBufferSize: 100000,
            bufferWrites: true,
            url: (M ? 'wss://' : 'ws://') + L + ':' + N,
            protocol: 'jagex'
        });
    }

    setCiphers(_clientCipher: PacketCipher | undefined, _serverCipher: PacketCipher | undefined) {
        this.clientCipher = _clientCipher;
        this.serverCipher = _serverCipher;
        this.packet.setCipher(this.serverCipher);
    }

    isConnected() {
        if (this.socket === undefined) {
            return false;
        } else {
            return this.socket.getStatus() === this.socket.OPEN;
        }
    }

    member8121() {
        if (this.socket === undefined) {
            return false;
        } else {
            return this.socket.getStatus() === this.socket.CONNECTING;
        }
    }

    member8164() {
        if (this.socket === undefined) {
            return -1;
        } else {
            return this.socket.available();
        }
    }

    member8165(M: number) {
        this.packet.setPos(0);
        const L = this.socket.read(this.packet, M);
        if (L < M) {
            throw new Error('973 ');
        } else {
            this.packet.setPos(0);
            return this.packet;
        }
    }

    member10081() {
        if (this.socket === undefined) {
            return null;
        }
        if (!this.payloadReady) {
            if (this.currentMessage === undefined) {
                if (this.readOpcode) {
                    if (this.socket.available() < 1) {
                        return null;
                    }
                    this.packet.setPos(0);
                    this.socket.read(this.packet, 1);
                    this.receivedBytes++;

                    this.readOpcode = false;
                }
                this.packet.setPos(0);
                let L: number;
                if (this.serverCipher !== undefined) {
                    if (this.packet.checkSmart1or2enc()) {
                        if (this.socket.available() < 1) {
                            return null;
                        }
                        this.packet.setPos(1);
                        this.socket.read(this.packet, 1);
                        this.receivedBytes++;
                    }
                    this.readOpcode = true;
                    this.packet.setPos(0);
                    L = this.packet.gSmart1or2enc();
                } else {
                    if (this.packet.checkSmart1or2()) {
                        if (this.socket.available() < 1) {
                            return null;
                        }
                        this.packet.setPos(1);
                        this.socket.read(this.packet, 1);
                        this.receivedBytes++;
                    }
                    this.readOpcode = true;
                    this.packet.setPos(0);
                    L = this.packet.gSmart1or2();
                }
                this.currentMessage = this.protocol.byId[L];
                if (this.currentMessage === undefined) {
                    throw new Error('974 ' + L + '974 ' + this.lastOpcode);
                }
                this.messageSize = this.currentMessage.protSize;
            }
            if (this.messageSize === -1) {
                if (this.socket.available() < 1) {
                    return null;
                }
                this.packet.setPos(0);
                this.socket.read(this.packet, 1);
                this.packet.setPos(0);
                this.messageSize = this.packet.g1();
                this.receivedBytes++;
            }
            if (this.messageSize === -2) {
                if (this.socket.available() < 2) {
                    return null;
                }
                this.packet.setPos(0);
                this.socket.read(this.packet, 2);
                this.packet.setPos(0);
                this.messageSize = this.packet.g2();
                this.receivedBytes++;
            }
            if (this.messageSize > 0) {
                if (this.socket.available() < this.messageSize) {
                    return null;
                }
                this.packet.setPos(0);
                this.socket.read(this.packet, this.messageSize);
                this.packet.setPos(0);
                this.receivedBytes += this.messageSize;

                this.payloadReady = true;
            }
        } else {
            this.packet.setPos(0);
        }
        return {
            protID: this.currentMessage,
            protSize: this.messageSize
        };
    }

    member2583() {
        if (this.currentMessage !== undefined) {
            this.lastOpcode = this.currentMessage.protID;
        }
        this.currentMessage = undefined;
        this.payloadReady = false;
    }

    member8137() {
        if (this.socket !== undefined) {
            this.flush();
            this.socket.close();
            this.socket = undefined;
        }
        this.sentBytes = 0;
        this.receivedBytes = 0;
    }

    member10082() {
        if (this.socket !== undefined) {
            this.socket.detach();
        }
    }

    createGameMessage(prot: ClientProt) {
        return TcpConnectionMessage.createClientMessage(prot.protID, prot.protSize, this.clientCipher);
    }

    sendClientMessage(L: OutgoingMessage) {
        this.queue[this.queueSize++] = L;
        const pos = L.packet.getPos();
        L.member4752(pos);
        L.packet.setPos(0);
        this.queuedBytes += pos;
    }

    member8154() {
        this.queueSize = 0;
        this.queuedBytes = 0;
    }

    flush(): void {
        if (this.socket !== undefined && this.queueSize > 0) {
            for (let L = 0; L < this.queueSize; L++) {
                const M = this.queue[L];
                this.socket.writeBytes(M.packet.getData(), M.member4751());
                M.recycle();
            }
            this.socket.flush();
            this.sentBytes += this.queuedBytes;
            this.queueSize = 0;
            this.queuedBytes = 0;
        }
    }
}
