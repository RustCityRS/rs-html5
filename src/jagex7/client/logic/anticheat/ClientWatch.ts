// 858 bootstrap.cas (module 674)
import type { OutgoingMessage } from '../../../game/runetek5/network/OutgoingMessage';
import type { Client } from '../../../../Client';
import { quat4 } from '../../../glMatrix/quat4';
import { ClientState } from '../../ClientState';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { CameraHelpers } from '../../../game/runetek5/camera/CameraHelpers';

export class ClientWatch {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(v: number, u: number) {
        if (u === ClientState.GAME) {
            ClientWatch.member9588();
        }
    }

    static mainLogic() {
        let K: number;
        let B: OutgoingMessage | undefined;
        let message: OutgoingMessage;

        if (client.getMainState() !== ClientState.GAME) {
            return;
        }
        const connection = client.connectionManager.getWorldConnection();
        if (!connection.isConnected()) {
            return;
        }
        const z = Mouse.member3530();
        if (z !== undefined) {
            K = 32767;
            if (d !== -1) {
                K = z.timeStamp - d;
                if (K > 32767) {
                    K = 32767;
                }
            }
            d = z.timeStamp;
            let G = z.position.y;
            if (G < 0) {
                G = 0;
            } else if (G > 65535) {
                G = 65535;
            }
            let J = z.position.x;
            if (J < 0) {
                J = 0;
            } else if (J > 65535) {
                J = 65535;
            }
            let u = z.button;
            if (u === Mouse.member3524) {
                u = 1;
            }
            B = connection.createGameMessage(ClientProt.EVENT_MOUSE_CLICK);
            B.packet.p4_alt3(J | (G << 16));
            B.packet.p2(K | (u << 15));
            connection.sendClientMessage(B);
        }
        if (z !== undefined || Date.now() - i.member3535 > 2000) {
            B = undefined;
            let L = 0;
            let E = 0;
            let F = 0;
            let O = 0;
            let H = 0;
            K = 0;
            let C = Mouse.member3534();
            while (C !== undefined) {
                if (B !== undefined && B.packet.pos - L >= 246) {
                    break;
                }
                C.x = Math.max(-1, Math.min(65534, C.x));
                C.y = Math.max(-1, Math.min(65534, C.y));
                if (C.x === i.x && C.y === C.y) {
                    C = Mouse.member3534();
                    continue;
                }
                if (B === undefined) {
                    B = connection.createGameMessage(ClientProt.EVENT_MOUSE_MOVE);
                    B.packet.p1(0);
                    L = B.packet.pos;
                    B.packet.pos += 2;
                    E = 0;
                    F = 0;
                }
                O = C.x - i.x;
                H = C.y - i.y;
                if (i.member3535 === -1) {
                    O = C.x;
                    H = C.y;
                    K = 8191;
                } else {
                    K = Math.floor((C.member3535 - i.member3535) / 20);
                    E += (C.member3535 - i.member3535) % 20;
                }
                i = C;
                if (K < 8 && O >= -32 && O <= 31 && H >= -32 && H <= 31) {
                    O += 32;
                    H += 32;
                    B.packet.p2((K << 12) + (O << 6) + H);
                } else if (K < 32 && O >= -128 && O <= 127 && H >= -128 && H <= 127) {
                    O += 128;
                    H += 128;
                    B.packet.p1((4 << 5) + K);
                    B.packet.p2((O << 8) + H);
                } else if (K < 32) {
                    B.packet.p1((6 << 5) + K);
                    if (C.x === -1 || C.y === -1) {
                        B.packet.p4(-2147483648);
                    } else {
                        B.packet.p4(C.x | (C.y << 16));
                    }
                } else {
                    B.packet.p2((7 << 13) + (K & 8191));
                    if (C.x === -1 || C.y === -1) {
                        B.packet.p4(-2147483648);
                    } else {
                        B.packet.p4(C.x | (C.y << 16));
                    }
                }
                F++;
                C = Mouse.member3534();
            }
            if (B !== undefined) {
                B.packet.psize1(B.packet.pos - L);
                const A = B.packet.pos;
                B.packet.pos = L;
                B.packet.p1(Math.floor(E / F));
                B.packet.p1(E % F);
                B.packet.pos = A;
                connection.sendClientMessage(B);
            }
        }
        const keyDownCount = client.interfaceManager.getKeyDownCount();
        if (keyDownCount > 0) {
            B = connection.createGameMessage(ClientProt.EVENT_KEYBOARD);
            B.packet.p2(keyDownCount * 4);
            const keyDownEvents = client.interfaceManager.getKeyDownEvents();
            for (let index = 0; index < keyDownCount; index++) {
                const keyDown = keyDownEvents[index];
                K = keyDown.timeStamp - lastKeyDownTime;
                if (K > 16777215) {
                    K = 16777215;
                }
                lastKeyDownTime = keyDown.timeStamp;
                B.packet.p1(keyDown.keyCode);
                B.packet.p3(K);
            }
            connection.sendClientMessage(B);
        }
        const M = client.mainLogicManager.getFollowCamera();
        if (r > 0) {
            r--;
        }
        if (M.hasOrientationChanged() && r <= 0 && M.ready()) {
            r = h;
            M.setOrientationChanged(false);
            M.getRotationQuat(c);
            e = CameraHelpers.getRotationAngles(c);
            message = connection.createGameMessage(ClientProt.EVENT_CAMERA_POSITION);
            message.packet.p2_alt1(e.yaw);
            message.packet.p2_alt1(e.pitch);
            connection.sendClientMessage(message);
        }
        if (document.hasFocus() !== lastTransmittedHasFocus) {
            lastTransmittedHasFocus = document.hasFocus();
            message = connection.createGameMessage(ClientProt.EVENT_APPLET_FOCUS);
            message.packet.p1(lastTransmittedHasFocus ? 1 : 0);
            connection.sendClientMessage(message);
        }
        if (ClientWatch.isFullScreen() !== q) {
            ClientWatch.member9588();
        }
        if (!detailsTransmitted) {
            message = connection.createGameMessage(ClientProt.CLIENT_DETAILOPTIONS_STATUS);
            const N = client.getOptions().encode();
            message.packet.p1(N.getPos());
            message.packet.pArrayBuffer(N.getData(), 0, N.getPos());
            connection.sendClientMessage(message);
            detailsTransmitted = true;
        }
    }

