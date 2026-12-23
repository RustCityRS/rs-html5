// 858 bootstrap.brc (module 798)
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { HintArrow } from '../scene/entities/HintArrow';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { Client } from '../../../Client';
import { MapConstants } from '../../constants/MapConstants';
import { HardCodedSprites } from './HardCodedSprites';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';

export class MinimapOverlay {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static changeMainState(J: number, I: number) {
        g = y;
        n = -1;
        k = -1;
        h = false;
    }

    static member9060(I: MiniMap, M: CoordFine) {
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
                    MinimapOverlay.member10417();
                    client.delayedStateChange.member9416(false);
                }
            }
            if (n !== -1) {
                const O = HardCodedSprites.member6013(HardCodedSprites.member5998.member5992);
                if (O !== null) {
                    const graphicsDefaults = client.gameStateManager.getGraphicsDefaults();
                    let mapFlagOffsetX: number | undefined, mapFlagOffsetY: number | undefined;
                    if (graphicsDefaults !== null) {
                        mapFlagOffsetX = graphicsDefaults.mapFlagOffsetX;
                        mapFlagOffsetY = graphicsDefaults.mapFlagOffsetY;
                    }
                    if (h) {
                        b.drawSprite(O[1].member3577, n, k, mapFlagOffsetX, mapFlagOffsetY);
                    } else {
                        b.drawSprite(O[0].member3577, n, k, mapFlagOffsetX, mapFlagOffsetY);
                    }
                }
            }
        }
    }

    static member10416() {
        return g;
    }

    static member9055() {
        return g !== r;
    }

    static member9061() {
        return g !== y;
    }

    static member9881(I: number) {
        g = I;
    }

    static member9415(J: number, I: number, K: boolean) {
        n = J;
        k = I;
        h = K;
    }

    static member10417() {
        n = k = -1;
        h = false;
    }
}
let client: typeof Client;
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
const y = 0;

const r = 2;
let g = y;
let n = -1,
    k = -1;
let h = false;
let b: MiniMap;
let m: CoordFine;

function drawDot(dot: number, I: Float32Array) {
    const dotSprites = HardCodedSprites.member6013(HardCodedSprites.member5998.member5993);
    if (dotSprites !== null) {
        b.drawSprite(dotSprites[dot].member3577, I[0], I[2]);
    }
}
function drawHintArrowSprite(J: HintArrow) {
    if (client.gameStateManager.getGameCycle() % 20 > 10) {
        return;
    }
    const worldTranslation = J.getNode().getWorldTranslation();
    const L = Math.atan2(worldTranslation[0] - m.position[0], worldTranslation[2] - m.position[2]);
    if (!b.containsPosition(worldTranslation, L)) {
        const I = HardCodedSprites.member6013(HardCodedSprites.member5998.member5997);
        if (I !== null) {
            b.drawEdgeArrow(L, I[J.spriteIndex].member3577, I[J.spriteIndex].width, I[J.spriteIndex].height, worldTranslation);
        }
    } else {
        const K = HardCodedSprites.member6013(HardCodedSprites.member5998.member5996);
        if (K !== null) {
            b.drawSprite(K[J.getSpriteIndex()].member3577, worldTranslation[0], worldTranslation[2]);
        }
    }
}
function a() {
    for (let I = client.objStackManager.getFirst(); I !== undefined; I = client.objStackManager.getNext()) {
        if (I.getLevel() !== m.level) {
            continue;
        }
        I.getPosition(c);
        drawDot(DOT_OBJECT, c);
    }
}
function drawNPCSprite(K: NPCEntity) {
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
        b.drawMapElement(mapElement, c[0], c[2]);
    } else {
        drawDot(DOT_NPC, c);
    }
}
function drawPlayerSprite(player: PlayerEntity) {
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
        if (J !== undefined && J !== null && J.disguisesPlayerAsNPC()) {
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
}
