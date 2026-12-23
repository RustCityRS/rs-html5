// 858 bootstrap.blw (module 799)
import type { EntityIcon } from '../../game/runetek5/scene/entities/EntityIcon';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { PathingEntity } from '../scene/entities/PathingEntity';
import type { NPCList } from '../scene/NPCList';
import type { PlayerList } from '../scene/PlayerList';
import type { Client } from '../../../Client';
import type { GameStateManager } from '../GameStateManager';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { RT7Core } from '../../graphics/runetek7/RT7Core';
import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { HardCodedSprites, type HeadIconSprite } from './HardCodedSprites';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { FontProvider } from './FontProvider';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { HeadbarConstants } from '../../game/runetek5/config/headbartype/HeadbarConstants';
import { Rect } from '../../math/primitives/Rect';

interface OverlayBounds {
    x: number;
    y: number;
    w: number;
    h: number;
}

export class EntityOverlay {
    static init(gameClient: typeof Client) {
        client = gameClient;
        gameStateManager = client.gameStateManager;
        configProvider = client.configProvider;
        rt7Core = client.rt7Core;
    }

    static mainLogic(J: typeof NPCList) {
        if (z.length > 0) {
            z = [];
        }
        a = 0;
        client.npcList.iterateNPCs(G);
    }

    static mainDraw(J: typeof PlayerList, K: typeof NPCList, L: OverlayBounds) {
        h.x = L.x;
        h.y = L.y;
        h.w = L.w;
        h.h = L.h;
        client.npcList.iterateNPCs(o);
        k();
        client.playerList.iteratePlayers(B);
        y = [];
    }
}
let client: typeof Client;
let gameStateManager: typeof GameStateManager;
let configProvider: typeof ConfigProvider;
let rt7Core: typeof RT7Core;
let D = false;
const n = {
    x: 0,
    y: 0
};
const c = new Float32Array(3);
const h = {
    x: 0,
    y: 0,
    w: 0,
    h: 0
};
const coordGrid = new CoordGrid();
const hitmarkPosition = new Float32Array(3);
let E: number | undefined = undefined;
let y: Rect[] = [];
let z: number[] = [];
const u = 256;
let a = 0;
const q = new Array<{ icon: EntityIcon; tileKey: number; isHidden: boolean }>(u);

