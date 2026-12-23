// 858 bootstrap.dw (module 664)
import type { QuestType } from '../../game/runetek5/config/questtype/QuestType';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { InputEventBinding } from '../../game/shared/framework/input/event/InputEventFactory';
import type { Entity } from '../../game/runetek5/scene/Entity';
import type { PlayerEntity } from '../scene/entities/PlayerEntity';
import type { NPCEntity } from '../scene/entities/NPCEntity';
import type { ObjStackEntity } from '../scene/entities/ObjStackEntity';
import type { Location } from '../../game/runetek5/scene/entities/Location';
import type { CombinedLocationSection } from '../../game/runetek5/scene/entities/CombinedLocationSection';
import type { Component } from '../../game/runetek5/config/iftype/Component';
import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import type { World } from '../../game/runetek5/scene/World';
import type { Client } from '../../../Client';
import type { SpriteAtlasReference } from '../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import { LinkedList } from '../../datastructure/LinkedList';
import { MiniMenuGroupRenderer } from './MiniMenuGroupRenderer';
import { type MenuAction, MiniMenuAction } from './MiniMenuAction';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';
import { MiniMenuInterfaceActions } from './MiniMenuInterfaceActions';
import { MiniMenuActionsThreeDView } from './MiniMenuActionsThreeDView';
import { Cross } from './Cross';
import { MiniMenuRenderer } from './MiniMenuRenderer';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { MiniMenuEntry } from './MiniMenuEntry';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { ComponentDrag } from '../interface/ComponentDrag';
import { ClientState } from '../ClientState';
import { MiniMenuActionType } from './MiniMenuActionType';
import { CrossType } from './CrossType';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';
import { type HeadIconSprite, HardCodedSprites } from '../draw/HardCodedSprites';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { MapConstants } from '../../constants/MapConstants';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { AttackOption } from './AttackOption';
import { MiniMenuGroup } from './MiniMenuGroup';
import { MiniMenuPriority } from './MiniMenuPriority';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';

let ao: string;
let an: string;
let al: string;
let aj: string;
let ai: string;

interface MenuPoint {
    x: number;
    y: number;
}

export class MiniMenu {
    static member6829: typeof ao;
    static CANCEL: typeof an;
    static member9718: typeof al;
    static member6830: typeof aj;
    static member6712: typeof ai;
    static member6833: typeof ag;
    static SELF: typeof af;
    static member6828: typeof ad;
    static SKILL: typeof Z;
    static member9720: typeof S;

    static mainLogic() {
        let bl: number;
        let bB: number;

        lruCache.clean(200);
        const miniMenuDefaults = client.gameStateManager.getMiniMenuDefaults();
        b.mainLogic();
        i = 0;
        d = 0;
        a2.length = aL;
        let a8 = aL;
        for (let bD = 0; bD < a8; bD++) {
            const a7 = a2[bD];
            const bb = a7.getAction();
            if (bb.id < 1000) {
                a2.splice(bD, 1);
                bD--;
                a8--;
                if (
                    bb === MiniMenuAction.TGT_GROUND ||
                    bb === MiniMenuAction.TGT_LOC ||
                    bb === MiniMenuAction.TGT_NPC ||
                    bb === MiniMenuAction.TGT_OBJ ||
                    bb === MiniMenuAction.TGT_PLAYER ||
                    bb === MiniMenuAction.TGT_SELF ||
                    bb === MiniMenuAction.IF_BUTTONT
                ) {
                    Q[d++] = a7;
                } else {
                    ax[i++] = a7;
                }
            }
        }
        a2.length = a8;
        ax.length = i;
        a2.push.apply(a2, ax);
        Q.length = d;
        a2.push.apply(a2, Q);
        const bE = a2;
        if (aQ > 0) {
            a2 = a;
            aL = aQ;
        }
        if (aL > 1) {
            const a6 = aT;
            aT = a2[aL - 1];
            if (aK.length === 0 || (a6 !== undefined && !a6.member9705(aT.getIcons()))) {
                aA();
            }
            a0 = a2[aL - 1];
            if (aL > 2) {
                k = a2[aL - 2];
            } else {
                k = undefined;
            }
        } else {
            aT = undefined;
            a0 = undefined;
            k = undefined;
        }
        const bj = am.member3610();
        if (bj === null) {
            return;
        }
        bj.member3569();
        if (!ae) {
            aE = (D !== -1 && aL >= D) || am.getLineHeight() * aL + am.getHeaderHeight() > client.rt7Core.getCanvasHeight();
        }
        let position;
        const bv = Mouse.member3530();
        if (bv !== undefined) {
            position = bv.position;
        } else {
            position = Mouse.member3529();
        }
        if (ae) {
            if (au(miniMenuDefaults.confirmBinding, bv)) {
                if (C !== undefined && ar(position, O, N, E, h)) {
                    bl = MiniMenu.member9699(position, C.member9696(), N);
                    if (bl !== -1) {
                        bB = C.member9694.getLength();
                        for (let bx = C.member9694.getFirst(); bx !== null; bx = C.member9694.getNext()) {
                            if (bl === --bB) {
                                aB(bx, position);
                            }
                        }
                    }
                    MiniMenu.member9427();
                } else if (ar(position, I, G, aI, aJ)) {
                    if (!aE) {
                        bl = MiniMenu.member9699(position, aL, G);
                        if (bl !== -1) {
                            aB(a2[bl], position);
                        }
                        MiniMenu.member9427();
                    } else {
                        bl = MiniMenu.member9699(position, aq, G);
                        if (bl !== -1) {
                            bB = y.getLength();
                            for (let bq = y.getFirst(); bq !== null; bq = y.getNext()) {
                                if (bl === --bB) {
                                    aB(bq.member9694.getFirst(), position);
                                    MiniMenu.member9427();
                                }
                            }
                        }
                    }
                }
            } else {
                let bm = false;
                if (C !== undefined) {
                    if (!ar(position, O, N, E, h, 10)) {
                        Y();
                    } else {
                        bm = true;
                    }
                }
                if (!bm) {
                    if (!ar(position, I, G, aI, aJ, 10)) {
                        MiniMenu.member9427();
                    } else if (aE) {
                        bl = MiniMenu.member9699(position, aq, G);
                        const be = G + am.getBaseline() + (aq - bl) * am.getLineHeight();
                        bB = y.getLength();
                        if (bl !== -1) {
                            for (let bq = y.getFirst(); bq !== null; bq = y.getNext()) {
                                if (bl === --bB && bq.member9696() > 1) {
                                    MiniMenu.member9724(bq, be);
                                }
                            }
                        }
                    }
                }
            }
        } else {
            const a9 = au(miniMenuDefaults.selectTopBinding, bv);
            const br = au(miniMenuDefaults.selectSecondBinding, bv);
            let bC = au(miniMenuDefaults.openMenuBinding, bv);
            if (a9 || br) {
                if ((client.getOptions().isSingleButtonMode() && aL > 2) || MiniMenu.member9729()) {
                    bC = true;
                }
            }
            const bo = ComponentDrag.member6988() !== null || client.interfaceManager.member9109();
            if (bC && aL > 0) {
                if (!bo) {
                    open(position);
                } else {
                    q = aS;
                }
            } else if (br) {
                if (k !== undefined) {
                    aB(k, position);
                }
            } else if (a9) {
                if (aT != undefined) {
                    if (bo) {
                        q = aU;
                        aM = aT;
                    } else {
                        aB(aT, position);
                    }
                } else if (client.interfaceManager.member8734()) {
                    client.interfaceManager.member7523();
                }
            }
            if (!bo) {
                q = ac;
                aM = undefined;
            }
        }
        aQ = 0;
        a2 = bE;
    }

