// 858 bootstrap.bwe (module 754)
import type { Component } from '../../game/runetek5/config/iftype/Component';
import type { Client } from '../../../Client';
import type { VarType } from '../../game/runetek5/config/vartype/VarType';
import type { VarBitType } from '../../game/runetek5/config/vartype/bit/VarBitType';
import { LinkedList } from '../../datastructure/LinkedList';
import { ClientState } from '../ClientState';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';

export class DelayedStateChange {
    static incrementVerifyID() {
        verifyID++;
        verifyIDChanged = true;
    }

    static init(gameClient: typeof Client) {
        client = gameClient;
        DelayedStateChange.changeMainState(undefined, undefined);
    }

    static changeMainState(ak: number, aj: number) {
        if (aj !== ClientState.member7085 && ak !== ClientState.member7085) {
            immediate.reset();
            delayed.reset();
            for (let ai = 0; ai < changes.length; ai++) {
                changes[ai] = {};
            }
            verifyID = 0;
            verifyIDChanged = false;
        }
    }

    static mainLogic() {
        for (let al = immediate.getFirst(); al !== null; al = immediate.getNext()) {
            applyChange(al);
        }
        const aj = Date.now();
        for (let al = delayed.getFirst(); al !== null; al = delayed.getNext()) {
            if (al.setTime <= aj) {
                applyChange(al);
            }
        }
        if (verifyIDChanged) {
            const connection = client.connectionManager.getConnection();
            if (connection !== undefined) {
                const message = connection.createGameMessage(ClientProt.TRANSMITVAR_VERIFYID);
                message.packet.p4(verifyID);
                connection.sendClientMessage(message);
                verifyIDChanged = false;
            }
        }
    }

    static setVarcInt(fromServer: boolean, variable: VarType, value?: number) {
        const al = getChange(ad, variable.getID());
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = value;
        } else {
            al.schedule();
        }
    }

    static setVarBit(fromServer: boolean, varBit: VarBitType, value?: number) {
        const al = getChange(ad, varBit.getBaseVar().getID());
        if (fromServer) {
            al.queueServerChange();
            if (created) {
                al.numberValue = client.gameStateManager.member9649().getVarBitBase(varBit.getBaseVar());
            }
            al.numberValue = varBit.setVarbitValue(al.numberValue, value);
        } else {
            al.schedule();
        }
    }

    static setVarcString(fromServer: boolean, variable: VarType, value?: string) {
        const al = getChange(q, variable.getID());
        if (fromServer) {
            al.queueServerChange();
            al.stringValue = value;
        } else {
            al.schedule();
        }
    }

    static setComponentText(fromServer: boolean, componentId: number, text?: string) {
        const al = getChange(Z, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.stringValue = text;
        } else {
            al.schedule();
        }
    }

    static setComponentColour(fromServer: boolean, componentId: number, colour?: number) {
        const al = getChange(e, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = colour;
        } else {
            al.schedule();
        }
    }

    static setComponentHidden(fromServer: boolean, componentId: number, hidden?: boolean) {
        const al = getChange(d, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.booleanValue = hidden;
        } else {
            al.schedule();
        }
    }

    static setComponentGraphic(fromServer: boolean, componentId: number, graphicId?: number) {
        const al = getChange(c, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = graphicId;
        } else {
            al.schedule();
        }
    }

    static getVerifyID() {
        return verifyID;
    }

    static member9416(fromServer: boolean, x?: number, z?: number) {
        const al = getChange(W, 0);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = x;
            al.secondValue = z;
        } else {
            al.schedule();
        }
    }

    static setComponentModel(fromServer: boolean, componentId: number, modelType?: number, modelId?: number, auxiliaryId?: number) {
        const am = getChange(af, componentId);
        if (fromServer) {
            am.queueServerChange();
            am.numberValue = modelId;
            am.secondValue = modelType;
            am.thirdValue = auxiliaryId;
        } else {
            am.schedule();
        }
    }

    static setComponentScrollPos(fromServer: boolean, componentId: number, scrollY?: number) {
        const al = getChange(i, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = scrollY;
        } else {
            al.schedule();
        }
    }

    static setComponentModelAnimation(fromServer: boolean, componentId: number, sequenceId?: number) {
        const al = getChange(o, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = sequenceId;
        } else {
            al.schedule();
        }
    }

    static setComponentModelAngles(fromServer: boolean, componentId: number, angleX?: number, angleY?: number, zoom?: number) {
        const an = getChange(O, componentId);
        if (fromServer) {
            an.queueServerChange();
            an.numberValue = angleX;
            an.secondValue = angleY;
            an.thirdValue = zoom;
        } else {
            an.schedule();
        }
    }

    static setComponentModelOffsets(fromServer: boolean, componentId: number, offsetX?: number, offsetY?: number, angleZ?: number) {
        const an = getChange(ag, componentId);
        if (fromServer) {
            an.queueServerChange();
            an.numberValue = offsetX;
            an.secondValue = offsetY;
            an.thirdValue = angleZ;
        } else {
            an.schedule();
        }
    }

    static setComponentPosition(fromServer: boolean, componentId: number, x?: number, y?: number) {
        const al = getChange(m, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = x;
            al.secondValue = y;
        } else {
            al.schedule();
        }
    }

    static setComponentObject(fromServer: boolean, componentId: number, objId?: number, count?: number) {
        const am = getChange(r, componentId);
        if (fromServer) {
            am.queueServerChange();
            am.numberValue = objId;
            am.secondValue = count;
        } else {
            am.schedule();
        }
    }

    static setComponentFont(fromServer: boolean, componentId: number, fontId?: number) {
        const al = getChange(z, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.numberValue = fontId;
        } else {
            al.schedule();
        }
    }

    static setComponentFontMono(fromServer: boolean, componentId: number, enabled?: boolean) {
        const al = getChange(g, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.booleanValue = enabled;
        } else {
            al.schedule();
        }
    }

    static setComponentRetexture(fromServer: boolean, componentId: number, index: number, source?: number, destination?: number) {
        const an = getChange(n, componentId, index);
        if (fromServer) {
            an.queueServerChange();
            an.numberValue = source;
            an.secondValue = destination;
        } else {
            an.schedule();
        }
    }

    static setComponentRecolour(fromServer: boolean, componentId: number, index: number, source?: number, destination?: number) {
        const an = getChange(a, componentId, index);
        if (fromServer) {
            an.queueServerChange();
            an.numberValue = source;
            an.secondValue = destination;
        } else {
            an.schedule();
        }
    }

    static setComponentTextAntiMacro(fromServer: boolean, componentId: number, enabled?: boolean) {
        const al = getChange(X, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.booleanValue = enabled;
        } else {
            al.schedule();
        }
    }

    static setComponentClickMask(fromServer: boolean, componentId: number, enabled?: boolean) {
        const al = getChange(j, componentId);
        if (fromServer) {
            al.queueServerChange();
            al.booleanValue = enabled;
        } else {
            al.schedule();
        }
    }
}
const ad = 1;
const q = 2;
const Z = 3;
const af = 4;
const o = 5;
const e = 6;
const d = 7;
const O = 8;
const r = 9;
const ag = 10;
const m = 11;
const i = 12;
const c = 13;
const W = 14;
const z = 15;
const a = 17;
const n = 18;
const g = 19;
const j = 20;
const X = 21;
const Y = 1000 / 2;
let client: typeof Client;
let verifyID = 0;

