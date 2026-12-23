// 858 bootstrap.cag (module 774)
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import type { PlayerStats } from '../../player/PlayerStats';
import type { QuestTypeList } from './QuestTypeList';
import type { ConfigParams } from '../ConfigDecode';
import type { Packet } from '../../../../bytepacking/Packet';
import { VarDomainType } from '../vartype/constants/VarDomainType';

export class QuestType {
    readonly id: number;
    readonly questTypeList: QuestTypeList;

    name = '';
    sortName: string | undefined;
    type = 0;
    difficulty = 0;
    members = false;
    questPoints = 0;
    icon = -1;

    progressVarps: number[] | undefined;
    varpStartValues: number[] | undefined;
    varpFinishValues: number[] | undefined;
    progressVarbits: number[] | undefined;
    varbitStartValues: number[] | undefined;
    varbitFinishValues: number[] | undefined;

    questRequirements: number[] | undefined;
    questPointsRequired: number | undefined;
    skillRequirements: number[] | undefined;
    skillLevels: number[] | undefined;
    varpRequirements: number[] | undefined;
    varpMinValues: number[] | undefined;
    varpMaxValues: number[] | undefined;
    varpRequirementNames: string[] | undefined;
    varbitRequirements: number[] | undefined;
    varbitMinValues: number[] | undefined;
    varbitMaxValues: number[] | undefined;
    varbitRequirementNames: string[] | undefined;

    opcode5Id = -1;
    opcode10Ids: number[] | undefined;
    opcode12Value: number | undefined;
    params: ConfigParams | undefined;

    constructor(id: number, list: QuestTypeList) {
        this.id = id;
        this.questTypeList = list;
    }