    static isOpen() {
        return ae;
    }

    static member2949() {
        return aL;
    }

    static member9426() {
        return aq;
    }

    static member9719() {
        return D;
    }

    static member9444(a6: number) {
        D = a6;
    }

    static member9424() {
        return aT;
    }

    static member9425() {
        return k;
    }

    static member9083() {
        return aK;
    }

    static member9429() {
        return az;
    }

    static member9442(a6: boolean) {
        if (a6) {
            am = az;
        } else {
            am = aY;
        }
    }

    static member9428() {
        const a6 = am === az;
        az = new MiniMenuGroupRenderer(client);
        if (a6) {
            am = az;
        }
    }

    static member9721(a6: number, a8: string, a7: number, a9: boolean) {
        ah[a6 - 1] = a8;
        aX[a6 - 1] = a7;
        V[a6 - 1] = a9;
    }

    static member9722(a7: string, a6: number) {
        L = a7;
        m = a6;
    }

    static init(gameClient: typeof Client) {
        client = gameClient;
        MiniMenuInterfaceActions.init(client);
        MiniMenuActionsThreeDView.init(client);
        b = new Cross();
        aY = new MiniMenuRenderer(client);
        az = new MiniMenuGroupRenderer(client);
        MiniMenu.member9442(false);
        const a6 = client.clientParameters.LANG.value.id;
        MiniMenu.member6829 = ao = LocalisedText._CHOOSE_OPTION[a6];
        MiniMenu.CANCEL = an = LocalisedText.CANCEL[a6];
        MiniMenu.member9718 = al = LocalisedText._MINISEPERATOR_TEXT[a6];
        MiniMenu.member6830 = aj = LocalisedText._MOREOPTIONS_TEXT[a6];
        MiniMenu.member6712 = ai = LocalisedText._CONTINUE[a6];
        MiniMenu.member6833 = ag = LocalisedText._LEVEL[a6];
        MiniMenu.SELF = af = LocalisedText.SELF[a6];
        MiniMenu.member6828 = ad = LocalisedText._ATTACK[a6];
        MiniMenu.SKILL = Z = LocalisedText.SKILL[a6];
        L = LocalisedText.WALK_HERE[a6];
        g = new MiniMenuEntry({
            opbase: '',
            option: an,
            optype: MiniMenuAction.CANCEL,
            opcursor: -1,
            member9710: -1,
            member9711: -1,
            member9712: 0,
            member9713: 0,
            member9714: true,
            otherLevel: false,
            member9715: -1,
            member9716: false,
            member9717: null
        });
    }

    static changeMainState(_from: number, _to: number) {
        MiniMenu.reset();
    }

    static member9699(a9: MenuPoint, a6: number, a8: number) {
        a8 += am.getBaseline();
        for (let a7 = 0; a7 < a6; a7++) {
            if (a9.y > a8 - am.getAscent() && a9.y < a8 + am.getDescent()) {
                return a6 - 1 - a7;
            }
            a8 += am.getLineHeight();
        }
        return -1;
    }

    static member9111(a6: MenuPoint) {
        if (q === aU) {
            aB(aM, a6);
        } else if (q === aS) {
            open(a6);
        }
        q = ac;
        aM = undefined;
    }

    static member9724(a9: MiniMenuGroup, a6: number) {
        if (!ae) {
            return;
        }
        const a8 = am.member3610();
        if (a8 === null) {
            return;
        }
        let a7 = FontRenderer.member3580(ao, a8);
        for (let bj = a9.member9694.getFirst(); bj !== null; bj = a9.member9694.getNext()) {
            const bb = ab(bj, a8);
            if (bb > a7) {
                a7 = bb;
            }
        }
        a7 += 8;
        const bl = am.getLineHeight() * a9.member9696() + 21;
        h = am.getLineHeight() * a9.member9696() + am.getHeaderHeight();
        let bh = I + aI;
        if (bh + a7 > client.rt7Core.getCanvasWidth()) {
            bh = I - a7;
        }
        if (bh < 0) {
            bh = 0;
        }
        let be = a6 - am.getHeaderHeight();
        if (be + bl > client.rt7Core.getCanvasHeight()) {
            be = client.rt7Core.getCanvasHeight() - bl;
        }
        if (be < 0) {
            be = 0;
        }
        O = bh;
        N = be;
        E = a7;
        C = a9;
    }

    static member9427() {
        Y();
        ae = false;
        aT = undefined;
        k = undefined;
    }

    static member9685(a6: MiniMenuEntry) {
        let a7 = a6.getOpText();
        if (a6.getOpBase() !== null && a6.getOpBase().length > 0) {
            a7 = a7.concat(al, a6.getOpBase());
        }
        if (a6.getSuffix() !== null && a6.getSuffix().length > 0) {
            a7 = a7.concat(al, a6.getSuffix());
        }
        return a7;
    }

