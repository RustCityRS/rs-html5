// 858 bootstrap.bfb (module 489)
import { OutgoingMessage } from './OutgoingMessage';
export const TcpConnectionMessage = {} as { createClientMessage: typeof createClientMessage };
const a = new Array(300);
let d = 0;
const createClientMessage = function (h, i, g) {
    let e;
    if (d === 0) {
        e = OutgoingMessage();
        e.recycle = function () {
            if (d < a.length) {
                a[d++] = e;
            }
        };
    } else {
        e = a[--d];
    }
    e.setup(h, i, g);
    return e;
};
TcpConnectionMessage.createClientMessage = createClientMessage;
