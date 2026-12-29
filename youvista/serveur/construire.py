"""Écrit les règles Firebase de YouVista. Usage : python3 construire.py CODE_PATRON > regles.json
Le code patron ne doit jamais être enregistré dans ce dépôt, qui est public."""
import json, sys
CODE = sys.argv[1] if len(sys.argv) > 1 else "A-REMPLACER"
Y = "root.child('youvista')"
co = "auth != null"
libre = f"!{Y}.child('bannis').child(auth.uid).exists()"
ok = f"{co} && {libre}"
patron = f"{Y}.child('patron/uid').val() === auth.uid"
auteur = lambda v: f"({Y}.child('videos').child({v}).child('uid').val() === auth.uid || {Y}.child('liens').child({v}).child('uid').val() === auth.uid)"
existe = lambda v: f"({v}.matches(/^[a-z]{{2,16}}$/) || {Y}.child('videos').child({v}).exists() || {Y}.child('liens').child({v}).exists())"
haut = lambda n: "newData" + ".parent()" * n
val = "(data.exists() ? data.val() : 0)"
def texte(n, mini=0): return {".validate": f"newData.isString() && newData.val().length <= {n}" + (f" && newData.val().length >= {mini}" if mini else "")}
nombre, booleen = {".validate": "newData.isNumber()"}, {".validate": "newData.isBoolean()"}
date = {".validate": "newData.val() === (data.exists() ? data.val() : now)"}
ID = "/^m-[a-z0-9]{6,30}$/"
def fiche(autre, extra):
    return {".write": f"{co} && ((!data.exists() || data.child('uid').val() === auth.uid) && (!newData.exists() || {libre} && (!{Y}.child('{autre}').child($id).exists() || {Y}.child('{autre}').child($id).child('uid').val() === auth.uid)) || {patron} && !newData.exists())",
            ".validate": f"$id.matches({ID}) && newData.hasChildren(['uid','titre','lien','le'])",
            "uid": {".validate": "newData.val() === auth.uid"}, "titre": texte(100, 1), "texte": texte(5000), "cat": texte(30), "duree": nombre, "flash": booleen, "le": date,
            "lien": {".validate": "newData.isString() && newData.val().length <= 500 && newData.val().beginsWith('https://')"}, "tags": texte(500), "langue": texte(30), "licence": texte(10),
            "promo": booleen, "enfants": booleen, "sansCom": booleen, "p": booleen, **extra, "$x": {".validate": False}}
def couple(liste, n):  # un compteur ne bouge que si la personne ajoute ou retire vraiment son propre abonnement ou « j'aime »
    a, b = f"{Y}.child('{liste}').child(auth.uid).child($c).exists()", f"{haut(n)}.child('{liste}').child(auth.uid).child($c).exists()"
    return f"{co} && newData.isNumber() && (!{a} && {b} && newData.val() === {val} + 1 || {a} && !{b} && newData.val() === {val} - 1)"
def liste(compteur, extra=""):
    v = f"{Y}.child('{compteur}').child($c)"; av = f"({v}.exists() ? {v}.val() : 0)"; ap = f"{haut(3)}.child('{compteur}').child($c).val()"
    return {"$u": {".read": f"{co} && auth.uid === $u", "$c": {".write": f"{co} && auth.uid === $u && (!data.exists() && newData.val() === true && {ap} === {av} + 1 && {libre}{extra} || data.exists() && !newData.exists() && {ap} === {av} - 1)"}}}
