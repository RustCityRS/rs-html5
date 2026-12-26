import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.dl.a
let field_6536: typeof Client;

// 789 obf: bootstrap.dl.b
// 789 obf: bootstrap.dl
export class class_125 {
    private constructor() {}

    // 789 obf: bootstrap.dl._bi
    static method_27(arg0: typeof Client): void {
        field_6536 = arg0;
    }
}

// 789 obf: bootstrap.ww._qwi._bbn
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = field_6536.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2325);
    (var3 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(var1.length + 1);
    (var3 as { packet: { method_287: (arg0: string & { length: number }) => void } }).packet.method_287(var1);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qvn._bbn
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vey
        field_2155: number[];
    }
): void => {
    let var1 = arg0.field_2155[--arg0.field_2156];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1127 ');
    }
    var2 = var1;
    const var3 = field_6536.field_2370.method_2081();
    const var4 = var3.method_2082(ClientProt.field_2310);
    (var4 as { packet: { method_196: (arg0: number) => void } }).packet.method_196(var2);
    var3.method_2083(var4);
};

// 789 obf: bootstrap.ww._qwg._bbn
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6536.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2344);
    (var3 as { packet: { method_186: (arg0: number) => void } }).packet.method_186(var1);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qvo._bbn
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = field_6536.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2313);
    (var3 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(var1.length + 1);
    (var3 as { packet: { method_287: (arg0: string & { length: number }) => void } }).packet.method_287(var1);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qvv._bbn
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6536.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2321);
    (var3 as { packet: { method_186: (arg0: number) => void } }).packet.method_186(var1);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qvq._bbn
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2155[--arg0.field_2156];
    const var2 = field_6536.field_2370.method_2081();
    const var3 = var2.method_2082(ClientProt.field_2324);
    (var3 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(var1.length + 1);
    (var3 as { packet: { method_287: (arg0: string & { length: number }) => void } }).packet.method_287(var1);
    var2.method_2083(var3);
};

// 789 obf: bootstrap.ww._qvs._bbn
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_6536.field_2370.method_2081();
    const var2 = var1.method_2082(ClientProt.field_2357);
    var1.method_2083(var2);
};
