import type { Client } from '../../Client';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bwd.a
let field_6409: typeof Client;

// 780 obf: bootstrap.bwd.b
// 780 obf: bootstrap.bwd
export class class_95 {
    private constructor() {}

    // 780 obf: bootstrap.bwd._bi
    static method_7(arg0: typeof Client): void {
        field_6409 = arg0;
    }
}

// 780 obf: bootstrap.bfm._qod._bce
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6409.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1803);
    (var3.packet as { method_286: (arg0: number) => void }).method_286(var1.length + 1);
    (var3.packet as { method_297: (arg0: string & { length: number }) => void }).method_297(var1);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qnk._bce
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._urk
        field_2000: number[];
    }
): void => {
    let var1 = arg0.field_2000[--arg0.field_2001];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1303 ');
    }
    var2 = var1;
    const var3 = field_6409.field_2013.method_1555();
    const var4 = var3.method_1557(ClientProt.field_1788);
    (var4.packet as { method_290: (arg0: number) => void }).method_290(var2);
    var3.method_1558(var4);
};

// 780 obf: bootstrap.bfm._qoc._bce
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6409.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1820);
    (var3.packet as { method_288: (arg0: number) => void }).method_288(var1);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qnm._bce
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6409.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1792);
    (var3.packet as { method_286: (arg0: number) => void }).method_286(var1.length + 1);
    (var3.packet as { method_297: (arg0: string & { length: number }) => void }).method_297(var1);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qnq._bce
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6409.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1799);
    (var3.packet as { method_288: (arg0: number) => void }).method_288(var1);
    var2.method_1558(var3);
};

// 780 obf: bootstrap.bfm._qno._bce
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2000[--arg0.field_2001];
    const var2 = field_6409.field_2013.method_1555();
    const var3 = var2.method_1557(ClientProt.field_1802);
    (var3.packet as { method_286: (arg0: number) => void }).method_286(var1.length + 1);
    (var3.packet as { method_297: (arg0: string & { length: number }) => void }).method_297(var1);
    var2.method_1558(var3);
};
