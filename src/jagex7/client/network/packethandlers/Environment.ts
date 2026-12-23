// 858 bootstrap.bhe (module 730)
import { client } from '../PacketContext';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { EnvironmentOverride } from '../../../game/runetek5/scene/EnvironmentOverride';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { DynamicPointLightManager } from '../../../game/runetek5/scene/DynamicPointLightManager';

ServerProt.ENVIRONMENT_OVERRIDE.handler = (packet, size) => {
    const e = new EnvironmentOverride(packet);
    return !client.mainLogicManager.member8968(e.isActive() ? e : undefined, e.getFadeDuration());
};
ServerProt.POINTLIGHT_COLOUR.handler = (packet, size) => {
    const e = packet.g4_alt2();
    const d = packet.g2_alt2();
    const h = packet.g2_alt2();
    const n = Math.ceil(d / GameShell.member3541);
    const k = DynamicPointLightManager.get(h);
    if (k !== undefined) {
        const gameCycle = client.gameStateManager.getGameCycle();
        for (let i = k.getFirst(); i !== null; i = k.getNext()) {
            i.member4533(e, gameCycle, gameCycle + n);
        }
    }
};
