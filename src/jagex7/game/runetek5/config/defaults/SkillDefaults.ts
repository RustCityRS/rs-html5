// 858 bootstrap.bmx (module 242)
import type { Packet } from '../../../../bytepacking/Packet';
import { PlayerSkillXPTable } from './PlayerSkillXPTable';
import { PlayerSkill } from './PlayerSkill';

export class SkillDefaults {
    skills: PlayerSkill[] | null = null;
    tables: PlayerSkillXPTable[] | null = null;

    constructor(packet: Packet) {
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === 1) {
                this.decodeSkills(packet);
            } else if (opcode === 2) {
                this.decodeTables(packet);
            } else {
                throw new Error('1019 ' + opcode);
            }
        }
    }

    private decodeSkills(packet: Packet): void {
        const count = packet.g1();
        this.skills = new Array<PlayerSkill>(count);
        for (let i = 0; i < count; i++) {
            const id = packet.g1();
            const maxLevel = packet.g2();
            const flags = packet.g1();
            const members = (flags & 1) !== 0;
            const cappedLevel = (flags & 2) !== 0 ? packet.g1() : 0;
            const table = (flags & 4) !== 0 ? this.tables[packet.g1()] : PlayerSkillXPTable.DEFAULT;
            const baseLevel = (flags & 8) !== 0 ? packet.g1s() : 1;
            const active = packet.g1() === 1;
            this.skills[id] = new PlayerSkill(id, maxLevel, members, active, cappedLevel, table, baseLevel);
        }
    }

    private decodeTables(packet: Packet): void {
        this.tables = new Array<PlayerSkillXPTable>(packet.g1());
        for (let id = packet.g1(); id !== 255; id = packet.g1()) {
            const thresholds = new Array<number>(packet.g2());
            for (let level = 0; level < thresholds.length; level++) {
                thresholds[level] = packet.g4();
            }
            this.tables[id] = new PlayerSkillXPTable(thresholds);
        }
    }
}