    static member9687(bb: number) {
        let a9 = lruCache.find(bb);
        if (a9 === null) {
            const file = client.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, bb, 0, Js5FetchPriority.SHARED, Priority.HIGH);
            if (file === null || file === undefined) {
                return null;
            }
            const a7 = RAWDecoder.loadSprite(file);
            const a6 = RGBAImage.member1495(a7.getRGBA(), a7.getWidth(), a7.getHeight(), 0);
            a9 = {
                member9728: true,
                member3577: a6,
                width: a7.getWidth(),
                height: a7.getHeight(),
                member1295: a7.member595()
            };
            lruCache.put(a9, 1, bb);
        }
        return a9;
    }

    static member9729() {
        if (a0 === undefined) {
            return false;
        }
        if (a0.getAction() === MiniMenuAction.IF_BUTTONX2) {
            return true;
        }
        return false;
    }

    static member9082() {
        let a8 = '';
        let a9 = 0;
        if (HardCodedSprites.member6013(HardCodedSprites.member5998.modicon) !== null) {
            a9 = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon).length;
        }
        if (client.interfaceManager.member8734() && aL < 2) {
            a8 = client.interfaceManager.member9125() + al + client.interfaceManager.member9127() + ' -> ';
        } else if (aT !== undefined) {
            a8 = aT.member3608();
            const a7 = aT.getIcons();
            if (a7 !== null) {
                for (let a6 = 0; a6 < a7.length; a6++) {
                    a8 = a8.concat(al, '<img=', String(a9 + a6), '>');
                }
            }
        }
        if (aL > 2) {
            a8 = a8 + '<col=ffffff> / ' + (aL - 2) + aj;
        }
        return a8;
    }

    static member9148() {
        let a8: number;
        let a6: number;

        if (ComponentDrag.member6988() !== null) {
            return -1;
        }
        if (!ae) {
            if (aT === undefined) {
                return -1;
            } else {
                return aT.getCursor();
            }
        } else {
            const bb = Mouse.member3529();
            if (!aE) {
                a8 = MiniMenu.member9699(bb, aL, G);
                if (a8 !== -1) {
                    return a2[a8].getCursor();
                }
            } else if (C !== undefined && ar(bb, O, N, E, h)) {
                a8 = MiniMenu.member9699(bb, C.member9696(), N);
                if (a8 !== -1) {
                    a6 = C.member9696();
                    for (let a9 = C.member9694.getFirst(); a9 !== null; a9 = C.member9694.getNext()) {
                        if (a8 === --a6) {
                            return a9.getCursor();
                        }
                    }
                }
            } else {
                a8 = MiniMenu.member9699(bb, aq, G);
                if (a8 !== -1 && ar(bb, I, G, aI, aJ)) {
                    a6 = y.getLength();
                    for (let a7 = y.getFirst(); a7 !== null; a7 = y.getNext()) {
                        if (a8 === --a6) {
                            return a7.member9694.getFirst().getCursor();
                        }
                    }
                }
            }
            return -1;
        }
    }

    static reset() {
        ae = false;
        J = {};
        y.reset();
        aq = 0;
        aL = 0;
        g.prev = undefined;
        g.next = undefined;
        aV(g);
        for (let a6 = 0; a6 < T.length; a6++) {
            T[a6] = undefined;
        }
    }

    static member9162(bj: Component) {
        let a8: string | null;

        let be = null;
        if (bj.getObjId() > 0) {
            const configType = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, bj.getObjId());
            if (configType !== null) {
                be = a3(configType);
            }
        }
        if (client.interfaceManager.member8734()) {
            const bh = client.interfaceManager.member9124();
            const bb = bh !== -1 ? client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bh) : null;
            if (
                client.interfaceManager.getServerActiveProperties(bj).canTarget() &&
                (client.interfaceManager.member9063() & TargetMask.COMPONENT) !== 0 &&
                (bb === null || bj.getParam(bh, bb.getDefaultInt()) !== bb.getDefaultInt())
            ) {
                addEntry(
                    client.interfaceManager.member9125(),
                    client.interfaceManager.member9127() + ' -> ' + bj.getOpBase(),
                    client.interfaceManager.member9129(),
                    MiniMenuAction.IF_BUTTONT,
                    bj.getObjId(),
                    0,
                    bj.getStaticID(),
                    bj.getParentLayer$0(),
                    true,
                    false,
                    bj.getStaticID() * Math.pow(2, 32) + bj.getParentLayer$0(),
                    false,
                    be
                );
            }
        }
        for (let a6 = 9; a6 >= 5; a6--) {
            a8 = o(bj, a6);
            if (a8 !== null) {
                addEntry(
                    a8,
                    bj.getOpBase(),
                    client.interfaceManager.member9157(bj, a6),
                    MiniMenuAction.IF_BUTTONX2,
                    bj.getObjId(),
                    a6 + 1,
                    bj.getStaticID(),
                    bj.getParentLayer$0(),
                    true,
                    false,
                    bj.getStaticID() * Math.pow(2, 32) + bj.getParentLayer$0(),
                    false,
                    be
                );
            }
        }
        const a9 = client.interfaceManager.member9158(bj);
        if (a9 !== null) {
            addEntry(
                a9,
                bj.getOpBase(),
                bj.getTargetOpCursor(),
                MiniMenuAction.TGT_BUTTON,
                bj.getObjId(),
                0,
                bj.getStaticID(),
                bj.getParentLayer$0(),
                true,
                false,
                bj.getStaticID() * Math.pow(2, 32) + bj.getParentLayer$0(),
                false,
                be
            );
        }
        for (let a6 = 4; a6 >= 0; a6--) {
            a8 = o(bj, a6);
            if (a8 !== null) {
                addEntry(
                    a8,
                    bj.getOpBase(),
                    client.interfaceManager.member9157(bj, a6),
                    MiniMenuAction.IF_BUTTONX1,
                    bj.getObjId(),
                    a6 + 1,
                    bj.getStaticID(),
                    bj.getParentLayer$0(),
                    true,
                    false,
                    bj.getStaticID() * Math.pow(2, 32) + bj.getParentLayer$0(),
                    false,
                    be
                );
            }
        }
        if (client.interfaceManager.getServerActiveProperties(bj).canResume()) {
            if (bj.getPauseText() !== null) {
                addEntry(
                    bj.getPauseText(),
                    '',
                    -1,
                    MiniMenuAction.PAUSE_BUTTON,
                    bj.getObjId(),
                    0,
                    bj.getStaticID(),
                    bj.getParentLayer$0(),
                    true,
                    false,
                    bj.getStaticID() * Math.pow(2, 32) + bj.getParentLayer$0(),
                    false,
                    be
                );
            } else {
                addEntry(
                    ai,
                    '',
                    -1,
                    MiniMenuAction.PAUSE_BUTTON,
                    bj.getObjId(),
                    0,
                    bj.getStaticID(),
                    bj.getParentLayer$0(),
                    true,
                    false,
                    bj.getStaticID() * Math.pow(2, 32) + bj.getParentLayer$0(),
                    false,
                    be
                );
            }
        }
    }

    static member9730(a7: NPCEntity) {
        const level = client.getUserDetails().getPlayer().getLevel();
        const a6 = a7.getLevel();
        B(a7, a6, level, true);
    }

    static member9731(a7: MapElementType) {
        const a8 = a7.getWorldmapOp();
        const a6 = a7.getID();
        if (a8 !== undefined) {
            if (a8[4] !== undefined) {
                addEntry(
                    a8[4],
                    a7.getOpBase(),
                    -1,
                    MiniMenuAction.OP_MAPELEMENT5,
                    -1,
                    a6,
                    a7.getCategory(),
                    0,
                    true,
                    false,
                    a6,
                    false,
                    null
                );
            }
            if (a8[3] !== undefined) {
                addEntry(
                    a8[3],
                    a7.getOpBase(),
                    -1,
                    MiniMenuAction.OP_MAPELEMENT4,
                    -1,
                    a6,
                    a7.getCategory(),
                    0,
                    true,
                    false,
                    a6,
                    false,
                    null
                );
            }
            if (a8[2] !== undefined) {
                addEntry(
                    a8[2],
                    a7.getOpBase(),
                    -1,
                    MiniMenuAction.OP_MAPELEMENT3,
                    -1,
                    a6,
                    a7.getCategory(),
                    0,
                    true,
                    false,
                    a6,
                    false,
                    null
                );
            }
            if (a8[1] !== undefined) {
                addEntry(
                    a8[1],
                    a7.getOpBase(),
                    -1,
                    MiniMenuAction.OP_MAPELEMENT2,
                    -1,
                    a6,
                    a7.getCategory(),
                    0,
                    true,
                    false,
                    a6,
                    false,
                    null
                );
            }
            if (a8[0] !== undefined) {
                addEntry(
                    a8[0],
                    a7.getOpBase(),
                    -1,
                    MiniMenuAction.OP_MAPELEMENT1,
                    -1,
                    a6,
                    a7.getCategory(),
                    0,
                    true,
                    false,
                    a6,
                    false,
                    null
                );
            }
        }
    }

    static member9100(bj: number, bh: number, bq: number, br: number) {
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return;
        }
        if (activeWorld.isWorldMap3DView()) {
            const mapElements: MapElementType[] = [];
            if (client.mapOverlayManager.member9302(bj, bh, mapElements)) {
                for (let bA = 0; bA < mapElements.length; bA++) {
                    MiniMenu.member9731(mapElements[bA]);
                }
            }
            return;
        }
        mat4.set(activeWorld.getViewMatrix(), aN);
        mat4.multiply(activeWorld.getProjectionMatrix(), aN, aN);
        const a8 = mat4.inverse(aN);
        if (a8 !== null) {
            a1[0] = (2 * bj) / bq - 1;
            a1[1] = (2 * (br - bh)) / br - 1;
            a1[2] = -1;
            a1[3] = 1;
            mat4.multiplyVec4(aN, a1);
            a1[0] /= a1[3];
            a1[1] /= a1[3];
            a1[2] /= a1[3];
            ap[0] = (2 * bj) / bq - 1;
            ap[1] = (2 * (br - bh)) / br - 1;
            ap[2] = 1;
            ap[3] = 1;
            mat4.multiplyVec4(aN, ap);
            ap[0] /= ap[3];
            ap[1] /= ap[3];
            ap[2] /= ap[3];
        } else {
            return;
        }
        if (!client.interfaceManager.member8734() || (client.interfaceManager.member9063() & TargetMask.GROUND) !== 0) {
            const a6 = av(activeWorld, a1, ap, 4);
            let bv = -1,
                bt = -1;
            if (a6 > 0) {
                const a9 = a1[0] + (ap[0] - a1[0]) * a6;
                const a7 = a1[2] + (ap[2] - a1[2]) * a6;
                const player = client.getUserDetails().getPlayer();
                bv = Math.floor((a9 + ((player.getSize() - 1) * MapConstants.FINE_PER_TILE) / 2) / MapConstants.FINE_PER_TILE);
                bt = Math.floor((a7 + ((player.getSize() - 1) * MapConstants.FINE_PER_TILE) / 2) / MapConstants.FINE_PER_TILE);
            }
            if (bv !== -1 && bt !== -1) {
                if (client.interfaceManager.member8734() && (client.interfaceManager.member9063() & TargetMask.GROUND) !== 0) {
                    const be = client.interfaceManager;
                    const bC = be.getInterfaceList().getComponent(be.member9130(), be.member9131());
                    if (bC === null) {
                        be.member7523();
                    } else {
                        addEntry(
                            be.member9125(),
                            ' -> ',
                            be.member9129(),
                            MiniMenuAction.TGT_GROUND,
                            -1,
                            0,
                            bv,
                            bt,
                            true,
                            false,
                            (bv << 16) | bt,
                            false,
                            null
                        );
                    }
                } else {
                    MiniMenu.member9064(bv, bt, MiniMenuActionType.NONE);
                }
            }
        }
        T.length = 0;
        activeWorld.pickEntities(bj, br - bh, T);
        if (T.length > 0) {
            T.sort(x);
        }
        const level = client.getUserDetails().getPlayer().getLevel();
        for (let bA = 0; bA < T.length; bA++) {
            const bx = T[bA];
            const entityType = bx.getEntityType();
            const bo = bx.getLevel();
            if (entityType === EntityType.NPC) {
                B(bx as NPCEntity, bo, level, false);
            } else if (entityType === EntityType.PLAYER) {
                aH(bx as PlayerEntity, bo, level);
            } else if (entityType === EntityType.OBJECT) {
                X(bx as ObjStackEntity, bo, level);
            } else if (entityType === EntityType.LOCATION || entityType === EntityType.COMBINEDLOCATIONSECTION) {
                R(bx as Location | CombinedLocationSection, bo, level);
            }
        }
    }

    static member9064(a6: number, a8: number, a7: number) {
        addEntry(L, '', m, MiniMenuAction.WALK, -1, a7, a6, a8, true, false, (a6 << 16) | a8, false, null);
    }

    static member9154(a7: number) {
        for (let a8 = a2.length - 1; a8 >= 0; a8--) {
            const a6 = a2[a8];
            if (a6.getAction().type === MiniMenuActionType.INTERFACE && a6.getParam2() >> 16 === a7) {
                a2.splice(a8, 1);
                aL--;
            }
        }
    }

    static member9734(a7: number) {
        for (let a6 = 0; a6 < aL; a6++) {
            const a8 = a2[a6];
            if (a8.getAction().type === MiniMenuActionType.NPC && a8.member2776() === a7) {
                return true;
            }
        }
        return false;
    }

    static mainDraw() {
        b.mainDraw(client.rt7Core.guiManager);
        if (!ae) {
            return;
        }
        if (aQ > 0) {
            am.member9689(I, G, aI, aJ, a, aQ, false);
        } else {
            am.member9689(I, G, aI, aJ, a2, aL, aE, O, N, E, h, C, y, aq);
        }
    }

    static member9698() {
        if (!ae) {
            return;
        }
        MiniMenu.member9427();
        open({ x: I + aI / 2, y: G });
    }

    static member9443(be: number, a8: number) {
        let bb: MiniMenuEntry;

        const a7 = client.interfaceManager.getInterfaceList();
        if (!ae || a7 === undefined) {
            return false;
        }
        const bj = a7.getComponent(be, a8);
        if (bj === null) {
            return false;
        }
        if (a8 !== -1 || bj.getType() !== ComponentType.LAYER) {
            for (let a6 = 0; a6 < aL; a6++) {
                bb = a2[a6];
                if (
                    bb.getParam1() === a8 &&
                    bb.getParam2() === bj.getParentLayerID() &&
                    bb.getAction().type === MiniMenuActionType.INTERFACE
                ) {
                    return true;
                }
            }
        } else {
            for (let a6 = 0; a6 < aL; a6++) {
                bb = a2[a6];
                if (bb.getAction().type === MiniMenuActionType.INTERFACE) {
                    let staticComponent = a7.getStaticComponent(bb.getParam2());
                    while (staticComponent !== null && staticComponent !== undefined) {
                        if (staticComponent.getParentLayerID() === bj.getParentLayerID()) {
                            return true;
                        }
                        const bh = a7.getInterface(staticComponent.getInterfaceID(), false);
                        staticComponent = client.interfaceManager.getParentLayer$1(staticComponent, bh);
                    }
                }
            }
        }
        return false;
    }
}
let client: typeof Client;
const disabledAction: MenuAction = { id: -1 };
const s = 500;
const aD = 400;

