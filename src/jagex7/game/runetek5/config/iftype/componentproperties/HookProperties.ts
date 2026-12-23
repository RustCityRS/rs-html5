// 858 bootstrap.bok (module 422)
import type { PacketLong } from '../../../../../bytepacking/Packet';

/** Cache hooks contain integer and string operands. Script-defined hooks can also supply longs. */
export type ComponentHookArgument =
    | { isInteger: true; isObject: false; isLong?: false; value: number }
    | { isInteger: false; isObject: true; isLong?: false; value: string }
    | { isInteger: false; isObject: false; isLong: true; value: PacketLong };

export interface ComponentHook {
    scriptID: number;
    hookArguments: ComponentHookArgument[];
}

type TransmitList = Int32Array | null;

export class HookProperties {
    hasMouseHooks: boolean = false;
    hasTransmitHooks: boolean = false;
    onLoad: ComponentHook | null = null;
    onClick: ComponentHook | null = null;
    onClickRepeat: ComponentHook | null = null;
    onRelease: ComponentHook | null = null;
    onHold: ComponentHook | null = null;
    onMouseOver: ComponentHook | null = null;
    onMouseRepeat: ComponentHook | null = null;
    onMouseLeave: ComponentHook | null = null;
    onDrag: ComponentHook | null = null;
    onDragComplete: ComponentHook | null = null;
    onTargetEnter: ComponentHook | null = null;
    onTargetLeave: ComponentHook | null = null;
    onVarTransmit: ComponentHook | null = null;
    onVarTransmitList: TransmitList | undefined | null = null;
    onInvTransmit: ComponentHook | null = null;
    onInvTransmitList: TransmitList | undefined | null = null;
    onStatTransmit: ComponentHook | null = null;
    onStatTransmitList: TransmitList | undefined | null = null;
    onVarcTransmit: ComponentHook | null = null;
    onVarcTransmitList: TransmitList | undefined | null = null;
    onVarcStrTransmit: ComponentHook | null = null;
    onVarcStrTransmitList: TransmitList | undefined | null = null;
    onVarClanTransmit: ComponentHook | null = null;
    onVarClanTransmitList: TransmitList | undefined | null = null;
    onTimer: ComponentHook | null = null;
    onOp: ComponentHook | null = null;
    onOpt: ComponentHook | null = null;
    onScrollWheel: ComponentHook | null = null;
    onChatTransmit: ComponentHook | null = null;
    onKey: ComponentHook | null = null;
    onGamepadButton: ComponentHook | null = null;
    onGamepadButtonHeld: ComponentHook | null = null;
    onGamepadAxis: ComponentHook | null = null;
    onGamepadTrigger: ComponentHook | null = null;
    onFriendTransmit: ComponentHook | null = null;
    onClanTransmit: ComponentHook | null = null;
    onClanSettingsTransmit: ComponentHook | null = null;
    onClanChannelTransmit: ComponentHook | null = null;

    readonly member6382: ComponentHook | null = null;

    onMiscTransmit: ComponentHook | null = null;
    onStockTransmit: ComponentHook | null = null;
    onDialogAbort: ComponentHook | null = null;
    onSubChange: ComponentHook | null = null;
    onCamFinished: ComponentHook | null = null;
    onResize: ComponentHook | null = null;
    onPlayerGroupTransmit: ComponentHook | null = null;
    onPlayerGroupVarpTransmit: ComponentHook | null = null;
    onCameraUpdateTransmit: ComponentHook | null = null;
    mouseOver: boolean = false;
    pressed: boolean = false;
    lastTransmitCycle: number = -1;
    varChangeCount: number = 0;
    inventoryChangeCount: number = 0;
    statChangeCount: number = 0;
    varcChangeCount: number = 0;
    varcStringChangeCount: number = 0;
    clanVarChangeCount: number = 0;

    member6401(mouse: boolean, transmit: boolean): void {
        if (mouse) {
            this.hasMouseHooks = true;
        }
        if (transmit) {
            this.hasTransmitHooks = true;
        }
    }

    getHasMouseHooks(): boolean {
        return this.hasMouseHooks;
    }

    getHasTransmitHooks(): boolean {
        return this.hasTransmitHooks;
    }

    getOnLoad(): ComponentHook | null {
        return this.onLoad;
    }

    setOnLoad(onLoad: ComponentHook | null): void {
        this.onLoad = onLoad;
    }