    decode(packet: Packet): void {
        let previousOpcode = -1;
        while (true) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('889 ' + this.id + '889 ' + previousOpcode);
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
            previousOpcode = opcode;
        }
    }

    decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.name = packet.gjstr(true);
        } else if (opcode === 2) {
            this.sortName = packet.gjstr(true);
        } else if (opcode === 3) {
            const count = packet.g1();
            this.progressVarps = new Array(count);
            this.varpStartValues = new Array(count);
            this.varpFinishValues = new Array(count);
            for (let index = 0; index < count; index++) {
                this.progressVarps[index] = packet.g2();
                this.varpStartValues[index] = packet.g4();
                this.varpFinishValues[index] = packet.g4();
            }
        } else if (opcode === 4) {
            const count = packet.g1();
            this.progressVarbits = new Array(count);
            this.varbitStartValues = new Array(count);
            this.varbitFinishValues = new Array(count);
            for (let index = 0; index < count; index++) {
                this.progressVarbits[index] = packet.g2();
                this.varbitStartValues[index] = packet.g4();
                this.varbitFinishValues[index] = packet.g4();
            }
        } else if (opcode === 5) {
            this.opcode5Id = packet.g2();
        } else if (opcode === 6) {
            this.type = packet.g1();
        } else if (opcode === 7) {
            this.difficulty = packet.g1();
        } else if (opcode === 8) {
            this.members = true;
        } else if (opcode === 9) {
            this.questPoints = packet.g1();
        } else if (opcode === 10) {
            const count = packet.g1();
            this.opcode10Ids = new Array(count);
            for (let index = 0; index < count; index++) {
                this.opcode10Ids[index] = packet.g4();
            }
        } else if (opcode === 12) {
            this.opcode12Value = packet.g4();
        } else if (opcode === 13) {
            const count = packet.g1();
            this.questRequirements = new Array(count);
            for (let index = 0; index < count; index++) {
                this.questRequirements[index] = packet.g2();
            }
        } else if (opcode === 14) {
            const count = packet.g1();
            this.skillRequirements = new Array(count);
            this.skillLevels = new Array(count);
            for (let index = 0; index < count; index++) {
                this.skillRequirements[index] = packet.g1();
                this.skillLevels[index] = packet.g1();
            }
        } else if (opcode === 15) {
            this.questPointsRequired = packet.g2();
        } else if (opcode === 17) {
            this.icon = packet.gSmart2or4null();
        } else if (opcode === 18) {
            const count = packet.g1();
            this.varpRequirements = new Array(count);
            this.varpMinValues = new Array(count);
            this.varpMaxValues = new Array(count);
            this.varpRequirementNames = new Array(count);
            for (let index = 0; index < count; index++) {
                this.varpRequirements[index] = packet.g4();
                this.varpMinValues[index] = packet.g4();
                this.varpMaxValues[index] = packet.g4();
                this.varpRequirementNames[index] = packet.gjstr();
            }
        } else if (opcode === 19) {
            const count = packet.g1();
            this.varbitRequirements = new Array(count);
            this.varbitMinValues = new Array(count);
            this.varbitMaxValues = new Array(count);
            this.varbitRequirementNames = new Array(count);
            for (let index = 0; index < count; index++) {
                this.varbitRequirements[index] = packet.g4();
                this.varbitMinValues[index] = packet.g4();
                this.varbitMaxValues[index] = packet.g4();
                this.varbitRequirementNames[index] = packet.gjstr();
            }
        } else if (opcode === 249) {
            const count = packet.g1();
            this.params = [];
            for (let index = 0; index < count; index++) {
                const isString = packet.g1() === 1;
                const key = packet.g3();
                if (isString) {
                    this.params[key] = packet.gjstr();
                } else {
                    this.params[key] = packet.g4s();
                }
            }
        }
    }

    postDecode() {
        if (this.sortName === undefined) {
            this.sortName = this.name;
        }
    }

    getParam(id: number, fallback: string): string;
    getParam(id: number, fallback: number): number;
    getParam(id: number, fallback: string | number): string | number;
    getParam(id: number, fallback: number | string): number | string {
        return this.params?.[id] ?? fallback;
    }

    startedQuest(vars: PlayerVarDomain): boolean {
        return this.hasProgress(vars, this.varpStartValues, this.varbitStartValues);
    }

    finishedQuest(vars: PlayerVarDomain): boolean {
        return this.hasProgress(vars, this.varpFinishValues, this.varbitFinishValues);
    }

    private hasProgress(vars: PlayerVarDomain, varpValues: number[] | undefined, varbitValues: number[] | undefined): boolean {
        if (this.progressVarps !== undefined) {
            for (let i = 0; i < this.progressVarps.length; i++) {
                const varp = this.questTypeList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.progressVarps[i]);
                if (varp !== null && Number(vars.getVarValue(varp)) >= varpValues[i]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let i = 0; i < this.progressVarbits.length; i++) {
                const varbit = this.questTypeList.getVarTypeProvider().getVarBitType(this.progressVarbits[i]);
                if (varbit !== null && vars.getVarBitValue(varbit) >= varbitValues[i]) {
                    return true;
                }
            }
        }
        return false;
    }

    allRequirementsMet(vars: PlayerVarDomain, stats: PlayerStats): boolean {
        if (!this.pointsRequirementMet(vars)) {
            return false;
        }
        for (let i = 0; i < (this.skillRequirements?.length ?? 0); i++) {
            if (!this.statRequirementMet(stats, i)) {
                return false;
            }
        }
        for (let i = 0; i < (this.questRequirements?.length ?? 0); i++) {
            if (!this.questRequirementMet(vars, i)) {
                return false;
            }
        }
        for (let i = 0; i < (this.varpRequirements?.length ?? 0); i++) {
            if (!this.varpRequirementMet(vars, i)) {
                return false;
            }
        }
        for (let i = 0; i < (this.varbitRequirements?.length ?? 0); i++) {
            if (!this.varbitRequirementMet(vars, i)) {
                return false;
            }
        }
        return true;
    }

    pointsRequirementMet(vars: PlayerVarDomain): boolean {
        const points = vars.getTotalQuestPoints();
        return this.questPointsRequired === undefined || points >= this.questPointsRequired;
    }

    statRequirementMet(stats: PlayerStats, index: number): boolean {
        if (this.skillRequirements === undefined || index < 0 || index >= this.skillRequirements.length) {
            return false;
        }
        return stats.member9532(this.skillRequirements[index]) >= this.skillLevels[index];
    }

    questRequirementMet(vars: PlayerVarDomain, index: number): boolean {
        if (this.questRequirements === undefined || index < 0 || index >= this.questRequirements.length) {
            return false;
        }
        return this.questTypeList.list(this.questRequirements[index]).finishedQuest(vars);
    }

    varpRequirementMet(vars: PlayerVarDomain, index: number): boolean {
        if (this.varpRequirements === undefined || index < 0 || index >= this.varpRequirements.length) {
            return false;
        }
        const varp = this.questTypeList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.varpRequirements[index]);
        const value = Number(vars.getVarValue(varp));
        return !(value < this.varpMinValues[index] || value > this.varpMaxValues[index]);
    }

    varbitRequirementMet(vars: PlayerVarDomain, index: number): boolean {
        if (this.varbitRequirements === undefined || index < 0 || index >= this.varbitRequirements.length) {
            return false;
        }
        const varbit = this.questTypeList.getVarTypeProvider().getVarBitType(this.varbitRequirements[index]);
        const value = vars.getVarBitValue(varbit);
        return !(value < this.varbitMinValues[index] || value > this.varbitMaxValues[index]);
    }
}