MiniMenu.member6829 = ao;

MiniMenu.CANCEL = an;

MiniMenu.member9718 = al;

MiniMenu.member6830 = aj;

MiniMenu.member6712 = ai;
let ag: string;
MiniMenu.member6833 = ag;
let af: string;
MiniMenu.SELF = af;
let ad: string;
MiniMenu.member6828 = ad;
let Z: string;
MiniMenu.SKILL = Z;
let ae = false;
let aE = false;
let C: MiniMenuGroup | undefined = undefined;
let g: MiniMenuEntry;
let aL = 0;
let a2 = new Array<MiniMenuEntry>(s);
let aQ = 0;
const a = new Array<MiniMenuEntry>(s);
let i = 0;
const ax = new Array<MiniMenuEntry>(s);
let d = 0;
const Q = new Array<MiniMenuEntry>(s);
let aq = 0;
let J: Record<string, Record<string, MiniMenuGroup>> = {};
const y = new LinkedList<MiniMenuGroup>();
let D = -1;
let I: number, G: number, aI: number, aJ: number;
let O: number, N: number, E: number, h: number;
let aT: MiniMenuEntry | undefined;
let a0: MiniMenuEntry | undefined;
let k: MiniMenuEntry | undefined;
const aK: HeadIconSprite[] = [];
const ac = 0;
const aU = 1;
const aS = 2;
let q = ac;
let aM: MiniMenuEntry | undefined;
let b: Cross;
let az: MiniMenuGroupRenderer;
let aY: MiniMenuRenderer;
let am: MiniMenuGroupRenderer | MiniMenuRenderer | undefined;

