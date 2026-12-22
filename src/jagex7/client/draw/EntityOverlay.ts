// 858 bootstrap.blw (module 799)
import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { ScreenSpace } from '../../game/runetek5/scene/ScreenSpace';
import { HardCodedSprites } from './HardCodedSprites';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { FontProvider } from './FontProvider';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { HitmarkConstants } from '../../game/runetek5/config/hitmarktype/HitmarkConstants';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { HeadbarConstants } from '../../game/runetek5/config/headbartype/HeadbarConstants';
import { Rect } from '../../math/primitives/Rect';
export class EntityOverlay {
    static init(J) {
        F = J;
        x = F.gameStateManager;
        configProvider = F.configProvider;
        rt7Core = F.rt7Core;
    }
    static mainLogic(J) {
        if (z.length > 0) {
            z = [];
        }
        a = 0;
        F.npcList.iterateNPCs(G);
    }
    static mainDraw(J, K, L) {
        h.x = L.x;
        h.y = L.y;
        h.w = L.w;
        h.h = L.h;
        F.npcList.iterateNPCs(o);
        k();
        F.playerList.iteratePlayers(B);
        y = [];
    }
}
var F;
let x;
let configProvider;
let rt7Core;
let D = false;
const n = {
    x: 0,
    y: 0
};
const c = new Float32Array(3);
var h = {
    x: 0,
    y: 0,
    w: 0,
    h: 0
};
const coordGrid = new CoordGrid();
const hitmarkPosition = new Float32Array(3);
let E = undefined;
let y: ReturnType<typeof Rect>[] = [];
var z = [];
const u = 256;
let a = 0;
const q = new Array(u);
const C = EntityOverlay.init;
const I = EntityOverlay.mainDraw;
var o = function (K) {
    const J = K.member9510();
    if (J === null || J === undefined) {
        return;
    }
    B(K);
};
const b = function (J) {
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
};
var B = function (M) {
    if (E === undefined) {
        const groupId = HardCodedSprites.member5998.member5990.groupId;
        if (groupId !== -1) {
            const J = F.fontProvider.member3610(groupId);
            if (J !== null) {
                E = J.member3569().member3570() + J.member3569().member3574();
            }
        }
    }
    D = false;
    const gameCycle = x.getGameCycle();
    H(M, gameCycle);
    if (!s(M, gameCycle) || !g(M, gameCycle) || !j(M)) {
        return;
    }
};
var j = function (L) {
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
};
var m = function (L, J, N) {
    const K = L.member3577.member1539();
    const M = K.member1285(L.member3577.member1494());
    rt7Core.member3611.member3594(
        J - M.member1292 / 2,
        N - M.member1293,
        M.member1292,
        M.member1293,
        4294967295,
        M.member493,
        M.member494,
        M.member495,
        M.member496,
        K.member1277(),
        false
    );
    return M.member1293;
};
var H = function (Q, R) {
    const K = Q.member7690().member7599();
    for (let O = 0; O < K.length; O++) {
        const S = K[O];
        if (S === undefined) {
            continue;
        }
        let primary: ReturnType<typeof HitmarkType> = null;
        let secondary: ReturnType<typeof HitmarkType> = null;
        let duration = 0;
        if (S.getID() >= 0) {
            if (S.member7568() <= R) {
                continue;
            }
            primary = configProvider.getConfigType(Js5ConfigGroup.HITMARKTYPE.groupId, S.getID());
            if (primary == null) {
                continue;
            }
            if (primary.isMultiMark()) {
                primary = primary.getMultiMark();
                if (primary == null) {
                    continue;
                }
            }
            duration = primary.getStickTime$0();
        }
        if (S.member7569() >= 0) {
            secondary = configProvider.getConfigType(Js5ConfigGroup.HITMARKTYPE.groupId, S.member7569());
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
        if (primary == null || S.member7568() - duration > R) {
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
        hitX += x.getGraphicsDefaults().member8650(O);
        hitY += x.getGraphicsDefaults().member8651(O);
        const icon: Texture2D = primary.member10317(rt7Core);
        if (icon !== null) {
            icon.incRefCount();
        }
        const background: Texture2D = primary.member10318(rt7Core);
        if (background !== null) {
            background.incRefCount();
        }
        const leftCap: Texture2D = primary.member10319(rt7Core);
        if (leftCap !== null) {
            leftCap.incRefCount();
        }
        const rightCap: Texture2D = primary.member10320(rt7Core);
        if (rightCap !== null) {
            rightCap.incRefCount();
        }
        let fontId = primary.getDamageFont();
        if (fontId === -1) {
            fontId = HardCodedSprites.member5998.member5988.groupId;
        }
        const font: ReturnType<typeof BitmapFont> = FontProvider.member3610(fontId);
        let secondIcon: Texture2D = null;
        let secondBackground: Texture2D = null;
        let secondLeftCap: Texture2D = null;
        let secondRightCap: Texture2D = null;
        let secondFont: ReturnType<typeof BitmapFont> = null;
        if (secondary !== null) {
            secondIcon = secondary.member10317(rt7Core);
            if (secondIcon !== null) {
                secondIcon.incRefCount();
            }
            secondBackground = secondary.member10318(rt7Core);
            if (secondBackground !== null) {
                secondBackground.incRefCount();
            }
            secondLeftCap = secondary.member10319(rt7Core);
            if (secondLeftCap !== null) {
                secondLeftCap.incRefCount();
            }
            secondRightCap = secondary.member10320(rt7Core);
            if (secondRightCap !== null) {
                secondRightCap.incRefCount();
            }
            let secondFontId = secondary.getDamageFont();
            if (secondFontId === -1) {
                secondFontId = HardCodedSprites.member5998.member5988.groupId;
            }
            secondFont = FontProvider.member3610(secondFontId);
        }
        let damage: string = null;
        let textWidth = 0;
        let secondDamage: string = null;
        let secondTextWidth = 0;
        if (font != null) {
            damage = primary.member3608(S.getParam());
            textWidth = FontRenderer.member3580(damage, font);
        }
        if (secondFont != null) {
            secondDamage = secondary.member3608(S.member7570());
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
        width += HitmarkConstants.member7590;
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
        const graphicOffsetX = primary.getGraphicOffsetX();
        leftX += graphicOffsetX;
        backgroundX += graphicOffsetX;
        rightX += graphicOffsetX;
        const graphicY = primary.getGraphicOffsetY();
        let secondIconX = 0;
        let secondLeftX = 0;
        let secondBackgroundX = 0;
        let secondRightX = 0;
        let secondGraphicY = 0;
        let secondTextX = 0;
        if (secondary !== null) {
            width += HitmarkConstants.member7590;
            secondIconX = width;
            if (secondIcon !== null) {
                width += secondIcon.getWidth();
            }
            width += HitmarkConstants.member7590;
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
            const J = secondary.getGraphicOffsetX();
            secondLeftX += J;
            secondBackgroundX += J;
            secondRightX += J;
            secondGraphicY = secondary.getGraphicOffsetY();
        }
        const remaining = S.member7568() - R;
        const scrollX = primary.getScrollToOffsetX() - (primary.getScrollToOffsetX() * remaining) / primary.getStickTime$0();
        const scrollY = primary.getScrollToOffsetY() + (primary.getScrollToOffsetY() * remaining) / primary.getStickTime$0();
        const originX = hitX - (width >> 1) + scrollX;
        const originY = hitY + HitmarkConstants.member7591 + scrollY;
        const textY = originY + HitmarkConstants.member7592 + primary.getDamageOffsetY();
        let secondTextY = 0;
        if (secondary !== null) {
            secondTextY = originY + HitmarkConstants.member7592 + secondary.getDamageOffsetY();
        }
        let alpha = 255;
        if (primary.getFadeOut() >= 0) {
            alpha = (remaining * 255) / (duration - primary.getFadeOut());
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
            rt7Core.member3611.member3598(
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
            rt7Core.member3611.member3598(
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
            for (var N = 0; N < tiles; N++) {
                rt7Core.member3611.member3598(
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
            rt7Core.member3611.member3598(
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
            var M = 0;
            if (icon !== null) {
                M = originY - textY;
            }
            FontRenderer.member3572(damage, originX + textX, textY + M, font, 0, TextAlignment.member3566, (primary.getRGB() << 8) | alpha);
        }
        if (secondary !== null) {
            let T = 0;
            if (secondIcon !== null) {
                T = secondIcon.getWidth();
                rt7Core.member3611.member3598(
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
                rt7Core.member3611.member3598(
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
                for (var N = 0; N < secondTiles; N++) {
                    rt7Core.member3611.member3598(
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
                rt7Core.member3611.member3598(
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
                var M = 0;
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
                    (secondary.getRGB() << 8) | alpha
                );
            }
        }
    }
};
var g = function (J, N) {
    if (!J.member7690().member7602()) {
        return true;
    }
    const aa = J.member7690().member7600();
    if (!aa[0]) {
        return true;
    }
    if (!b(J)) {
        return false;
    }
    for (let ac = 0; ac < aa.length; ac++) {
        if (aa[ac] === undefined) {
            return true;
        }
        const W = aa[ac].getFirst();
        const L = W.member2776();
        let emptyGraphicID = -1;
        let fullGraphicID = -1;
        switch (J.isPlayerGroupMember()) {
            case PlayerGroupMembershipStatus.YES:
                emptyGraphicID = L.getPlayerGroupMemberEmptyGraphicID();
                fullGraphicID = L.getPlayerGroupMemberFullGraphicID();
                break;
            case PlayerGroupMembershipStatus.TEAM:
                emptyGraphicID = L.getPlayerGroupTeamMemberEmptyGraphicID();
                fullGraphicID = L.getPlayerGroupTeamMemberFullGraphicID();
                break;
            case PlayerGroupMembershipStatus.NO:
                emptyGraphicID = L.getEmptyGraphicID();
                fullGraphicID = L.getFullGraphicID();
                break;
        }
        let Q = null;
        let O = null;
        if (emptyGraphicID !== -1) {
            Q = L.member8635(rt7Core, emptyGraphicID);
            if (Q !== null && Q !== undefined) {
                Q.incRefCount();
            }
        }
        if (fullGraphicID !== -1) {
            O = L.member8635(rt7Core, fullGraphicID);
            if (O !== null && O !== undefined) {
                O.incRefCount();
            }
        }
        if (Q === null || O === null) {
            continue;
        }
        let M = 255;
        let X = 4294967295;
        const V = N - W.member7562();
        var T;
        const R = (O.getWidth() * W.member7564()) / 255;
        if (W.getStickTime$0() > V) {
            const ab = L.getStepSize() === 0 ? 0 : Math.floor(V / L.getStepSize()) * L.getStepSize();
            const U = (O.getWidth() * W.member7563()) / 255;
            T = U + ((R - U) * ab) / W.getStickTime$0();
        } else {
            T = R;
            const P = W.getStickTime$0() + L.getStickTime$1() - V;
            if (L.getFadeOut() >= 0) {
                M = (P * 256) / (L.getStickTime$1() - L.getFadeOut());
                if (M > 255) {
                    M = 255;
                }
                if (M < 0) {
                    M = 0;
                }
                X = M + 4294967040;
            }
        }
        if (W.member7564() > 0 && T < 2) {
            T = 2;
        }
        const height = Q.getHeight();
        const K = n.x - Q.getWidth() / 2;
        n.y -= height;
        rt7Core.member3611.member3598(K, n.y, K + Q.getWidth(), n.y + Q.getHeight(), X, 0, 0, 1, 1, Q, false);
        Q.decRefCount();
        rt7Core.member3611.member3598(K, n.y, K + T, n.y + O.getHeight(), X, 0, 0, 1, 1, O, false);
        O.decRefCount();
        n.y -= HeadbarConstants.member9869;
    }
    return true;
};
var s = function (P, O) {
    if (!b(P)) {
        return false;
    }
    const N = P.member7692();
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
    const L = F.fontProvider.member3610(groupId);
    if (L === null) {
        return true;
    }
    const chatX = n.x;
    let chatY = n.y + 4;
    const halfWidth = FontRenderer.member3580(N.member3608(), L, null) / 2;
    let chatRect = Rect({
        minPoint: [chatX - halfWidth, chatY - L.member3569().member3574()],
        maxPoint: [chatX + halfWidth, chatY + L.member3569().member3570()]
    });
    let K = true;
    while (K) {
        K = false;
        for (let J = 0; J < y.length; J++) {
            if (chatRect.member6987(y[J])) {
                chatY = y[J].getMaxPoint()[1] + L.member3569().member3574() + 2;
                chatRect = Rect({
                    minPoint: [chatX - halfWidth, chatY - L.member3569().member3574()],
                    maxPoint: [chatX + halfWidth, chatY + L.member3569().member3570()]
                });
                if (chatY > h.y + h.h) {
                    return true;
                }
                K = true;
            }
        }
    }
    y[y.length] = chatRect;
    N.mainDraw(chatX, chatY - L.member3569().member3574(), halfWidth, L, O);
    return true;
};
var G = function (M) {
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
        member10461: N,
        isHidden: M.member7698()
    };
    if (J.member10005()) {
        F.miniMenu.member9730(M);
    }
};
var k = function () {
    for (let J = 0; J < a; J++) {
        const N = q[J].member10461;
        const M = q[J].icon;
        if (z[N] === undefined || z[N] <= 1) {
            continue;
        }
        if (!q[J].isHidden) {
            rt7Core.member3611.member3767(
                M.getPosition().x - 1,
                M.getPosition().y - 1,
                M.member10003 + 2,
                M.member10003 + 2,
                4294902015,
                true
            );
        }
        const K = M.member10002().member1539();
        const L = K.member1285(M.member10002().member1494());
        rt7Core.member3611.member3594(
            M.getPosition().x,
            M.getPosition().y,
            M.member10003,
            M.member10003,
            4294967295,
            L.member493,
            L.member494,
            L.member495,
            L.member496,
            K.member1277(),
            false
        );
    }
};
