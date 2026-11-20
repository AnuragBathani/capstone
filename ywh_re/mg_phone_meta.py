"""Ground-truth checks using the metadata actually shipped in sca.mangopay.com bundle."""
import re, random
from functools import lru_cache

SRC = 'mp/__next_static_chunks_37_tpryhmc54n.js'

def load_in():
    s = open(SRC, encoding='utf-8', errors='replace').read()
    i = s.find('IN:[,[,,')
    blk = s[i:i+20000]
    pats = re.findall(r'\[,,"((?:[^"\\]|\\.)*)"', blk)
    # order: general, fixed, mobile, tollFree, premium, shared, ...
    labels = ['general','fixed','mobile','tollfree','premium','shared']
    meta = {l: p for l, p in zip(labels, pats)}
    lens = re.search(r'",,,,,,,\[([0-9,]+)\]', blk)
    meta['lengths'] = [int(x) for x in lens.group(1).split(',')] if lens else []
    meta['leading'] = re.search(r',\[6,7\]', blk) is not None
    return {k: (re.compile(v.replace('\\\\', '\\')) if k not in ('lengths','leading') else v) for k, v in meta.items()}

IN = load_in()

def national(num: str) -> str:
    n = re.sub(r'\D', '', num)
    if n.startswith('0091'): n = n[4:]
    elif n.startswith('+91'): n = n[3:]
    elif n.startswith('91') and len(n) == 12: n = n[2:]
    if len(n) == 11 and n.startswith('0'): n = n[1:]
    return n

def valid(nat: str) -> bool:
    if len(nat) not in IN['lengths']: return False
    return bool(IN['general'].fullmatch(nat))

def number_type(nat: str) -> str:
    fx = bool(IN['fixed'].fullmatch(nat))
    mo = bool(IN['mobile'].fullmatch(nat))
    if fx and mo: return 'FIXED_LINE_OR_MOBILE'
    if mo: return 'MOBILE'
    if fx: return 'FIXED_LINE'
    for k, v in (('TOLL_FREE','tollfree'), ('PREMIUM_RATE','premium'), ('SHARED_COST','shared')):
        if IN[v].fullmatch(nat): return k
    return 'INVALID'

ALLOWED = set("AG AI AS BB BM BS CA CL DK DM DO FM GD GU JM KN KY LC MP MS MX PR SX TC TT US VC VG VI".split())

def frontend_accepts(num: str, iso='IN') -> tuple[bool, str]:
    if iso.upper() != 'IN':
        return False, 'wrong country selected'
    nat = national(num)
    if not valid(nat): return False, f'isValidNumber=false ({number_type(nat)}, len={len(nat)})'
    t = number_type(nat)
    if t == 'MOBILE': return True, t
    if t == 'FIXED_LINE_OR_MOBILE': return ('IN' in ALLOWED), t
    return False, t
