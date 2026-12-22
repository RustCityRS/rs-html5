// 858 bootstrap.bwq (module 603)
import { ComponentPool } from './ComponentPool';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { ArrayQueue } from '../../datastructure/ArrayQueue';
import { CustomCursorsOption } from '../../game/runetek5/clientoptions/options/CustomCursorsOption';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { RAWDecoder } from '../../image/RAWDecoder';
import { InterfaceList } from '../../game/runetek5/config/iftype/InterfaceList';
import { ClientState } from '../ClientState';
import { MessageBox } from '../../game/runetek5/load/MessageBox';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { StringTools } from '../../core/stringtools/StringTools';
import { ComponentDrag } from './ComponentDrag';
import { EffectManager } from '../../graphics/runetek7/effects/EffectManager';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { ClientLayer } from './components/ClientLayer';
import { ClientRectangle } from './components/ClientRectangle';
import { ClientText } from './components/ClientText';
import { ClientSprite } from './components/ClientSprite';
import { ClientModel } from './components/ClientModel';
import { ClientLine } from './components/ClientLine';
import { ComponentClientCode } from '../../game/runetek5/config/iftype/ComponentClientCode';
import { ClientComponentMinimap } from './components/ClientComponentMinimap';
import { ClientComponentCompass } from './components/ClientComponentCompass';
import { ClientComponentWorldMapOverview } from './components/ClientComponentWorldMapOverview';
import { ClientComponentColourChooserHue } from './components/ClientComponentColourChooserHue';
import { ClientComponentColourChooserSaturationValue } from './components/ClientComponentColourChooserSaturationValue';
import { ClientComponentScene } from './components/ClientComponentScene';
import { ClientDebugOverlay_Layer } from './components/ClientDebugOverlay_Layer';
import { ClientComponentMouseOverText } from './components/ClientComponentMouseOverText';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ServerActiveProperties } from '../../game/runetek5/config/iftype/componentproperties/ServerActiveProperties';
import { ComponentSizeMode } from '../../game/runetek5/config/iftype/ComponentSizeMode';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ComponentPositionMode } from '../../game/runetek5/config/iftype/ComponentPositionMode';
import { DragRenderBehaviour } from '../../game/runetek5/config/iftype/DragRenderBehaviour';
export class InterfaceManager {
    declare static init: typeof aB;
    declare static changeMainState: typeof a9;
    declare static mainLogic: typeof mainLogic;
    declare static mainDraw: typeof Z;
    declare static openTopLevelInterface: typeof aq;
    declare static member9150: typeof ap;
    declare static member7323: typeof ao;
    declare static member9152: typeof al;
    declare static openSubInterface: typeof ai;
    declare static closeSubInterface: typeof closeSubInterface;
    declare static closeModalInterfaces: typeof closeModalInterfaces;
    declare static getParentLayer$1: typeof getParentLayer;
    declare static member9156: typeof Y;
    declare static getServerActiveProperties: typeof g;
    declare static member9157: typeof W;
    declare static calculateLayerDimensions: typeof calculateLayerDimensions;
    declare static updateComponentDimensions: typeof updateComponentDimensions;
    declare static isHidden: typeof e;
    declare static updateInterface: typeof updateInterface;
    declare static member9163: typeof J;
    declare static drawSubInterface: typeof drawSubInterface;
    declare static drawComponentList: typeof drawComponentList;
    declare static member9092: typeof A;
    declare static member9093: typeof z;
    static getInterfaceDrawCycle() {
        return drawCycle;
    }
    static member7628() {
        return interfaceList;
    }
    static member7315() {
        return ak;
    }
    static member9115() {
        return a6;
    }
    static member9116() {
        return ar;
    }
    static member3112() {
        return aT;
    }
    static member9117() {
        return ax;
    }
    static member9118() {
        return L;
    }
    static member9119() {
        aT = 0;
        L = 0;
    }
    static member3512() {
        return bh;
    }
    static member9120() {
        return a2;
    }
    static member9110(bv) {
        j = bv;
    }
    static member9108() {
        return j;
    }
    static member9106(bv) {
        az = bv;
    }
    static member9109() {
        return az;
    }
    static member7520() {
        return s;
    }
    static member9121() {
        return topLevelInterface !== null;
    }
    static member7522() {
        return at;
    }
    static member8725(bv) {
        return at[bv];
    }
    static member7346() {
        return pauseButtonComponent;
    }
    static member7347(bv) {
        pauseButtonComponent = bv;
    }
    static member9104(bv) {
        aC = bv;
    }
    static member9107() {
        return aC;
    }
    static member9105(bv) {
        aF = bv;
    }
    static member9122() {
        k = true;
    }
    static member9059() {
        const bv = k;
        k = false;
        return bv;
    }
    static member9076() {
        return af;
    }
    static member9123(bv) {
        af = bv;
    }
    static member7537() {
        return be;
    }
    static member9096(bv) {
        be = bv;
    }
    static member9097() {
        return aI;
    }
    static member9094() {
        return av;
    }
    static member7538(bv) {
        av = bv;
    }
    static member8733(bv) {
        aD.member2698(bv);
    }
    static member8734() {
        return D;
    }
    static member9063() {
        return targetMask;
    }
    static member9124() {
        return targetParamId;
    }
    static member9125() {
        return i;
    }
    static member9126(bv) {
        i = bv;
    }
    static member9127() {
        return r;
    }
    static member9128(bv) {
        r = bv;
    }
    static member9129() {
        return targetEnterCursor;
    }
    static member9130() {
        return ah;
    }
    static member9131() {
        return staticID;
    }
    static member9132() {
        return objId;
    }
    static member9133(bv) {
        aP = bv;
    }
    static member9134(bv) {
        q = bv;
    }
    static member9135(bv) {
        aZ = bv;
    }
    static member9136() {
        return a7;
    }
    static member9137() {
        return G;
    }
    static member9138(bv) {
        G = bv;
    }
    static member8727() {
        return currentCursorId;
    }
    static member9142(bv) {
        aH = bv;
    }
    static member9143() {
        return aH === undefined ? undefined : aH.member8979();
    }
    static member9144() {
        return aH === undefined ? undefined : aH.member8981();
    }
    static member9145(bv) {
        o = bv;
    }
    static member9146() {
        return o;
    }
    static resetInterfaceAnimations(bx) {
        const bC = interfaceList.getInterface(bx, false);
        if (bC === null) {
            return;
        }
        const bB = bC.member7327();
        for (let bv = 0; bv < bB.length; bv++) {
            const bA = bB[bv];
            if (bA.member2776() === ComponentType.MODEL) {
                bA.member7437(client.gameStateManager.getGameCycle());
            }
        }
    }
    static member9155(bv, bx) {
        delete at[bv.getCombinedID()];
        at[bx] = bv;
        bv.member8682(bx);
        if (s !== -1) {
            bq(s, 1);
        }
    }
    static member9158(bA) {
        const bv = g(bA);
        if (bv.getTargetMask() === 0) {
            return null;
        }
        const targetVerb = bA.getTargetVerb();
        if (targetVerb === null || targetVerb.trim().length === 0) {
            return null;
        }
        return targetVerb;
    }
    static member9160(bv) {
        if (s !== -1) {
            bq(s, bv);
        }
    }
    static member7524(bC, bv) {
        if (bC === null) {
            return;
        }
        const hooks = bC.getHooks();
        if (hooks !== undefined && hooks.getOnTargetEnter() !== null) {
            const hookRequest = new HookRequest(hooks.getOnTargetEnter(), bC.getTriggerId(), bC);
            aD.member2698(hookRequest);
        }
        const bx = g(bC);
        D = true;
        ah = bC.getParentLayer$0();
        staticID = bC.getStaticID();
        targetMask = bx.getTargetMask();
        targetParamId = bx.getTargetParamId();
        objId = bC.getObjId();
        targetEnterCursor = bC.getTargetEnterCursor();
        i = V(bC);
        if (i === null) {
            i = 'Null';
        }
        if (bv !== undefined) {
            r = bv;
        }
        a7 = bC.getTargetLeaveCursor();
    }
    static member7523() {
        if (!D) {
            return;
        }
        const bA = interfaceList.member6988(ah, staticID);
        if (bA !== null) {
            const hooks = bA.getHooks();
            if (hooks !== undefined && hooks.getOnTargetLeave() !== null) {
                const hookRequest = new HookRequest(hooks.getOnTargetLeave(), bA.getTriggerId(), bA);
                aD.member2698(hookRequest);
            }
        }
        objId = -1;
        a7 = -1;
        D = false;
    }
    static member9164() {
        return M;
    }
    static member9165() {
        return K;
    }
    static member9166() {
        return bo;
    }
    static member7521(bF, bE, bx, bv, bB) {
        if (bF === null) {
            return;
        }
        const hooks = bF.getHooks();
        if (hooks !== undefined && hooks.getOnOp() !== null) {
            const hookRequest = new HookRequest(
                hooks.getOnOp(),
                bF.getTriggerId(),
                bF,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                bv,
                bB
            );
            client.scriptRunner.member9159(hookRequest);
        }
        if (!g(bF).isOpEnabled(bv - 1)) {
            return;
        }
        const connection = client.connectionManager.getConnection();
        if (connection === undefined) {
            return;
        }
        if (bF.getLinkedPlayerName() !== undefined) {
            ifPlayerSend(connection, bv, bE, bx, bF.getLinkedPlayerName(), bF.getLinkedPlayerSource());
        } else if (bv === 1) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON1, bE, bx, bF.getObjId());
        } else if (bv === 2) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON2, bE, bx, bF.getObjId());
        } else if (bv === 3) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON3, bE, bx, bF.getObjId());
        } else if (bv === 4) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON4, bE, bx, bF.getObjId());
        } else if (bv === 5) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON5, bE, bx, bF.getObjId());
        } else if (bv === 6) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON6, bE, bx, bF.getObjId());
        } else if (bv === 7) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON7, bE, bx, bF.getObjId());
        } else if (bv === 8) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON8, bE, bx, bF.getObjId());
        } else if (bv === 9) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON9, bE, bx, bF.getObjId());
        } else if (bv === 10) {
            ifButtonXSend(connection, ClientProt.IF_BUTTON10, bE, bx, bF.getObjId());
        }
    }
    static member7518(bD, bv, bC, bB) {
        if (ComponentDrag.member6988() !== null || client.miniMenu.isOpen()) {
            return;
        }
        if (bD === null) {
            return;
        }
        const bx = g(bD);
        if (bx.serverDraggable() === 0 && !bx.isCrmTarget() && bD.getDraggable() === null) {
            return;
        }
        ComponentDrag.member6990(bD, bB);
        let draggable = bl();
        if (draggable === null) {
            draggable = bD.getDraggable();
        }
        ComponentDrag.member6991(draggable);
        ComponentDrag.member6996(bv, bC);
        ComponentDrag.member7000(0);
        ComponentDrag.member7003(false);
    }
    static resumePauseButton() {
        if (pauseButtonComponent === null) {
            return;
        }
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.RESUME_PAUSEBUTTON);
        message.packet.p4_alt1(pauseButtonComponent.getParentLayer$0());
        message.packet.p2_alt3(pauseButtonComponent.getStaticID());
        connection.sendClientMessage(message);
    }
    static member9167() {
        const bv = ComponentDrag.member6988();
        const bx = ComponentDrag.member6992();
        if (bv === null || bx === null) {
            throw new Error('1538 ');
        }
        const connection = client.connectionManager.getConnection();
        const message = connection.createGameMessage(ClientProt.IF_BUTTOND);
        message.packet.p2_alt1(bv.getStaticID());
        message.packet.p2_alt3(bx.getStaticID());
        message.packet.p4_alt1(bv.getParentLayer$0());
        message.packet.p4_alt3(bx.getParentLayer$0());
        message.packet.p2(bx.getObjId());
        message.packet.p2_alt1(bv.getObjId());
        connection.sendClientMessage(message);
    }
}
var client;
let aO;
let a8;
var drawCycle;
var interfaceList;
var ak = ComponentPool;
var a6 = 0;
var ar = new Array(10);
var aT = 0;
var ax = new Array(10);
var L = 0;
var bh = 0;
var a2 = new Array(GamepadInput.member3493);
const aJ = new Array(GamepadInput.member3493);
const aW = 1;
const a0 = 2;
const ae = 4;
const a = 8;
var az = false;
var j = false;
let topLevelInterfaceWidth = -1,
    topLevelInterfaceHeight = -1;
