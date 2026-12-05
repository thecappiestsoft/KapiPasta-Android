/* Weryfikacja treści w emulatorze (wywoływane przez tools/verify.py). VERIFY(jobs) -> wyniki w tej samej kolejności. */
window.VERIFY = async function (jobs) {
  KD.silent = true;
  const out = [];
  for (const j of jobs) {
    let r;
    try {
      const opts = Object.assign({ uiLang: j.lg }, j.opts || {});
      if (j.kind === 'out') {
        const c = await KD.check(j.files, j.cid, j.steps, opts);
        r = { ok: c.pass, err: c.err, results: c.results, val: c.pass ? KD.readOut(j.read) : null };
      } else {
        const c = await KD.check(j.files, j.cid, j.steps, opts);
        r = { ok: c.pass, err: c.err, results: c.results };
      }
    } catch (e) { r = { ok: false, err: { kind: 'internal', msg: String(e && e.stack || e) } }; }
    out.push(r);
  }
  KD.stop();
  return out;
};
