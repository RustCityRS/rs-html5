//! JS5 changes for the two copies of the transport. The main script
//! includes its own worker fallback. Both copies must agree on message fields.
mod cache;
mod disk;
mod public_key;
mod worker;

use crate::fixes::edit::{Edits, edit};
use anyhow::Result;
pub(crate) use public_key::PublicKey;

pub(super) fn compression(source: &str) -> Result<String> {
    edit("Js5Compression", source, worker::compression)
}

pub(super) fn signed_master_index(source: &str) -> Result<String> {
    edit("Client", source, cache::client)
}

pub fn repair(label: &str, source: &str) -> Result<Option<String>> {
    let fix: fn(&mut Edits<'_>) -> Result<()> = match label {
        "Js5WorkerThread" => worker::thread,
        "Js5MasterIndex" => cache::master,
        "Js5Index" => cache::index,
        "Js5ResourceProvider" => |js| {
            cache::provider(js)?;
            disk::provider(js)
        },
        "Js5DiskCache" => disk::cache,
        "Js5Preloader" => cache::preloader,
        _ => return Ok(None),
    };
    edit(label, source, fix).map(Some)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn edits_only_the_master_index_decoder() {
        let body = "function decode(j) { j.setPos(5); var c = Packet(0); return j; }";
        let patched = repair("Js5MasterIndex", body).unwrap().unwrap();
        assert!(patched.contains("verifyJs5MasterSignature(j.getArray(), end, x, u, BigInt)"));
        assert!(patched.contains("return j;"));
        assert!(repair("Other", body).unwrap().is_none());
        assert!(repair("Js5MasterIndex", &format!("{body} {body}")).is_err());
        assert!(repair("Js5MasterIndex", &format!("/* {body} */")).is_err());
    }

    #[test]
    fn validates_lzma_before_allocating_output() {
        let body = "function decode(m) {
            d.COMPRESSION_LZMA = g;
            d.COMPRESSION_GZIP = h;
            var n = m.g1();
            var k = m.g4s();
            var j = m.g4s();
            var i = new ArrayBuffer(j);
            if (n === a) {
                Bz2Decoder.decompress(i, j, m.getData(), k, 9);
            } else if (n === h) {
                Inflater.inflate(i, m.getData(), 9);
            } else if (n === g) { throw new Error('980 '); }
        }";
        let output = compression(body).unwrap();
        assert!(
            output.find("decompressLzma(").unwrap() < output.find("new ArrayBuffer(j)").unwrap()
        );
        assert!(!output.contains("980 "));
        assert!(compression(&output).is_err());
    }
}