var s = -1;
var topLevelInterface = null;
var at = {} as Record<string, any>;
const B = {} as Record<string, any>;
var pauseButtonComponent = null;
var aC;
let aF = false;
var k = false;
var af = true;
var be;
var aI = {
    x: 0,
    y: 0,
    w: 0,
    h: 0
};
var av = true;
var aD = new ArrayQueue(false);
const an = new ArrayQueue(false);
const ay = new ArrayQueue(false);
var D = false;
var targetMask = 0;
var targetParamId = -1;
var i = null;
var r = null;
var targetEnterCursor = -1;
var ah;
var staticID;
var objId;
let aP = -1,
    q = -1;
let aZ = -1;
var a7 = -1;
var G = -1;
let currentCursorId = -1;
let appliedCursorId = -1;
const cursorStyles = new Map<number, string>([[-1, 'default']]);

// A null JS5 result is still loading. Retry on the next draw without caching it.
function loadCursorStyle(id: number): string | null {
    const cursor = client.configProvider.getConfigType(Js5ConfigGroup.CURSORTYPE.groupId, id);
    if (cursor === null) return null;
    if (!cursor || cursor.getGraphic$1() < 0) return 'default';
    const data = client.js5ResourceProvider.getFile(
        Js5Archive.JS5_SPRITES,
        cursor.getGraphic$1(),
        0,
        Js5FetchPriority.member841,
        Priority.HIGH
    );
    if (data === null) return null;
    if (data === undefined) return 'default';

    try {
        const sprite = RAWDecoder.loadSprite(data);
        const canvas = document.createElement('canvas');
        // The hotspot is relative to the untrimmed sprite, including transparent padding.
        canvas.width = sprite.member598();
        canvas.height = sprite.member599();
        const context = canvas.getContext('2d');
        if (!context) return 'default';
        const pixels = context.createImageData(sprite.getWidth(), sprite.getHeight());
        pixels.data.set(new Uint8Array(sprite.getRGBA()));
        context.putImageData(pixels, sprite.paddingLeft, sprite.paddingTop);
        return `url("${canvas.toDataURL()}") ${cursor.getHotspotX()} ${cursor.getHotspotY()}, default`;
    } catch {
        // An unsupported sprite encoding must not interrupt the interface draw loop.
        return 'default';
    }
}

