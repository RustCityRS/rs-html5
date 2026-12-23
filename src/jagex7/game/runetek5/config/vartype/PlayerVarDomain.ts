// 858 bootstrap.bjs (module 238)
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import type { PacketLong } from '../../../../bytepacking/Packet';
import type { VarBitType } from './bit/VarBitType';
import type { VarType } from './VarType';

const LOCAL_UPDATE_DELAY = 500;
const SERVER_UPDATE_DELAY = 1;

export class PlayerVarDomain {
    private readonly serverValues = new Array<number>(10000);
    private readonly values = new Array<number | string | PacketLong>(10000);

    private pending: Record<number, { delayTime: number; fromServer: boolean }> = {};
    private questPoints: number | undefined;

    constructor(private readonly configProvider: typeof ConfigProvider) {}

    service() {
        const v = Date.now();
        for (const z in this.pending) {
            const x = parseInt(z);
            const y = this.pending[x];
            if (y.delayTime < v) {
                if (y.fromServer) {
                    this.values[x] = this.serverValues[x];
                    delete this.pending[x];
                    this.questPoints = undefined;
                    return x;
                } else {
                    delete this.pending[x];
                }
            }
        }
        return -1;
    }

    reset() {
        for (let v = 0; v < this.serverValues.length; v++) {
            this.serverValues[v] = 0;
            this.values[v] = 0;
        }
        this.questPoints = undefined;
        this.pending = {};
    }

    getVarBitValue(v: VarBitType) {
        return v.getVarbitValue(Number(this.values[v.getBaseVar().getID()]));
    }

    setVarBitValue(z: VarBitType, x: number) {
        try {
            const baseVar = z.getBaseVar();
            this.setVarValue(baseVar, z.setVarbitValue(Number(this.getVarValue(baseVar)), x));
        } catch (y) {}
    }

    setVarBitValueFromServer(y: VarBitType, x: number) {
        const baseVar = y.getBaseVar();
        this.setVarValueFromServer(baseVar, y.setVarbitValue(Number(this.serverValues[baseVar.getID()]), x));
    }

    getTotalQuestPoints() {
        if (this.questPoints) {
            return this.questPoints;
        }
        const questTypeList = this.configProvider.getQuestTypeList();
        const y = questTypeList.getCapacity();
        this.questPoints = 0;
        for (let v = 0; v < y; v++) {
            const x = questTypeList.list(v);
            if (x === null) {
                return null;
            }
            if (x.finishedQuest(this)) {
                this.questPoints += x.questPoints;
            }
        }
        return this.questPoints;
    }

    getVarValue(v: VarType) {
        return this.values[v.getID()];
    }

    setVarValue(v: VarType, x: string | number | PacketLong) {
        this.values[v.getID()] = x;
        this.questPoints = undefined;
        const y = this.pending[v.getID()];
        if (y !== undefined) {
            y.delayTime = Date.now() + LOCAL_UPDATE_DELAY;
            y.fromServer = false;
        } else {
            this.pending[v.getID()] = {
                delayTime: Date.now() + LOCAL_UPDATE_DELAY,
                fromServer: false
            };
        }
    }

    setVarValueFromServer(v: VarType, x: number) {
        this.serverValues[v.getID()] = x;
        const y = this.pending[v.getID()];
        if (y !== undefined) {
            if (y.delayTime !== SERVER_UPDATE_DELAY && !y.fromServer) {
                y.delayTime = Date.now() + LOCAL_UPDATE_DELAY;
                y.fromServer = true;
            }
        } else {
            this.pending[v.getID()] = {
                delayTime: Date.now() + SERVER_UPDATE_DELAY,
                fromServer: true
            };
        }
    }
}
