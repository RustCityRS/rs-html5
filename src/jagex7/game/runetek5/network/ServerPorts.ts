// 858 bootstrap.js (module 607)
import { ModeWhere } from '../../../constants/ModeWhere';
export class ServerPorts {
    declare static member9182: typeof b;
    static member9183(c, d, e) {
        if (c === ModeWhere.LIVE) {
            return 443;
        }
        return 50000 + e;
    }
    static member9184(c, d, e) {
        if (c === ModeWhere.LIVE) {
            return 80;
        }
        if (d === b.LOBBY) {
            return 12000 + e;
        }
        return 7000 + e;
    }
}
var b = {
    member9180: 0,
    LOBBY: 1,
    member9181: 2
};
ServerPorts.member9182 = b;
