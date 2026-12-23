// 858 bootstrap.bwq (module 603)
import type { HookProperties, ComponentHook } from '../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { Layer } from '../../game/runetek5/config/iftype/components/Layer';
import type { CoordGrid } from '../../game/shared/movement/CoordGrid';
import type { MiniMap } from '../../game/runetek5/scene/minimap/MiniMap';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { EffectState } from '../../graphics/runetek7/effects/EffectState';
import type { Framebuffer } from '../../hal/render/rendertargets/Framebuffer';
import type { InterfaceDefinition } from '../../game/runetek5/config/iftype/InterfaceDefinition';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { Component } from '../../game/runetek5/config/iftype/Component';
import type { Client } from '../../../Client';
import { CanvasCursor, createCursorSprite, type CursorSprite } from '../../../host/CanvasCursor';
import type { TransmissionManager } from '../network/TransmissionManager';
import type { SubInterface } from './SubInterface';
import { ComponentPool } from './ComponentPool';
import { fitLoginBackground, isWideLoginFooter } from './LoginBackground';
import { GamepadInput, type GamepadButtonEvent } from '../../game/shared/framework/input/GamepadInput';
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
import { configureSceneComponent } from './components/ClientComponentScene';
import { configureDebugOverlay } from './components/ClientDebugOverlay_Layer';
import { configureMouseOverText } from './components/ClientComponentMouseOverText';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { Keyboard, type KeyDown, type KeyPress } from '../../game/shared/framework/input/Keyboard';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ServerActiveProperties } from '../../game/runetek5/config/iftype/componentproperties/ServerActiveProperties';
import { ComponentSizeMode } from '../../game/runetek5/config/iftype/ComponentSizeMode';
import { HookRequest } from '../../game/runetek5/script/HookRequest';
import { ComponentPositionMode } from '../../game/runetek5/config/iftype/ComponentPositionMode';
import { DragRenderBehaviour } from '../../game/runetek5/config/iftype/DragRenderBehaviour';

export class InterfaceManager {
    static init(gameClient: typeof Client) {
        client = gameClient;
        canvasCursor?.destroy();
        canvasCursor = new CanvasCursor(client.getCanvas());

        transmissionManager = client.transmissionManager;
        interfaceList = new InterfaceList(client.js5ResourceProvider, client.configProvider);
        InterfaceManager.member9152();
        ak.init(constructGameComponent, X);
    }

    static shutdown(): void {
        canvasCursor?.destroy();
        canvasCursor = undefined;
        cursorSprites.clear();
        currentCursorId = -1;
    }

