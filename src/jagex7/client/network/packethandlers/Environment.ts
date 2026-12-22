// 858 bootstrap.bhe (module 730)
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { EnvironmentOverride } from '../../../game/runetek5/scene/EnvironmentOverride';
import { GameShell } from '../../../framework/baseapp/GameShell';
import { DynamicPointLightManager } from '../../../game/runetek5/scene/DynamicPointLightManager';
export const Environment = {} as { init: typeof init };
let a;
const init = function (d) {
    a = d;
};
Environment.init = init;
ServerProt.ENVIRONMENT_OVERRIDE.handler = function (packet, size) {
    const e = EnvironmentOverride(packet);
    return !a.mainLogicManager.member8968(e.member3213() ? e : undefined, e.member9809());
};
ServerProt.POINTLIGHT_COLOUR.handler = function (packet, size) {
    const e = packet.g4_alt2();
    const d = packet.g2_alt2();
    const h = packet.g2_alt2();
    const n = Math.ceil(d / GameShell.member3541);
    const k = DynamicPointLightManager.get(h);
    if (k !== undefined) {
        const gameCycle = a.gameStateManager.getGameCycle();
        for (let i = k.getFirst(); i !== null; i = k.getNext()) {
            i.member4533(e, gameCycle, gameCycle + n);
        }
    }
};
