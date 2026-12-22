// 858 bootstrap.bur (module 602)
import { EffectManager } from '../../../graphics/runetek7/effects/EffectManager';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { Keyboard } from '../../../game/shared/framework/input/Keyboard';
import { ClientTriggerType } from '../../../game/runetek5/script/ClientTriggerType';
export function ClientComponentScene(ClientComponentScene) {
    ClientComponentScene.drawComponent = function (s, client, q, o, i, j) {
        if (!s.member9094()) {
            client.mainLogicManager.load(s.getInterfaceDrawCycle(), client.gameStateManager.getGameCycle());
            return;
        }
        s.member9096(this);
        const e = s.member9097();
        client.rt7Core.pushViewportClipping();
        client.rt7Core.member3611.member1630();
        const k = client.mainLogicManager.member8954().member8900();
        let r = this.getCurrentWidth() - k.width;
        if (r < 0) {
            r = 0;
        }
        let n = this.getCurrentHeight() - k.height;
        if (n < 0) {
            n = 0;
        }
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null && activeWorld.member4719()) {
            r = 0;
            n = 0;
        }
        e.x = q + r / 2;
        e.y = o + n / 2;
        e.w = this.getCurrentWidth() - r;
        e.h = this.getCurrentHeight() - n;
        const d = {
            left: Math.max(0, client.rt7Core.cliprectLeft - e.x),
            top: Math.max(0, client.rt7Core.clipRectTop - e.y),
            right: Math.max(0, e.x + e.w - client.rt7Core.clipRectRight),
            bottom: Math.max(0, e.y + e.h - client.rt7Core.clipRectBottom)
        };
        client.rt7Core.disableDepth();
        client.mainLogicManager.mainDraw(s.getInterfaceDrawCycle(), client.gameStateManager.getGameCycle(), e, d);
        client.rt7Core.enableDepth();
        client.rt7Core.member3611.member1630();
        client.rt7Core.popViewportClipping();
        EffectManager.member1267(EffectManager.member1265());
        if (activeWorld !== null && activeWorld.member4719()) {
            client.mapOverlayManager.mainDraw(s.getInterfaceDrawCycle(), activeWorld, e, Mouse.member3529().x, Mouse.member3529().y);
        } else {
            client.entityOverlay.mainDraw(client.playerList, client.npcList, e);
        }
        for (let t = client.playerList.getFirst(); t !== undefined; t = client.playerList.getNext()) {
            if (t.member7769()) {
                var h = t.member7772();
                s.drawComponentList(h.getTopLevelComponents(), i, j, e.x, e.y, e.w, e.h);
            }
        }
        for (let m = client.npcList.getFirst(); m !== undefined; m = client.npcList.getNext()) {
            if (m.member7769()) {
                var h = m.member7772();
                s.drawComponentList(h.getTopLevelComponents(), i, j, e.x, e.y, e.w, e.h);
            }
        }
        if (r > 0) {
            client.rt7Core.member3611.member3767(q, o, r / 2, this.getCurrentHeight(), 255, true);
            client.rt7Core.member3611.member3767(q + this.getCurrentWidth() - r / 2, o, r / 2, this.getCurrentHeight(), 255, true);
        }
        if (n > 0) {
            client.rt7Core.member3611.member3767(q, o, this.getCurrentWidth(), n / 2, 255, true);
            client.rt7Core.member3611.member3767(q, o + this.getCurrentHeight() - n / 2, this.getCurrentWidth(), n / 2, 255, true);
        }
    };
    ClientComponentScene.member6341 = function () {
        return true;
    };
    ClientComponentScene.updateContent = function (D, client, g, e, d, B, t, s, C, y, n, k, j, i) {
        if (d && !client.miniMenu.isOpen()) {
            const h = client.mainLogicManager.member8954().member8900();
            let c = this.getCurrentWidth() - h.width;
            if (c < 0) {
                c = 0;
            }
            let E = this.getCurrentHeight() - h.height;
            if (E < 0) {
                E = 0;
            }
            client.miniMenu.member9100(B.x - (g + c / 2), B.y - (e + E / 2), this.getCurrentWidth() - c, this.getCurrentHeight() - E);
        }
        if (this.getClientCode() === ComponentClientCode.CLIENTCODE_3DVIEW) {
            var u;
            const activeWorld = client.sceneManager.getActiveWorld();
            if (activeWorld !== null && activeWorld.member4719()) {
                u = client.mapOverlayManager.member9101(B.x - g, B.y - e, 0);
                if (t) {
                    if (activeWorld !== null && activeWorld.member4719()) {
                        if (client.getUserDetails().member7909() > 0 && Keyboard.isLeftControlDown()) {
                            if (u !== undefined) {
                                client.console.member9103(u.level, u.x, u.z);
                            }
                        } else {
                            client.interfaceManager.member9104(u);
                            client.interfaceManager.member9105(true);
                        }
                    }
                    client.interfaceManager.member9106(true);
                    return;
                }
                const v = client.interfaceManager.member9107();
                const r = client.interfaceManager.member9108();
                const o = client.interfaceManager.member9109();
                if (s && (o || r) && v !== undefined && u !== undefined) {
                    if (u.x !== v.x || u.z !== v.z) {
                        client.interfaceManager.member9110(true);
                    }
                }
                if (!s && o && !r) {
                    client.miniMenu.member9111(v);
                }
                if (!s) {
                    client.interfaceManager.member9106(false);
                    client.interfaceManager.member9110(false);
                    client.interfaceManager.member9104(undefined);
                }
            }
        }
        for (let player = client.playerList.getFirst(); player !== undefined; player = client.playerList.getNext()) {
            client.scriptRunner.runTriggerPathingEntity(ClientTriggerType.PROCESS_PLAYER, -1, -1, player, player.getSlotID());
            if (player.member7769()) {
                var itf = player.member7772();
                D.updateInterface(itf, itf.getTopLevelComponents(), C, y, n, k, j, i, B);
            }
        }
        for (let npc = client.npcList.getFirst(); npc !== undefined; npc = client.npcList.getNext()) {
            client.scriptRunner.runTriggerPathingEntity(ClientTriggerType.PROCESS_NPC, npc.member9114(), -1, npc, npc.getSlotID());
            if (npc.member7769()) {
                var itf = npc.member7772();
                D.updateInterface(itf, itf.getTopLevelComponents(), C, y, n, k, j, i, B);
            }
        }
    };
}
