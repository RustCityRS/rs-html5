// 858 bootstrap.bwb (module 427)
import type { Layer } from './components/Layer';
import type { IfModel } from './components/IfModel';
import type { Text } from './components/Text';
import type { Sprite } from './components/Sprite';
import type { ComponentPool } from '../../../../client/interface/ComponentPool';
import { ServerActiveProperties } from './componentproperties/ServerActiveProperties';
import { ComponentType } from './ComponentType';
import { DragRenderBehaviour } from './DragRenderBehaviour';
import { ServerKeyProperties } from './componentproperties/ServerKeyProperties';
import { HookProperties, type ComponentHook, type ComponentHookArgument } from './componentproperties/HookProperties';
import type { Client } from '../../../../../Client';
import type { InterfaceManager } from '../../../../client/interface/InterfaceManager';
import type { Packet } from '../../../../bytepacking/Packet';
import type { InterfaceList } from './InterfaceList';

type ComponentList = InterfaceList;
type ScriptListener = ((scriptID: number) => void) | undefined;

export type ComponentArgs = [
    list: InterfaceList | undefined,
    interfaceId: number,
    parentLayer: number,
    layerId: number | undefined,
    staticId: number | undefined,
    type: number,
    version?: number,
    packet?: Packet,
    debugName?: string,
    onScript?: ScriptListener,
    clientCode?: number
];

function readOptionalId(packet: Packet): number {
    const id = packet.g2();
    return id === 0xffff ? -1 : id;
}

const DEFAULT_ACTIVE_PROPERTIES = new ServerActiveProperties(0, 0);

export abstract class Component {
    myList: ComponentList | undefined;
    itf: number;
    parentLayerID: number;
    type: number;
    debugname: string | null;
    layerID: number;
    staticID: number;
    clientcode: number;
    params: Record<number, string | number> | null;
    serverTriggers: number;
    modeX: number;
    modeY: number;
    modeWidth: number;
    modeHeight: number;
    dataX: number;
    dataY: number;
    dataWidth: number;
    dataHeight: number;
    aspectWidth: number;
    aspectHeight: number;
    currentX: number;
    currentY: number;
    currentWidth: number;
    currentHeight: number;
    hidden: boolean;
    mouseOverCursor: number;
    targetEnterCursor: number;
    targetLeaveCursor: number;
    clickthrough: boolean;
    colour$1: number;
    alpha: number;
    serverActiveProperties: ServerActiveProperties | undefined;
    serverKeyProperties: ServerKeyProperties | undefined;
    opBase: string;
    ops: string[] | null;
    pauseText: string | null;
    opCursors: Int32Array | null;
    targetOpCursor: number;
    draggable: Component | null;
    dragDeadZone: number;
    dragDeadTime: number;
    dragRenderBehaviour: number;
    member6597: boolean;
    targetVerb: string;
    hooks: HookProperties | undefined;
    linkedPlayerName: string | undefined;
    linkedPlayerSource: number | undefined;
    targetParam: number | undefined;

    protected initComponent(
        list: ComponentList,
        interfaceId: number,
        parentLayer: number,
        layerId: number | undefined,
        staticId: number | undefined,
        type: number,
        version: number | undefined,
        packet: Packet | undefined,
        debugName: string,
        onScript: ScriptListener,
        clientCode: number | undefined
    ): void {
        this.resetComponent();
        this.myList = list;
        this.itf = interfaceId;
        this.parentLayerID = parentLayer;
        this.type = type;
        if (version !== undefined && packet !== undefined) {
            this.debugname = debugName;
            this.decodeComponent(packet, version, onScript, clientCode);
        } else if (layerId !== undefined && staticId !== undefined) {
            this.layerID = layerId;
            this.staticID = staticId;
        } else {
            throw new Error('1105 ');
        }
    }

    bindComponent(list: ComponentList, interfaceId: number, parentLayer: number, layerId: number, staticId: number): void {
        this.myList = list;
        this.itf = interfaceId;
        this.parentLayerID = parentLayer;
        this.layerID = layerId;
        this.staticID = staticId;
    }

    clearComponent(): void {
        this.resetComponent();
    }

    getComponentList() {
        return this.myList;
    }

