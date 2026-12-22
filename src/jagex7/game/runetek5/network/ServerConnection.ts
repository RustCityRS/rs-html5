// 858 bootstrap.bys (module 729)
import { Packet } from '../../../bytepacking/Packet';
import { ClientSocket } from '../../../hal/network/ClientSocket';
import { TcpConnectionMessage } from './TcpConnectionMessage';
export function ServerConnection(j) {
    const ServerConnection = {} as {
        setTimeout: (L?: any) => void;
        member10077: () => number;
        member8167: () => any;
        getSentBytes: () => number;
        getReceivedBytes: () => number;
        member8150: typeof B;
        setCiphers: typeof setCiphers;
        isConnected: typeof z;
        member8121: () => boolean;
        member8164: typeof y;
        member8165: typeof x;
        member10081: typeof s;
        member2583: typeof o;
        member8137: typeof k;
        member10082: () => void;
        createGameMessage: typeof createGameMessage;
        sendClientMessage: typeof sendClientMessage;
        flush: typeof e;
        member8154: typeof d;
    };
    let E;
    let I = undefined;
    let timeout = 0;
    ServerConnection.setTimeout = function (L) {
        timeout = L;
    };
    let G = 0;
    let C = undefined;
    let J = -1;
    let m = true;
    let H = false;
    let clientCipher = undefined;
    const a = new Array(100);
    let D = 0;
    let i = 0;
    ServerConnection.member10077 = function () {
        return i;
    };
    let serverCipher = undefined;
    const packet = new Packet(15000);
    ServerConnection.member8167 = function () {
        return packet;
    };
    let c = undefined;
    let b = 0,
        q = 0;
    ServerConnection.getSentBytes = function () {
        return b;
    };
    ServerConnection.getReceivedBytes = function () {
        return q;
    };
    const K = 0,
        t = 0;
    if (j.member10080 !== undefined) {
        E = j.member10080;
    } else {
        throw new Error('971 ');
    }
    const B = function (L, N, M) {
        if (I !== undefined) {
            throw new Error('972 ');
        }
        I = ClientSocket({
            inBufferSize: 1000000,
            outBufferSize: 100000,
            bufferWrites: true,
            url: (M ? 'wss://' : 'ws://') + L + ':' + N,
            protocol: 'jagex'
        });
    };
    ServerConnection.member8150 = B;
    const setCiphers = function (_clientCipher, _serverCipher) {
        clientCipher = _clientCipher;
        serverCipher = _serverCipher;
        packet.setCipher(serverCipher);
    };
    ServerConnection.setCiphers = setCiphers;
    const z = function () {
        if (I === undefined) {
            return false;
        } else {
            return I.getStatus() === I.OPEN;
        }
    };
    ServerConnection.isConnected = z;
    ServerConnection.member8121 = function () {
        if (I === undefined) {
            return false;
        } else {
            return I.getStatus() === I.CONNECTING;
        }
    };
    const y = function () {
        if (I === undefined) {
            return -1;
        } else {
            return I.available();
        }
    };
    ServerConnection.member8164 = y;
    const x = function (M) {
        packet.setPos(0);
        const L = I.read(packet, M);
        if (L < M) {
            throw new Error('973 ');
        } else {
            packet.setPos(0);
            return packet;
        }
    };
    ServerConnection.member8165 = x;
    const s = function () {
        if (I === undefined) {
            return null;
        }
        if (!H) {
            if (C === undefined) {
                if (m) {
                    if (I.available() < 1) {
                        return null;
                    }
                    packet.setPos(0);
                    I.read(packet, 1);
                    q++;
                    timeout = 0;
                    m = false;
                }
                packet.setPos(0);
                var L;
                if (serverCipher !== undefined) {
                    if (packet.checkSmart1or2enc()) {
                        if (I.available() < 1) {
                            return null;
                        }
                        packet.setPos(1);
                        I.read(packet, 1);
                        q++;
                        timeout = 0;
                    }
                    m = true;
                    packet.setPos(0);
                    L = packet.gSmart1or2enc();
                } else {
                    if (packet.checkSmart1or2()) {
                        if (I.available() < 1) {
                            return null;
                        }
                        packet.setPos(1);
                        I.read(packet, 1);
                        q++;
                        timeout = 0;
                    }
                    m = true;
                    packet.setPos(0);
                    L = packet.gSmart1or2();
                }
                C = E.byId[L];
                if (C === undefined) {
                    throw new Error('974 ' + L + '974 ' + c);
                }
                J = C.protSize;
            }
            if (J === -1) {
                if (I.available() < 1) {
                    return null;
                }
                packet.setPos(0);
                I.read(packet, 1);
                packet.setPos(0);
                J = packet.g1();
                q++;
                timeout = 0;
            }
            if (J === -2) {
                if (I.available() < 2) {
                    return null;
                }
                packet.setPos(0);
                I.read(packet, 2);
                packet.setPos(0);
                J = packet.g2();
                q++;
                timeout = 0;
            }
            if (J > 0) {
                if (I.available() < J) {
                    return null;
                }
                packet.setPos(0);
                I.read(packet, J);
                packet.setPos(0);
                q += J;
                timeout = 0;
                H = true;
            }
        } else {
            packet.setPos(0);
        }
        return {
            protID: C,
            protSize: J
        };
    };
    ServerConnection.member10081 = s;
    const o = function () {
        if (C !== undefined) {
            c = C.protID;
        }
        C = undefined;
        H = false;
    };
    ServerConnection.member2583 = o;
    const k = function () {
        if (I !== undefined) {
            e();
            I.close();
            I = undefined;
        }
        b = 0;
        q = 0;
    };
    ServerConnection.member8137 = k;
    ServerConnection.member10082 = function () {
        if (I !== undefined) {
            I.detach();
        }
    };
    const createGameMessage = function (prot) {
        return TcpConnectionMessage.createClientMessage(prot.protID, prot.protSize, clientCipher);
    };
    ServerConnection.createGameMessage = createGameMessage;
    const sendClientMessage = function (L) {
        a[D++] = L;
        const pos = L.packet.getPos();
        L.member4752(pos);
        L.packet.setPos(0);
        i += pos;
    };
    ServerConnection.sendClientMessage = sendClientMessage;
    var e = function () {
        if (I !== undefined && D > 0) {
            for (let L = 0; L < D; L++) {
                const M = a[L];
                I.writeBytes(M.packet.getData(), M.member4751());
                M.recycle();
            }
            I.flush();
            b += i;
            D = 0;
            i = 0;
            G = 0;
        }
    };
    ServerConnection.flush = e;
    const d = function () {
        D = 0;
        i = 0;
    };
    ServerConnection.member8154 = d;
    j = undefined;
    return ServerConnection;
}