function updateCursor(id: number): void {
    currentCursorId = id;
    const enabled = client.getOptions().customCursors.getValue() === CustomCursorsOption.ON;
    const requested = enabled ? id : -1;
    if (requested === appliedCursorId) return;

    const style = cursorStyles.get(requested) ?? loadCursorStyle(requested);
    if (style !== null) cursorStyles.set(requested, style);
    appliedCursorId = style === null ? -1 : requested;
    client.getCanvas().style.cursor = style ?? 'default';
}
var aH = undefined;
var o = false;
const aB = function (bv) {
    client = bv;
    aO = client.rt7Core.member3611;
    a8 = client.transmissionManager;
    interfaceList = InterfaceList({
        js5ResourceProvider: client.js5ResourceProvider,
        configProvider: client.configProvider
    });
    al();
    ak.init(constructGameComponent, X);
};
InterfaceManager.init = aB;
const a9 = function (bB, bA) {
    if (bA === ClientState.LOGINSCREEN) {
        a1();
        const loginInterface = client.gameStateManager.getGraphicsDefaults().getLoginInterface();
        aq(loginInterface);
    } else if (bA === ClientState.LOBBY) {
        a1();
        const lobbyInterface = client.gameStateManager.getGraphicsDefaults().getLobbyInterface();
        aq(lobbyInterface);
    } else if (bA === ClientState.GAME) {
        if (bB !== ClientState.member7085) {
            a1();
        }
    } else if (bA === ClientState.LOADING) {
        MessageBox.member3606(MessageBox.member3601, LocalisedText.LOADING[client.clientParameters.LANG.value.id]);
    } else if (bA === ClientState.member7085) {
        MessageBox.member3606(
            MessageBox.member3601,
            LocalisedText.CONNECTION_LOST[client.clientParameters.LANG.value.id] +
                StringTools.member3687 +
                LocalisedText.member6799[client.clientParameters.LANG.value.id]
        );
    } else if (bA === ClientState.SWITCHWORLD) {
        MessageBox.member3606(MessageBox.member3601, LocalisedText.PLEASEWAIT[client.clientParameters.LANG.value.id]);
    }
    if (bB === ClientState.LOADING || bB === ClientState.member7085 || bB === ClientState.SWITCHWORLD) {
        MessageBox.member3607(MessageBox.member3601);
    }
    aH = undefined;
    O();
};
InterfaceManager.changeMainState = a9;
const mainLogic = function () {
    if (topLevelInterface === null) {
        loadTopLevelInterface(true);
    }
    if (topLevelInterface === null) {
        return;
    }
    if (client.rt7Core.getCanvasWidth() !== topLevelInterfaceWidth || client.rt7Core.getCanvasHeight() !== topLevelInterfaceHeight) {
        calculateTopLevelInterfaceDimensions(true);
    }
    if (!D) {
        a7 = -1;
    }
    aU();
    client.console.mainLogic();
    client.debugOverlay.mainLogic();
    if (client.getMainState() === ClientState.LOADING) {
        return;
    }
    aS();
    updateTopLevelInterface();
    if (aF && aC !== undefined) {
        aY();
    }
    h();
    if (ComponentDrag.member6988() !== null) {
        aA();
    }
    client.entityOverlay.mainLogic(client.npcList);
    if (client.scriptRunner.member9147() === 0) {
        ak.service();
    }
};
InterfaceManager.mainLogic = mainLogic;
const Z = function (bx) {
    drawCycle = bx;
    EffectManager.member1267(EffectManager.member1265());
    const canvasWidth = client.rt7Core.getCanvasWidth();
    const canvasHeight = client.rt7Core.getCanvasHeight();
    if (topLevelInterface !== null) {
        client.rt7Core.setClipping(0, 0, canvasWidth, canvasHeight);
        client.rt7Core.enableDepth();
        drawComponentList(topLevelInterface.getTopLevelComponents(), 0, 0, 0, 0, canvasWidth, canvasHeight);
    }
    if (ComponentDrag.member7008()) {
        client.rt7Core.setClipping(0, 0, canvasWidth, canvasHeight);
        const bB = ComponentDrag.member7010();
        drawComponentList([ComponentDrag.member6988()], bB[0], bB[1], 0, 0, canvasWidth, canvasHeight);
        ComponentDrag.member7009(false);
    }
    client.debugOverlay.mainDraw();
    client.miniMenu.mainDraw();
    client.rt7Core.member3611.member1630();
    let bC = client.miniMenu.member9148();
    if (bC === -1) {
        bC = a7;
    }
    if (bC === -1) {
        bC = aZ;
    }
    updateCursor(bC);
    client.console.mainDraw();
};
InterfaceManager.mainDraw = Z;
var aq = function (bv) {
    s = bv;
    topLevelInterface = null;
};
InterfaceManager.openTopLevelInterface = aq;
const ap = function () {
    aj(s);
    topLevelInterface = null;
};
InterfaceManager.member9150 = ap;
var a1 = function () {
    if (s !== -1) {
        interfaceList.member7768(s, ak);
        s = -1;
        topLevelInterface = null;
    }
    for (let bx in at) {
        const bv = at[bx];
        if (bv !== undefined) {
            closeSubInterface(bv, true, false);
        }
    }
    pauseButtonComponent = null;
};
const ao = function (bv) {
    client.clientScriptHelpers.member7313(bv);
};
InterfaceManager.member7323 = ao;
let aX = undefined;
let a5 = undefined;
var constructGameComponent = function (type, clientCode) {
    let classType = undefined;
    switch (type) {
        case ComponentType.LAYER:
            classType = ClientLayer;
            break;
        case ComponentType.RECTANGLE:
            classType = ClientRectangle;
            break;
        case ComponentType.TEXT:
            classType = ClientText;
            break;
        case ComponentType.SPRITE:
            classType = ClientSprite;
            break;
        case ComponentType.MODEL:
            classType = ClientModel;
            break;
        case ComponentType.LINE:
            classType = ClientLine;
            break;
        default:
            break;
    }
    switch (clientCode) {
        case ComponentClientCode.CLIENTCODE_MINIMAP:
            if (type !== ComponentType.LAYER) {
                throw new Error('1531 ' + type);
            }
            classType = ClientComponentMinimap;
            break;
        case ComponentClientCode.CLIENTCODE_COMPASS:
            if (type !== ComponentType.SPRITE) {
                throw new Error('1532 ' + type);
            }
            classType = ClientComponentCompass;
            break;
        case ComponentClientCode.CLIENTCODE_WORLDMAP_OVERVIEW:
            if (type !== ComponentType.LAYER) {
                throw new Error('1533 ' + type);
            }
            classType = ClientComponentWorldMapOverview;
            break;
        case ComponentClientCode.CLIENTCODE_COLOUR_CHOOSER_HUE:
            if (type !== ComponentType.LAYER) {
                throw new Error('1534 ' + type);
            }
            classType = ClientComponentColourChooserHue;
            break;
        case ComponentClientCode.CLIENTCODE_COLOUR_CHOOSER_SATURATION:
            if (type !== ComponentType.LAYER) {
                throw new Error('1535 ' + type);
            }
            classType = ClientComponentColourChooserSaturationValue;
            break;
        default:
            break;
    }
    if (classType !== undefined) {
        return classType;
    }
    return aX(type, clientCode);
};
var X = function (bA, bv) {
    let bx = undefined;
    switch (bv) {
        case ComponentClientCode.CLIENTCODE_WORLDMAP_3DVIEW:
        case ComponentClientCode.CLIENTCODE_3DVIEW:
            bx = ClientComponentScene;
            break;
        case ComponentClientCode.CLIENTCODE_DEBUG:
            bx = ClientDebugOverlay_Layer;
            break;
        case ComponentClientCode.CLIENTCODE_MOUSE_OVER_TEXT:
            bx = ClientComponentMouseOverText;
            break;
        default:
            break;
    }
    if (bx !== undefined) {
        return bx;
    }
    return a5(bA, bv);
};
var al = function () {
    if (aX === undefined) {
        aX = interfaceList.constructGameComponent;
        interfaceList.constructGameComponent = constructGameComponent;
    }
    if (a5 === undefined) {
        a5 = interfaceList.member8680;
        interfaceList.member8680 = X;
    }
};
InterfaceManager.member9152 = al;
var aU = function () {
    a6 = Mouse.member3533() / -120;
    aT = 0;
    while (Keyboard.member3108() !== null) {
        ar[aT++] = Keyboard.member3108();
        Keyboard.member3109();
    }
    L = 0;
    while (Keyboard.member3110() !== null) {
        ax[L++] = Keyboard.member3110();
        Keyboard.member3111();
    }
    bh = 0;
    while (GamepadInput.member3515() !== undefined) {
        if (!client.mainLogicManager.member8948()) {
            aJ[bh++] = GamepadInput.member3515();
        }
        GamepadInput.member3516();
    }
};
var loadTopLevelInterface = function (fireHooks) {
    if (s === -1 || ak.member9065() !== 0) {
        if (ak.member9065() !== 0) {
            ak.service();
        }
        return;
    }
    topLevelInterface = interfaceList.getInterface(s, false, ao);
    if (topLevelInterface !== null) {
        calculateTopLevelInterfaceDimensions(fireHooks);
        client.scriptRunner.member7771(s);
    }
};
var aS = function () {
    for (let bA in at) {
        const bv = at[bA];
        if (bv !== undefined && !bv.member3224()) {
            const bC = interfaceList.getInterface(bv.getInterfaceID(), false);
            if (bC === null) {
                return;
            } else {
                const staticComponent = interfaceList.getStaticComponent(bv.getCombinedID());
                if (staticComponent === null) {
                    return;
                }
                bv.member8681(true);
                const bB = bv.member8684();
                aj(bv.getInterfaceID());
                pauseButtonComponent = null;
                calculateInterfaceDimensions(bC, staticComponent.getCurrentWidth(), staticComponent.getCurrentHeight(), bB);
                if (!bB) {
                    client.scriptRunner.member7771(bv.getInterfaceID());
                }
                if (!bB && topLevelInterface !== null) {
                    bq(s, 1);
                }
            }
        }
    }
};
var aj = InterfaceManager.resetInterfaceAnimations;
const ai = function (bv, bB) {
    const bA = at[bv.getCombinedID()];
    if (bA !== undefined) {
        if (bv.getInterfaceID() !== bA.getInterfaceID() || bA.member3224()) {
            closeSubInterface(bA, bv.getInterfaceID() !== bA.getInterfaceID(), bB);
        } else {
            return;
        }
    }
    at[bv.getCombinedID()] = bv;
    const bx = interfaceList.getInterface(bv.getInterfaceID(), false);
    if (bx === null) {
        return;
    }
    const staticComponent = interfaceList.getStaticComponent(bv.getCombinedID());
    if (staticComponent === null) {
        return;
    }
    calculateInterfaceDimensions(bx, staticComponent.getCurrentWidth(), staticComponent.getCurrentHeight(), bB);
};
InterfaceManager.openSubInterface = ai;
var closeSubInterface = function (bv, bx, bD) {
    const interfaceID = bv.getInterfaceID();
    const combinedID = bv.getCombinedID();
    at[combinedID] = undefined;
    if (bx) {
        interfaceList.member7768(interfaceID, ak);
    }
    aV(interfaceID);
    client.miniMenu.member9154(interfaceID);
    if (!bD && s !== -1) {
        bq(s, 1);
    }
    for (let bB in at) {
        const bA = at[bB];
        if (bA !== undefined && bA.member8683() === 3) {
            const bC = bA.getCombinedID();
            if (bC >>> 16 === interfaceID) {
                closeSubInterface(bA, true, bD);
            }
        }
    }
};
InterfaceManager.closeSubInterface = closeSubInterface;
const closeModalInterfaces = function () {
    const connection = client.connectionManager.getConnection();
    if (connection === undefined) {
        return;
    }
    const message = connection.createGameMessage(ClientProt.CLOSE_MODAL);
    connection.sendClientMessage(message);
    for (let bA in at) {
        const bv = at[bA];
        if (bv !== undefined && bv.member8683() === 0) {
            closeSubInterface(bv, true, true);
        }
    }
    pauseButtonComponent = null;
};
InterfaceManager.closeModalInterfaces = closeModalInterfaces;
const getParentLayer = function (bB, bA) {
    if (bB.getLayerID() !== -1) {
        return bA.getStaticComponent(bB.getLayerID());
    }
    if (!bA.getDisableClientPredictionsRollback()) {
        for (let bx in at) {
            const bv = at[bx];
            if (bv !== undefined && bv.getInterfaceID() === bB.getInterfaceID()) {
                return interfaceList.getStaticComponent(bv.getCombinedID());
            }
        }
    }
    return undefined;
};
InterfaceManager.getParentLayer$1 = getParentLayer;
const Y = function (bD, bC, bx, bA, bv) {
    for (let bB = bC; bB <= bx; bB++) {
        let eventField = bA;
        let bE = bv;
        const bH = B[bD];
        var bG;
        if (bH !== undefined) {
            bG = bH[bB];
        }
        if (bG === undefined) {
            if (bB === -1) {
                const staticComponent = interfaceList.getStaticComponent(bD);
                if (staticComponent === null) {
                    throw new Error('1536 ');
                }
                if (eventField === undefined) {
                    eventField = staticComponent.getServerActiveProperties().getEventField();
                }
                if (bE === undefined) {
                    bE = staticComponent.getServerActiveProperties().getTargetParamId();
                }
            } else {
                if (eventField === undefined) {
                    eventField = 0;
                }
                if (bE === undefined) {
                    bE = -1;
                }
            }
        } else {
            if (eventField === undefined) {
                eventField = bG.getEventField();
            }
            if (bE === undefined) {
                bE = bG.getTargetParamId();
            }
        }
        if (B[bD] === undefined) {
            B[bD] = {};
        }
        B[bD][bB] = new ServerActiveProperties({
            eventField: eventField,
            targetParam: bE
        });
    }
};
InterfaceManager.member9156 = Y;
var g = function (bx) {
    const bv = B[bx.getParentLayer$0()];
    if (bv !== undefined && bv[bx.getStaticID()] !== undefined) {
        return bv[bx.getStaticID()];
    } else {
        return bx.getServerActiveProperties();
    }
};
InterfaceManager.getServerActiveProperties = g;
var aV = function (bx) {
    for (let bv in B) {
        if (Number(bv) >>> 16 === bx) {
            B[bv] = undefined;
        }
    }
};
const W = function (bA, bv) {
    const hooks = bA.getHooks();
    if (!g(bA).isOpEnabled(bv) && hooks !== undefined && hooks.getOnOp() === null) {
        return -1;
    } else {
        return bA.getOpCursor(bv);
    }
};
InterfaceManager.member9157 = W;
var V = InterfaceManager.member9158;
var calculateTopLevelInterfaceDimensions = function (fireHooks) {
    topLevelInterfaceWidth = client.rt7Core.getCanvasWidth();
    topLevelInterfaceHeight = client.rt7Core.getCanvasHeight();
    calculateInterfaceDimensions(topLevelInterface, topLevelInterfaceWidth, topLevelInterfaceHeight, fireHooks);
};
var calculateInterfaceDimensions = function (itf, width, height, fireHooks) {
    calculateComponentListDimensions(itf.getTopLevelComponents(), width, height, fireHooks);
};
const calculateLayerDimensions = function (layer, fireHooks) {
    let currentWidth = layer.getCurrentWidth();
    const scrollWidth = layer.getScrollWidth();
    if (scrollWidth !== 0) {
        currentWidth = scrollWidth;
    }
    let currentHeight = layer.getCurrentHeight();
    const scrollHeight = layer.getScrollHeight();
    if (scrollHeight !== 0) {
        currentHeight = scrollHeight;
    }
    const staticComponents = layer.getStaticChildrenWithOptionalRenderOrder();
    if (staticComponents !== null) {
        calculateComponentListDimensions(staticComponents, currentWidth, currentHeight, fireHooks);
    }
    const dynamicComponents = layer.getDynamicChildrenWithOptionalRenderOrder();
    if (dynamicComponents !== null) {
        calculateComponentListDimensions(dynamicComponents, currentWidth, currentHeight, fireHooks);
    }
    const bK = at[layer.getParentLayer$0()];
    if (bK !== undefined) {
        const bE = interfaceList.getInterface(bK.getInterfaceID(), false);
        if (bE !== null) {
            calculateInterfaceDimensions(bE, currentWidth, currentHeight, fireHooks);
        }
    }
    if (layer === be) {
        for (let bJ = client.playerList.getFirst(); bJ !== undefined; bJ = client.playerList.getNext()) {
            if (bJ.member7769()) {
                var bA = bJ.member7772();
                calculateInterfaceDimensions(bA, currentWidth, currentHeight, fireHooks);
            }
        }
        for (let bD = client.npcList.getFirst(); bD !== undefined; bD = client.npcList.getNext()) {
            if (bD.member7769()) {
                var bA = bD.member7772();
                calculateInterfaceDimensions(bA, currentWidth, currentHeight, fireHooks);
            }
        }
    }
};
InterfaceManager.calculateLayerDimensions = calculateLayerDimensions;
var calculateComponentListDimensions = function (components, width, height, fireHooks) {
    for (let id = 0; id < components.length; id++) {
        const component = components[id];
        if (component === undefined || component === null) {
            continue;
        }
        updateComponentCurrentSize(component, width, height, fireHooks);
        updateComponentCurrentPosition(component, width, height);
        if (component.member2776() === ComponentType.LAYER) {
            calculateLayerDimensions(component, fireHooks);
        }
    }
};
const updateComponentDimensions = function (component, bB) {
    const parent = getParentLayer(component, bB);
    let width, height;
    if (parent === null || parent === undefined) {
        width = client.rt7Core.getCanvasWidth();
        height = client.rt7Core.getCanvasHeight();
    } else {
        width = parent.getCurrentWidth();
        height = parent.getCurrentHeight();
    }
    updateComponentCurrentSize(component, width, height, false);
    updateComponentCurrentPosition(component, width, height);
};
InterfaceManager.updateComponentDimensions = updateComponentDimensions;
var updateComponentCurrentSize = function (component, width, height, fireHooks) {
    const oldWidth = component.getCurrentWidth();
    const oldHeight = component.getCurrentHeight();
    const modeWidth = component.getModeWidth();
    if (modeWidth === ComponentSizeMode.ABSOLUTE) {
        component.setCurrentWidth(component.getDataWidth());
    } else if (modeWidth === ComponentSizeMode.MINUS) {
        component.setCurrentWidth(width - component.getDataWidth());
    } else if (modeWidth === ComponentSizeMode.PROPORTION) {
        component.setCurrentWidth((width * component.getDataWidth()) >> 14);
    }
    const modeHeight = component.getModeHeight();
    if (modeHeight === ComponentSizeMode.ABSOLUTE) {
        component.setCurrentHeight(component.getDataHeight());
    } else if (modeHeight === ComponentSizeMode.MINUS) {
        component.setCurrentHeight(height - component.getDataHeight());
    } else if (modeHeight === ComponentSizeMode.PROPORTION) {
        component.setCurrentHeight((height * component.getDataHeight()) >> 14);
    }
    if (modeWidth === ComponentSizeMode.ASPECTRATIO) {
        component.setCurrentWidth((component.getCurrentHeight() * component.getAspectWidth()) / component.getAspectHeight());
    }
    if (modeHeight === ComponentSizeMode.ASPECTRATIO) {
        component.setCurrentHeight((component.getCurrentWidth() * component.getAspectRatioheight()) / component.getAspectWidth());
    }
    const hooks = component.getHooks();
    if (
        fireHooks &&
        hooks !== undefined &&
        hooks.getOnResize() !== null &&
        (oldWidth !== component.getCurrentWidth() || oldHeight !== component.getCurrentHeight())
    ) {
        const request = new HookRequest(hooks.getOnResize(), component.getTriggerId(), component);
        aD.member2698(request);
    }
};
var updateComponentCurrentPosition = function (bC, bA, bx) {
    const modeX = bC.getModeX();
    if (modeX === ComponentPositionMode.member9084) {
        bC.setCurrentX(bC.getDataX());
    } else if (modeX === ComponentPositionMode.member9085) {
        bC.setCurrentX((bA - bC.getCurrentWidth()) / 2 + bC.getDataX());
    } else if (modeX === ComponentPositionMode.member9086) {
        bC.setCurrentX(bA - bC.getCurrentWidth() - bC.getDataX());
    } else if (modeX === ComponentPositionMode.member9087) {
        bC.setCurrentX((bA * bC.getDataX()) >> 14);
    } else if (modeX === ComponentPositionMode.member9088) {
        bC.setCurrentX((bA - bC.getCurrentWidth()) / 2 + ((bA * bC.getDataX()) >> 14));
    } else if (modeX === ComponentPositionMode.member9089) {
        bC.setCurrentX(bA - bC.getCurrentWidth() - ((bA * bC.getDataX()) >> 14));
    }
    const modeY = bC.getModeY();
    if (modeY === ComponentPositionMode.member9084) {
        bC.setCurrentY(bC.getDataY());
    } else if (modeY === ComponentPositionMode.member9085) {
        bC.setCurrentY((bx - bC.getCurrentHeight()) / 2 + bC.getDataY());
    } else if (modeY === ComponentPositionMode.member9086) {
        bC.setCurrentY(bx - bC.getCurrentHeight() - bC.getDataY());
    } else if (modeY === ComponentPositionMode.member9087) {
        bC.setCurrentY((bx * bC.getDataY()) >> 14);
    } else if (modeY === ComponentPositionMode.member9088) {
        bC.setCurrentY((bx - bC.getCurrentHeight()) / 2 + ((bx * bC.getDataY()) >> 14));
    } else if (modeY === ComponentPositionMode.member9089) {
        bC.setCurrentY(bx - bC.getCurrentHeight() - ((bx * bC.getDataY()) >> 14));
    }
};
var h = function () {
    while (true) {
        var bv = an.member2699();
        if (bv === undefined) {
            break;
        } else {
            R(bv);
        }
    }
    while (true) {
        var bv = ay.member2699();
        if (bv === undefined) {
            break;
        } else {
            R(bv);
        }
    }
    while (true) {
        var bv = aD.member2699();
        if (bv === undefined) {
            break;
        } else {
            R(bv);
        }
    }
};
var R = function (bA) {
    if (bA.member8711()) {
        return;
    }
    const bC = bA.member8712();
    const bv = bC.getStaticID();
    if (bv >= 0) {
        const staticComponent = interfaceList.getStaticComponent(bC.getCombinedID());
        let bx = null;
        if (staticComponent !== null) {
            bx = staticComponent.member7328();
        }
        if (staticComponent === null || bx === null || bv >= bx.length || bx[bv] !== bC) {
            return;
        }
    }
    client.scriptRunner.member9159(bA);
};
var bq = function (bx, bv) {
    const bA = interfaceList.getInterface(bx, false, ao);
    if (bA === null) {
        throw new Error('1537 ' + bx);
    } else {
        au(bA.member7327(), bv);
        return true;
    }
};
var au = function (bv, bD) {
    for (let bx = 0; bx < bv.length; bx++) {
        const bB = bv[bx];
        if (bB === null || bB === undefined) {
            continue;
        }
        if (bB.member2776() === ComponentType.LAYER) {
            if (bB.getDynamicChildrenWithOptionalRenderOrder() !== null) {
                au(bB.getDynamicChildrenWithOptionalRenderOrder(), bD);
            }
            const bG = at[bB.getParentLayer$0()];
            if (bG !== undefined && bG.member3224()) {
                bq(bG.getInterfaceID(), bD);
            }
        }
        const hooks = bB.getHooks();
        if (bD === 0 && hooks !== undefined && hooks.getOnDialogAbort() !== null) {
            var bE = new HookRequest(hooks.getOnDialogAbort(), bB.getTriggerId(), bB);
            client.scriptRunner.member9159(bE);
        }
        if (bD === 1 && hooks !== undefined && hooks.getOnSubChange() !== null) {
            const bA = bB.getStaticID();
            if (bA >= 0) {
                const staticComponent = interfaceList.getStaticComponent(bB.getParentLayerID());
                if (
                    staticComponent === null ||
                    staticComponent.member7328() === null ||
                    bA >= staticComponent.member7328().length ||
                    staticComponent.member7328()[bA] !== bB
                ) {
                    continue;
                }
            }
            var bE = new HookRequest(hooks.getOnSubChange(), bB.getTriggerId(), bB);
            client.scriptRunner.member9159(bE);
        }
    }
};
const P = InterfaceManager.member7524;
var O = InterfaceManager.member7523;
var updateTopLevelInterface = function () {
    if (topLevelInterface === null) {
        return;
    }
    let position = Mouse.member3529();
    const bv = Mouse.member3530();
    if (bv !== undefined) {
        position = bv.position;
    }
    if (ComponentDrag.member6988() !== null && ComponentDrag.member7012()) {
        ComponentDrag.member6994([0, 0], [client.rt7Core.getCanvasWidth(), client.rt7Core.getCanvasHeight()]);
    }
    ComponentDrag.member6993(null);
    ComponentDrag.member7005(false);
    if (ComponentDrag.member7012()) {
        ComponentDrag.member7007(true);
    } else {
        ComponentDrag.member7007(false);
    }
    updateInterface(
        topLevelInterface,
        topLevelInterface.getTopLevelComponents(),
        0,
        0,
        0,
        0,
        client.rt7Core.getCanvasWidth(),
        client.rt7Core.getCanvasHeight(),
        position
    );
};
const I = function (bF, bv, bD, bE, bC, bB, bA, bx, bK, bJ) {
    const staticChildrenWithOptionalRenderOrder = bv.getStaticChildrenWithOptionalRenderOrder();
    if (staticChildrenWithOptionalRenderOrder !== null) {
        updateInterface(bF, staticChildrenWithOptionalRenderOrder, bD, bE, bC, bB, bA, bx, bK);
    }
    const dynamicChildrenWithOptionalRenderOrder = bv.getDynamicChildrenWithOptionalRenderOrder();
    if (dynamicChildrenWithOptionalRenderOrder !== null) {
        updateInterface(bF, dynamicChildrenWithOptionalRenderOrder, bD, bE, bC, bB, bA, bx, bK);
    }
    const bL = at[bv.getParentLayer$0()];
    if (bL !== undefined && bL.member3224()) {
        const bH = interfaceList.getInterface(bL.getInterfaceID());
        bL.member8685();
        updateInterface(bH, bH.getTopLevelComponents(), bD, bE, bC, bB, bA, bx, bK);
    }
};
const e = function (bv) {
    if (bv.getClientCode() === ComponentClientCode.CLIENTCODE_DEBUG) {
        return bv.isHidden() || !client.debugOverlay.isOpen();
    }
    return bv.isHidden();
};
InterfaceManager.isHidden = e;
var updateInterface = function (b1, bJ, bY, bU, bF, bE, bD, bC, bX) {
    for (let bO = 0; bO < bJ.length; bO++) {
        const b3 = bJ[bO];
        if (b3 === undefined || b3 === null) {
            continue;
        }
        if (e(b3)) {
            continue;
        }
        const bR = b3.member2776();
        const bH = b3.getClientCode();
        const bQ = b3 === ComponentDrag.getLayer() || bR === ComponentType.LAYER || b3.hasHooks() || b3.member6341() || g(b3).hasEvents();
        if (!bQ) {
            continue;
        }
        let bB = bY + b3.getCurrentX();
        let bA = bU + b3.getCurrentY();
        let b0 = bB + b3.getCurrentWidth();
        let bI = bA + b3.getCurrentHeight();
        if (bR === ComponentType.LINE) {
            b0++;
            bI++;
        }
        const bM = bB > bF ? bB : bF;
        const bL = bA > bE ? bA : bE;
        const bT = b0 < bD ? b0 : bD;
        const bS = bI < bC ? bI : bC;
        const bV = !(bM >= bT || bL >= bS);
        if (b3 === ComponentDrag.member6988()) {
            ComponentDrag.member7005(true);
            ComponentDrag.member6998(bB, bA);
        }
        if (!b3.opKeyEnabled() && !bV) {
            continue;
        }
        let bx = false;
        if (bR === ComponentType.SPRITE) {
            bx =
                b3.member6924() &&
                b3.getAlpha() === 255 &&
                b3.member6933() < 0 &&
                b3.getObjId() === -1 &&
                !b3.member6913() &&
                b3.member6911() === 0;
        }
        const bv = bX.x >= bM && bX.y >= bL && bX.x < bT && bX.y < bS;
        let bN = false;
        if (bv) {
            if (b3.isNoClickThrough()) {
                for (let b2 = 0; b2 < aD.getLength(); b2++) {
                    const item = aD.getItem(b2);
                    if (item.member8710()) {
                        item.cancel();
                        item.member8712().getHooks().member6498(false);
                    }
                }
                if (ComponentDrag.member6988() !== null && ComponentDrag.member6999() === 0) {
                    ComponentDrag.member6990(null, null);
                    ComponentDrag.member6991(null);
                }
                if (!client.miniMenu.isOpen()) {
                    client.miniMenu.reset();
                }
                aF = false;
            }
            if (bx) {
            }
            if (!D) {
                if (b3.getMouseOverCursor() >= 0) {
                    a7 = b3.getMouseOverCursor();
                } else if (b3.isNoClickThrough()) {
                    a7 = -1;
                }
            }
            if (!client.miniMenu.isOpen() && !b1.getDisableClientPredictionsRollback()) {
                client.miniMenu.member9162(b3);
            }
            if (Mouse.member3527(Mouse.member3522)) {
                bN = true;
            }
        }
        let bP = false;
        const bG = Mouse.member3530();
        if (bG !== undefined) {
            if (bG.button === Mouse.member3522 && bG.position.x >= bM && bG.position.y >= bL && bG.position.x < bT && bG.position.y < bS) {
                if (bx) {
                    bP = true;
                } else {
                    bP = true;
                }
            }
        }
        if (b3.opKeyEnabled() && !client.console.isOpen()) {
            aN(b3);
        }
        if (bP) {
            v(b3, bG.position.x - bB, bG.position.y - bA, b1);
        }
        if (bv && ComponentDrag.member6988() !== null && ComponentDrag.member6988() !== b3) {
            if (b3.isNoClickThrough()) {
                ComponentDrag.member6993(null);
            }
            if (g(b3).isDragTarget()) {
                ComponentDrag.member6993(b3);
            }
        }
        if (b3 === ComponentDrag.getLayer()) {
            ComponentDrag.member7007(true);
            ComponentDrag.member6994([bB, bA], [b0, bI]);
        }
        b3.updateContent(InterfaceManager, client, bB, bA, bv, bX, bP, bN, bY, bU, bF, bE, bD, bC);
        if (b3.hasHooks()) {
            n(b3, bB, bA, bP, bN, bv, bG);
        }
        if (bR === ComponentType.LAYER) {
            const bZ = bB - b3.getScrollX();
            const bW = bA - b3.getScrollY();
            I(b1, b3, bZ, bW, bM, bL, bT, bS, bX, bv);
        }
    }
};
InterfaceManager.updateInterface = updateInterface;
var aN = function (bI) {
    const serverKeyProperties = bI.getServerKeyProperties();
    const opKey = serverKeyProperties.getOpKey();
    if (opKey === null) {
        return;
    }
    let opKeyRepeatCycle = serverKeyProperties.getOpKeyRepeatCycle();
    let opKeyDelay = serverKeyProperties.getOpKeyDelay();
    if (L > 0 || Keyboard.member3112() > 0) {
        const gameCycle = client.gameStateManager.getGameCycle();
        const opKeyChar = serverKeyProperties.getOpKeyChar();
        const opKeyModifiers = serverKeyProperties.getOpKeyModifiers();
        const opKeyRate = serverKeyProperties.getOpKeyRate();
        for (var bF = 0; bF < opKey.length; bF++) {
            let bB = false;
            let bN = false;
            if (opKeyChar[bF] > 0) {
                for (let bE = 0; bE < L; bE++) {
                    if (opKeyChar[bF] == ax[bE].keyChar) {
                        bB = true;
                        if (opKeyRepeatCycle === null || opKeyRepeatCycle[bF] <= gameCycle) {
                            bN = true;
                        }
                        break;
                    }
                }
            }
            if (!bB && opKey[bF] !== undefined) {
                member4476: for (let bL = 0; bL < opKey[bF].length; bL++) {
                    if (Keyboard.member3103(opKey[bF][bL])) {
                        bB = true;
                        if (opKeyRepeatCycle === null || opKeyRepeatCycle[bF] <= gameCycle) {
                            const bJ = opKeyModifiers[bF][bL];
                            if (bJ != 0) {
                                if ((bJ & a) !== 0 && (Keyboard.member3104() || Keyboard.member3105() || Keyboard.isLeftControlDown())) {
                                    continue member4476;
                                }
                                if ((bJ & a0) !== 0 && !Keyboard.member3105()) {
                                    continue member4476;
                                }
                                if ((bJ & aW) !== 0 && !Keyboard.isLeftControlDown()) {
                                    continue member4476;
                                }
                                if ((bJ & ae) !== 0 && !Keyboard.member3104()) {
                                    continue member4476;
                                }
                            }
                            bN = true;
                        }
                        break member4476;
                    }
                }
            }
            if (bN) {
                if (bF < 10) {
                    x(bI, bI.getParentLayer$0(), bI.getStaticID(), bF + 1, '');
                } else if (bF === 10) {
                    O();
                    P(bI, bI.getOpBase());
                }
                const bA = opKeyRate[bF];
                if (opKeyRepeatCycle === null) {
                    opKeyRepeatCycle = new Int32Array(opKey.length);
                }
                if (opKeyDelay === null) {
                    opKeyDelay = new Int32Array(opKey.length);
                }
                if (bA != 0) {
                    if (opKeyRepeatCycle[bF] === 0) {
                        opKeyRepeatCycle[bF] = gameCycle + bA + opKeyDelay[bF];
                    } else {
                        opKeyRepeatCycle[bF] = gameCycle + bA;
                    }
                } else {
                    opKeyRepeatCycle[bF] = 2147483647;
                }
            }
            if (!bB) {
                if (opKeyRepeatCycle !== null) {
                    opKeyRepeatCycle[bF] = 0;
                }
            }
        }
        serverKeyProperties.setOpKeyRepeatCycle(opKeyRepeatCycle);
    } else if (opKeyRepeatCycle !== null) {
        for (var bF = 0; bF < opKey.length; bF++) {
            opKeyRepeatCycle[bF] = 0;
        }
        serverKeyProperties.setOpKeyRepeatCycle(opKeyRepeatCycle);
    }
};
var n = function (bC, b0, bZ, b1, bR, bQ, b7) {
    const hooks = bC.getHooks();
    if (bQ && a6 !== 0 && hooks.getOnScrollWheel() !== null) {
        var bL = new HookRequest(hooks.getOnScrollWheel(), bC.getTriggerId(), bC, undefined, 0, a6, true);
        aD.member2698(bL);
    }
    if (ComponentDrag.member6988() !== null) {
        b1 = false;
        bR = false;
    } else if (client.miniMenu.isOpen()) {
        b1 = false;
        bR = false;
        bQ = false;
    }
    if (hooks.member6402()) {
        if (!hooks.member6499() && b1) {
            hooks.member6500(true);
            if (hooks.getOnClick() !== null) {
                var bL = new HookRequest(
                    hooks.getOnClick(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    b7.position.x - b0,
                    b7.position.y - bZ,
                    true
                );
                aD.member2698(bL);
            }
        }
        if (hooks.member6499() && bR) {
            if (hooks.getOnClickRepeat() !== null) {
                var bL = new HookRequest(
                    hooks.getOnClickRepeat(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.member2698(bL);
            }
        }
        if (hooks.member6499() && !bR) {
            hooks.member6500(false);
            if (hooks.getOnRelease() !== null) {
                var bL = new HookRequest(
                    hooks.getOnRelease(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                ay.member2698(bL);
            }
        }
        if (bR) {
            if (hooks.getOnHold() !== null) {
                var bL = new HookRequest(
                    hooks.getOnHold(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.member2698(bL);
            }
        }
        if (!hooks.member6497() && bQ) {
            hooks.member6498(true);
            if (hooks.getOnMouseOver() !== null) {
                var bL = new HookRequest(
                    hooks.getOnMouseOver(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.member2698(bL);
            }
        }
        if (hooks.member6497() && bQ) {
            if (hooks.getOnMouseRepeat() !== null) {
                var bL = new HookRequest(
                    hooks.getOnMouseRepeat(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.member2698(bL);
            }
        }
        if (hooks.member6497() && !bQ) {
            hooks.member6498(false);
            if (hooks.getOnMouseLeave() !== null) {
                var bL = new HookRequest(
                    hooks.getOnMouseLeave(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                ay.member2698(bL);
            }
        }
    }
    if (hooks.getOnTimer() !== null) {
        var bL = new HookRequest(hooks.getOnTimer(), bC.getTriggerId(), bC);
        an.member2698(bL);
    }
    const b3 = hooks.member6501();
    if (hooks.member6403()) {
        const bV = a8.member6509();
        if (hooks.getOnVarcTransmit() !== null && bV > hooks.member6509()) {
            const onVarcTransmitList = hooks.getOnVarcTransmitList();
            if (onVarcTransmitList === null || bV - hooks.member6509() > a8.member9019()) {
                var bL = new HookRequest(hooks.getOnVarcTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            } else {
                member4476: for (var bx = hooks.member6509(); bx < bV; bx++) {
                    var bO = a8.member9024(bx);
                    for (var bN = 0; bN < onVarcTransmitList.length; bN++) {
                        if (onVarcTransmitList[bN] === bO) {
                            var bL = new HookRequest(hooks.getOnVarcTransmit(), bC.getTriggerId(), bC);
                            aD.member2698(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6510(bV);
        }
        const bU = a8.member6511();
        if (hooks.getOnVarcStrTransmit() !== null && bU > hooks.member6511()) {
            const varcStrTransmitList = hooks.getVarcStrTransmitList();
            if (varcStrTransmitList === null || bU - hooks.member6511() > a8.member9019()) {
                var bL = new HookRequest(hooks.getOnVarcStrTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            } else {
                member4476: for (var bx = hooks.member6511(); bx < bU; bx++) {
                    var bO = a8.member9026(bx);
                    for (var bN = 0; bN < varcStrTransmitList.length; bN++) {
                        if (varcStrTransmitList[bN] === bO) {
                            var bL = new HookRequest(hooks.getOnVarcStrTransmit(), bC.getTriggerId(), bC);
                            aD.member2698(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6512(bU);
        }
        const bP = a8.member6513();
        if (hooks.getOnVarClanTransmit() !== null && bP > hooks.member6513()) {
            const onVarClanTransmitList = hooks.getOnVarClanTransmitList();
            if (onVarClanTransmitList === null || bP - hooks.member6513() > a8.member9019()) {
                var bL = new HookRequest(hooks.getOnVarClanTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            } else {
                member4476: for (var bx = hooks.member6513(); bx < bP; bx++) {
                    var bO = a8.member9028(bx);
                    for (var bN = 0; bN < onVarClanTransmitList.length; bN++) {
                        if (onVarClanTransmitList[bN] === bO) {
                            var bL = new HookRequest(hooks.getOnVarClanTransmit(), bC.getTriggerId(), bC);
                            aD.member2698(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6514(bP);
        }
        const bY = a8.member6503();
        if (hooks.getOnVarTransmit() !== null && bY > hooks.member6503()) {
            const onVarTransmitList = hooks.getOnVarTransmitList();
            if (onVarTransmitList === null || bY - hooks.member6503() > a8.member9019()) {
                var bL = new HookRequest(hooks.getOnVarTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            } else {
                member4476: for (var bx = hooks.member6503(); bx < bY; bx++) {
                    var bO = a8.member9021(bx);
                    for (var bN = 0; bN < onVarTransmitList.length; bN++) {
                        if (onVarTransmitList[bN] === bO) {
                            var bL = new HookRequest(hooks.getOnVarTransmit(), bC.getTriggerId(), bC);
                            aD.member2698(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6504(bY);
        }
        if (hooks.getOnInvTransmit() !== null) {
            const bX = a8.member6505();
            var b4 = hooks.member6505();
            if (bX > b4) {
                if (hooks.getOnInvTransmitList() === null || bX - b4 > a8.member9019()) {
                    var bL = new HookRequest(hooks.getOnInvTransmit(), bC.getTriggerId(), bC);
                    aD.member2698(bL);
                } else {
                    const onInvTransmitList = hooks.getOnInvTransmitList();
                    member4476: for (var bx = b4; bx < bX; bx++) {
                        const bT = a8.member9030(bx);
                        for (var bN = 0; bN < onInvTransmitList.length; bN++) {
                            if (onInvTransmitList[bN] === bT) {
                                var bL = new HookRequest(hooks.getOnInvTransmit(), bC.getTriggerId(), bC);
                                aD.member2698(bL);
                                break member4476;
                            }
                        }
                    }
                }
                hooks.member6506(bX);
            }
        }
        if (hooks.getOnStatTransmit() !== null) {
            const bW = a8.member6507();
            var b4 = hooks.member6507();
            if (bW > b4) {
                if (hooks.getOnStatTransmitList() === null || bW - b4 > a8.member9019()) {
                    var bL = new HookRequest(hooks.getOnStatTransmit(), bC.getTriggerId(), bC);
                    aD.member2698(bL);
                } else {
                    const onStatTransmitList = hooks.getOnStatTransmitList();
                    member4476: for (var bx = b4; bx < bW; bx++) {
                        const b6 = a8.member9032(bx);
                        for (var bN = 0; bN < onStatTransmitList.length; bN++) {
                            if (onStatTransmitList[bN] === b6) {
                                var bL = new HookRequest(hooks.getOnStatTransmit(), bC.getTriggerId(), bC);
                                aD.member2698(bL);
                                break member4476;
                            }
                        }
                    }
                }
                hooks.member6508(bW);
            }
        }
        if (hooks.getOnChatTransmit() !== null) {
            if (a8.member9033() >= b3) {
                var bL = new HookRequest(hooks.getOnChatTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnFriendTransmit() !== null) {
            if (a8.member9034() >= b3) {
                var bL = new HookRequest(hooks.getOnFriendTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnClanTransmit() !== null) {
            if (a8.member9038() >= b3) {
                var bL = new HookRequest(hooks.getOnClanTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnClanSettingsTransmit() !== null) {
            if (a8.member9040() >= b3) {
                var bL = new HookRequest(hooks.getOnClanSettingsTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnClanChannelTransmit() !== null) {
            if (a8.member9042() >= b3) {
                var bL = new HookRequest(hooks.getOnClanChannelTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnStockTransmit() !== null) {
            if (a8.member9044() >= b3) {
                var bL = new HookRequest(hooks.getOnStockTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnMiscTransmit() !== null) {
            if (a8.member9036() >= b3) {
                var bL = new HookRequest(hooks.getOnMiscTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnPlayerGroupTransmit() !== null) {
            if (a8.member9045() >= b3) {
                var bL = new HookRequest(hooks.getOnPlayerGroupTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnPlayerGroupVarpTransmit() !== null) {
            if (a8.member9046() >= b3) {
                var bL = new HookRequest(hooks.getOnPlayerGroupVarpTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
        if (hooks.getOnCameraUpdateTransmit() !== null) {
            if (a8.member9048() >= b3) {
                var bL = new HookRequest(hooks.getOnCameraUpdateTransmit(), bC.getTriggerId(), bC);
                aD.member2698(bL);
            }
        }
    }
    if (hooks.getOnCamFinished() !== null) {
        if (a8.member9049() >= b3) {
            var bL = new HookRequest(hooks.getOnCamFinished(), bC.getTriggerId(), bC);
            aD.member2698(bL);
        }
    }
    hooks.member6502(a8.member9018());
    if (hooks.getOnKey() !== null) {
        for (let bG = 0; bG < L; bG++) {
            var bL = new HookRequest(
                hooks.getOnKey(),
                bC.getTriggerId(),
                bC,
                undefined,
                undefined,
                undefined,
                undefined,
                ax[bG].keyCode,
                ax[bG].keyChar
            );
            aD.member2698(bL);
        }
    }
    if (hooks.getOnGamepadButton() !== null && bh > 0) {
        for (let bF = 0; bF < bh; bF++) {
            const bH = aJ[bF];
            var bL = new HookRequest(
                hooks.getOnGamepadButton(),
                bC.getTriggerId(),
                bC,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                bH.value,
                bH.member3514
            );
            aD.member2698(bL);
        }
    }
    if (hooks.getOnGamepadButtonHeld() !== null) {
        const bA = GamepadInput.member3513();
        if (GamepadInput.member3512() !== 0) {
            for (const bF in bA) {
                if (bA[bF] === 1) {
                    var bL = new HookRequest(
                        hooks.getOnGamepadButtonHeld(),
                        bC.getTriggerId(),
                        bC,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        1,
                        Number(bF)
                    );
                    aD.member2698(bL);
                }
            }
        }
    }
    if (!client.mainLogicManager.member8948()) {
        if (hooks.getOnGamepadTrigger() !== null) {
            const b2 = GamepadInput.member3511();
            for (let bD in b2) {
                if (b2[bD] > 0) {
                    var bL = new HookRequest(
                        hooks.getOnGamepadTrigger(),
                        bC.getTriggerId(),
                        bC,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        b2[bD],
                        Number(bD)
                    );
                    aD.member2698(bL);
                }
            }
        }
        if (hooks.getOnGamepadAxis() !== null) {
            const bv = GamepadInput.member3510();
            for (let bJ in bv) {
                if (Math.abs(bv[bJ]) > GamepadInput.member3472) {
                    var bL = new HookRequest(
                        hooks.getOnGamepadAxis(),
                        bC.getTriggerId(),
                        bC,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        undefined,
                        bv[bJ],
                        Number(bJ)
                    );
                    aD.member2698(bL);
                }
            }
        }
    }
};
const J = function (bx, baseX, baseY, left, top, right, bottom) {
    const itf = interfaceList.getInterface(bx.getInterfaceID());
    drawComponentList(itf.getTopLevelComponents(), baseX, baseY, left, top, right, bottom);
};
InterfaceManager.member9163 = J;
const drawSubInterface = function (parentID, baseX, baseY, left, top, right, bottom) {
    const bv = at[parentID];
    if (bv === undefined || !bv.member3224()) {
        return;
    }
    J(bv, baseX, baseY, left, top, right, bottom);
};
InterfaceManager.drawSubInterface = drawSubInterface;
var drawComponentList = function (components, baseX, baseY, left, top, right, bottom) {
    client.rt7Core.pushClipping();
    client.rt7Core.setSubClipping(left, top, right, bottom);
    if (client.rt7Core.clipRectWidth <= 0 || client.rt7Core.clipRectHeight <= 0) {
        client.rt7Core.popClipping();
        return;
    }
    const bB = ComponentDrag.member6988();
    for (let i = 0; i < components.length; i++) {
        const component = components[i];
        if (component === undefined || component === null) {
            continue;
        }
        if (e(component)) {
            continue;
        }
        let x = baseX + component.getCurrentX();
        let y = baseY + component.getCurrentY();
        if (bB === component) {
            const dragRenderBehaviour = component.getDragRenderBehaviour();
            if (
                dragRenderBehaviour === DragRenderBehaviour.member6541 ||
                dragRenderBehaviour === DragRenderBehaviour.member6543 ||
                (g(bB).isCrmTarget() && dragRenderBehaviour !== DragRenderBehaviour.member6544)
            ) {
                if (!ComponentDrag.member7008()) {
                    ComponentDrag.member7009(true);
                    ComponentDrag.member7011(baseX, baseY);
                    continue;
                }
            }
            if (ComponentDrag.member7002() && ComponentDrag.member7006() && dragRenderBehaviour !== DragRenderBehaviour.member6544) {
                const bD = aE();
                x = bD[0];
                y = bD[1];
            }
        }
        if (component.isClipped(client, x, y)) {
            component.drawComponent(InterfaceManager, client, x, y);
        }
    }
    client.rt7Core.popClipping();
};
InterfaceManager.drawComponentList = drawComponentList;
var M;
var K;
var bo;
const A = function (bA, bx, bv) {
    client.rt7Core.member3611.member1630();
    client.rt7Core.pushViewportClipping();
    K = bA;
    bo = bx;
    if (M === undefined || M.getWidth() < K || M.getHeight() < bo) {
        if (M !== undefined) {
            M.decRefCount();
        }
        M = client.rt7Core.createTexture(
            Math.max(M === undefined ? 0 : M.getWidth(), K),
            Math.max(M === undefined ? 0 : M.getHeight(), bo),
            true,
            false,
            false
        );
        M.incRefCount();
    }
    client.rt7Core.bindOnscreenFramebuffer(M);
    EffectManager.member1267(bv);
    client.rt7Core.setViewport(0, 0, K, bo);
    client.rt7Core.setClipping(0, 0, K, bo);
    client.rt7Core.gl.clear(client.rt7Core.gl.DEPTH_BUFFER_BIT | client.rt7Core.gl.COLOR_BUFFER_BIT);
};
InterfaceManager.member9092 = A;
const c = {
    texture: undefined,
    width: undefined,
    height: undefined,
    member495: undefined,
    member496: undefined
};
const z = function () {
    client.rt7Core.bindOnscreenFramebuffer(null);
    client.rt7Core.popViewportClipping();
    EffectManager.member1267(EffectManager.member1265());
    c.texture = M.getColorTexture();
    c.width = K;
    c.height = bo;
    c.member495 = K / M.getWidth();
    c.member496 = bo / M.getHeight();
    return c;
};
InterfaceManager.member9093 = z;
var x = InterfaceManager.member7521;
var ifButtonXSend = function (connection, bC, bD, bv, bB) {
    const bx = connection.createGameMessage(bC);
    bx.packet.p4_alt2(bD);
    bx.packet.p2_alt1(bv);
    bx.packet.p2(bB);
    connection.sendClientMessage(bx);
};
var ifPlayerSend = function (connection, bv, bE, bx, bD, bB) {
    const bA = connection.createGameMessage(ClientProt.IF_PLAYER);
    bA.packet.p1(1 + 4 + 2 + bD.length + 1 + 1);
    bA.packet.p2(bx);
    bA.packet.p1_alt2(bB);
    bA.packet.p4(bE);
    bA.packet.pjstr(bD);
    bA.packet.p1(bv);
    connection.sendClientMessage(bA);
};
var aY = function () {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CLICKWORLDMAP);
    const bx = aC.pack();
    message.packet.p4_alt1(bx);
    connection.sendClientMessage(message);
};
var v = InterfaceManager.member7518;
var aA = function () {
    const bM = ComponentDrag.member6988();
    ComponentDrag.member7001();
    if (!ComponentDrag.member7004() || !ComponentDrag.member7006()) {
        if (ComponentDrag.member6999() > 1) {
            ComponentDrag.member6990(null, null);
            ComponentDrag.member6991(null);
        }
        return;
    }
    const bN = aE();
    let bJ;
    let bH;
    if (ComponentDrag.member7012()) {
        bJ = bN[0];
        bH = bN[1];
    } else {
        const minPoint = ComponentDrag.getBounds().getMinPoint();
        bJ = bN[0] - minPoint[0] + ComponentDrag.getLayer().getScrollX();
        bH = bN[1] - minPoint[1] + ComponentDrag.getLayer().getScrollY();
    }
    if (!Mouse.member3528()) {
        if (ComponentDrag.member7002()) {
            O();
            var bG = bM.getHooks();
            var bB = null;
            if (bG !== undefined) {
                bB = bG.getOnDragComplete();
            }
            if (bB !== null) {
                var bK: any;
                let bI = ComponentDrag.member6992();
                const bC = bl();
                let staticComponent = bI;
                let bL = false;
                while (
                    staticComponent !== undefined &&
                    staticComponent !== null &&
                    bC != null &&
                    staticComponent.getCombinedID() !== -1 &&
                    bC !== ComponentDrag.member7013()
                ) {
                    if (staticComponent.getParentLayer$0() === bC.getParentLayer$0()) {
                        bL = true;
                        break;
                    }
                    staticComponent = interfaceList.getStaticComponent(staticComponent.getCombinedID(), staticComponent.getLayerID());
                }
                if (staticComponent !== undefined && bC !== undefined && bC !== ComponentDrag.member7013() && !bL) {
                    bI = undefined;
                }
                bK = new HookRequest(bB, bM.getTriggerId(), bM, bI, bJ, bH, true);
                client.scriptRunner.member9159(bK);
            }
            if (ComponentDrag.member6992() !== null && bl() !== null) {
                t();
            }
        } else {
            const bF = ComponentDrag.member6995();
            var bA = ComponentDrag.member6997();
            client.miniMenu.member9111({
                x: bF[0] + bA[0],
                y: bF[1] + bA[1]
            });
        }
        ComponentDrag.member6990(null, null);
        ComponentDrag.member6991(null);
    } else {
        if (ComponentDrag.member6999() > bM.getDragDeadTime()) {
            var bA = ComponentDrag.member6997();
            const bx = bN[0] - bA[0];
            const bv = bN[1] - bA[1];
            const dragDeadZone = bM.getDragDeadZone();
            if (bx > dragDeadZone || bx < -dragDeadZone || bv > dragDeadZone || bv < -dragDeadZone) {
                ComponentDrag.member7003(true);
            }
        }
        var bG = bM.getHooks();
        var bB = null;
        if (bG !== undefined) {
            bB = bG.getOnDrag();
        }
        if (bB !== null && ComponentDrag.member7002()) {
            var bK: any = new HookRequest(bB, bM.getTriggerId(), bM, undefined, bJ, bH, true);
            client.scriptRunner.member9159(bK);
        }
    }
};
var aE = function () {
    const bA = ComponentDrag.member6988();
    const bx = Mouse.member3529();
    const bB = ComponentDrag.member6995();
    const bE = [bx.x - bB[0], bx.y - bB[1]];
    const bounds = ComponentDrag.getBounds();
    const minPoint = bounds.getMinPoint();
    const maxPoint = bounds.getMaxPoint();
    if (bE[0] < minPoint[0]) {
        bE[0] = minPoint[0];
    }
    if (bE[0] + bA.getCurrentWidth() > maxPoint[0]) {
        bE[0] = maxPoint[0] - bA.getCurrentWidth();
    }
    if (bE[1] < minPoint[1]) {
        bE[1] = minPoint[1];
    }
    if (bE[1] + bA.getCurrentHeight() > maxPoint[1]) {
        bE[1] = maxPoint[1] - bA.getCurrentHeight();
    }
    return bE;
};
var bl = function () {
    let bB = ComponentDrag.member6988();
    const bx = g(bB);
    if (bx.isCrmTarget()) {
        return ComponentDrag.member7013();
    }
    const bA = bx.serverDraggable();
    if (bA === 0) {
        return null;
    }
    for (let bv = 0; bv < bA; bv++) {
        bB = getParentLayer(bB, ComponentDrag.member6989());
        if (bB === null || bB === undefined) {
            return ComponentDrag.member7013();
        }
    }
    return bB;
};
var t = InterfaceManager.member9167;