let verifyIDChanged = false;
const immediate = new LinkedList<DelayedStateChangeInstance>();
const delayed = new LinkedList<DelayedStateChangeInstance>();
const changes = new Array<Record<number, DelayedStateChangeInstance | undefined>>(25);

function applyChange(ar: DelayedStateChangeInstance) {
    let ax: VarType | null;
    let aq: Component | null;
    let am: Float32Array;

    let ao = true;
    if (ar.fromServer) {
        if (ar.type === ad) {
            ax = client.configProvider.getVarType(VarDomainType.CLIENT, ar.id);
            client.gameStateManager.member9649().setVarValue(ax, ar.numberValue);
            client.transmissionManager.setVarcTransmitted(ar.id);
        } else if (ar.type === q) {
            ax = client.configProvider.getVarType(VarDomainType.CLIENT, ar.id);
            client.gameStateManager.member9649().setVarValue(ax, ar.stringValue);
            client.transmissionManager.setVarcStringTransmitted(ar.id);
        } else if (ar.type === Z) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else {
                aq.setText(ar.stringValue);
            }
        } else if (ar.type === e) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else {
                aq.setColour(ar.numberValue);
            }
        } else if (ar.type === d) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else {
                aq.setHidden(ar.booleanValue);
            }
        } else if (ar.type === c) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else {
                aq.setGraphicId(ar.numberValue);
            }
        } else if (ar.type === W) {
            client.minimapOverlay.member9415(ar.numberValue, ar.secondValue, true);
        } else if (ar.type === af) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel()) {
                aq.setModelId(ar.numberValue);
                if (ar.secondValue !== undefined) {
                    aq.setModelType(ar.secondValue);
                }
                if (ar.thirdValue !== undefined) {
                    aq.setModelExtraId(ar.thirdValue);
                }
                aq.setNpcCustomisation(undefined);
            }
        } else if (ar.type === o) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel()) {
                aq.setModelSequence(ar.numberValue);
            }
        } else if (ar.type === O) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel()) {
                am = aq.getModelAngles();
                am[0] = ar.numberValue;
                am[1] = ar.secondValue;
                aq.setModelZoom(ar.thirdValue);
                if (aq.getObjId() !== -1) {
                    if (aq.getModelWidth() > 0) {
                        aq.setModelZoom((aq.getModelZoom() * 32) / aq.getModelWidth());
                    } else if (aq.getDataWidth() > 0) {
                        aq.setModelZoom((aq.getModelZoom() * 32) / aq.getDataWidth());
                    }
                }
            }
        } else if (ar.type === ag) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel()) {
                const ak = aq.getModelOffsets();
                ak[0] = ar.numberValue;
                ak[1] = ar.secondValue;
                am = aq.getModelAngles();
                am[2] = ar.thirdValue;
            }
        } else if (ar.type === m) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else {
                aq.setModeX(0);
                aq.setCurrentX(ar.numberValue);
                aq.setDataX(ar.numberValue);
                aq.setModeY(0);
                aq.setCurrentY(ar.secondValue);
                aq.setDataY(ar.secondValue);
            }
        } else if (ar.type === r) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel() || aq.isText() || aq.isSprite()) {
                aq.setObjId(ar.numberValue);
                aq.setObjCount(ar.secondValue);
            }
        } else if (ar.type === i) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isLayer()) {
                let ap = ar.numberValue;
                if (ap > aq.getScrollHeight() - aq.getCurrentHeight()) {
                    ap = aq.getScrollHeight() - aq.getCurrentHeight();
                }
                if (ap < 0) {
                    ap = 0;
                }
                if (aq.getScrollY() !== ap) {
                    aq.setScrollY(ap);
                }
            }
        } else if (ar.type === z) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isText()) {
                const au = ar.numberValue;
                aq.setFontId(au);
            }
        } else if (ar.type === n) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel()) {
                aq.setRetexture(ar.slot, ar.numberValue, ar.secondValue);
            }
        } else if (ar.type === a) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isModel()) {
                aq.setRecolour(ar.slot, ar.numberValue, ar.secondValue);
            }
        } else if (ar.type === g) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isText()) {
                const aj = ar.booleanValue;
                aq.setFontMono(aj);
            }
        } else if (ar.type === X) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isText()) {
                const al = ar.booleanValue;
                aq.setAntiMacro(al);
            }
        } else if (ar.type === j) {
            aq = client.interfaceManager.getInterfaceList().getStaticComponent(ar.id);
            if (aq === null) {
                ao = false;
            } else if (aq.isSprite()) {
                const av = ar.booleanValue;
                aq.setClickMask(av);
            }
        }
    }
    if (ao) {
        if (ar.queuedDelayed) {
            delayed.unlink(ar);
            ar.queuedDelayed = false;
        }
        if (ar.queuedImmediate) {
            immediate.unlink(ar);
            ar.queuedImmediate = false;
        }
        changes[ar.type][ar.key] = undefined;
    }
}
let created = false;

