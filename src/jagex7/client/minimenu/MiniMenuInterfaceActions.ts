// 858 bootstrap.ud (module 663)
import { MiniMenuAction } from './MiniMenuAction';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
export const MiniMenuInterfaceActions = {} as { init: typeof c };
let a;
const c = function (d) {
    a = d;
};
MiniMenuInterfaceActions.init = c;
MiniMenuAction.CANCEL.execute = function (d) {};
MiniMenuAction.TGT_BUTTON.execute = function (g) {
    const e = a.interfaceManager;
    const d = g.member9412();
    const h = g.member9413();
    const i = e.member7628().member6988(h, d);
    if (i === null) {
        return;
    }
    e.member7523();
    e.member7524(i, i.getOpBase() + '<col=ffffff>');
};
MiniMenuAction.PAUSE_BUTTON.execute = function (g) {
    const e = a.interfaceManager;
    if (e.member7346() === null) {
        const d = g.member9412();
        const h = g.member9413();
        const i = e.member7628().member6988(h, d);
        e.member7347(i);
        e.resumePauseButton();
    }
};
MiniMenuAction.IF_BUTTONX1.execute = MiniMenuAction.IF_BUTTONX2.execute = function (i) {
    const d = i.member9414();
    const h = i.member9422();
    const g = i.member9412();
    const j = i.member9413();
    const e = a.interfaceManager;
    const k = e.member7628().member6988(j, g);
    e.member7521(k, j, g, d, h);
};
MiniMenuAction.IF_BUTTONT.execute = function (o) {
    const n = a.interfaceManager;
    if (!n.member8734()) {
        return;
    }
    const g = o.member9412();
    const h = o.member9413();
    const j = n.member7628().member6988(h, g);
    if (j === null) {
        return;
    }
    const hooks = j.getHooks();
    if (hooks !== undefined && hooks.getOnOpt() !== null) {
        const e = n.member7628().member6988(n.member9130(), n.member9131());
        if (e !== null) {
            const hookRequest = new HookRequest(hooks.getOnOpt(), j.getTriggerId(), j, e);
            a.scriptRunner.member9159(hookRequest);
        }
    }
    const connection = a.connectionManager.getConnection();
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
