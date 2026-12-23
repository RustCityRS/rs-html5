use super::{Edits, Result};

pub(super) fn client(js: &mut Edits<'_>) -> Result<()> {
    // Signed JS5 uses the configured server key for both transports. An
    // unsigned cache requires an explicit null key, never a verification retry.
    let args = "J, O.getWSURL(), N, ClientParameters.MODE_GAME.value, F.getData(), Js5ResourceGroups._bj.length, Js5Archive, ClientParameters.LANG.value";
    js.replace(
        &format!("Js5ResourceProvider._bf({args});"),
        &format!(r#"const JS5_MASTER_INDEX_KEY = {{ exponent: PublicKeys.LOGIN_RSAE, modulus: PublicKeys.LOGIN_RSAM }};
Js5ResourceProvider._bf({args}, JS5_MASTER_INDEX_KEY);"#),
    )
}

pub(super) fn master(js: &mut Edits<'_>) -> Result<()> {
    // Keep the original metadata decoder and its unsigned disk/group sizes.
    // The placeholder RSA branch called two methods that never existed and
    // checked neither the marker nor the digest of the returned block.
    js.section(
        "j.setPos(5);",
        "var c = Packet(0);",
        r#"if (j.getSize() <= 5) {
    throw new Error('Truncated JS5 master index');
}
if (j.getArray()[0] !== 0) {
    throw new Error('Expected uncompressed JS5 master index');
}
j.setPos(5);
v = j.g1();
const end = j.getPos() + v * 80;
if (end > j.getSize()) {
    throw new Error('Truncated JS5 master index');
}
if (x !== null || u !== null) {
    verifyJs5MasterSignature(j.getArray(), end, x, u, BigInt);
}"#,
    )
}

pub(super) fn index(js: &mut Edits<'_>) -> Result<()> {
    js.replace(
        "this.groupCount = e.gSmart2or4();",
        r#"const requireBytes = count => {
    if (e.getRemaining() < count) {
        throw new Error('Truncated JS5 archive index');
    }
};
this.groupCount = e.gSmart2or4();
requireBytes(this.groupCount * 2);"#,
    )?;
    js.replace(
        "var o = this.highestGroupId + 1;",
        "requireBytes(this.groupCount * 4);\nvar o = this.highestGroupId + 1;",
    )?;
    js.replace(
        "throw new Error('1399 ');",
        r#"requireBytes(this.groupCount * 64);
for (const group of this.groupIds) {
    const digest = Packet(64);
    e.gArrayBuffer(digest.getData(), 0, 64);
    this.groupsWhirlpool[group] = digest;
}"#,
    )?;
    js.replace(
        "var d = new Int32Array(y);",
        "requireBytes(y * 2);\nvar d = new Int32Array(y);",
    )?;
    js.replace("if (h) {}", "requireBytes(0);")?;
    js.replace(
        "return this.groupsWhirlpool[c];",
        "return this.groupsWhirlpool[c] ?? null;",
    )
}

pub(super) fn provider(js: &mut Edits<'_>) -> Result<()> {
    js.replace("var v = null;", "let masterIndexKey = null;\nvar v = null;")?;
    js.replace(
        "(at, aq, av, ap, ar, au, ao, an)",
        "(at, aq, av, ap, ar, au, ao, an, verificationKey = null)",
    )?;
    js.replace("V = at;", r#"if (verificationKey !== null && (!verificationKey?.exponent || !verificationKey?.modulus)) {
    throw new Error('Incomplete JS5 public key');
}
masterIndexKey = verificationKey;
V = at;"#)?;
    js.replace_count(
        "_mqd: null",
        "_mqd: masterIndexKey === null ? null : masterIndexKey.exponent",
        2,
    )?;
    js.replace_count(
        "_mqe: null",
        "_mqe: masterIndexKey === null ? null : masterIndexKey.modulus",
        2,
    )?;
    for id in ["aq", "ap"] {
        let checksum = format!("archiveChecksum: v._mqb({id}).archiveChecksum");
        js.replace(&checksum,&format!("{checksum},\nexpectedDigest: masterIndexKey === null ? undefined : v._mqb({id})._mqi.getArray()"))?;
    }
    js.replace(
        "groupVersion: at.getVersion(ax)",
        "groupVersion: at.getVersion(ax),\nexpectedDigest: at._nht(ax)?.getArray()",
    )?;

    // Retire every worker response, including a failed or stale request,
    // before checking the current index. The next lookup can retry it.
    js.replace("Y--;", "")?;
    js.replace("delete h[an.data.archiveId][an.data.groupId];", "")?;
    js.replace("if (aw.groupBuffers !== null) {...",r#"Y--;
delete h[aw.archiveId][aw.groupId];
const archive = n.getByID(aw.archiveId);
const index = M[aw.archiveId];
if (!index || !aw.groupBuffers || aw.checksum === undefined || aw.checksum !== index.getCRC(aw.groupId)) {
    return;
}
const version = index.getVersion(aw.groupId);
const bytes = aw.groupBuffers[0];
if (aw.isUrgent) {
    ae(archive)._how(aw.archiveId, aw.groupId, version, aw.checksum, bytes);
}
D._how(archive, aw.groupId, bytes, aw.checksum, version);"#)
}

pub(super) fn preloader(js: &mut Edits<'_>) -> Result<()> {
    // Keep the factory, archive ordering, public methods and queue limit.
    // Track completed groups separately from groups that are still in flight.
    js.section(
        "var u = -1;",
        "var m = 0;",
        r#"let master = null;
let totalBytes = 0;
let archiveIndex = 0;
let groupIndex = 0;
const plan = [];
const pending = [];"#,
    )?;
    js.section(
        "var b = function() {...",
        "s.service = function() {...",
        r#"s.service = function() {
    if (!x) {
        return;
    }
    const current = q._ubi();
    if (current === null) {
        return;
    }
    if (master !== current) {
        s._blv();
        master = current;
        for (const archive of r) {
            const bytes = archive._njr();
            if (Number.isFinite(bytes) && bytes > 0) {
                plan.push({ archive, bytes, completed: 0 });
                totalBytes += bytes;
            }
        }
    }
    for (let i = pending.length - 1; i >= 0; i--) {
        const { entry, group } = pending[i];
        if (q._ubl(entry.archive, group) !== null) {
            entry.completed++;
            pending.splice(i, 1);
        }
    }
    while (pending.length < x && archiveIndex < plan.length) {
        const entry = plan[archiveIndex];
        entry.groups ??= q.getIndex(entry.archive)?._nhy();
        if (!entry.groups) {
            return;
        }
        if (groupIndex === entry.groups.length) {
            archiveIndex++;
            groupIndex = 0;
            continue;
        }
        const group = entry.groups[groupIndex++];
        if (q._ubl(entry.archive, group) === null) {
            pending.push({ entry, group });
        } else {
            entry.completed++;
        }
    }
};"#,
    )?;
    js.replace(
        "s._blv = function() {...",
        r#"s._blv = function() {
    master = null;
    totalBytes = archiveIndex = groupIndex = 0;
    plan.length = pending.length = 0;
};"#,
    )?;
    js.replace(
        "s._jcj = function() {...",
        r#"s._jcj = function() {
    if (!totalBytes) {
        return 0;
    }
    let loaded = 0;
    for (const { completed, groups, bytes } of plan) {
        if (!groups) {
            break;
        }
        loaded += completed === groups.length ? bytes : bytes * (completed / groups.length);
    }
    return Math.floor(loaded * 100 / totalBytes);
};"#,
    )
}