    static changeMainState(bB: number, bA: number) {
        if (bA === ClientState.LOGINSCREEN) {
            a1();
            const loginInterface = client.gameStateManager.getGraphicsDefaults().loginInterface;
            InterfaceManager.openTopLevelInterface(loginInterface);
        } else if (bA === ClientState.LOBBY) {
            a1();
            const lobbyInterface = client.gameStateManager.getGraphicsDefaults().lobbyInterface;
            InterfaceManager.openTopLevelInterface(lobbyInterface);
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
                    LocalisedText._ATTEMPT_TO_REESTABLISH[client.clientParameters.LANG.value.id]
            );
        } else if (bA === ClientState.SWITCHWORLD) {
            MessageBox.member3606(MessageBox.member3601, LocalisedText.PLEASEWAIT[client.clientParameters.LANG.value.id]);
        }
        if (bB === ClientState.LOADING || bB === ClientState.member7085 || bB === ClientState.SWITCHWORLD) {
            MessageBox.member3607(MessageBox.member3601);
        }
        aH = undefined;
        InterfaceManager.member7523();
    }

    static mainLogic() {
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
        pollInputEvents();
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
    }

    static mainDraw(bx: number) {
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
        client.rt7Core.guiManager.member1630();
        let bC = client.miniMenu.member9148();
        if (bC === -1) {
            bC = a7;
        }
        if (bC === -1) {
            bC = aZ;
        }
        updateCursor(bC);
        client.console.mainDraw();
    }

    static openTopLevelInterface(bv: number) {
        s = bv;
        topLevelInterface = null;
    }

    static member9150() {
        InterfaceManager.resetInterfaceAnimations(s);
        topLevelInterface = null;
    }

    static requestInterfaceScript(bv: number) {
        client.clientScriptHelpers.requestScript(bv);
    }

    static member9152() {
        if (aX === undefined) {
            aX = interfaceList.constructGameComponent.bind(interfaceList);
            interfaceList.constructGameComponent = constructGameComponent;
        }
        if (a5 === undefined) {
            a5 = interfaceList.member8680.bind(interfaceList);
            interfaceList.member8680 = X;
        }
    }

    static openSubInterface(bv: SubInterface, bB: boolean) {
        const bA = at[bv.getCombinedID()];
        if (bA !== undefined) {
            if (bv.getInterfaceID() !== bA.getInterfaceID() || bA.getActive()) {
                InterfaceManager.closeSubInterface(bA, bv.getInterfaceID() !== bA.getInterfaceID(), bB);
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
    }

    static closeSubInterface(bv: SubInterface, bx: boolean, bD: boolean) {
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
        for (const bB in at) {
            const bA = at[bB];
            if (bA !== undefined && bA.getKind() === 3) {
                const bC = bA.getCombinedID();
                if (bC >>> 16 === interfaceID) {
                    InterfaceManager.closeSubInterface(bA, true, bD);
                }
            }
        }
    }

    static closeModalInterfaces() {
        const connection = client.connectionManager.getConnection();
        if (connection === undefined) {
            return;
        }
        const message = connection.createGameMessage(ClientProt.CLOSE_MODAL);
        connection.sendClientMessage(message);
        for (const bA in at) {
            const bv = at[bA];
            if (bv !== undefined && bv.getKind() === 0) {
                InterfaceManager.closeSubInterface(bv, true, true);
            }
        }
        pauseButtonComponent = null;
    }

    static getParentLayer$1(bB: Component, bA: InterfaceDefinition) {
        if (bB.getLayerID() !== -1) {
            return bA.getStaticComponent(bB.getLayerID());
        }
        if (!bA.getDisableClientPredictionsRollback()) {
            for (const bx in at) {
                const bv = at[bx];
                if (bv !== undefined && bv.getInterfaceID() === bB.getInterfaceID()) {
                    return interfaceList.getStaticComponent(bv.getCombinedID());
                }
            }
        }
        return undefined;
    }

    static member9156(bD: number, bC: number, bx: number, bA: number | undefined, bv?: number) {
        let bG: ServerActiveProperties;

        for (let bB = bC; bB <= bx; bB++) {
            let eventField = bA;
            let bE = bv;
            const bH = B[bD];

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
            B[bD][bB] = new ServerActiveProperties(eventField, bE);
        }
    }

    static getServerActiveProperties(bx: Component) {
        const bv = B[bx.getParentLayer$0()];
        if (bv !== undefined && bv[bx.getStaticID()] !== undefined) {
            return bv[bx.getStaticID()];
        } else {
            return bx.getServerActiveProperties();
        }
    }

    static member9157(bA: Component, bv: number) {
        const hooks = bA.getHooks();
        if (!InterfaceManager.getServerActiveProperties(bA).isOpEnabled(bv) && hooks !== undefined && hooks.getOnOp() === null) {
            return -1;
        } else {
            return bA.getOpCursor(bv);
        }
    }

    static calculateLayerDimensions(layer: Layer, fireHooks: boolean) {
        let bA: InterfaceDefinition | null;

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
                    bA = bJ.getOverheadInterface();
                    calculateInterfaceDimensions(bA, currentWidth, currentHeight, fireHooks);
                }
            }
            for (let bD = client.npcList.getFirst(); bD !== undefined; bD = client.npcList.getNext()) {
                if (bD.member7769()) {
                    bA = bD.getOverheadInterface();
                    calculateInterfaceDimensions(bA, currentWidth, currentHeight, fireHooks);
                }
            }
        }
    }

    static updateComponentDimensions(component: Component, bB: InterfaceDefinition) {
        const parent = InterfaceManager.getParentLayer$1(component, bB);
        let width: number, height: number;
        if (parent === null || parent === undefined) {
            width = client.rt7Core.getCanvasWidth();
            height = client.rt7Core.getCanvasHeight();
        } else {
            width = parent.getCurrentWidth();
            height = parent.getCurrentHeight();
        }
        updateComponentCurrentSize(component, width, height, false);
        updateComponentCurrentPosition(component, width, height);
    }

    static isHidden(bv: Component) {
        if (bv.getClientCode() === ComponentClientCode.CLIENTCODE_DEBUG) {
            return bv.isHidden() || !client.debugOverlay.isOpen();
        }
        return bv.isHidden();
    }

    static readonly updateInterface = updateInterface;

    static member9163(bx: SubInterface, baseX: number, baseY: number, left: number, top: number, right: number, bottom: number) {
        const itf = interfaceList.getInterface(bx.getInterfaceID());
        drawComponentList(itf.getTopLevelComponents(), baseX, baseY, left, top, right, bottom);
    }

    static drawSubInterface(parentID: number, baseX: number, baseY: number, left: number, top: number, right: number, bottom: number) {
        const bv = at[parentID];
        if (bv === undefined || !bv.getActive()) {
            return;
        }
        InterfaceManager.member9163(bv, baseX, baseY, left, top, right, bottom);
    }

    static readonly drawComponentList = drawComponentList;

    static member9092(bA: number, bx: number, bv: EffectState) {
        client.rt7Core.guiManager.member1630();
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
    }

    static member9093() {
        client.rt7Core.bindOnscreenFramebuffer(null);
        client.rt7Core.popViewportClipping();
        EffectManager.member1267(EffectManager.member1265());
        c.texture = M.getColorTexture();
        c.width = K;
        c.height = bo;
        c.member495 = K / M.getWidth();
        c.member496 = bo / M.getHeight();
        return c;
    }

    static getInterfaceDrawCycle() {
        return drawCycle;
    }

    static getInterfaceList() {
        return interfaceList;
    }

    static member7315() {
        return ak;
    }

    static getMouseWheelRotation(): number {
        return mouseWheelRotation;
    }

    static getKeyDownEvents(): KeyDown[] {
        return keyDownEvents;
    }

    static getKeyDownCount(): number {
        return keyDownCount;
    }

    static getKeyPressEvents(): KeyPress[] {
        return keyPressEvents;
    }

    static getKeyPressCount(): number {
        return keyPressCount;
    }

    static clearKeyEvents(): void {
        keyDownCount = 0;
        keyPressCount = 0;
    }

    static getGamepadEventCount(): number {
        return gamepadEventCount;
    }

    static getGamepadEvents(): GamepadButtonEvent[] {
        return gamepadEvents;
    }

    static member9110(bv: boolean) {
        j = bv;
    }

    static member9108() {
        return j;
    }

    static member9106(bv: boolean) {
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

    static member8725(bv: number) {
        return at[bv];
    }

    static member7346() {
        return pauseButtonComponent;
    }

    static member7347(bv: Component | null) {
        pauseButtonComponent = bv;
    }

    static member9104(bv: CoordGrid | undefined) {
        aC = bv;
    }

    static member9107() {
        return aC;
    }

    static member9105(bv: boolean) {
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

    static member9123(bv: boolean) {
        af = bv;
    }

    static member7537() {
        return be;
    }

    static member9096(bv: Component) {
        be = bv;
    }

    static member9097() {
        return aI;
    }

    static member9094() {
        return av;
    }

    static member7538(bv: boolean) {
        av = bv;
    }

    static member8733(bv: HookRequest) {
        aD.enqueue(bv);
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

    static member9126(bv: string | null) {
        i = bv;
    }

    static member9127() {
        return r;
    }

    static member9128(bv: string | null) {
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

    static member9133(bv: number) {}

    static member9134(bv: number) {}

    static member9135(bv: number) {
        aZ = bv;
    }

    static member9136() {
        return a7;
    }

    static member9137() {
        return G;
    }

    static member9138(bv: number) {
        G = bv;
    }

    static member8727() {
        return currentCursorId;
    }

    static member9142(bv: MiniMap | undefined) {
        aH = bv;
    }

    static member9143() {
        return aH === undefined ? undefined : aH.getMapTexture();
    }

    static member9144() {
        return aH === undefined ? undefined : aH.getOutputTexture();
    }

    static member9145(bv: boolean) {
        o = bv;
    }

    static member9146() {
        return o;
    }

    static resetInterfaceAnimations(bx: number) {
        const bC = interfaceList.getInterface(bx, false);
        if (bC === null) {
            return;
        }
        const bB = bC.getStaticComponents();
        for (let bv = 0; bv < bB.length; bv++) {
            const bA = bB[bv];
            if (bA.isModel()) {
                bA.member7437(client.gameStateManager.getGameCycle());
            }
        }
    }

    static member9155(bv: SubInterface, bx: number) {
        delete at[bv.getCombinedID()];
        at[bx] = bv;
        bv.setCombinedId(bx);
        if (s !== -1) {
            bq(s, 1);
        }
    }

    static member9158(bA: Component) {
        const bv = InterfaceManager.getServerActiveProperties(bA);
        if (bv.getTargetMask() === 0) {
            return null;
        }
        const targetVerb = bA.getTargetVerb();
        if (targetVerb === null || targetVerb.trim().length === 0) {
            return null;
        }
        return targetVerb;
    }

    static member9160(bv: number) {
        if (s !== -1) {
            bq(s, bv);
        }
    }

    static member7524(bC: Component, bv: string) {
        if (bC === null) {
            return;
        }
        const hooks = bC.getHooks();
        if (hooks !== undefined && hooks.getOnTargetEnter() !== null) {
            const hookRequest = new HookRequest(hooks.getOnTargetEnter(), bC.getTriggerId(), bC);
            aD.enqueue(hookRequest);
        }
        const bx = InterfaceManager.getServerActiveProperties(bC);
        D = true;
        ah = bC.getParentLayer$0();
        staticID = bC.getStaticID();
        targetMask = bx.getTargetMask();
        targetParamId = bx.getTargetParamId();
        objId = bC.getObjId();
        targetEnterCursor = bC.getTargetEnterCursor();
        i = InterfaceManager.member9158(bC);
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
        const bA = interfaceList.getComponent(ah, staticID);
        if (bA !== null) {
            const hooks = bA.getHooks();
            if (hooks !== undefined && hooks.getOnTargetLeave() !== null) {
                const hookRequest = new HookRequest(hooks.getOnTargetLeave(), bA.getTriggerId(), bA);
                aD.enqueue(hookRequest);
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

    static member7521(bF: Component, bE: number, bx: number, bv: number, bB: string) {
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
        if (!InterfaceManager.getServerActiveProperties(bF).isOpEnabled(bv - 1)) {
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

    static startComponentDrag(bD: Component, bv: number, bC: number, bB: InterfaceDefinition) {
        if (ComponentDrag.member6988() !== null || client.miniMenu.isOpen()) {
            return;
        }
        if (bD === null) {
            return;
        }
        const bx = InterfaceManager.getServerActiveProperties(bD);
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
let client: typeof Client;

let transmissionManager: typeof TransmissionManager;
let drawCycle: number;
let interfaceList: InterfaceList;
const ak = ComponentPool;
let mouseWheelRotation = 0;
const keyDownEvents = new Array<KeyDown>(10);
let keyDownCount = 0;
const keyPressEvents = new Array<KeyPress>(10);
let keyPressCount = 0;
let gamepadEventCount = 0;
// The 858 public event buffer is separate from the per-frame hook queue.
const gamepadEvents = new Array<GamepadButtonEvent>(GamepadInput.BUTTON_COUNT);
const gamepadHookEvents = new Array<GamepadButtonEvent>(GamepadInput.BUTTON_COUNT);
const aW = 1;
const a0 = 2;
const ae = 4;
const a = 8;
let az = false;
let j = false;
let topLevelInterfaceWidth = -1,
    topLevelInterfaceHeight = -1;
let s = -1;
let topLevelInterface: InterfaceDefinition | null = null;
const at: Record<string, SubInterface | undefined> = {};
const B: Record<number, Record<number, ServerActiveProperties> | undefined> = {};
let pauseButtonComponent: Component | null = null;
let aC: CoordGrid | undefined;
let aF = false;
let k = false;
let af = true;
let be: Component;
const aI = {
    x: 0,
    y: 0,
    w: 0,
    h: 0
};
let av = true;
const aD = new ArrayQueue<HookRequest>(false);
const an = new ArrayQueue<HookRequest>(false);
const ay = new ArrayQueue<HookRequest>(false);
let D = false;
let targetMask = 0;
let targetParamId = -1;
let i: string | null = null;
let r: string | null = null;
let targetEnterCursor = -1;
let ah: number;
let staticID: number;
let objId: number;

let aZ = -1;
let a7 = -1;
let G = -1;
let currentCursorId = -1;
let canvasCursor: CanvasCursor | undefined;
const cursorSprites = new Map<number, CursorSprite | null>();

// Leave pending JS5 requests out of the cache so the next frame retries them.
function loadCursorSprite(id: number): CursorSprite | null | undefined {
    const cursor = client.configProvider.getConfigType(Js5ConfigGroup.CURSORTYPE.groupId, id);
    if (cursor === null) {
        return undefined;
    }
    if (!cursor || cursor.getSpriteId() < 0) {
        return null;
    }
    const data = client.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, cursor.getSpriteId(), 0, Js5FetchPriority.COPY, Priority.HIGH);
    if (data === null) {
        return undefined;
    }
    if (data === undefined) {
        return null;
    }

    try {
        const sprite = RAWDecoder.loadSprite(data);
        // The hotspot is relative to the untrimmed sprite, including transparent padding.
        return createCursorSprite(
            sprite.getRGBA(),
            sprite.getWidth(),
            sprite.getHeight(),
            Math.min(sprite.member598() - 1, cursor.getHotspotX()) - sprite.paddingLeft,
            Math.min(sprite.member599() - 1, cursor.getHotspotY()) - sprite.paddingTop
        );
    } catch {
        // An unsupported sprite encoding must not interrupt the interface draw loop.
        return null;
    }
}

function updateCursor(id: number): void {
    currentCursorId = id;
    if (id < 0 || client.getOptions().customCursors.getValue() !== CustomCursorsOption.ON) {
        canvasCursor?.set(null);
        return;
    }

    let sprite = cursorSprites.get(id);
    if (sprite === undefined) {
        sprite = loadCursorSprite(id);
        if (sprite !== undefined) {
            cursorSprites.set(id, sprite);
        }
    }
    canvasCursor?.set(sprite ?? null);
}
let aH: MiniMap | undefined;
let o = false;

function a1() {
    if (s !== -1) {
        interfaceList.member7768(s, ak);
        s = -1;
        topLevelInterface = null;
    }
    for (const bx in at) {
        const bv = at[bx];
        if (bv !== undefined) {
            InterfaceManager.closeSubInterface(bv, true, false);
        }
    }
    pauseButtonComponent = null;
}

let aX: typeof interfaceList.constructGameComponent | undefined;
let a5: typeof interfaceList.member8680 | undefined;

function constructGameComponent(type: number, clientCode: number) {
    let classType = undefined;
    if (type === ComponentType.LAYER) {
        classType = ClientLayer;
    } else if (type === ComponentType.RECTANGLE) {
        classType = ClientRectangle;
    } else if (type === ComponentType.TEXT) {
        classType = ClientText;
    } else if (type === ComponentType.SPRITE) {
        classType = ClientSprite;
    } else if (type === ComponentType.MODEL) {
        classType = ClientModel;
    } else if (type === ComponentType.LINE) {
        classType = ClientLine;
    }
    if (clientCode === ComponentClientCode.CLIENTCODE_MINIMAP) {
        if (type !== ComponentType.LAYER) {
            throw new Error('1531 ' + type);
        }
        classType = ClientComponentMinimap;
    } else if (clientCode === ComponentClientCode.CLIENTCODE_COMPASS) {
        if (type !== ComponentType.SPRITE) {
            throw new Error('1532 ' + type);
        }
        classType = ClientComponentCompass;
    } else if (clientCode === ComponentClientCode.CLIENTCODE_WORLDMAP_OVERVIEW) {
        if (type !== ComponentType.LAYER) {
            throw new Error('1533 ' + type);
        }
        classType = ClientComponentWorldMapOverview;
    } else if (clientCode === ComponentClientCode.CLIENTCODE_COLOUR_CHOOSER_HUE) {
        if (type !== ComponentType.LAYER) {
            throw new Error('1534 ' + type);
        }
        classType = ClientComponentColourChooserHue;
    } else if (clientCode === ComponentClientCode.CLIENTCODE_COLOUR_CHOOSER_SATURATION) {
        if (type !== ComponentType.LAYER) {
            throw new Error('1535 ' + type);
        }
        classType = ClientComponentColourChooserSaturationValue;
    }
    if (classType !== undefined) {
        return classType;
    }
    return aX(type, clientCode);
}
function X(bA: number, bv: number) {
    let bx = undefined;
    if (bv === ComponentClientCode.CLIENTCODE_WORLDMAP_3DVIEW || bv === ComponentClientCode.CLIENTCODE_3DVIEW) {
        bx = configureSceneComponent;
    } else if (bv === ComponentClientCode.CLIENTCODE_DEBUG) {
        bx = configureDebugOverlay;
    } else if (bv === ComponentClientCode.CLIENTCODE_MOUSE_OVER_TEXT) {
        bx = configureMouseOverText;
    }
    if (bx !== undefined) {
        return bx;
    }
    return a5(bA, bv);
}

function pollInputEvents(): void {
    mouseWheelRotation = Mouse.member3533() / -120;
    keyDownCount = 0;
    while (Keyboard.peekKeyDown() !== null) {
        keyDownEvents[keyDownCount++] = Keyboard.peekKeyDown();
        Keyboard.advanceKeyDown();
    }
    keyPressCount = 0;
    while (Keyboard.peekKeyPress() !== null) {
        keyPressEvents[keyPressCount++] = Keyboard.peekKeyPress();
        Keyboard.advanceKeyPress();
    }
    gamepadEventCount = 0;
    while (GamepadInput.peekButtonEvent() !== undefined) {
        if (!client.mainLogicManager.member8948()) {
            gamepadHookEvents[gamepadEventCount++] = GamepadInput.peekButtonEvent();
        }
        GamepadInput.advanceButtonEvent();
    }
}
function loadTopLevelInterface(fireHooks: boolean) {
    if (s === -1 || ak.member9065() !== 0) {
        if (ak.member9065() !== 0) {
            ak.service();
        }
        return;
    }
    topLevelInterface = interfaceList.getInterface(s, false, InterfaceManager.requestInterfaceScript);
    if (topLevelInterface !== null) {
        calculateTopLevelInterfaceDimensions(fireHooks);
        client.scriptRunner.runInterfaceOnLoad(s);
    }
}
function aS() {
    for (const bA in at) {
        const bv = at[bA];
        if (bv !== undefined && !bv.getActive()) {
            const bC = interfaceList.getInterface(bv.getInterfaceID(), false);
            if (bC === null) {
                return;
            } else {
                const staticComponent = interfaceList.getStaticComponent(bv.getCombinedID());
                if (staticComponent === null) {
                    return;
                }
                bv.setActive(true);
                const bB = bv.getClientOpened();
                InterfaceManager.resetInterfaceAnimations(bv.getInterfaceID());
                pauseButtonComponent = null;
                calculateInterfaceDimensions(bC, staticComponent.getCurrentWidth(), staticComponent.getCurrentHeight(), bB);
                if (!bB) {
                    client.scriptRunner.runInterfaceOnLoad(bv.getInterfaceID());
                }
                if (!bB && topLevelInterface !== null) {
                    bq(s, 1);
                }
            }
        }
    }
}

function aV(bx: number) {
    for (const bv in B) {
        if (Number(bv) >>> 16 === bx) {
            B[bv] = undefined;
        }
    }
}

function calculateTopLevelInterfaceDimensions(fireHooks: boolean) {
    topLevelInterfaceWidth = client.rt7Core.getCanvasWidth();
    topLevelInterfaceHeight = client.rt7Core.getCanvasHeight();
    calculateInterfaceDimensions(topLevelInterface, topLevelInterfaceWidth, topLevelInterfaceHeight, fireHooks);
    if (topLevelInterface.getInterfaceID() === client.gameStateManager.getGraphicsDefaults().loginInterface) {
        fitLoginBackground(topLevelInterface, topLevelInterfaceWidth, topLevelInterfaceHeight);
    }
}

function calculateInterfaceDimensions(itf: InterfaceDefinition, width: number, height: number, fireHooks: boolean) {
    calculateComponentListDimensions(itf.getTopLevelComponents(), width, height, fireHooks);
}

function calculateComponentListDimensions(components: Component[], width: number, height: number, fireHooks: boolean) {
    for (let id = 0; id < components.length; id++) {
        const component = components[id];
        if (component === undefined || component === null) {
            continue;
        }
        updateComponentCurrentSize(component, width, height, fireHooks);
        updateComponentCurrentPosition(component, width, height);
        if (component.isLayer()) {
            InterfaceManager.calculateLayerDimensions(component, fireHooks);
        }
    }
}

function updateComponentCurrentSize(component: Component, width: number, height: number, fireHooks: boolean) {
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
        component.setCurrentHeight((component.getCurrentWidth() * component.getAspectHeight()) / component.getAspectWidth());
    }
    const hooks = component.getHooks();
    if (
        fireHooks &&
        hooks !== undefined &&
        hooks.getOnResize() !== null &&
        (oldWidth !== component.getCurrentWidth() || oldHeight !== component.getCurrentHeight())
    ) {
        const request = new HookRequest(hooks.getOnResize(), component.getTriggerId(), component);
        aD.enqueue(request);
    }
}
function updateComponentCurrentPosition(bC: Component, bA: number, bx: number) {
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
}
function h() {
    let bv: HookRequest | undefined;

    while (true) {
        bv = an.dequeue();
        if (bv === undefined) {
            break;
        } else {
            R(bv);
        }
    }
    while (true) {
        bv = ay.dequeue();
        if (bv === undefined) {
            break;
        } else {
            R(bv);
        }
    }
    while (true) {
        bv = aD.dequeue();
        if (bv === undefined) {
            break;
        } else {
            R(bv);
        }
    }
}
function R(bA: HookRequest) {
    if (bA.cancelled) {
        return;
    }
    const bC = bA.component;
    const bv = bC.getStaticID();
    if (bv >= 0) {
        const staticComponent = interfaceList.getStaticComponent(bC.getCombinedID());
        let bx = null;
        if (staticComponent?.isLayer()) {
            bx = staticComponent.member7328();
        }
        if (staticComponent === null || bx === null || bv >= bx.length || bx[bv] !== bC) {
            return;
        }
    }
    client.scriptRunner.member9159(bA);
}
function bq(bx: number, bv: number) {
    const bA = interfaceList.getInterface(bx, false, InterfaceManager.requestInterfaceScript);
    if (bA === null) {
        throw new Error('1537 ' + bx);
    } else {
        au(bA.getStaticComponents(), bv);
        return true;
    }
}
function au(bv: Component[], bD: number) {
    let bE: HookRequest;

    for (let bx = 0; bx < bv.length; bx++) {
        const bB = bv[bx];
        if (bB === null || bB === undefined) {
            continue;
        }
        if (bB.isLayer()) {
            if (bB.getDynamicChildrenWithOptionalRenderOrder() !== null) {
                au(bB.getDynamicChildrenWithOptionalRenderOrder(), bD);
            }
            const bG = at[bB.getParentLayer$0()];
            if (bG !== undefined && bG.getActive()) {
                bq(bG.getInterfaceID(), bD);
            }
        }
        const hooks = bB.getHooks();
        if (bD === 0 && hooks !== undefined && hooks.getOnDialogAbort() !== null) {
            bE = new HookRequest(hooks.getOnDialogAbort(), bB.getTriggerId(), bB);
            client.scriptRunner.member9159(bE);
        }
        if (bD === 1 && hooks !== undefined && hooks.getOnSubChange() !== null) {
            const bA = bB.getStaticID();
            if (bA >= 0) {
                const staticComponent = interfaceList.getStaticComponent(bB.getParentLayerID());
                if (
                    !staticComponent?.isLayer() ||
                    staticComponent.member7328() === null ||
                    bA >= staticComponent.member7328().length ||
                    staticComponent.member7328()[bA] !== bB
                ) {
                    continue;
                }
            }
            bE = new HookRequest(hooks.getOnSubChange(), bB.getTriggerId(), bB);
            client.scriptRunner.member9159(bE);
        }
    }
}
function updateTopLevelInterface() {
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
}
function I(
    bF: InterfaceDefinition,
    bv: Layer,
    bD: number,
    bE: number,
    bC: number,
    bB: number,
    bA: number,
    bx: number,
    bK: { x: number; y: number },
    bJ: boolean
) {
    const staticChildrenWithOptionalRenderOrder = bv.getStaticChildrenWithOptionalRenderOrder();
    if (staticChildrenWithOptionalRenderOrder !== null) {
        updateInterface(bF, staticChildrenWithOptionalRenderOrder, bD, bE, bC, bB, bA, bx, bK);
    }
    const dynamicChildrenWithOptionalRenderOrder = bv.getDynamicChildrenWithOptionalRenderOrder();
    if (dynamicChildrenWithOptionalRenderOrder !== null) {
        updateInterface(bF, dynamicChildrenWithOptionalRenderOrder, bD, bE, bC, bB, bA, bx, bK);
    }
    const bL = at[bv.getParentLayer$0()];
    if (bL !== undefined && bL.getActive()) {
        const bH = interfaceList.getInterface(bL.getInterfaceID());
        bL.member8685();
        updateInterface(bH, bH.getTopLevelComponents(), bD, bE, bC, bB, bA, bx, bK);
    }
}

function updateInterface(
    b1: InterfaceDefinition,
    bJ: Component[],
    bY: number,
    bU: number,
    bF: number,
    bE: number,
    bD: number,
    bC: number,
    bX: { x: number; y: number }
) {
    for (let bO = 0; bO < bJ.length; bO++) {
        const b3 = bJ[bO];
        if (b3 === undefined || b3 === null) {
            continue;
        }
        if (InterfaceManager.isHidden(b3)) {
            continue;
        }
        const bR = b3.getType();

        const bQ =
            b3 === ComponentDrag.getLayer() ||
            bR === ComponentType.LAYER ||
            b3.hasHooks() ||
            b3.member6341() ||
            InterfaceManager.getServerActiveProperties(b3).hasEvents();
        if (!bQ) {
            continue;
        }
        const bB = bY + b3.getCurrentX();
        const bA = bU + b3.getCurrentY();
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
        if (b3.isSprite()) {
            bx =
                b3.hasClickMask() &&
                b3.getAlpha() === 255 &&
                b3.member6933() < 0 &&
                b3.getObjId() === -1 &&
                !b3.isTiled() &&
                b3.getAngle2d() === 0;
        }
        const bv = bX.x >= bM && bX.y >= bL && bX.x < bT && bX.y < bS;
        let bN = false;
        if (bv) {
            if (b3.isNoClickThrough()) {
                for (let b2 = 0; b2 < aD.getLength(); b2++) {
                    const item = aD.getItem(b2);
                    if (item.mouseEvent) {
                        item.cancel();
                        item.component.getHooks().member6498(false);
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
            InterfaceManager.startComponentDrag(b3, bG.position.x - bB, bG.position.y - bA, b1);
        }
        if (bv && ComponentDrag.member6988() !== null && ComponentDrag.member6988() !== b3) {
            if (b3.isNoClickThrough()) {
                ComponentDrag.member6993(null);
            }
            if (InterfaceManager.getServerActiveProperties(b3).isDragTarget()) {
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
        if (b3.isLayer()) {
            const bZ = bB - b3.getScrollX();
            const bW = bA - b3.getScrollY();
            I(b1, b3, bZ, bW, bM, bL, bT, bS, bX, bv);
        }
    }
}

function aN(bI: Component) {
    const serverKeyProperties = bI.getServerKeyProperties();
    const opKey = serverKeyProperties.getOpKey();
    if (opKey === null) {
        return;
    }
    let opKeyRepeatCycle = serverKeyProperties.getOpKeyRepeatCycle();
    let opKeyDelay = serverKeyProperties.getOpKeyDelay();
    if (keyPressCount > 0 || Keyboard.getHeldKeyCount() > 0) {
        const gameCycle = client.gameStateManager.getGameCycle();
        const opKeyChar = serverKeyProperties.getOpKeyChar();
        const opKeyModifiers = serverKeyProperties.getOpKeyModifiers();
        const opKeyRate = serverKeyProperties.getOpKeyRate();
        for (let bF = 0; bF < opKey.length; bF++) {
            let bB = false;
            let bN = false;
            if (opKeyChar[bF] > 0) {
                for (let bE = 0; bE < keyPressCount; bE++) {
                    if (opKeyChar[bF] == keyPressEvents[bE].keyChar) {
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
                    if (Keyboard.isKeyDown(opKey[bF][bL])) {
                        bB = true;
                        if (opKeyRepeatCycle === null || opKeyRepeatCycle[bF] <= gameCycle) {
                            const bJ = opKeyModifiers[bF][bL];
                            if (bJ != 0) {
                                if ((bJ & a) !== 0 && (Keyboard.isShiftDown() || Keyboard.isAltDown() || Keyboard.isLeftControlDown())) {
                                    continue member4476;
                                }
                                if ((bJ & a0) !== 0 && !Keyboard.isAltDown()) {
                                    continue member4476;
                                }
                                if ((bJ & aW) !== 0 && !Keyboard.isLeftControlDown()) {
                                    continue member4476;
                                }
                                if ((bJ & ae) !== 0 && !Keyboard.isShiftDown()) {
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
                    InterfaceManager.member7521(bI, bI.getParentLayer$0(), bI.getStaticID(), bF + 1, '');
                } else if (bF === 10) {
                    InterfaceManager.member7523();
                    InterfaceManager.member7524(bI, bI.getOpBase());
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
        for (let bF = 0; bF < opKey.length; bF++) {
            opKeyRepeatCycle[bF] = 0;
        }
        serverKeyProperties.setOpKeyRepeatCycle(opKeyRepeatCycle);
    }
}
function n(
    bC: Component,
    b0: number,
    bZ: number,
    b1: boolean,
    bR: boolean,
    bQ: boolean,
    b7: { position: { x: number; y: number } } | undefined
) {
    let bL: HookRequest;
    let bO: number;
    let b4: number;

    const hooks = bC.getHooks();
    if (bQ && mouseWheelRotation !== 0 && hooks.getOnScrollWheel() !== null) {
        bL = new HookRequest(hooks.getOnScrollWheel(), bC.getTriggerId(), bC, undefined, 0, mouseWheelRotation, true);
        aD.enqueue(bL);
    }
    if (ComponentDrag.member6988() !== null) {
        b1 = false;
        bR = false;
    } else if (client.miniMenu.isOpen()) {
        b1 = false;
        bR = false;
        bQ = false;
    }
    if (hooks.getHasMouseHooks()) {
        if (!hooks.getPressed() && b1) {
            hooks.member6500(true);
            if (hooks.getOnClick() !== null) {
                bL = new HookRequest(hooks.getOnClick(), bC.getTriggerId(), bC, undefined, b7.position.x - b0, b7.position.y - bZ, true);
                aD.enqueue(bL);
            }
        }
        if (hooks.getPressed() && bR) {
            if (hooks.getOnClickRepeat() !== null) {
                bL = new HookRequest(
                    hooks.getOnClickRepeat(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.enqueue(bL);
            }
        }
        if (hooks.getPressed() && !bR) {
            hooks.member6500(false);
            if (hooks.getOnRelease() !== null) {
                bL = new HookRequest(
                    hooks.getOnRelease(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                ay.enqueue(bL);
            }
        }
        if (bR) {
            if (hooks.getOnHold() !== null) {
                bL = new HookRequest(
                    hooks.getOnHold(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.enqueue(bL);
            }
        }
        if (!hooks.getMouseOver() && bQ) {
            hooks.member6498(true);
            if (hooks.getOnMouseOver() !== null) {
                bL = new HookRequest(
                    hooks.getOnMouseOver(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.enqueue(bL);
            }
        }
        if (hooks.getMouseOver() && bQ) {
            if (hooks.getOnMouseRepeat() !== null) {
                bL = new HookRequest(
                    hooks.getOnMouseRepeat(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                aD.enqueue(bL);
            }
        }
        if (hooks.getMouseOver() && !bQ) {
            hooks.member6498(false);
            if (hooks.getOnMouseLeave() !== null) {
                bL = new HookRequest(
                    hooks.getOnMouseLeave(),
                    bC.getTriggerId(),
                    bC,
                    undefined,
                    Mouse.member3529().x - b0,
                    Mouse.member3529().y - bZ,
                    true
                );
                ay.enqueue(bL);
            }
        }
    }
    if (hooks.getOnTimer() !== null) {
        bL = new HookRequest(hooks.getOnTimer(), bC.getTriggerId(), bC);
        an.enqueue(bL);
    }
    const b3 = hooks.getLastTransmitCycle();
    if (hooks.getHasTransmitHooks()) {
        const bV = transmissionManager.getVarcChangeCount();
        if (hooks.getOnVarcTransmit() !== null && bV > hooks.getVarcChangeCount()) {
            const onVarcTransmitList = hooks.getOnVarcTransmitList();
            if (onVarcTransmitList === null || bV - hooks.getVarcChangeCount() > transmissionManager.getHistorySize()) {
                bL = new HookRequest(hooks.getOnVarcTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            } else {
                member4476: for (let bx = hooks.getVarcChangeCount(); bx < bV; bx++) {
                    bO = transmissionManager.getChangedVarc(bx);
                    for (let bN = 0; bN < onVarcTransmitList.length; bN++) {
                        if (onVarcTransmitList[bN] === bO) {
                            bL = new HookRequest(hooks.getOnVarcTransmit(), bC.getTriggerId(), bC);
                            aD.enqueue(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6510(bV);
        }
        const bU = transmissionManager.getVarcStringChangeCount();
        if (hooks.getOnVarcStrTransmit() !== null && bU > hooks.getVarcStringChangeCount()) {
            const varcStrTransmitList = hooks.getVarcStrTransmitList();
            if (varcStrTransmitList === null || bU - hooks.getVarcStringChangeCount() > transmissionManager.getHistorySize()) {
                bL = new HookRequest(hooks.getOnVarcStrTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            } else {
                member4476: for (let bx = hooks.getVarcStringChangeCount(); bx < bU; bx++) {
                    bO = transmissionManager.getChangedVarcString(bx);
                    for (let bN = 0; bN < varcStrTransmitList.length; bN++) {
                        if (varcStrTransmitList[bN] === bO) {
                            bL = new HookRequest(hooks.getOnVarcStrTransmit(), bC.getTriggerId(), bC);
                            aD.enqueue(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6512(bU);
        }
        const bP = transmissionManager.getClanVarChangeCount();
        if (hooks.getOnVarClanTransmit() !== null && bP > hooks.getClanVarChangeCount()) {
            const onVarClanTransmitList = hooks.getOnVarClanTransmitList();
            if (onVarClanTransmitList === null || bP - hooks.getClanVarChangeCount() > transmissionManager.getHistorySize()) {
                bL = new HookRequest(hooks.getOnVarClanTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            } else {
                member4476: for (let bx = hooks.getClanVarChangeCount(); bx < bP; bx++) {
                    bO = transmissionManager.getChangedClanVar(bx);
                    for (let bN = 0; bN < onVarClanTransmitList.length; bN++) {
                        if (onVarClanTransmitList[bN] === bO) {
                            bL = new HookRequest(hooks.getOnVarClanTransmit(), bC.getTriggerId(), bC);
                            aD.enqueue(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6514(bP);
        }
        const bY = transmissionManager.getVarChangeCount();
        if (hooks.getOnVarTransmit() !== null && bY > hooks.getVarChangeCount()) {
            const onVarTransmitList = hooks.getOnVarTransmitList();
            if (onVarTransmitList === null || bY - hooks.getVarChangeCount() > transmissionManager.getHistorySize()) {
                bL = new HookRequest(hooks.getOnVarTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            } else {
                member4476: for (let bx = hooks.getVarChangeCount(); bx < bY; bx++) {
                    bO = transmissionManager.getChangedVar(bx);
                    for (let bN = 0; bN < onVarTransmitList.length; bN++) {
                        if (onVarTransmitList[bN] === bO) {
                            bL = new HookRequest(hooks.getOnVarTransmit(), bC.getTriggerId(), bC);
                            aD.enqueue(bL);
                            break member4476;
                        }
                    }
                }
            }
            hooks.member6504(bY);
        }
        if (hooks.getOnInvTransmit() !== null) {
            const bX = transmissionManager.getInventoryChangeCount();
            b4 = hooks.getInventoryChangeCount();
            if (bX > b4) {
                if (hooks.getOnInvTransmitList() === null || bX - b4 > transmissionManager.getHistorySize()) {
                    bL = new HookRequest(hooks.getOnInvTransmit(), bC.getTriggerId(), bC);
                    aD.enqueue(bL);
                } else {
                    const onInvTransmitList = hooks.getOnInvTransmitList();
                    member4476: for (let bx = b4; bx < bX; bx++) {
                        const bT = transmissionManager.getChangedInventory(bx);
                        for (let bN = 0; bN < onInvTransmitList.length; bN++) {
                            if (onInvTransmitList[bN] === bT) {
                                bL = new HookRequest(hooks.getOnInvTransmit(), bC.getTriggerId(), bC);
                                aD.enqueue(bL);
                                break member4476;
                            }
                        }
                    }
                }
                hooks.member6506(bX);
            }
        }
        if (hooks.getOnStatTransmit() !== null) {
            const bW = transmissionManager.getStatChangeCount();
            b4 = hooks.getStatChangeCount();
            if (bW > b4) {
                if (hooks.getOnStatTransmitList() === null || bW - b4 > transmissionManager.getHistorySize()) {
                    bL = new HookRequest(hooks.getOnStatTransmit(), bC.getTriggerId(), bC);
                    aD.enqueue(bL);
                } else {
                    const onStatTransmitList = hooks.getOnStatTransmitList();
                    member4476: for (let bx = b4; bx < bW; bx++) {
                        const b6 = transmissionManager.getChangedStat(bx);
                        for (let bN = 0; bN < onStatTransmitList.length; bN++) {
                            if (onStatTransmitList[bN] === b6) {
                                bL = new HookRequest(hooks.getOnStatTransmit(), bC.getTriggerId(), bC);
                                aD.enqueue(bL);
                                break member4476;
                            }
                        }
                    }
                }
                hooks.member6508(bW);
            }
        }
        if (hooks.getOnChatTransmit() !== null) {
            if (transmissionManager.getChatTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnChatTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnFriendTransmit() !== null) {
            if (transmissionManager.getFriendTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnFriendTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnClanTransmit() !== null) {
            if (transmissionManager.getFriendChatTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnClanTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnClanSettingsTransmit() !== null) {
            if (transmissionManager.getClanSettingsTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnClanSettingsTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnClanChannelTransmit() !== null) {
            if (transmissionManager.getClanChannelTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnClanChannelTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnStockTransmit() !== null) {
            if (transmissionManager.getStockTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnStockTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnMiscTransmit() !== null) {
            if (transmissionManager.getMiscTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnMiscTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnPlayerGroupTransmit() !== null) {
            if (transmissionManager.getPlayerGroupTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnPlayerGroupTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnPlayerGroupVarpTransmit() !== null) {
            if (transmissionManager.getPlayerGroupVarpTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnPlayerGroupVarpTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
        if (hooks.getOnCameraUpdateTransmit() !== null) {
            if (transmissionManager.getCameraUpdateTransmitCycle() >= b3) {
                bL = new HookRequest(hooks.getOnCameraUpdateTransmit(), bC.getTriggerId(), bC);
                aD.enqueue(bL);
            }
        }
    }
    if (hooks.getOnCamFinished() !== null) {
        if (transmissionManager.getCamFinishedTransmitCycle() >= b3) {
            bL = new HookRequest(hooks.getOnCamFinished(), bC.getTriggerId(), bC);
            aD.enqueue(bL);
        }
    }
    hooks.member6502(transmissionManager.getCurrentCycle());
    if (hooks.getOnKey() !== null) {
        for (let bG = 0; bG < keyPressCount; bG++) {
            bL = new HookRequest(
                hooks.getOnKey(),
                bC.getTriggerId(),
                bC,
                undefined,
                undefined,
                undefined,
                undefined,
                keyPressEvents[bG].keyCode,
                keyPressEvents[bG].keyChar
            );
            aD.enqueue(bL);
        }
    }
    if (hooks.getOnGamepadButton() !== null && gamepadEventCount > 0) {
        for (let buttonIndex = 0; buttonIndex < gamepadEventCount; buttonIndex++) {
            const event = gamepadHookEvents[buttonIndex];
            bL = new HookRequest(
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
                event.value,
                event.button
            );
            aD.enqueue(bL);
        }
    }
    if (hooks.getOnGamepadButtonHeld() !== null) {
        const heldButtons = GamepadInput.getHookButtonValues();
        if (GamepadInput.getPressedButtonCount() !== 0) {
            for (const buttonIndex in heldButtons) {
                if (heldButtons[buttonIndex] === 1) {
                    bL = new HookRequest(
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
                        Number(buttonIndex)
                    );
                    aD.enqueue(bL);
                }
            }
        }
    }
    if (!client.mainLogicManager.member8948()) {
        if (hooks.getOnGamepadTrigger() !== null) {
            const triggers = GamepadInput.getTrigger();
            for (const trigger in triggers) {
                if (triggers[trigger] > 0) {
                    bL = new HookRequest(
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
                        triggers[trigger],
                        Number(trigger)
                    );
                    aD.enqueue(bL);
                }
            }
        }
        if (hooks.getOnGamepadAxis() !== null) {
            const axes = GamepadInput.getAxis();
            for (const axis in axes) {
                if (Math.abs(axes[axis]) > GamepadInput.AXIS_DEAD_ZONE) {
                    bL = new HookRequest(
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
                        axes[axis],
                        Number(axis)
                    );
                    aD.enqueue(bL);
                }
            }
        }
    }
}

function drawComponentList(
    components: Component[],
    baseX: number,
    baseY: number,
    left: number,
    top: number,
    right: number,
    bottom: number
) {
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
        if (
            InterfaceManager.isHidden(component) &&
            !isWideLoginFooter(component, client.gameStateManager.getGraphicsDefaults().loginInterface)
        ) {
            continue;
        }
        let x = baseX + component.getCurrentX();
        let y = baseY + component.getCurrentY();
        if (bB === component) {
            const dragRenderBehaviour = component.getDragRenderBehaviour();
            if (
                dragRenderBehaviour === DragRenderBehaviour.member6541 ||
                dragRenderBehaviour === DragRenderBehaviour.member6543 ||
                (InterfaceManager.getServerActiveProperties(bB).isCrmTarget() && dragRenderBehaviour !== DragRenderBehaviour.member6544)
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
}

let M: Framebuffer;
let K: number;
let bo: number;

const c: {
    texture: Texture2D | undefined;
    width: number | undefined;
    height: number | undefined;
    member495: number | undefined;
    member496: number | undefined;
} = {
    texture: undefined,
    width: undefined,
    height: undefined,
    member495: undefined,
    member496: undefined
};

function ifButtonXSend(connection: ServerConnection, bC: ClientProt, bD: number, bv: number, bB: number) {
    const bx = connection.createGameMessage(bC);
    bx.packet.p4_alt2(bD);
    bx.packet.p2_alt1(bv);
    bx.packet.p2(bB);
    connection.sendClientMessage(bx);
}
function ifPlayerSend(connection: ServerConnection, bv: number, bE: number, bx: number, bD: string, bB: number) {
    const bA = connection.createGameMessage(ClientProt.IF_PLAYER);
    bA.packet.p1(1 + 4 + 2 + bD.length + 1 + 1);
    bA.packet.p2(bx);
    bA.packet.p1_alt2(bB);
    bA.packet.p4(bE);
    bA.packet.pjstr(bD);
    bA.packet.p1(bv);
    connection.sendClientMessage(bA);
}
function aY() {
    const connection = client.connectionManager.getConnection();
    const message = connection.createGameMessage(ClientProt.CLICKWORLDMAP);
    const bx = aC.pack();
    message.packet.p4_alt1(bx);
    connection.sendClientMessage(message);
}
function aA() {
    let bG: HookProperties | undefined;
    let bB: ComponentHook | null;
    let bK: HookRequest;
    let bA: number[];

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
    let bJ: number;
    let bH: number;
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
            InterfaceManager.member7523();
            bG = bM.getHooks();
            bB = null;
            if (bG !== undefined) {
                bB = bG.getOnDragComplete();
            }
            if (bB !== null) {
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
                    staticComponent = interfaceList.getStaticComponent(staticComponent.getCombinedID());
                }
                if (staticComponent !== undefined && bC !== undefined && bC !== ComponentDrag.member7013() && !bL) {
                    bI = undefined;
                }
                bK = new HookRequest(bB, bM.getTriggerId(), bM, bI, bJ, bH, true);
                client.scriptRunner.member9159(bK);
            }
            if (ComponentDrag.member6992() !== null && bl() !== null) {
                InterfaceManager.member9167();
            }
        } else {
            const bF = ComponentDrag.member6995();
            bA = ComponentDrag.member6997();
            client.miniMenu.member9111({
                x: bF[0] + bA[0],
                y: bF[1] + bA[1]
            });
        }
        ComponentDrag.member6990(null, null);
        ComponentDrag.member6991(null);
    } else {
        if (ComponentDrag.member6999() > bM.getDragDeadTime()) {
            bA = ComponentDrag.member6997();
            const bx = bN[0] - bA[0];
            const bv = bN[1] - bA[1];
            const dragDeadZone = bM.getDragDeadZone();
            if (bx > dragDeadZone || bx < -dragDeadZone || bv > dragDeadZone || bv < -dragDeadZone) {
                ComponentDrag.member7003(true);
            }
        }
        bG = bM.getHooks();
        bB = null;
        if (bG !== undefined) {
            bB = bG.getOnDrag();
        }
        if (bB !== null && ComponentDrag.member7002()) {
            bK = new HookRequest(bB, bM.getTriggerId(), bM, undefined, bJ, bH, true);
            client.scriptRunner.member9159(bK);
        }
    }
}
function aE() {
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
}
function bl() {
    let bB = ComponentDrag.member6988();
    const bx = InterfaceManager.getServerActiveProperties(bB);
    if (bx.isCrmTarget()) {
        return ComponentDrag.member7013();
    }
    const bA = bx.serverDraggable();
    if (bA === 0) {
        return null;
    }
    for (let bv = 0; bv < bA; bv++) {
        bB = InterfaceManager.getParentLayer$1(bB, ComponentDrag.member6989());
        if (bB === null || bB === undefined) {
            return ComponentDrag.member7013();
        }
    }
    return bB;
}
