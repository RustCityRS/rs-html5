// 858 bootstrap.brc (module 798)
import { MapConstants } from '../../constants/MapConstants';
import { HardCodedSprites } from './HardCodedSprites';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
export class MinimapOverlay {
    declare static init: typeof A;
    declare static changeMainState: typeof G;
    declare static member9060: typeof t;
    static member10416() {
        return g;
    }
    static member9055() {
        return g !== r;
    }
    static member9061() {
        return g !== y;
    }
    static member9881(I) {
        g = I;
    }
    static member9415(J, I, K) {
        n = J;
        k = I;
        h = K;
    }
    static member10417() {
        n = k = -1;
        h = false;
    }
}
let client;
const c = new Float32Array(3);
const DOT_OBJECT = 0;
const DOT_NPC = 1;
const DOT_PLAYER = 2;
const DOT_FRIEND = 3;
const DOT_TEAM_MEMBER = 4;
const DOT_CLAN_MEMBER = 5;
const DOT_PLAYER_GROUP_TEAM_MEMBER = 6;
const DOT_FRIEND_CHAT_MEMBER = 7;
const DOT_PLAYER_GROUP_MEMBER = 8;
var y = 0;
const e = 1;
var r = 2;
var g = y;
let n = -1,
    k = -1;
let h = false;
let b;
let m;
const A = function (I) {
    client = I;
};
MinimapOverlay.init = A;
const G = function (J, I) {
    g = y;
    n = -1;
    k = -1;
    h = false;
};
MinimapOverlay.changeMainState = G;
const v = MinimapOverlay.member10417;
const t = function (I, M) {
    b = I;
    m = M;
    a();
    client.npcList.iterateNPCs(drawNPCSprite);
    client.playerList.iteratePlayers(drawPlayerSprite);
    client.hintArrowList.forEachHintArrow(drawHintArrowSprite);
    if (n !== -1) {
        const player = client.getUserDetails().getPlayer();
        if (player !== null) {
            player.getPosition(c);
            if (Math.abs(c[0] - n) < MapConstants.FINE_PER_TILE && Math.abs(c[2] - k) < MapConstants.FINE_PER_TILE) {
                v();
                client.delayedStateChange.member9416(false);
            }
        }
        if (n !== -1) {
            const O = HardCodedSprites.member6013(HardCodedSprites.member5998.member5992);
            if (O !== null) {
                const graphicsDefaults = client.gameStateManager.getGraphicsDefaults();
                var mapFlagOffsetX, mapFlagOffsetY;
                if (graphicsDefaults !== null) {
                    mapFlagOffsetX = graphicsDefaults.getMapFlagOffsetX();
                    mapFlagOffsetY = graphicsDefaults.getMapFlagOffsetY();
                }
                if (h) {
                    b.member9009(O[1].member3577, n, k, mapFlagOffsetX, mapFlagOffsetY);
                } else {
                    b.member9009(O[0].member3577, n, k, mapFlagOffsetX, mapFlagOffsetY);
                }
            }
        }
    }
};
MinimapOverlay.member9060 = t;
const drawDot = function (dot, I) {
    const dotSprites = HardCodedSprites.member6013(HardCodedSprites.member5998.member5993);
    if (dotSprites !== null) {
        b.member9009(dotSprites[dot].member3577, I[0], I[2]);
    }
};
var drawHintArrowSprite = function (J) {
    if (client.gameStateManager.getGameCycle() % 20 > 10) {
        return;
    }
    const worldTranslation = J.getNode().getWorldTranslation();
    const L = Math.atan2(worldTranslation[0] - m.position[0], worldTranslation[2] - m.position[2]);
    if (!b.member9017(worldTranslation, L)) {
        const I = HardCodedSprites.member6013(HardCodedSprites.member5998.member5997);
        if (I !== null) {
            b.member9015(L, I[J.member8457].member3577, I[J.member8457].width, I[J.member8457].height, worldTranslation);
        }
    } else {
        const K = HardCodedSprites.member6013(HardCodedSprites.member5998.member5996);
        if (K !== null) {
            b.member9009(K[J.member8463()].member3577, worldTranslation[0], worldTranslation[2]);
        }
    }
};
var a = function () {
    for (let I = client.objStackManager.getFirst(); I !== undefined; I = client.objStackManager.getNext()) {
        if (I.getLevel() !== m.level) {
            continue;
        }
        I.getPosition(c);
        drawDot(DOT_OBJECT, c);
    }
};
var drawNPCSprite = function (K) {
    const J = K.member9510();
    if (J === null || J === undefined) {
        return;
    }
    if (!J.getMinimap() || K.getLevel() !== m.level || !J.getActive()) {
        return;
    }
    K.getPosition(c);
    const mapElement = J.getMapElement();
    if (mapElement !== -1) {
        b.member9001(mapElement, c[0], c[2]);
    } else {
        drawDot(DOT_NPC, c);
    }
};
var drawPlayerSprite = function (player) {
    if (player.getLevel() !== m.level) {
        return;
    }
    if (player.member7714() === true) {
        return;
    }
    const isClanMember = false;
    let isTeamMember = false;
    const selfTeam = client.getUserDetails().getPlayer().getTeam();
    if (selfTeam !== 0 && selfTeam === player.getTeam()) {
        isTeamMember = true;
    }
    let dot = DOT_PLAYER;
    if (player !== client.getUserDetails().getPlayer()) {
        const J = player.member7903();
        if (J !== undefined && J !== null && J.member8568()) {
            dot = DOT_NPC;
        } else if (player.isPlayerGroupMember() == PlayerGroupMembershipStatus.YES) {
            dot = DOT_PLAYER_GROUP_MEMBER;
        } else if (player.isPlayerGroupMember() == PlayerGroupMembershipStatus.TEAM) {
            dot = DOT_PLAYER_GROUP_TEAM_MEMBER;
        } else if (isTeamMember) {
            dot = DOT_TEAM_MEMBER;
        } else if (player.isFriendChatMember()) {
            dot = DOT_FRIEND_CHAT_MEMBER;
        } else if (player.isFriend()) {
            dot = DOT_FRIEND;
        } else if (isClanMember) {
            dot = DOT_CLAN_MEMBER;
        }
    }
    player.getPosition(c);
    drawDot(dot, c);
};
