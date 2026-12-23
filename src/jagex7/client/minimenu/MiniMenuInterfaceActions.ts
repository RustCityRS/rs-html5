// 858 bootstrap.ud (module 663)
import type { Client } from '../../../Client';
import { MiniMenuAction } from './MiniMenuAction';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';

let client: typeof Client;

export class MiniMenuInterfaceActions {
    static init(gameClient: typeof Client): void {
        client = gameClient;
    }
}

MiniMenuAction.CANCEL.execute = (d) => {};
MiniMenuAction.TGT_BUTTON.execute = (g) => {
    const e = client.interfaceManager;
    const d = g.getParam1();
    const h = g.getParam2();
    const i = e.getInterfaceList().getComponent(h, d);
    if (i === null) {
        return;
    }
    e.member7523();
    e.member7524(i, i.getOpBase() + '<col=ffffff>');
};
MiniMenuAction.PAUSE_BUTTON.execute = (g) => {
    const e = client.interfaceManager;
    if (e.member7346() === null) {
        const d = g.getParam1();
        const h = g.getParam2();
        const i = e.getInterfaceList().getComponent(h, d);
        e.member7347(i);
        e.resumePauseButton();
    }
};
MiniMenuAction.IF_BUTTONX1.execute = MiniMenuAction.IF_BUTTONX2.execute = (i) => {
    const d = i.getParam0();
    const h = i.getOpBase();
    const g = i.getParam1();
    const j = i.getParam2();
    const e = client.interfaceManager;
    const k = e.getInterfaceList().getComponent(j, g);
    e.member7521(k, j, g, d, h);
};
MiniMenuAction.IF_BUTTONT.execute = (o) => {
    const n = client.interfaceManager;
    if (!n.member8734()) {
        return;
    }
    const g = o.getParam1();
    const h = o.getParam2();
    const j = n.getInterfaceList().getComponent(h, g);
    if (j === null) {
        return;
    }
    const hooks = j.getHooks();
    if (hooks !== undefined && hooks.getOnOpt() !== null) {
        const e = n.getInterfaceList().getComponent(n.member9130(), n.member9131());
        if (e !== null) {
            const hookRequest = new HookRequest(hooks.getOnOpt(), j.getTriggerId(), j, e);
            client.scriptRunner.member9159(hookRequest);
        }
    }
    const connection = client.connectionManager.getConnection();
    if (connection === undefined) {
        return;
    }
    const i = connection.createGameMessage(ClientProt.IF_BUTTONT);
    i.packet.p2(g);
    i.packet.p2(n.member9131());
    i.packet.p4_alt3(n.member9130());
    i.packet.p2_alt2(j.getObjId());
    i.packet.p2_alt2(n.member9132());
    i.packet.p4_alt2(h);
    connection.sendClientMessage(i);
};