    // Pooled components reuse the original type when their interface and layer change.
    private resetComponent(): void {
        this.myList = undefined;
        this.itf = -1;
        this.parentLayerID = -1;
        this.staticID = -1;
        this.layerID = -1;
        this.clientcode = 0;
        this.params = null;
        this.debugname = null;
        this.serverTriggers = 0;
        this.modeX = 0;
        this.modeY = 0;
        this.modeWidth = 0;
        this.modeHeight = 0;
        this.dataX = 0;
        this.dataY = 0;
        this.dataWidth = 0;
        this.dataHeight = 0;
        this.aspectWidth = 1;
        this.aspectHeight = 1;
        this.currentX = 0;
        this.currentY = 0;
        this.currentWidth = 0;
        this.currentHeight = 0;
        this.hidden = false;
        this.mouseOverCursor = -1;
        this.targetEnterCursor = -1;
        this.targetLeaveCursor = -1;
        this.clickthrough = false;
        this.colour$1 = 0;
        this.alpha = 255;
        this.targetParam = undefined;
        this.serverActiveProperties = undefined;
        this.serverKeyProperties = undefined;
        this.opBase = '';
        this.ops = null;
        this.pauseText = null;
        this.opCursors = null;
        this.targetOpCursor = -1;
        this.draggable = null;
        this.dragDeadZone = 0;
        this.dragDeadTime = 0;
        this.dragRenderBehaviour = DragRenderBehaviour.member6541;
        this.member6597 = false;
        this.targetVerb = '';
        this.hooks = undefined;
        this.linkedPlayerName = undefined;
        this.linkedPlayerSource = undefined;
    }

    getInterfaceID() {
        return this.itf;
    }

    getParentLayerID() {
        return this.parentLayerID;
    }

    getParentLayer$0() {
        return (this.itf << 16) | this.parentLayerID;
    }

    getStaticID() {
        return this.staticID;
    }

    getLayerID() {
        return this.layerID;
    }

    getCombinedID() {
        return (this.itf << 16) | this.layerID;
    }

    getTriggerId() {
        return this.getParentLayer$0() + (this.staticID + 1) * Math.pow(2, 32);
    }

    getType() {
        return this.type;
    }

    isLayer(): this is Layer {
        return this.type === ComponentType.LAYER;
    }

    isModel(): this is IfModel {
        return this.type === ComponentType.MODEL;
    }

    isSprite(): this is Sprite {
        return this.type === ComponentType.SPRITE;
    }

    isText(): this is Text {
        return this.type === ComponentType.TEXT;
    }

    getClientCode() {
        return this.clientcode;
    }

    getDebugName() {
        return this.debugname;
    }

    getServerTriggers() {
        return this.serverTriggers;
    }

    getModeX() {
        return this.modeX;
    }

    setModeX(modeX: number): void {
        this.modeX = modeX;
    }

    getModeY() {
        return this.modeY;
    }

    setModeY(modeY: number): void {
        this.modeY = modeY;
    }

    getModeWidth() {
        return this.modeWidth;
    }

    setModeWidth(modeWidth: number): void {
        this.modeWidth = modeWidth;
    }

    getModeHeight() {
        return this.modeHeight;
    }

    setModeHeight(modeHeight: number): void {
        this.modeHeight = modeHeight;
    }

    getDataX() {
        return this.dataX;
    }

    setDataX(dataX: number): void {
        this.dataX = dataX;
    }

    getDataY() {
        return this.dataY;
    }

    setDataY(dataY: number): void {
        this.dataY = dataY;
    }

    getDataWidth() {
        return this.dataWidth;
    }

    setDataWidth(dataWidth: number): void {
        this.dataWidth = dataWidth;
    }

    getDataHeight() {
        return this.dataHeight;
    }

    setDataHeight(dataHeight: number): void {
        this.dataHeight = dataHeight;
    }

    getAspectWidth() {
        return this.aspectWidth;
    }

    setAspectWidth(value: number): void {
        this.aspectWidth = value;
    }

    getAspectHeight() {
        return this.aspectHeight;
    }

    setAspectHeight(value: number): void {
        this.aspectHeight = value;
    }

    getCurrentX() {
        return this.currentX;
    }

