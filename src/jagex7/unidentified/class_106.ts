import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.ev.a
let field_5673: typeof Client;

// 783 obf: bootstrap.ev.b
// 783 obf: bootstrap.ev
export class class_106 {
    private constructor() {}

    // 783 obf: bootstrap.ev._bg
    static method_1(arg0: typeof Client): void {
        field_5673 = arg0;
    }
}

// 783 obf: bootstrap.bfl._qnv._bbq
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_5673.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2443);
    (var3 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(var1.length + 1);
    (var3 as { packet: { method_465: (arg0: string & { length: number }) => void } }).packet.method_465(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qmx._bbq
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._usu
        field_824: number[];
    }
): void => {
    let var1 = arg0.field_824[--arg0.field_825];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1587 ');
    }
    var2 = var1;
    const var3 = field_5673.field_2649.method_2620();
    const var4 = var3.method_2172(ClientProt.field_2428);
    (var4 as { packet: { method_458: (arg0: number) => void } }).packet.method_458(var2);
    var3.method_2173(var4);
};

// 783 obf: bootstrap.bfl._qnt._bbq
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5673.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2460);
    (var3 as { packet: { method_456: (arg0: number) => void } }).packet.method_456(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qmz._bbq
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_5673.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2432);
    (var3 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(var1.length + 1);
    (var3 as { packet: { method_465: (arg0: string & { length: number }) => void } }).packet.method_465(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qnf._bbq
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5673.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2439);
    (var3 as { packet: { method_456: (arg0: number) => void } }).packet.method_456(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qna._bbq
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_824[--arg0.field_825];
    const var2 = field_5673.field_2649.method_2620();
    const var3 = var2.method_2172(ClientProt.field_2442);
    (var3 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(var1.length + 1);
    (var3 as { packet: { method_465: (arg0: string & { length: number }) => void } }).packet.method_465(var1);
    var2.method_2173(var3);
};

// 783 obf: bootstrap.bfl._qnb._bbq
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_5673.field_2649.method_2620();
    const var2 = var1.method_2172(ClientProt.field_2473);
    var1.method_2173(var2);
};