R = {
  "patron": {"uid": {".read": True}, ".write": f"{co} && !data.exists()", ".validate": f"newData.child('uid').val() === auth.uid && newData.child('code').val() === '{CODE}'"},
  "profils": {".read": True, "$u": {".write": f"{co} && auth.uid === $u && (!newData.exists() || {libre})", ".validate": f"newData.hasChildren(['nom','at','le']) && {haut(2)}.child('pseudos').child(newData.child('at').val()).val() === auth.uid",
     "nom": texte(50, 1), "at": {".validate": "newData.isString() && newData.val().matches(/^[a-z0-9]{1,30}$/)"}, "texte": texte(1000), "teinte": nombre, "le": date, "rev": texte(12000), "$x": {".validate": False}}},
  "pseudos": {"$at": {".read": True, ".write": f"{co} && (!data.exists() && newData.val() === auth.uid || data.val() === auth.uid && !newData.exists())", ".validate": "$at.matches(/^[a-z0-9]{1,30}$/)"}},
  "videos": {".read": True, ".indexOn": ["le"], "$id": fiche("liens", {})},
  "liens": {"$id": {".read": f"!data.child('prog').exists() || data.child('prog').val() <= now || {co} && data.child('uid').val() === auth.uid", **fiche("videos", {"prog": nombre})}},
  "programmes": {".read": True, "$id": {".write": f"{co} && (!newData.exists() && (!data.exists() || {auteur('$id')} || {patron}) || newData.isNumber() && {haut(2)}.child('liens').child($id).child('uid').val() === auth.uid && newData.val() === {haut(2)}.child('liens').child($id).child('prog').val())"}},
  "pieces": {"$id": {".read": True, ".write": f"{co} && (!newData.exists() && (!data.exists() || {auteur('$id')} || {patron}) || {libre} && ({haut(2)}.child('videos').child($id).child('uid').val() === auth.uid || {haut(2)}.child('liens').child($id).child('uid').val() === auth.uid))",
     "img": {".validate": "newData.isString() && newData.val().length <= 120000 && newData.val().beginsWith('data:image/jpeg;base64,')"}, "st": texte(200000), "$x": {".validate": False}}},
  "vu": {"$u": {".read": f"{co} && auth.uid === $u", "$c": {".write": f"{co} && auth.uid === $u && (!newData.exists() || newData.val() === now && (!data.exists() || data.val() < now - 30000))"}}},
  "vues": {".read": True, "$c": {".write": f"{co} && (!newData.exists() && (!data.exists() || {auteur('$c')} || {patron}) || {libre} && {existe('$c')} && newData.val() === {val} + 1 && {haut(2)}.child('vu').child(auth.uid).child($c).val() === now)"}},
  "jours": {"$c": {".read": True, ".write": f"{co} && !newData.exists() && (!data.exists() || {auteur('$c')} || {patron})", "$j": {".validate": "$j.matches(/^20[0-9]{2}-[01][0-9]-[0-3][0-9]$/)",
     "v": {".write": f"{ok} && {existe('$c')} && newData.val() === {val} + 1 && {haut(4)}.child('vu').child(auth.uid).child($c).val() === now"},
     "s": {".write": f"{ok} && {existe('$c')} && newData.isNumber() && newData.val() > {val} && newData.val() <= {val} + 120"}, "$x": {".validate": False}}}},
  "abos": liste("nbAbos", " && $c !== auth.uid"), "nbAbos": {".read": True, "$c": {".write": couple("abos", 2)}},
  "joursAbo": {"$c": {".read": True, "$j": {".write": couple("abos", 3), ".validate": "$j.matches(/^20[0-9]{2}-[01][0-9]-[0-3][0-9]$/)"}}},
  "aimes": liste("nbAimes"), "nbAimes": {".read": True, "$c": {".write": couple("aimes", 2)}},
  "coms": {"$v": {".read": True, ".write": f"{co} && !newData.exists() && (!data.exists() || {auteur('$v')} || {patron})", "$c": {
     ".write": f"{co} && (!newData.exists() && (!data.exists() || data.child('uid').val() === auth.uid || {auteur('$v')} || {patron}) || newData.exists() && {libre} && {existe('$v')} && (!data.exists() || data.child('uid').val() === auth.uid) && {Y}.child('videos').child($v).child('sansCom').val() !== true && {Y}.child('liens').child($v).child('sansCom').val() !== true)",
     ".validate": "$c.matches(/^[a-z0-9]{6,30}$/) && newData.hasChildren(['uid','t','le'])", "uid": {".validate": "newData.val() === auth.uid"}, "t": texte(2000, 1), "le": date, "mod": booleen, "parent": {".validate": "newData.isString() && newData.val().matches(/^[a-z0-9]{6,30}$/)"}, "$x": {".validate": False}}}},
  "epingles": {"$v": {".read": True, ".write": f"{co} && (!data.exists() && !newData.exists() || {auteur('$v')} || {patron} && !newData.exists())", **texte(40)}},
  "prive": {"$u": {".read": f"{co} && auth.uid === $u", ".write": f"{co} && auth.uid === $u", "etat": texte(400000), "patron": texte(200000), "videos": {"$x": texte(200000)}, "liens": {"$x": booleen}, "coms": {"$x": texte(40)}, "$x": {".validate": False}}},
  "site": {".read": True, ".write": f"{co} && {patron}", **texte(1500000)},
  "pubs": {".read": True, "$p": {"$k": {".write": f"{ok} && newData.val() === {val} + 1", ".validate": "$k === 'v' || $k === 'c'"}}},
  "signalements": {".read": f"{co} && {patron}", "$s": {".write": f"{co} && (!newData.exists() && {patron} || !data.exists() && newData.exists() && {libre})", ".validate": "newData.hasChildren(['uid','v','motif','le'])", "uid": {".validate": "newData.val() === auth.uid"}, "v": texte(40, 1), "motif": texte(100, 1), "le": date, "$x": {".validate": False}}},
  "bannis": {".read": f"{co} && {patron}", "$u": {".write": f"{co} && {patron} && $u !== auth.uid", **booleen}},
}
print(json.dumps({"rules": {"youvista": R}}, ensure_ascii=False, indent=1))