    getOnClick(): ComponentHook | null {
        return this.onClick;
    }

    setOnClick(onClick: ComponentHook | null): void {
        this.onClick = onClick;
    }

    getOnClickRepeat(): ComponentHook | null {
        return this.onClickRepeat;
    }

    setOnClickRepeat(onClickRepeat: ComponentHook | null): void {
        this.onClickRepeat = onClickRepeat;
    }

    getOnRelease(): ComponentHook | null {
        return this.onRelease;
    }

    setOnRelease(onRelease: ComponentHook | null): void {
        this.onRelease = onRelease;
    }

    getOnHold(): ComponentHook | null {
        return this.onHold;
    }

    setOnHold(onHold: ComponentHook | null): void {
        this.onHold = onHold;
    }

    getOnMouseOver(): ComponentHook | null {
        return this.onMouseOver;
    }

    setOnMouseOver(onMouseOver: ComponentHook | null): void {
        this.onMouseOver = onMouseOver;
    }

    getOnMouseRepeat(): ComponentHook | null {
        return this.onMouseRepeat;
    }

    setOnMouseRepeat(onMouseRepeat: ComponentHook | null): void {
        this.onMouseRepeat = onMouseRepeat;
    }

    getOnMouseLeave(): ComponentHook | null {
        return this.onMouseLeave;
    }

    setOnMouseLeave(onMouseLeave: ComponentHook | null): void {
        this.onMouseLeave = onMouseLeave;
    }

    getOnDrag(): ComponentHook | null {
        return this.onDrag;
    }

    setOnDrag(onDrag: ComponentHook | null): void {
        this.onDrag = onDrag;
    }

    getOnDragComplete(): ComponentHook | null {
        return this.onDragComplete;
    }

    setOnDragComplete(onDragComplete: ComponentHook | null): void {
        this.onDragComplete = onDragComplete;
    }

    getOnTargetEnter(): ComponentHook | null {
        return this.onTargetEnter;
    }

    setOnTargetEnter(onTargetEnter: ComponentHook | null): void {
        this.onTargetEnter = onTargetEnter;
    }

    getOnTargetLeave(): ComponentHook | null {
        return this.onTargetLeave;
    }

    setOnTargetLeave(onTargetLeave: ComponentHook | null): void {
        this.onTargetLeave = onTargetLeave;
    }

    getOnVarTransmit(): ComponentHook | null {
        return this.onVarTransmit;
    }

    getOnVarTransmitList(): TransmitList | undefined {
        return this.onVarTransmitList;
    }

    setOnVarTransmitList(onVarTransmitList: TransmitList): void {
        this.onVarTransmitList = onVarTransmitList;
    }

    setOnVarTransmit(onVarTransmit: ComponentHook | null, onVarTransmitList?: TransmitList): void {
        this.onVarTransmit = onVarTransmit;
        this.onVarTransmitList = onVarTransmitList;
    }

    getOnInvTransmit(): ComponentHook | null {
        return this.onInvTransmit;
    }

    getOnInvTransmitList(): TransmitList | undefined {
        return this.onInvTransmitList;
    }

    setOnInvTransmitList(onInvTransmitList: TransmitList): void {
        this.onInvTransmitList = onInvTransmitList;
    }

    setOnInvTransmit(onInvTransmit: ComponentHook | null, onInvTransmitList?: TransmitList): void {
        this.onInvTransmit = onInvTransmit;
        this.onInvTransmitList = onInvTransmitList;
    }

    getOnStatTransmit(): ComponentHook | null {
        return this.onStatTransmit;
    }

    getOnStatTransmitList(): TransmitList | undefined {
        return this.onStatTransmitList;
    }

    setOnStatTransmitList(onStatTransmitList: TransmitList): void {
        this.onStatTransmitList = onStatTransmitList;
    }

    setOnStatTransmit(onStatTransmit: ComponentHook | null, onStatTransmitList?: TransmitList): void {
        this.onStatTransmit = onStatTransmit;
        this.onStatTransmitList = onStatTransmitList;
    }

    getOnVarcTransmit(): ComponentHook | null {
        return this.onVarcTransmit;
    }

    getOnVarcTransmitList(): TransmitList | undefined {
        return this.onVarcTransmitList;
    }