const S = 8;
MiniMenu.member9720 = S;
const ak = [
    MiniMenuAction.OP_PLAYER1,
    MiniMenuAction.OP_PLAYER2,
    MiniMenuAction.OP_PLAYER3,
    MiniMenuAction.OP_PLAYER4,
    MiniMenuAction.OP_PLAYER5,
    MiniMenuAction.OP_PLAYER6,
    MiniMenuAction.OP_PLAYER7,
    MiniMenuAction.OP_PLAYER8,
    MiniMenuAction.OP_PLAYER9,
    MiniMenuAction.OP_PLAYER10,
    MiniMenuAction.OP_PLAYER1_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER2_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER3_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER4_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER5_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER6_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER7_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER8_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER9_LOWPRIORITY,
    MiniMenuAction.OP_PLAYER10_LOWPRIORITY
];
const ah = new Array<string>(S);
const aX = new Array<number>(S);
const V = new Array<boolean>(S);
let L: string;
let m = -1;
const aN = mat4.create();
const a1 = new Float32Array(4);
const ap = new Float32Array(4);
const aR = vec3.create();
const T: Entity[] = [];

function ar(bh: MenuPoint, a7: number, be: number, bb: number, a6: number, a8?: number) {
    let a9 = 0;
    if (a8 !== undefined) {
        a9 = a8;
    }
    return bh.x >= a7 - a9 && bh.x <= a7 + bb + a9 && bh.y >= be - a9 && bh.y <= be + a6 + a9;
}
function au(a7: InputEventBinding | undefined, a6: { button: number } | undefined) {
    return (
        a7 !== undefined && a7.eventOccurred(a6, client.interfaceManager.getKeyPressEvents(), client.interfaceManager.getKeyPressCount())
    );
}

function aB(a6: MiniMenuEntry, a8: MenuPoint) {
    if (client.getMainState() === ClientState.LOADING) {
        return;
    }
    const a7 = a6.getAction();
    if (a7.execute !== undefined) {
        a7.execute(a6);
        if (
            (a7 === MiniMenuAction.WALK && a6.getParam0() !== MiniMenuActionType.INTERFACE) ||
            a7 === MiniMenuAction.FACE_SQUARE ||
            a7 === MiniMenuAction.TGT_GROUND
        ) {
            b.member8583(a8.x, a8.y, CrossType.member8581);
        } else if (
            a7 !== MiniMenuAction.CANCEL &&
            a7.type !== MiniMenuActionType.INTERFACE &&
            a7.type !== MiniMenuActionType.MAP &&
            a6.getParam0() !== MiniMenuActionType.INTERFACE
        ) {
            b.member8583(a8.x, a8.y, CrossType.member8582);
        }
    }
    if (a7 === MiniMenuAction.TGT_BUTTON) {
        return;
    }
    if (client.interfaceManager.member8734()) {
        client.interfaceManager.member7523();
    }
}
function open(bo: MenuPoint) {
    let a8: number;

    if (!client.gameStateManager.getGraphicsDefaults().hideFaceHere) {
        if (aL === 1) {
            return;
        }
    }
    const a7 = am.member3610();
    if (a7 === null) {
        return;
    }
    let a6 = FontRenderer.member3580(ao, a7);
    let bm: number;
    if (!aE) {
        for (let bb = 0; bb < aL; bb++) {
            a8 = ab(a2[bb], a7);
            if (a8 > a6) {
                a6 = a8;
            }
        }
        a6 += 8;
        bm = am.getLineHeight() * aL + 21;
        aJ = am.getLineHeight() * aL + am.getHeaderHeight();
    } else {
        for (let a9 = y.getFirst(); a9 !== null; a9 = y.getNext()) {
            const bj = a9.member9694.getFirst();
            let bl = bj.getOpBase();
            if (bl === '') {
                bl += a9.member9694.getFirst().member3608();
            } else {
                bl += '  >';
            }
            a8 = FontRenderer.member3580(bl, a7);
            if (a8 > a6) {
                a6 = a8;
            }
        }
        a6 += 8;
        bm = am.getLineHeight() * aq + 21;
        aJ = am.getLineHeight() * aq + am.getHeaderHeight();
    }
    a6 += 10;
    let bh = Math.floor(bo.x - a6 / 2);
    if (bh + a6 > client.rt7Core.getCanvasWidth()) {
        bh = client.rt7Core.getCanvasWidth() - a6;
    }
    if (bh < 0) {
        bh = 0;
    }
    let be = bo.y;
    if (be + bm > client.rt7Core.getCanvasHeight()) {
        be = client.rt7Core.getCanvasHeight() - bm;
    }
    if (be < 0) {
        be = 0;
    }
    I = bh;
    G = be;
    aI = a6;
    ae = true;
}
function Y() {
    if (C === undefined) {
        return;
    }
    C = undefined;
}
interface MenuSprite {
    member9728: boolean;
    member3577: SpriteAtlasReference | undefined;
    width: number;
    height: number;
    member1295: { left: number; right: number; top: number; bottom: number };
}

const lruCache = new LRUCache<MenuSprite>({
    cacheSize: 10,
    cacheAddListener(a6) {},
    cacheRemoveListener(a6) {
        a6.member3577.destroy();
        a6.member3577 = undefined;
    }
});

