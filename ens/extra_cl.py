"""Ensayos 2 a 5 de Competencia Lectora, con textos originales."""
import cl_e2, cl_e3, cl_e4, cl_e5
def build():
    ens, tx = [], {}
    for k, mod in enumerate([cl_e2, cl_e3, cl_e4, cl_e5], start=2):
        qs = []
        for j, (title, body, items) in enumerate(mod.TEXTS):
            tid = f"e{k}t{j+1}"
            tx[tid] = f"<h4>{title}</h4>{body}"
            for t, p, c, a, b, d, ex in items:
                assert len({c, a, b, d}) == 4, (tid, p)
                qs.append({"t": t, "st": "Competencia Lectora", "p": p, "o": [c, a, b, d], "ex": ex, "tx": tid})
        assert len(qs) == 65, (k, len(qs))
        ens.append(qs)
    return {"ens": ens, "tx": tx}