    setOnVarcTransmitList(onVarcTransmitList: TransmitList): void {
        this.onVarcTransmitList = onVarcTransmitList;
    }

    setOnVarcTransmit(onVarcTransmit: ComponentHook | null, onVarcTransmitList?: TransmitList): void {
        this.onVarcTransmit = onVarcTransmit;
        this.onVarcTransmitList = onVarcTransmitList;
    }

    getOnVarcStrTransmit(): ComponentHook | null {
        return this.onVarcStrTransmit;
    }

    getVarcStrTransmitList(): TransmitList | undefined {
        return this.onVarcStrTransmitList;
    }

    setOnVarcStrTransmitList(onVarcStrTransmitList: TransmitList): void {
        this.onVarcStrTransmitList = onVarcStrTransmitList;
    }

    setOnVarcStrTransmit(onVarcStrTransmit: ComponentHook | null, onVarcStrTransmitList?: TransmitList): void {
        this.onVarcStrTransmit = onVarcStrTransmit;
        this.onVarcStrTransmitList = onVarcStrTransmitList;
    }

    getOnVarClanTransmit(): ComponentHook | null {
        return this.onVarClanTransmit;
    }

    getOnVarClanTransmitList(): TransmitList | undefined {
        return this.onVarClanTransmitList;
    }

    setOnVarClanTransmit(onVarClanTransmit: ComponentHook | null, onVarClanTransmitList: TransmitList): void {
        this.onVarClanTransmit = onVarClanTransmit;
        this.onVarClanTransmitList = onVarClanTransmitList;
    }

    getOnTimer(): ComponentHook | null {
        return this.onTimer;
    }

    setOnTimer(onTimer: ComponentHook | null): void {
        this.onTimer = onTimer;
    }

    getOnOp(): ComponentHook | null {
        return this.onOp;
    }

    setOnOp(onOp: ComponentHook | null): void {
        this.onOp = onOp;
    }

    getOnOpt(): ComponentHook | null {
        return this.onOpt;
    }

    setOnOpt(onOpt: ComponentHook | null): void {
        this.onOpt = onOpt;
    }

    getOnScrollWheel(): ComponentHook | null {
        return this.onScrollWheel;
    }

    setOnScrollWheel(onScrollWheel: ComponentHook | null): void {
        this.onScrollWheel = onScrollWheel;
    }

    setOnChatTransmit(onChatTransmit: ComponentHook | null): void {
        this.onChatTransmit = onChatTransmit;
    }

    getOnChatTransmit(): ComponentHook | null {
        return this.onChatTransmit;
    }

    getOnKey(): ComponentHook | null {
        return this.onKey;
    }

    setOnKey(onKey: ComponentHook | null): void {
        this.onKey = onKey;
    }

    getOnGamepadButton(): ComponentHook | null {
        return this.onGamepadButton;
    }

    setOnGamepadButton(onGamepadButton: ComponentHook | null): void {
        this.onGamepadButton = onGamepadButton;
    }

    getOnGamepadButtonHeld(): ComponentHook | null {
        return this.onGamepadButtonHeld;
    }

    setOnGamepadButtonHeld(onGamepadButtonHeld: ComponentHook | null): void {
        this.onGamepadButtonHeld = onGamepadButtonHeld;
    }

    getOnGamepadAxis(): ComponentHook | null {
        return this.onGamepadAxis;
    }

    setOnGamepadAxis(onGamepadAxis: ComponentHook | null): void {
        this.onGamepadAxis = onGamepadAxis;
    }

    getOnGamepadTrigger(): ComponentHook | null {
        return this.onGamepadTrigger;
    }

    setOnGamepadTrigger(onGamepadTrigger: ComponentHook | null): void {
        this.onGamepadTrigger = onGamepadTrigger;
    }

    getOnFriendTransmit(): ComponentHook | null {
        return this.onFriendTransmit;
    }

    setOnFriendTransmit(onFriendTransmit: ComponentHook | null): void {
        this.onFriendTransmit = onFriendTransmit;
    }

    getOnClanTransmit(): ComponentHook | null {
        return this.onClanTransmit;
    }

    setOnClanTransmit(onClanTransmit: ComponentHook | null): void {
        this.onClanTransmit = onClanTransmit;
    }

    getOnClanSettingsTransmit(): ComponentHook | null {
        return this.onClanSettingsTransmit;
    }