function getChange(type: number, id: number, slot = 0) {
    // The slot occupies the high 32 bits. A bitwise OR would discard it in JavaScript.
    const key = slot * 0x100000000 + (id >>> 0);
    let change = changes[type][key];
    created = change === undefined;
    if (created) {
        change = new DelayedStateChangeInstance(type, id, slot, key);
        changes[type][key] = change;
    }
    return change;
}

class DelayedStateChangeInstance {
    readonly type: number;
    readonly id: number;

    readonly slot: number;
    readonly key: number;

    queuedDelayed: boolean = false;
    queuedImmediate: boolean = false;
    setTime: number | undefined;
    fromServer: boolean = false;

    numberValue?: number;
    stringValue?: string;
    booleanValue?: boolean;
    secondValue?: number;
    thirdValue?: number;

    constructor(type: number, id: number, slot: number, key: number) {
        this.type = type;
        this.id = id;
        this.slot = slot;
        this.key = key;
    }

    schedule() {
        this.setTime = Date.now() + Y;
        if (this.queuedDelayed) {
            delayed.unlink(this);
            this.queuedDelayed = false;
        }
        if (this.queuedImmediate) {
            immediate.unlink(this);
            this.queuedImmediate = false;
        }
        delayed.addLast(this);
        this.queuedDelayed = true;
    }

    queueServerChange() {
        this.fromServer = true;
        if (this.setTime === undefined) {
            if (this.queuedDelayed) {
                delayed.unlink(this);
                this.queuedDelayed = false;
            }
            if (this.queuedImmediate) {
                immediate.unlink(this);
                this.queuedImmediate = false;
            }
            immediate.addLast(this);
            this.queuedImmediate = true;
        }
    }
}