function ab(be: MiniMenuEntry, a8: BitmapFont) {
    const bj = MiniMenu.member9685(be);
    let a9 = FontRenderer.member3580(bj, a8);
    const bh = be.getIcons();
    if (bh !== null) {
        let bb: MenuSprite | null;
        for (let a7 = 0; a7 < bh.length; a7++) {
            bb = MiniMenu.member9687(bh[a7]);
            if (bb !== null) {
                a9 += bb.member1295.left + bb.width + bb.member1295.right;
            }
        }
    }
    if (be.getOtherLevel()) {
        const a6 = HardCodedSprites.member6013(HardCodedSprites.member5998.otherLevel);
        if (a6 !== null && a6[0] !== undefined && a6[0] !== null) {
            a9 += a6[0].width + 4;
        }
    }
    return a9;
}
function aA() {
    aK.length = 0;
    if (aT !== undefined && aT.getIcons() !== null) {
        const a7 = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
        if (a7 !== null) {
            aK.push(...a7);
        }
        const a9 = aT.getIcons();
        let a8: MenuSprite | null;
        for (let a6 = 0; a6 < a9.length; a6++) {
            a8 = MiniMenu.member9687(a9[a6]);
            if (a8 !== null) {
                aK.push(a8);
            }
        }
    }
}
function a3(bb: { getQuests(): ArrayLike<number> | null }) {
    let a6 = null;
    const quests = bb.getQuests();
    if (quests !== null && quests.length > 0) {
        a6 = new Array<number>();
        let configType: QuestType | null;
        for (let a9 = 0; a9 < quests.length; a9++) {
            configType = client.configProvider.getConfigType(Js5ConfigGroup.QUESTTYPE.groupId, quests[a9]);
            if (configType === null) {
                continue;
            }
            a6.push(configType.icon);
        }
    }
    return a6;
}
function o(a8: Component, a6: number) {
    const hooks = a8.getHooks();
    if (!client.interfaceManager.getServerActiveProperties(a8).isOpEnabled(a6) && hooks !== undefined && hooks.getOnOp() === null) {
        return null;
    } else {
        return a8.getOp(a6);
    }
}
function x(a7: Entity & { member7695?(): number }, a6: Entity & { member7695?(): number }) {
    if (a7.member7695 !== undefined || a6.member7695 !== undefined) {
        const worldTranslation = a7.node.getWorldTranslation();
        const a9 = a6.node.getWorldTranslation();
        if (
            Math.floor(worldTranslation[0] / MapConstants.FINE_PER_TILE) === Math.floor(a9[0] / MapConstants.FINE_PER_TILE) &&
            Math.floor(worldTranslation[2] / MapConstants.FINE_PER_TILE) === Math.floor(a9[2] / MapConstants.FINE_PER_TILE)
        ) {
            if (a7.member7695 === undefined) {
                return -1;
            }
            if (a6.member7695 === undefined) {
                return 1;
            }
            return a7.member7695() - a6.member7695();
        }
    }
    return a7.getNode().getEyeDepth() - a6.getNode().getEyeDepth();
}
const aG = 0.001;
const ay = new Float32Array(3),
    at = new Float32Array(3);

