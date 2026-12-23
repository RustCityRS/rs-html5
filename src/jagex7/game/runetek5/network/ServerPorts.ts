// 858 bootstrap.js (module 607)
import { ModeWhere } from '../../../constants/ModeWhere';

export class ServerPorts {
    static readonly member9182 = {
        member9180: 0,
        LOBBY: 1,
        member9181: 2
    };

    static member9183(c: ModeWhere, _type: number, e: number) {
        if (c === ModeWhere.LIVE) {
            return 443;
        }
        return 50000 + e;
    }

    static member9184(c: ModeWhere, d: number, e: number) {
        if (c === ModeWhere.LIVE) {
            return 80;
        }
        if (d === ServerPorts.member9182.LOBBY) {
            return 12000 + e;
        }
        return 7000 + e;
    }
}