function o(K: NPCEntity) {
    const J = K.getNpcType();
    if (J === null || J === undefined) {
        return;
    }
    B(K);
}
function b(J: PathingEntity) {
    if (D) {
        if (n.y <= 0) {
            return false;
        } else {
            return true;
        }
    }
    J.getPosition(c);
    c[1] += J.getOverlayHeight();
    ScreenSpace.member8220(c, J.getWorld());
    if (!ScreenSpace.member8223(c)) {
        return false;
    }
    n.x = h.x + ((c[0] + 1) * h.w) / 2;
    n.y = h.y + ((c[1] + 1) * h.h) / 2;
    D = true;
    return true;
}
function B(M: PathingEntity) {
    if (E === undefined) {
        const groupId = HardCodedSprites.member5998.member5990.groupId;
        if (groupId !== -1) {
            const J = client.fontProvider.member3610(groupId);
            if (J !== null) {
                E = J.member3569().getAscent() + J.member3569().getDescent();
            }
        }
    }
    D = false;
    const gameCycle = gameStateManager.getGameCycle();
    H(M, gameCycle);
    if (!s(M, gameCycle) || !g(M, gameCycle) || !j(M)) {
        return;
    }
}
function j(L: PathingEntity) {
    if (L.member7714 !== undefined && L.member7714() === true) {
        return true;
    }
    const headIcons = L.getHeadIcons();
    if (headIcons === null) {
        return true;
    }
    if (!b(L)) {
        return false;
    }
    for (let J = 0; J < headIcons.length; J++) {
        if (headIcons[J] !== undefined && headIcons[J] !== null) {
            n.y -= m(headIcons[J], n.x, n.y) + 2;
        }
    }
    return true;
}
function m(L: HeadIconSprite, J: number, N: number) {
    const K = L.member3577.member1539();
    const M = K.member1285(L.member3577.member1494());
    rt7Core.guiManager.member3594(
        J - M.member1292 / 2,
        N - M.member1293,
        M.member1292,
        M.member1293,
        4294967295,
        M.member493,
        M.member494,
        M.member495,
        M.member496,
        K.getTexture2D(),
        false
    );
    return M.member1293;
}
function H(Q: PathingEntity, R: number) {
    let M: number;

    const K = Q.getHitmarksAndHeadbars().hitmarks;
    for (let O = 0; O < K.length; O++) {
        const S = K[O];
        if (S === undefined) {
            continue;
        }
        let primary: HitmarkType | null = null;
        let secondary: HitmarkType | null = null;
        let duration = 0;
        if (S.id >= 0) {
            if (S.expiryCycle <= R) {
                continue;
            }
            primary = configProvider.getConfigType(Js5ConfigGroup.HITMARKTYPE.groupId, S.id);
            if (primary == null) {
                continue;
            }
            if (primary.isMultiMark()) {
                primary = primary.getMultiMark();
                if (primary == null) {
                    continue;
                }
            }
            duration = primary.duration;
        }
        if (S.secondaryId >= 0) {
            secondary = configProvider.getConfigType(Js5ConfigGroup.HITMARKTYPE.groupId, S.secondaryId);
            if (secondary == null) {
                continue;
            }
            if (secondary.isMultiMark()) {
                secondary = secondary.getMultiMark();
                if (secondary == null) {
                    continue;
                }
            }
        }
        if (primary == null || S.expiryCycle - duration > R) {
            continue;
        }
        const overlayHeight = Q.getOverlayHeight();
        Q.getPosition(hitmarkPosition);
        hitmarkPosition[1] += overlayHeight;
        ScreenSpace.member8220(hitmarkPosition, Q.getWorld());
        if (!ScreenSpace.member8223(hitmarkPosition)) {
            continue;
        }
        let hitX = h.x + ((hitmarkPosition[0] + 1) * h.w) / 2;
        let hitY = h.y + ((hitmarkPosition[1] + 1) * h.h) / 2;
        hitX += gameStateManager.getGraphicsDefaults().getHitmarkOffsetX(O);
        hitY += gameStateManager.getGraphicsDefaults().getHitmarkOffsetY(O);
        const icon: Texture2D = primary.getClassGraphicSprite(rt7Core);
        if (icon !== null) {
            icon.incRefCount();
        }
        const background: Texture2D = primary.getMiddleGraphicSprite(rt7Core);
        if (background !== null) {
            background.incRefCount();
        }
        const leftCap: Texture2D = primary.getLeftGraphicSprite(rt7Core);
        if (leftCap !== null) {
            leftCap.incRefCount();
        }
        const rightCap: Texture2D = primary.getRightGraphicSprite(rt7Core);
        if (rightCap !== null) {
            rightCap.incRefCount();
        }
        let fontId = primary.damageFont;
        if (fontId === -1) {
            fontId = HardCodedSprites.member5998.member5988.groupId;
        }
        const font: BitmapFont = FontProvider.member3610(fontId);
        let secondIcon: Texture2D | null = null;
        let secondBackground: Texture2D | null = null;
        let secondLeftCap: Texture2D | null = null;
        let secondRightCap: Texture2D | null = null;
        let secondFont: BitmapFont | null = null;
        if (secondary !== null) {
            secondIcon = secondary.getClassGraphicSprite(rt7Core);
            if (secondIcon !== null) {
                secondIcon.incRefCount();
            }
            secondBackground = secondary.getMiddleGraphicSprite(rt7Core);
            if (secondBackground !== null) {
                secondBackground.incRefCount();
            }
            secondLeftCap = secondary.getLeftGraphicSprite(rt7Core);
            if (secondLeftCap !== null) {
                secondLeftCap.incRefCount();
            }
            secondRightCap = secondary.getRightGraphicSprite(rt7Core);
            if (secondRightCap !== null) {
                secondRightCap.incRefCount();
            }
            let secondFontId = secondary.damageFont;
            if (secondFontId === -1) {
                secondFontId = HardCodedSprites.member5998.member5988.groupId;
            }
            secondFont = FontProvider.member3610(secondFontId);
        }
        let damage: string | null = null;
        let textWidth = 0;
        let secondDamage: string | null = null;
        let secondTextWidth = 0;
        if (font != null) {
            damage = primary.getText(S.value);
            textWidth = FontRenderer.member3580(damage, font);
        }
        if (secondFont != null) {
            secondDamage = secondary.getText(S.secondaryValue);
            secondTextWidth = FontRenderer.member3580(secondDamage, secondFont);
        }
        let tiles = 0;
        let secondTiles = 0;
        if (background !== null) {
            tiles = Math.ceil(textWidth / background.getWidth());
        }
        if (secondBackground !== null) {
            secondTiles = Math.ceil(secondTextWidth / secondBackground.getWidth());
        }
        let width = 0;
        const iconX = width;
        if (icon !== null) {
            width += icon.getWidth();
        }
        width += HitmarkConstants.SPACING;
        let leftX = width;
        if (leftCap !== null) {
            width += leftCap.getWidth();
        }
        let backgroundX = width;
        let textX = width;
        textX += textWidth / 2;
        if (background !== null) {
            const tiledWidth = background.getWidth() * tiles;
            width += tiledWidth;
        } else {
            width += textWidth;
        }
        let rightX = width;
        if (rightCap !== null) {
            width += rightCap.getWidth();
        }
        const graphicOffsetX = primary.graphicOffsetX;
        leftX += graphicOffsetX;
        backgroundX += graphicOffsetX;
        rightX += graphicOffsetX;
        const graphicY = primary.graphicOffsetY;
        let secondIconX = 0;
        let secondLeftX = 0;
        let secondBackgroundX = 0;
        let secondRightX = 0;
        let secondGraphicY = 0;
        let secondTextX = 0;
        if (secondary !== null) {
            width += HitmarkConstants.SPACING;
            secondIconX = width;
            if (secondIcon !== null) {
                width += secondIcon.getWidth();
            }
            width += HitmarkConstants.SPACING;
            secondLeftX = width;
            if (secondLeftCap !== null) {
                width += secondLeftCap.getWidth();
            }
            secondBackgroundX = width;
            secondTextX = width;
            secondTextX += secondTextWidth / 2;
            if (secondBackground !== null) {
                const tiledWidth = secondBackground.getWidth() * secondTiles;
                width += tiledWidth;
            } else {
                width += secondTextWidth;
            }
            secondRightX = width;
            if (secondRightCap !== null) {
                width += secondRightCap.getWidth();
            }
            const J = secondary.graphicOffsetX;
            secondLeftX += J;
            secondBackgroundX += J;
            secondRightX += J;
            secondGraphicY = secondary.graphicOffsetY;
        }
        const remaining = S.expiryCycle - R;
        const scrollX = primary.scrollToOffsetX - (primary.scrollToOffsetX * remaining) / primary.duration;
        const scrollY = primary.scrollToOffsetY + (primary.scrollToOffsetY * remaining) / primary.duration;
        const originX = hitX - (width >> 1) + scrollX;
        const originY = hitY + HitmarkConstants.OFFSET_Y + scrollY;
        const textY = originY + HitmarkConstants.TEXT_OFFSET_Y + primary.damageOffsetY;
        let secondTextY = 0;
        if (secondary !== null) {
            secondTextY = originY + HitmarkConstants.TEXT_OFFSET_Y + secondary.damageOffsetY;
        }
        let alpha = 255;
        if (primary.fadeOut >= 0) {
            alpha = (remaining * 255) / (duration - primary.fadeOut);
            if (alpha > 255) {
                alpha = 255;
            }
            if (alpha < 0) {
                alpha = 0;
            }
        }
        const tint = alpha + 4294967040;
        let P = 0;
        if (icon !== null) {
            P = icon.getWidth();
            rt7Core.guiManager.member3598(
                originX + iconX,
                originY,
                originX + iconX + P,
                originY + icon.getHeight(),
                tint,
                0,
                0,
                1,
                1,
                icon,
                false
            );
            icon.decRefCount();
        }
        if (leftCap !== null) {
            rt7Core.guiManager.member3598(
                originX + leftX,
                P > 0 ? originY - (leftCap.getHeight() / 2 - P / 2) : originY,
                originX + leftX + leftCap.getWidth(),
                originY + graphicY + leftCap.getHeight(),
                tint,
                0,
                0,
                1,
                1,
                leftCap,
                false
            );
            leftCap.decRefCount();
        }
        if (background !== null) {
            for (let N = 0; N < tiles; N++) {
                rt7Core.guiManager.member3598(
                    originX + backgroundX + N * background.getWidth(),
                    P > 0 ? originY - (background.getHeight() / 2 - P / 2) : originY,
                    originX + backgroundX + (N + 1) * background.getWidth(),
                    originY + graphicY + background.getHeight(),
                    tint,
                    0,
                    0,
                    1,
                    1,
                    background,
                    false
                );
            }
            background.decRefCount();
        }
        if (rightCap !== null) {
            rt7Core.guiManager.member3598(
                originX + rightX,
                P > 0 ? originY - (rightCap.getHeight() / 2 - P / 2) : originY,
                originX + rightX + rightCap.getWidth(),
                originY + graphicY + rightCap.getHeight(),
                tint,
                0,
                0,
                1,
                1,
                rightCap,
                false
            );
            rightCap.decRefCount();
        }
        if (font != null) {
            M = 0;
            if (icon !== null) {
                M = originY - textY;
            }
            FontRenderer.member3572(
                damage,
                originX + textX,
                textY + M,
                font,
                0,
                TextAlignment.member3566,
                (primary.damageColour << 8) | alpha
            );
        }
        if (secondary !== null) {
            let T = 0;
            if (secondIcon !== null) {
                T = secondIcon.getWidth();
                rt7Core.guiManager.member3598(
                    originX + secondIconX,
                    originY,
                    originX + secondIconX + T,
                    originY + secondIcon.getHeight(),
                    tint,
                    0,
                    0,
                    1,
                    1,
                    secondIcon,
                    false
                );
                secondIcon.decRefCount();
            }
            if (secondLeftCap !== null) {
                rt7Core.guiManager.member3598(
                    originX + secondLeftX,
                    T > 0 ? originY - (secondLeftCap.getHeight() / 2 - secondIcon.getHeight() / 2) : originY,
                    originX + secondLeftX + T,
                    originY + secondGraphicY + secondLeftCap.getHeight(),
                    tint,
                    0,
                    0,
                    1,
                    1,
                    secondLeftCap,
                    false
                );
                secondLeftCap.decRefCount();
            }
            if (secondBackground !== null) {
                for (let N = 0; N < secondTiles; N++) {
                    rt7Core.guiManager.member3598(
                        originX + secondBackgroundX + N * secondBackground.getWidth(),
                        T > 0 ? originY - (secondBackground.getHeight() / 2 - T / 2) : originY,
                        originX + secondBackgroundX + (N + 1) * secondBackground.getWidth(),
                        originY + secondGraphicY + secondBackground.getHeight(),
                        tint,
                        0,
                        0,
                        1,
                        1,
                        secondBackground,
                        false
                    );
                }
                secondBackground.decRefCount();
            }
            if (secondRightCap !== null) {
                rt7Core.guiManager.member3598(
                    originX + secondRightX,
                    T > 0 ? originY - (secondRightCap.getHeight() / 2 - T / 2) : originY,
                    originX + secondRightX + secondRightCap.getWidth(),
                    originY + secondGraphicY + secondRightCap.getHeight(),
                    tint,
                    0,
                    0,
                    1,
                    1,
                    secondRightCap,
                    false
                );
                secondRightCap.decRefCount();
            }
            if (secondFont != null) {
                M = 0;
                if (secondIcon !== null) {
                    M = originY - secondTextY;
                }
                FontRenderer.member3572(
                    secondDamage,
                    originX + secondTextX,
                    secondTextY - M,
                    secondFont,
                    0,
                    TextAlignment.member3566,
                    (secondary.damageColour << 8) | alpha
                );
            }
        }
    }
}
function g(J: PathingEntity, N: number) {
    let T: number;

    if (!J.getHitmarksAndHeadbars().hasHeadbars()) {
        return true;
    }
    const aa = J.getHitmarksAndHeadbars().getHeadbars();
    if (!aa[0]) {
        return true;
    }
    if (!b(J)) {
        return false;
    }
    for (let ac = 0; ac < aa.length; ac++) {
        const W = aa[ac].getFirst();
        if (W === null || W.startCycle > N) {
            continue;
        }
        const L = W.type;
        let emptyGraphicID = -1;
        let fullGraphicID = -1;
        const membership = J.isPlayerGroupMember();
        if (membership === PlayerGroupMembershipStatus.YES) {
            emptyGraphicID = L.emptyPlayerGroup;
            fullGraphicID = L.fullPlayerGroup;
        } else if (membership === PlayerGroupMembershipStatus.TEAM) {
            emptyGraphicID = L.emptyPlayerGroupTeam;
            fullGraphicID = L.fullPlayerGroupTeam;
        } else if (membership === PlayerGroupMembershipStatus.NO) {
            emptyGraphicID = L.emptyGraphic;
            fullGraphicID = L.fullGraphic;
        }
        let Q: Texture2D | null = null;
        let O: Texture2D | null = null;
        if (emptyGraphicID !== -1) {
            Q = L.getTexture(rt7Core, emptyGraphicID);
            if (Q !== null && Q !== undefined) {
                Q.incRefCount();
            }
        }
        if (fullGraphicID !== -1) {
            O = L.getTexture(rt7Core, fullGraphicID);
            if (O !== null && O !== undefined) {
                O.incRefCount();
            }
        }
        if (Q === null || O === null) {
            continue;
        }
        let M = 255;
        let X = 4294967295;
        const V = N - W.startCycle;

        const R = (O.getWidth() * W.endHealth) / 255;
        if (W.duration > V) {
            const ab = L.stepSize === 0 ? 0 : Math.floor(V / L.stepSize) * L.stepSize;
            const U = (O.getWidth() * W.startHealth) / 255;
            T = U + ((R - U) * ab) / W.duration;
        } else {
            T = R;
            const P = W.duration + L.stickTime - V;
            if (L.fadeOut >= 0) {
                M = (P * 256) / (L.stickTime - L.fadeOut);
                if (M > 255) {
                    M = 255;
                }
                if (M < 0) {
                    M = 0;
                }
                X = M + 4294967040;
            }
        }
        if (W.endHealth > 0 && T < 2) {
            T = 2;
        }
        const height = Q.getHeight();
        const K = n.x - Q.getWidth() / 2;
        n.y -= height;
        rt7Core.guiManager.member3598(K, n.y, K + Q.getWidth(), n.y + Q.getHeight(), X, 0, 0, 1, 1, Q, false);
        Q.decRefCount();
        rt7Core.guiManager.member3598(K, n.y, K + T, n.y + O.getHeight(), X, 0, 0, 1, 1, O, false);
        O.decRefCount();
        n.y -= HeadbarConstants.SPACING;
    }
    return true;
}
function s(P: PathingEntity, O: number) {
    if (!b(P)) {
        return false;
    }
    const N = P.getChatLine();
    if (E !== undefined) {
        n.y -= E + 2;
    }
    if (N === undefined) {
        return true;
    }
    const groupId = HardCodedSprites.member5998.member5990.groupId;
    if (groupId === -1) {
        return true;
    }
    const L = client.fontProvider.member3610(groupId);
    if (L === null) {
        return true;
    }
    const chatX = n.x;
    let chatY = n.y + 4;
    const halfWidth = FontRenderer.member3580(N.getText(), L, null) / 2;
    let chatRect = new Rect({
        minPoint: [chatX - halfWidth, chatY - L.member3569().getDescent()],
        maxPoint: [chatX + halfWidth, chatY + L.member3569().getAscent()]
    });
    let K = true;
    while (K) {
        K = false;
        for (let J = 0; J < y.length; J++) {
            if (chatRect.member6987(y[J])) {
                chatY = y[J].getMaxPoint()[1] + L.member3569().getDescent() + 2;
                chatRect = new Rect({
                    minPoint: [chatX - halfWidth, chatY - L.member3569().getDescent()],
                    maxPoint: [chatX + halfWidth, chatY + L.member3569().getAscent()]
                });
                if (chatY > h.y + h.h) {
                    return true;
                }
                K = true;
            }
        }
    }
    y[y.length] = chatRect;
    N.mainDraw(chatX, chatY - L.member3569().getDescent(), halfWidth, L, O);
    return true;
}
function G(M: NPCEntity) {
    D = false;
    if (!b(M)) {
        return;
    }
    const J = M.member10025();
    if (J === undefined || !J.member10001()) {
        return;
    }
    M.member7719(coordGrid);
    const N = coordGrid.pack();
    if (z[N] === undefined) {
        z[N] = 1;
    } else {
        z[N]++;
    }
    const L = 1 + n.x + J.member10003 * Math.floor((z[N] - 1) / 4) + (J.member10004 * Math.floor((z[N] - 1) / 4) - 1);
    const K = 1 + n.y + J.member10003 * ((z[N] - 1) % 4) + (J.member10004 * Math.floor((z[N] - 1) % 4) - 1);
    J.setPosition(L, K);
    q[a++] = {
        icon: J,
        tileKey: N,
        isHidden: M.getHiddenByPriority()
    };
    if (J.member10005()) {
        client.miniMenu.member9730(M);
    }
}
function k() {
    for (let J = 0; J < a; J++) {
        const N = q[J].tileKey;
        const M = q[J].icon;
        if (z[N] === undefined || z[N] <= 1) {
            continue;
        }
        if (!q[J].isHidden) {
            rt7Core.guiManager.member3767(
                M.getPosition().x - 1,
                M.getPosition().y - 1,
                M.member10003 + 2,
                M.member10003 + 2,
                4294902015,
                true
            );
        }
        const K = M.getSprite().member1539();
        const L = K.member1285(M.getSprite().member1494());
        rt7Core.guiManager.member3594(
            M.getPosition().x,
            M.getPosition().y,
            M.member10003,
            M.member10003,
            4294967295,
            L.member493,
            L.member494,
            L.member495,
            L.member496,
            K.getTexture2D(),
            false
        );
    }
}