function av(bb: World, a9: Float32Array, bl: Float32Array, bj: number): number {
    const bm = vec3.subtract(bl, a9, aR);
    const level = client.getUserDetails().getPlayer().getLevel();
    const bo = bb.getLinkMap();
    const heightMap = bb.getHeightMap();
    for (let a7 = 0; a7 < 1 + aG * bj; a7 += aG * bj) {
        vec3.scale(bm, a7, ay);
        vec3.add(ay, a9, ay);
        let bh = level;
        if (bh < 3) {
            if (bo.isLinkBelow(Math.floor(ay[0] / MapConstants.FINE_PER_TILE), Math.floor(ay[2] / MapConstants.FINE_PER_TILE))) {
                bh++;
            }
        }
        const a6 = heightMap.member4086(bh, ay[0], ay[2], true);
        if (a6 > ay[1]) {
            if (bj === 1) {
                return a7;
            } else {
                if (a7 > 0) {
                    a7 -= aG * bj;
                }
                return a7 + av(bb, at, ay, bj - 1) * aG * bj;
            }
        }
        vec3.set(ay, at);
    }
    return -1;
}
function aH(bC: PlayerEntity, bB: number, bm: number) {
    if (aL >= aD) {
        return;
    }
    const worldBoundingBox = bC.getNode().getWorldBoundingBox();
    if (worldBoundingBox !== undefined && !worldBoundingBox.intersectLine(a1, ap)) {
        return;
    }
    const player = client.getUserDetails().getPlayer();
    const bh = player.member7899();
    let a9 = bC.member7674(true);
    const a6 = bC.member7899();
    const bl = bC.member7900();
    if (bC === player) {
        if (client.interfaceManager.member8734()) {
            if ((client.interfaceManager.member9063() & TargetMask.SELF) !== 0) {
                addEntry(
                    client.interfaceManager.member9125(),
                    client.interfaceManager.member9127() + ' -> <col=ffffff>' + af,
                    client.interfaceManager.member9129(),
                    MiniMenuAction.TGT_SELF,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    bC.getSlotID(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (bC.member7902() === 0) {
        let bq = true;
        if (player.member7901() !== -1 && bC.member7901() !== -1) {
            if (Math.abs(player.member7901() - bC.member7901()) > Math.min(player.member7901(), bC.member7901())) {
                bq = false;
            }
        }
        if (a6 >= bl) {
            a9 += (bq ? P(a6, bh) : '') + ' (' + ag + a6 + ')';
        } else {
            a9 += (bq ? P(a6, bh) : '') + ' (' + ag + a6 + '+' + (bl - a6) + ')';
        }
    } else if (bC.member7902() !== -1) {
        a9 += ' (' + Z + bC.member7902() + ')';
    }
    const be = bC.member7903();
    let bt = false;
    let bj = 'ffffff';
    if (be !== undefined && be !== null && be.disguisesPlayerAsNPC()) {
        bt = true;
        const visLevel = be.getVisLevel();
        a9 = be.getName();
        bj = 'ffff00';
        if (visLevel !== 0) {
            const bb = client.getUserDetails().getPlayer().member7899();
            a9 += P(visLevel, bb) + ' (' + ag + visLevel + ')';
        }
    }
    if (bB !== bm) {
        return;
    }
    if (client.interfaceManager.member8734()) {
        const bv = client.interfaceManager.member9124();
        const br = bv !== -1 ? client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bv) : null;
        if (
            (client.interfaceManager.member9063() & TargetMask.PLAYER) !== 0 &&
            (br === null || (be != null && be.getParam(bv, br.getDefaultInt()) !== br.getDefaultInt()))
        ) {
            addEntry(
                client.interfaceManager.member9125(),
                client.interfaceManager.member9127() + ' -> <col=' + bj + '>' + a9,
                client.interfaceManager.member9129(),
                MiniMenuAction.TGT_PLAYER,
                -1,
                bC.getSlotID(),
                0,
                0,
                true,
                false,
                bC.getSlotID(),
                false,
                null
            );
        }
    }
    const bx = client.getUserDetails().getAttackOption();
    if (bB === bm) {
        for (let bD = S - 1; bD >= 0; bD--) {
            if (ah[bD] !== undefined && ah[bD] !== null) {
                let bA = 0;
                if (ah[bD] === ad) {
                    if (bx === AttackOption.member8476) {
                        bA = 10;
                    } else if (bx === AttackOption.member8475 && a6 > bh) {
                        bA = 10;
                    }
                    if (player.getTeam() !== 0 && bC.getTeam() !== 0) {
                        if (player.getTeam() === bC.getTeam()) {
                            bA = 10;
                        } else {
                            bA = 0;
                        }
                    } else if (bC.isFriendChatMember()) {
                        bA = 10;
                    }
                } else if (V[bD]) {
                    bA = 10;
                }
                addEntry(
                    ah[bD],
                    '<col=' + bj + '>' + a9,
                    aX[bD],
                    ak[bD + bA],
                    -1,
                    bC.getSlotID(),
                    0,
                    0,
                    true,
                    false,
                    bC.getSlotID(),
                    false,
                    null
                );
            }
        }
    } else if (!bt) {
        addEntry('<col=cccccc>' + a9, '', -1, disabledAction, -1, bC.getSlotID(), 0, 0, true, false, bC.getSlotID(), false, null);
    }
    if (bB === bm && !bt) {
        for (let bD = 0; bD < aL; bD++) {
            if (a2[bD].getAction() === MiniMenuAction.WALK) {
                a2[bD].setSuffix('<col=ffffff>' + a9);
                break;
            }
        }
    }
}
function P(a6: number, a7: number) {
    const a8 = a7 - a6;
    if (a8 < -9) {
        return '<col=0xff0000>';
    }
    if (a8 < -6) {
        return '<col=0xff3000>';
    }
    if (a8 < -3) {
        return '<col=0xff7000>';
    }
    if (a8 < 0) {
        return '<col=0xffb000>';
    }
    if (a8 > 9) {
        return '<col=0x00ff00>';
    }
    if (a8 > 6) {
        return '<col=0x40ff00>';
    }
    if (a8 > 3) {
        return '<col=0x80ff00>';
    }
    if (a8 > 0) {
        return '<col=0xc0ff00>';
    }
    return '<col=0xffff00>';
}
function B(bj: NPCEntity, bA: number, bh: number, a8: boolean) {
    let bo: MenuAction | undefined;

    if (aL >= aD) {
        return;
    }
    const bq = bj.getNpcType();
    if (bq === null || bq === undefined) {
        return;
    }
    let displayName = bj.getDisplayName();
    if (!bq.getActive()) {
        return;
    }
    const visLevel = bj.getVisLevel();
    if (visLevel !== 0) {
        const a6 = client.getUserDetails().getPlayer().member7899();
        displayName += P(visLevel, a6) + ' (' + ag + visLevel + ')';
    }
    const a7 = a3(bq);
    if (bA !== bh) {
        return;
    }
    const worldBoundingBox = bj.getNode().getWorldBoundingBox();
    if (worldBoundingBox !== undefined && !worldBoundingBox.intersectLine(a1, ap)) {
        return;
    }
    if (client.interfaceManager.member8734()) {
        const bx = client.interfaceManager.member9124();
        const bv = bx !== -1 ? client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, bx) : null;
        if (
            (client.interfaceManager.member9063() & TargetMask.NPC) !== 0 &&
            (bv === null || bq.getParam(bx, bv.getDefaultInt()) !== bv.getDefaultInt())
        ) {
            addEntry(
                client.interfaceManager.member9125(),
                client.interfaceManager.member9127() + ' -> <col=ffff00>' + displayName,
                client.interfaceManager.member9129(),
                MiniMenuAction.TGT_NPC,
                -1,
                bj.getSlotID(),
                0,
                0,
                true,
                false,
                bj.getSlotID(),
                false,
                a7,
                a8
            );
        }
    } else {
        const ops = bq.getOps();
        if (ops === null) {
            return;
        }
        const bl = bj.member9732();
        for (let bm = ops.length - 1; bm >= 0; bm--) {
            if (ops[bm] === undefined || ops[bm] === null || (bl & (1 << bm)) !== 0) {
                continue;
            }

            if (bm === 0) {
                bo = MiniMenuAction.OP_NPC1;
            } else if (bm === 1) {
                bo = MiniMenuAction.OP_NPC2;
            } else if (bm === 2) {
                bo = MiniMenuAction.OP_NPC3;
            } else if (bm === 3) {
                bo = MiniMenuAction.OP_NPC4;
            } else if (bm === 4) {
                bo = MiniMenuAction.OP_NPC5;
            } else if (bm === 5) {
                bo = MiniMenuAction.OP_NPC6;
            }
            if (
                bj.getNpcType().getReprioritiseAttackOp() === 1 &&
                (ops[bm] === LocalisedText._ATTACK[client.clientParameters.LANG.value.id] ||
                    ops[bm] === LocalisedText.EXAMINE[client.clientParameters.LANG.value.id]) &&
                bj.getVisLevel() > client.getUserDetails().getPlayer().member7899()
            ) {
                bo = bo.member9411;
            }
            let cursor = bq.getCursor(bm);
            if (cursor === -1) {
                cursor = client.interfaceManager.member9137();
            }
            addEntry(
                ops[bm],
                '<col=ffff00>' + displayName,
                cursor,
                bo,
                -1,
                bj.getSlotID(),
                0,
                0,
                true,
                false,
                bj.getSlotID(),
                false,
                a7,
                a8
            );
        }
    }
}
function R(location: Location | CombinedLocationSection, bt: number, bb: number) {
    let optype: MenuAction;

    const config = location.getConfig();
    const a8 = location.getBaseConfig();
    if (bt !== bb) {
        return;
    }
    const worldBoundingBox = location.getNode().getWorldBoundingBox();
    if (worldBoundingBox !== undefined && !worldBoundingBox.intersectLine(a1, ap)) {
        return;
    }
    const coord = location.getCoord();
    const a6 = a3(config);
    if (client.interfaceManager.member8734()) {
        const br = client.interfaceManager.member9124();
        const bq = br !== -1 ? client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, br) : null;
        if (
            (client.interfaceManager.member9063() & TargetMask.LOCATION) !== 0 &&
            (bq === null || config.getParam(br, bq.getDefaultInt()) !== bq.getDefaultInt())
        ) {
            addEntry(
                client.interfaceManager.member9125(),
                client.interfaceManager.member9127() + ' -> <col=00ffff>' + config.getName(),
                client.interfaceManager.member9129(),
                MiniMenuAction.TGT_LOC,
                -1,
                a8.getID(),
                coord.x,
                coord.z,
                true,
                false,
                (coord.x << 16) | coord.z,
                false,
                a6
            );
        }
    } else {
        const ops = config.getOps();
        if (ops === null) {
            return;
        }
        for (let opindex = ops.length - 1; opindex >= 0; opindex--) {
            if (ops[opindex] === undefined || ops[opindex] === null) {
                continue;
            }

            if (opindex === 0) {
                optype = MiniMenuAction.OP_LOC1;
            } else if (opindex === 1) {
                optype = MiniMenuAction.OP_LOC2;
            } else if (opindex === 2) {
                optype = MiniMenuAction.OP_LOC3;
            } else if (opindex === 3) {
                optype = MiniMenuAction.OP_LOC4;
            } else if (opindex === 4) {
                optype = MiniMenuAction.OP_LOC5;
            } else if (opindex === 5) {
                optype = MiniMenuAction.OP_LOC6;
            }
            let opcursor = config.getCursor(opindex);
            if (opcursor === -1) {
                opcursor = client.interfaceManager.member9137();
            }
            addEntry(
                ops[opindex],
                '<col=00ffff>' + config.getName(),
                opcursor,
                optype,
                -1,
                a8.getID(),
                coord.x,
                coord.z,
                true,
                false,
                (coord.x << 16) | coord.z,
                false,
                a6
            );
        }
    }
}
function X(bB: ObjStackEntity, bA: number, bq: number) {
    let minimenuColour: number | undefined | null;
    let bh: MenuAction;

    if (bA !== bq) {
        return;
    }
    const worldBoundingBox = bB.getNode().getWorldBoundingBox();
    if (worldBoundingBox !== undefined && !worldBoundingBox.intersectLine(a1, ap)) {
        return;
    }
    for (let bC = bB.getLength() - 1; bC >= 0; bC--) {
        const bo = bB.member9478(bC);
        const configType = client.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, bo.objTypeID);
        if (configType === null) {
            return;
        }
        const miniMenuDefaults = client.gameStateManager.getMiniMenuDefaults();

        if (configType.hasMinimenuColourOverride()) {
            minimenuColour = configType.getMinimenuColour();
        } else if (configType.isMembers()) {
            minimenuColour = miniMenuDefaults.membersObjColour;
        } else {
            minimenuColour = miniMenuDefaults.freeObjColour;
        }
        const a8 = a3(configType);
        const bj = client.interfaceManager;
        if (bA === bq) {
            const a7 = Math.floor(bB.getServerLocationFine().position[0] / MapConstants.FINE_PER_TILE);
            const a6 = Math.floor(bB.getServerLocationFine().position[2] / MapConstants.FINE_PER_TILE);
            if (bj.member8734()) {
                const targetParam = bj.member9124();
                const bm = targetParam === -1 ? null : client.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, targetParam);
                if (
                    (bj.member9063() & TargetMask.OBJECT) !== 0 &&
                    (bm === null || configType.getParam(targetParam, bm.getDefaultInt()) !== bm.getDefaultInt())
                ) {
                    addEntry(
                        bj.member9125(),
                        bj.member9127() + ' -> <col=' + minimenuColour.toString(16) + '> ' + configType.getName(),
                        bj.member9129(),
                        MiniMenuAction.TGT_OBJ,
                        -1,
                        bo.objTypeID,
                        a7,
                        a6,
                        true,
                        false,
                        bC,
                        false,
                        a8
                    );
                }
            }
            const br = configType.groundOps;
            for (let bt = br.length - 1; bt >= 0; bt--) {
                if (br[bt] !== null) {
                    let a9 = bj.member9137();
                    if (bt == 0) {
                        bh = MiniMenuAction.OP_OBJ1;
                    } else if (bt == 1) {
                        bh = MiniMenuAction.OP_OBJ2;
                    } else if (bt == 2) {
                        bh = MiniMenuAction.OP_OBJ3;
                    } else if (bt == 3) {
                        bh = MiniMenuAction.OP_OBJ4;
                    } else if (bt == 4) {
                        bh = MiniMenuAction.OP_OBJ5;
                    } else if (bt == 5) {
                        bh = MiniMenuAction.OP_OBJ6;
                    }
                    const cursor = configType.getCursor(bt);
                    if (cursor !== -1) {
                        a9 = cursor;
                    }
                    addEntry(
                        br[bt],
                        '<col=' + minimenuColour.toString(16) + '>' + configType.getName(),
                        a9,
                        bh,
                        -1,
                        bo.objTypeID,
                        a7,
                        a6,
                        true,
                        false,
                        bC,
                        false,
                        a8
                    );
                }
            }
        }
    }
}
function addEntry(
    op: string,
    opbase: string,
    opcursor: number,
    optype: MenuAction,
    bm: number,
    bl: number,
    bh: number,
    be: number,
    bb: boolean,
    bq: boolean,
    a9: number,
    a8: boolean,
    a7: number[] | null,
    a6?: boolean
) {
    if (ae || aL >= s) {
        return;
    }
    if (opcursor === -1) {
        opcursor = client.interfaceManager.member9136();
    }
    if (a7 !== null && a7 !== undefined) {
        for (let bj = 0; bj < a7.length; bj++) {
            MiniMenu.member9687(a7[bj]);
        }
    }
    const bv = new MiniMenuEntry({
        option: op,
        opbase,
        optype,
        opcursor,
        member9733: optype,
        member9710: bm,
        member9711: bl,
        member9712: bh,
        member9713: be,
        member9714: bb,
        otherLevel: bq,
        member9715: a9,
        member9716: a8,
        member9717: a7
    });
    aV(bv, a6);
}
function aV(bb: MiniMenuEntry, a9?: boolean) {
    if (a9) {
        a[aQ++] = bb;
    } else {
        a2[aL++] = bb;
    }
    let miniMenuGroup = undefined;
    if (!bb.getForceSeparate() && bb.getOpBase() !== '') {
        const a6 = bb.getGroupId();
        const a8 = J[a6];
        if (a8 !== undefined) {
            miniMenuGroup = a8[bb.getOpBase()];
            if (miniMenuGroup === undefined) {
                a8[bb.getOpBase()] = new MiniMenuGroup(bb.getOpBase());
                miniMenuGroup = J[a6][bb.getOpBase()];
            }
        } else {
            miniMenuGroup = new MiniMenuGroup(bb.getOpBase());
            J[a6] = {};
            J[a6][bb.getOpBase()] = miniMenuGroup;
        }
    } else {
        miniMenuGroup = new MiniMenuGroup(bb.getOpBase());
    }
    if (miniMenuGroup.member2038(bb)) {
        aO(miniMenuGroup);
    }
}
function aO(a6: MiniMenuGroup) {
    let a8 = false;
    if (a6.prev !== undefined) {
        y.unlink(a6);
    }
    for (let a7 = y.getFirst(); a7 !== null; a7 = y.getNext()) {
        if (MiniMenuPriority.member9692(a6.getPriorityId(), a7.getPriorityId())) {
            y.addBefore(a6, a7);
            a8 = true;
            break;
        }
    }
    if (!a8) {
        y.addLast(a6);
    }
    aq = y.getLength();
}
