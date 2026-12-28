// Imitación local de Cloudflare D1 para las pruebas, sobre el SQLite que trae Node (22.5 o más nuevo).
const fs = require('fs'), path = require('path'), { DatabaseSync } = require('node:sqlite');
module.exports = function d1Falso() {
  const db = new DatabaseSync(':memory:'); db.exec(fs.readFileSync(path.join(__dirname, '..', 'db', 'd1.sql'), 'utf8'));
  const prep = (sql, args = []) => ({
    bind: (...a) => prep(sql, a),
    async first() { const r = db.prepare(sql).get(...args); return r ? { ...r } : null },
    async all() { return { results: db.prepare(sql).all(...args).map(x => ({ ...x })) } },
    async run() { const s = db.prepare(sql); if (/\bRETURNING\b/i.test(sql)) { const results = s.all(...args).map(x => ({ ...x })); return { results, meta: { changes: results.length } } }
      return { results: [], meta: { changes: Number(s.run(...args).changes) } } }
  });
  return { sql: db, prepare: s => prep(s), async batch(L) { db.exec('BEGIN'); try { const o = []; for (const s of L) o.push(await s.run()); db.exec('COMMIT'); return o } catch (e) { db.exec('ROLLBACK'); throw e } } };
};