    setOnClanSettingsTransmit(onClanSettingsTransmit: ComponentHook | null): void {
        this.onClanSettingsTransmit = onClanSettingsTransmit;
    }

    getOnClanChannelTransmit(): ComponentHook | null {
        return this.onClanChannelTransmit;
    }

    setOnClanChannelTransmit(onClanChannelTransmit: ComponentHook | null): void {
        this.onClanChannelTransmit = onClanChannelTransmit;
    }

    getOnMiscTransmit(): ComponentHook | null {
        return this.onMiscTransmit;
    }

    setOnMiscTransmit(onMiscTransmit: ComponentHook | null): void {
        this.onMiscTransmit = onMiscTransmit;
    }

    getOnStockTransmit(): ComponentHook | null {
        return this.onStockTransmit;
    }

    setOnStockTransmit(onStockTransmit: ComponentHook | null): void {
        this.onStockTransmit = onStockTransmit;
    }

    getOnDialogAbort(): ComponentHook | null {
        return this.onDialogAbort;
    }

    setOnDialogAbort(onDialogAbort: ComponentHook | null): void {
        this.onDialogAbort = onDialogAbort;
    }

    getOnSubChange(): ComponentHook | null {
        return this.onSubChange;
    }

    setOnSubChange(onSubChange: ComponentHook | null): void {
        this.onSubChange = onSubChange;
    }

    getOnCamFinished(): ComponentHook | null {
        return this.onCamFinished;
    }

    setOnCamFinished(onCamFinished: ComponentHook | null): void {
        this.onCamFinished = onCamFinished;
    }

    setOnResize(onResize: ComponentHook | null): void {
        this.onResize = onResize;
    }

    getOnResize(): ComponentHook | null {
        return this.onResize;
    }

    getOnPlayerGroupTransmit(): ComponentHook | null {
        return this.onPlayerGroupTransmit;
    }

    setOnPlayerGroupTransmit(onPlayerGroupTransmit: ComponentHook | null): void {
        this.onPlayerGroupTransmit = onPlayerGroupTransmit;
    }

    getOnPlayerGroupVarpTransmit(): ComponentHook | null {
        return this.onPlayerGroupVarpTransmit;
    }

    setOnPlayerGroupVarpTransmit(onPlayerGroupVarpTransmit: ComponentHook | null): void {
        this.onPlayerGroupVarpTransmit = onPlayerGroupVarpTransmit;
    }

    getOnCameraUpdateTransmit(): ComponentHook | null {
        return this.onCameraUpdateTransmit;
    }

    setOnCameraUpdateTransmit(onCameraUpdateTransmit: ComponentHook | null): void {
        this.onCameraUpdateTransmit = onCameraUpdateTransmit;
    }

    getMouseOver(): boolean {
        return this.mouseOver;
    }

    member6498(mouseOver: boolean): void {
        this.mouseOver = mouseOver;
    }

    getPressed(): boolean {
        return this.pressed;
    }

    member6500(pressed: boolean): void {
        this.pressed = pressed;
    }

    getLastTransmitCycle(): number {
        return this.lastTransmitCycle;
    }

    member6502(lastTransmitCycle: number): void {
        this.lastTransmitCycle = lastTransmitCycle;
    }

    getVarChangeCount(): number {
        return this.varChangeCount;
    }

    member6504(varChangeCount: number): void {
        this.varChangeCount = varChangeCount;
    }

    getInventoryChangeCount(): number {
        return this.inventoryChangeCount;
    }

    member6506(inventoryChangeCount: number): void {
        this.inventoryChangeCount = inventoryChangeCount;
    }

    getStatChangeCount(): number {
        return this.statChangeCount;
    }

    member6508(statChangeCount: number): void {
        this.statChangeCount = statChangeCount;
    }

    getVarcChangeCount(): number {
        return this.varcChangeCount;
    }

    member6510(varcChangeCount: number): void {
        this.varcChangeCount = varcChangeCount;
    }

    getVarcStringChangeCount(): number {
        return this.varcStringChangeCount;
    }

    member6512(varcStringChangeCount: number): void {
        this.varcStringChangeCount = varcStringChangeCount;
    }

    getClanVarChangeCount(): number {
        return this.clanVarChangeCount;
    }

    member6514(clanVarChangeCount: number): void {
        this.clanVarChangeCount = clanVarChangeCount;
    }
}