    setCurrentX(currentX: number): void {
        this.currentX = Math.floor(currentX);
    }

    getCurrentY() {
        return this.currentY;
    }

    setCurrentY(currentY: number): void {
        this.currentY = Math.floor(currentY);
    }

    getCurrentWidth() {
        return this.currentWidth;
    }

    setCurrentWidth(currentWidth: number): void {
        this.currentWidth = Math.floor(currentWidth);
    }

    getCurrentHeight() {
        return this.currentHeight;
    }

    setCurrentHeight(currentHeight: number): void {
        this.currentHeight = Math.floor(currentHeight);
    }

    isHidden() {
        return this.hidden;
    }

    setHidden(value: boolean): void {
        this.hidden = value;
    }

    getMouseOverCursor() {
        return this.mouseOverCursor;
    }

    setMouseOverCursor(value: number): void {
        this.mouseOverCursor = value;
    }

    getTargetEnterCursor() {
        return this.targetEnterCursor;
    }

    setTargetEnterCursor(value: number): void {
        this.targetEnterCursor = value;
    }

    getTargetLeaveCursor() {
        return this.targetLeaveCursor;
    }

    setTargetLeaveCursor(value: number): void {
        this.targetLeaveCursor = value;
    }

    isNoClickThrough() {
        return this.clickthrough;
    }

    setNoClickThrough(value: boolean): void {
        this.clickthrough = value;
    }

    getRGB() {
        return this.colour$1;
    }

    getRGBA() {
        return (this.colour$1 << 8) | this.alpha;
    }

    setColour(value: number): void {
        this.colour$1 = value;
    }

    getAlpha() {
        return this.alpha;
    }

    setAlpha(value: number): void {
        this.alpha = value;
    }

    getServerActiveProperties(): ServerActiveProperties {
        return this.serverActiveProperties ?? DEFAULT_ACTIVE_PROPERTIES;
    }

    opKeyEnabled() {
        return this.serverKeyProperties !== undefined;
    }

    getServerKeyProperties() {
        return this.serverKeyProperties;
    }

    setServerKeyProperties(value: ServerKeyProperties | undefined): void {
        this.serverKeyProperties = value;
    }

    getOpBase() {
        return this.opBase;
    }

    setOpBase(value: string): void {
        this.opBase = value;
    }

    getOp(index: number): string | null {
        const op = this.ops?.[index];
        return op === undefined || op.trim().length === 0 ? null : op;
    }

    setOp(index: number, text: string): void {
        this.ops ??= [];
        this.ops[index] = text;
    }

    clearOps() {
        this.ops = null;
    }

    getPauseText() {
        return this.pauseText;
    }

    setPauseText(value: string | null): void {
        this.pauseText = value;
    }

    getOpCursor(index: number): number {
        return this.opCursors?.[index] ?? -1;
    }

    setOpCursor(index: number, cursor: number): void {
        if (this.opCursors === null || this.opCursors.length <= index) {
            const cursors = new Int32Array(index + 1);
            if (this.opCursors !== null) {
                cursors.set(this.opCursors);
                cursors.fill(-1, this.opCursors.length, index);
            }
            this.opCursors = cursors;
        }
        this.opCursors[index] = cursor;
    }

    getTargetOpCursor() {
        return this.targetOpCursor;
    }

    setTargetOpCursor(value: number): void {
        this.targetOpCursor = value;
    }

    getDraggable() {
        return this.draggable;
    }

    setDraggable(value: Component | null): void {
        this.draggable = value;
    }

    getDragDeadZone() {
        return this.dragDeadZone;
    }

    setDragDeadZone(value: number): void {
        this.dragDeadZone = value;
    }

    getDragDeadTime() {
        return this.dragDeadTime;
    }

    setDragDeadTime(value: number): void {
        this.dragDeadTime = value;
    }

    getDragRenderBehaviour() {
        return this.dragRenderBehaviour;
    }

    setDragRenderBehaviour(value: number): void {
        this.dragRenderBehaviour = value;
    }

    getTargetVerb() {
        return this.targetVerb;
    }

    setTargetVerb(value: string): void {
        this.targetVerb = value;
    }

    hasHooks() {
        return this.hooks !== undefined;
    }