    static isFullScreen() {
        const doc = document as Document & {
            fullScreen?: boolean;
            webkitIsFullScreen?: boolean;
            mozFullScreen?: boolean;
        };
        return Boolean(doc.fullscreenElement ?? doc.fullScreen ?? doc.webkitIsFullScreen ?? doc.mozFullScreen);
    }

    static member9588() {
        const connection = client.connectionManager.getConnection();
        if (connection === undefined || !connection.isConnected()) {
            return;
        }
        const u = connection.createGameMessage(ClientProt.WINDOW_STATUS);
        const v = ClientWatch.isFullScreen();
        q = v;
        u.packet.p1(v ? 3 : 2);
        u.packet.p2(client.rt7Core.getCanvasWidth());
        u.packet.p2(client.rt7Core.getCanvasHeight());
        u.packet.p1(client.getOptions().antialiasing.getValue());
        connection.sendClientMessage(u);
    }

    static setDetailsTransmitted(_detailsTransmitted: boolean) {
        detailsTransmitted = _detailsTransmitted;
    }
}
let client: typeof Client;
let lastTransmittedHasFocus = true;
let i = {
    x: 0,
    y: 0,
    member3535: -1
};
const c = quat4.create();

let lastKeyDownTime = -1;
let d = -1;
let r = 0;
const h = 20;
let e;
let q = false;
let detailsTransmitted = true;