    getHooks() {
        return this.hooks;
    }

    setHooks(value: HookProperties | undefined): void {
        this.hooks = value;
    }

    getLinkedPlayerName() {
        return this.linkedPlayerName;
    }

    getLinkedPlayerSource() {
        return this.linkedPlayerSource;
    }

    setLinkedPlayer(name: string | undefined, source: number | undefined): void {
        this.linkedPlayerName = name;
        this.linkedPlayerSource = source;
    }

    private decodeComponent(packet: Packet, version: number, onScript: ScriptListener, clientCode?: number): void {
        this.clientcode = clientCode === undefined ? packet.g2() : clientCode;
        this.dataX = packet.g2s();
        this.dataY = packet.g2s();
        this.dataWidth = packet.g2();
        this.dataHeight = packet.g2();
        this.modeWidth = packet.g1s();
        this.modeHeight = packet.g1s();
        this.modeX = packet.g1s();
        this.modeY = packet.g1s();
        this.layerID = readOptionalId(packet);

        const flags = packet.g1();
        this.hidden = (flags & 1) !== 0;
        if (version >= 0) {
            this.clickthrough = (flags & 2) !== 0;
        }

        const appearance = this.decodeSpecific(packet, version, this.modeWidth, this.modeHeight);
        this.colour$1 = appearance.colour$1;
        this.alpha = appearance.alpha;
        if (appearance.clickthrough !== undefined) {
            this.clickthrough = appearance.clickthrough;
        }

        const eventField = packet.g3();
        this.serverKeyProperties = ServerKeyProperties.decode(packet);
        this.opBase = packet.gjstr();

        // The low nibble counts operation labels. The high nibble counts cursor overrides.
        const counts = packet.g1();
        const opCount = counts & 0xf;
        const cursorCount = counts >>> 4;
        if (opCount > 0) {
            this.ops = new Array(opCount);
            for (let index = 0; index < opCount; index++) {
                this.ops[index] = packet.gjstr();
            }
        }
        if (cursorCount > 0) {
            const highest = packet.g1();
            this.opCursors = new Int32Array(highest + 1).fill(-1);
            this.opCursors[highest] = packet.g2();
            if (cursorCount > 1) {
                this.opCursors[packet.g1()] = packet.g2();
            }
        }

        this.pauseText = packet.gjstr() || null;
        this.dragDeadZone = packet.g1();
        this.dragDeadTime = packet.g1();
        this.dragRenderBehaviour = packet.g1();
        this.targetVerb = packet.gjstr();
        if (((eventField >>> 11) & 0x7f) !== 0) {
            this.targetParam = readOptionalId(packet);
            this.targetEnterCursor = readOptionalId(packet);
            this.targetLeaveCursor = readOptionalId(packet);
        }
        if (version >= 0) {
            this.mouseOverCursor = readOptionalId(packet);
        }
        if (eventField !== 0) {
            this.serverActiveProperties = new ServerActiveProperties(eventField, this.targetParam ?? -1);
        }

        if (version >= 0) {
            const intCount = packet.g1();
            for (let i = 0; i < intCount; i++) {
                this.setParam(packet.g3(), packet.g4s());
            }
            const stringCount = packet.g1();
            for (let i = 0; i < stringCount; i++) {
                this.setParam(packet.g3(), packet.gjstr(true));
            }
        }
        this.decodeHooks(packet, version, onScript);
    }

    private decodeHooks(packet: Packet, version: number, onScript: ScriptListener): void {
        let hasHooks = false;
        const readHook = (mouse = false, transmit = false) => {
            const hook = this.decodeHook(packet, onScript, mouse, transmit);
            if (hook !== null) {
                hasHooks = true;
            }
            return hook;
        };
        this.hooks = new HookProperties();
        this.hooks.setOnLoad(readHook());
        this.hooks.setOnMouseOver(readHook(true));
        this.hooks.setOnMouseLeave(readHook(true));
        this.hooks.setOnTargetLeave(readHook(true));
        this.hooks.setOnTargetEnter(readHook(true));
        this.hooks.setOnVarTransmit(readHook(false, true));
        this.hooks.setOnInvTransmit(readHook(false, true));
        this.hooks.setOnStatTransmit(readHook(false, true));
        this.hooks.setOnTimer(readHook());
        this.hooks.setOnOp(readHook());
        if (version >= 0) {
            this.hooks.setOnOpt(readHook());
        }
        this.hooks.setOnMouseRepeat(readHook(true));
        this.hooks.setOnClick(readHook(true));
        this.hooks.setOnClickRepeat(readHook(true));
        this.hooks.setOnRelease(readHook(true));
        this.hooks.setOnHold(readHook(true));
        this.hooks.setOnDrag(readHook(true));
        this.hooks.setOnDragComplete(readHook(true));
        this.hooks.setOnScrollWheel(readHook(true));
        this.hooks.setOnVarcTransmit(readHook(false, true));
        this.hooks.setOnVarcStrTransmit(readHook(false, true));
        this.hooks.setOnVarTransmitList(this.decodeHookTransmitList(packet));
        this.hooks.setOnInvTransmitList(this.decodeHookTransmitList(packet));
        this.hooks.setOnStatTransmitList(this.decodeHookTransmitList(packet));
        this.hooks.setOnVarcTransmitList(this.decodeHookTransmitList(packet));
        this.hooks.setOnVarcStrTransmitList(this.decodeHookTransmitList(packet));
        if (!hasHooks) {
            this.hooks = undefined;
        }
    }

    decodeHook(packet: Packet, onScript: ScriptListener, mouse: boolean, transmit: boolean): ComponentHook | null {
        const count = packet.g1();
        if (count === 0) {
            return null;
        }
        // The first operand identifies the script. Its arguments follow in stack order.
        const scriptID = packet.g1() === 0 ? packet.g4s() : Number(packet.gjstr());
        onScript?.(scriptID);
        const hookArguments: ComponentHookArgument[] = new Array(count - 1);
        for (let i = 0; i < count - 1; i++) {
            const kind = packet.g1();
            hookArguments[i] =
                kind === 0
                    ? { isInteger: true, isObject: false, value: packet.g4s() }
                    : { isInteger: false, isObject: true, value: packet.gjstr() };
        }
        this.hooks!.member6401(mouse, transmit);
        return { scriptID, hookArguments };
    }

    decodeHookTransmitList(packet: Packet): Int32Array | null {
        const count = packet.g1();
        if (count === 0) {
            return null;
        }
        const ids = new Int32Array(count);
        for (let index = 0; index < count; index++) {
            ids[index] = packet.g4s();
        }
        return ids;
    }

    getParam(id: number, defaultValue: string | number): string | number {
        const value = this.params?.[id];
        return value === undefined ? defaultValue : value;
    }

    setParam(id: number, value: string | number): void {
        this.params ??= {};
        this.params[id] = value;
    }

    removeParam(id: number): void {
        if (this.params !== null) {
            delete this.params[id];
        }
    }

    clearHooks() {
        this.hooks = undefined;
    }

    setText(text: string): void {}

    getText() {
        return '';
    }

    getObjId() {
        return -1;
    }

    getObjCount(): number {
        return 0;
    }

    abstract decodeSpecific(
        packet: Packet,
        version: number,
        width: number,
        height: number
    ): { colour$1: number; alpha: number; clickthrough?: boolean };
    setGraphicId(graphicId?: number) {}

    getScrollX() {
        return 0;
    }

    getScrollY() {
        return 0;
    }

    isClipped(client: typeof Client, x: number, y: number): boolean {
        return client.rt7Core.isClipped(x, y, x + this.getCurrentWidth(), y + this.getCurrentHeight());
    }

    drawComponent(manager: typeof InterfaceManager, client: typeof Client, x: number, y: number): void {}

    member6341() {
        return false;
    }

    updateContent(
        manager: typeof InterfaceManager,
        client: typeof Client,
        x: number,
        y: number,
        hovered: boolean,
        mouse: { x: number; y: number },
        clicked: boolean,
        held: boolean,
        parentX: number,
        parentY: number,
        clipLeft: number,
        clipTop: number,
        clipRight: number,
        clipBottom: number
    ): void {}

    resetForReuse?(): void;

    destroy(context?: typeof ComponentPool) {}
}
