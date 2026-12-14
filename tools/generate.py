"""Generates data/questions.js: 50 MCQs per topic, each with an explanation.
Run: python tools/generate.py   (answers are computed, so they are always consistent)"""
import random, json
from fractions import Fraction as F
rng = random.Random(7)

def num(x, u=""):
    x = F(x)
    if x.denominator == 1: s = str(x.numerator)
    elif x > 1: w, r = divmod(x.numerator, x.denominator); s = f"{w} {r}/{x.denominator}"
    else: s = f"{x.numerator}/{x.denominator}"
    return f"{s} {u}".strip()

def wrong(x):
    x = F(x)
    if x.denominator == 1:
        c = [x+1, x-1, x+2, x-2, x+5, x-5, x*2, x/2, x+10, x-10]
        c = [v if v.denominator == 1 else None for v in c]
    else:
        c = [x*m for m in (2, F(1, 2), F(3, 2), F(2, 3), F(4, 3), F(3, 4))] + [x+1, x+F(1, 2)]
    c = [v for v in c if v is not None and v > 0 and v != x]
    return rng.sample(list(dict.fromkeys(c)), 3)

def mk(q, ans, bad, e, fmt=num):
    o = [ans if isinstance(ans, str) else fmt(ans)] + [b if isinstance(b, str) else fmt(b) for b in bad]
    o = list(dict.fromkeys(o))
    assert len(o) == 4, (q, o)
    rng.shuffle(o)
    return {"q": q, "o": o, "a": o.index(ans if isinstance(ans, str) else fmt(ans)), "e": e}

def fill(fams, n=50):
    out, seen, i = [], set(), 0
    while len(out) < n:
        try: d = fams[i % len(fams)]()
        except AssertionError: d = None
        i += 1
        if d and d["q"] not in seen: seen.add(d["q"]); out.append(d)
    return out

R = rng.randint; C = rng.choice
# ---------- Time & Work
def tw1():
    a, b = R(6, 30), R(6, 40); t = F(a*b, a+b)
    f = lambda v: num(v, "days")
    return mk(f"A can finish a job in {a} days and B in {b} days. Working together, how many days will they take?", t, [v for v in wrong(t)], f"Efficiencies add: 1/{a} + 1/{b} = {F(1,a)+F(1,b)} per day. Time = 1 / net efficiency = {num(t)} days.", f)
def tw2():
    a, b, t = R(10, 30), R(10, 30), R(3, 8); n = F(1, t)-F(1, a)-F(1, b); assert n > 0; c = 1/n
    f = lambda v: num(v, "days")
    return mk(f"A alone takes {a} days, B alone {b} days, and A+B+C together take {t} days. How long does C alone take?", c, wrong(c), f"E(C) = 1/{t} − 1/{a} − 1/{b} = {n}. C alone takes 1/E = {num(c)} days.", f)
def tw3():
    while True:
        p, d, h, d2, h2 = C([10,12,15,20,24,25,30,36,40,48]), C([12,15,18,20,24,30,36]), C([6,8,10]), C([10,12,15,20]), C([4,5,6,8])
        if (p*d*h) % (d2*h2) == 0: break
    r = F(p*d*h, d2*h2); f = lambda v: num(v, "men")
    return mk(f"{p} men finish a job in {d} days working {h} h/day. How many men are needed to finish it in {d2} days at {h2} h/day?", r, wrong(r), f"Same work, so P₁D₁H₁ = P₂D₂H₂. P₂ = ({p}×{d}×{h}) / ({d2}×{h2}) = {num(r)}.", f)
def tw4():
    k, t = R(2, 5), R(3, 12); a = F(t*(k+1), k); f = lambda v: num(v, "days")
    return mk(f"A is {k} times as efficient as B. Together they finish a job in {t} days. How long does A alone take?", a, wrong(a), f"Let B = 1 unit/day, A = {k}. Total work = {k+1}×{t}. A alone: {(k+1)*t}/{k} = {num(a)} days.", f)
# ---------- Pipes
def p1():
    a, b, c = R(3, 10), R(3, 10), R(12, 40); n = F(1, a)+F(1, b)-F(1, c); assert n > 0; t = 1/n; f = lambda v: num(v, "hours")
    return mk(f"Pipe X fills a tank in {a} h, pipe Y in {b} h, and a drain empties the full tank in {c} h. All open together, how long to fill it?", t, wrong(t), f"Net efficiency = 1/{a} + 1/{b} − 1/{c} = {n} (drain is negative). Time = 1/net = {num(t)} h.", f)
def p2():
    a, b = R(3, 12), R(13, 40); n = F(1, a)-F(1, b); t = 1/n; f = lambda v: num(v, "hours")
    return mk(f"A pipe fills a tank in {a} h, but a leak empties the full tank in {b} h. How long to fill the tank with the leak present?", t, wrong(t), f"Net = 1/{a} − 1/{b} = {n}. Time = {num(t)} h.", f)
def p3():
    a, b = R(2, 15), R(2, 20); t = F(a*b, a+b); f = lambda v: num(v, "hours")
    return mk(f"Two pipes fill a tank in {a} h and {b} h separately. Opened together, how long will they take?", t, wrong(t), f"Efficiencies add: 1/{a} + 1/{b} = {F(1,a)+F(1,b)}. Time = {num(t)} h.", f)
def p4():
    a, b = R(3, 10), R(11, 30); c = F(a*b, b-a); f = lambda v: num(v, "hours")
    return mk(f"A tank normally fills in {a} h. Because of a leak it takes {b} h. In how many hours would the leak alone empty the full tank?", c, wrong(c), f"Leak efficiency = 1/{a} − 1/{b} = {F(1,a)-F(1,b)}. Leak alone: {num(c)} h.", f)
# ---------- Ratio
def r1():
    a, b, c, k = R(1, 9), R(1, 9), R(1, 9), R(2, 40)*50; N = (a+b+c)*k; x = C("abc"); s = {"a": a, "b": b, "c": c}[x]; ans = s*k
    f = lambda v: f"₹{int(v)}"
    return mk(f"₹{N} is divided among A, B, C in the ratio {a}:{b}:{c}. What is the share of {x.upper()}?", ans, wrong(ans), f"Total parts = {a+b+c}, one part = {N}/{a+b+c} = {k}. {x.upper()} = {s}×{k} = ₹{ans}.", f)
def r2():
    a, b, k = R(2, 9), R(2, 9), R(2, 30)*100; assert a != b; hi, lo = max(a, b), min(a, b); ans = lo*k; f = lambda v: f"₹{int(v)}"
    return mk(f"Money is split between P and Q in the ratio {a}:{b}. P gets ₹{abs(a-b)*k} {'more' if a>b else 'less'} than Q. How much does {'Q' if a>b else 'P'} get?", ans, wrong(ans), f"Difference of ratio parts = {hi-lo}, which equals ₹{(hi-lo)*k}, so 1 part = ₹{k}. The smaller share = {lo}×{k} = ₹{ans}.", f)
def r3():
    a, b, c, k = R(1, 5), R(1, 5), R(6, 9), R(2, 15); assert b < c; M = (a+b)*k; x = k*(c-b); f = lambda v: num(v, "L")
    return mk(f"A {M} L mixture has milk : water = {a}:{b}. How much water must be added to make the ratio milk : water = {a}:{c}?", x, wrong(x), f"Milk = {a*k} L, water = {b*k} L. Need water = {a*k}×{c}/{a} = {c*k} L, so add {c*k} − {b*k} = {x} L.", f)
def r4():
    a, b, c, x, n = R(2, 6), R(2, 6), R(3, 9), R(3, 9), R(3, 12); S = (a+b+c)*x-3*n; ans = c*x; f = lambda v: num(v, "years")
    return mk(f"The present ages of A, B, C are in the ratio {a}:{b}:{c}. {n} years ago the sum of their ages was {S}. What is C's present age?", ans, wrong(ans), f"({a}x−{n})+({b}x−{n})+({c}x−{n}) = {S} ⇒ {a+b+c}x = {S+3*n} ⇒ x = {x}. C = {c}×{x} = {ans}.", f)
def r5():
    a, b, m = R(2, 9), R(2, 9), R(2, 9); c = a*m; x = b*m
    return mk(f"If {a} : {b} = {c} : x, find x.", x, wrong(x), f"Product of means = product of extremes: {b}×{c} = {a}×x ⇒ x = {b*c}/{a} = {x}.", lambda v: str(int(v)))
# ---------- Interest
def money(v): return f"₹{int(v):,}"
def i1():
    P, r, t = R(5, 90)*1000, R(3, 12), R(1, 6); a = F(P*r*t, 100)
    return mk(f"Find the simple interest on ₹{P:,} at {r}% per annum for {t} years.", a, wrong(a), f"SI = PRT/100 = ({P}×{r}×{t})/100 = ₹{int(a):,}.", money)
def i2():
    P, r, t = R(5, 90)*1000, R(3, 12), R(2, 6); si = P*r*t//100
    return mk(f"Simple interest of ₹{si:,} was earned at {r}% p.a. in {t} years. Find the principal.", P, wrong(P), f"P = SI×100/(R×T) = ({si}×100)/({r}×{t}) = ₹{P:,}.", money)
def i3():
    P, r, n = C([400, 800, 1200, 2000, 4000, 8000]), C([5, 10, 20]), 2; ci = P*(F(100+r, 100)**n-1); assert ci.denominator == 1
    return mk(f"Find the compound interest on ₹{P:,} at {r}% p.a. for 2 years (compounded annually).", ci, wrong(ci), f"A = P(1+R/100)ⁿ = {P}×({100+r}/100)² = ₹{int(P*(F(100+r,100)**2)):,}. CI = A − P = ₹{int(ci):,}.", money)
def i4():
    P, r = C([2000, 4000, 5000, 8000, 10000, 20000]), C([5, 10, 20]); d = F(P*r*r, 10000); assert d.denominator == 1
    return mk(f"At {r}% p.a. for 2 years, CI − SI is ₹{int(d)}. Find the principal.", P, wrong(P), f"For 2 years, CI − SI = P(R/100)² ⇒ P = {int(d)}×10000/{r}² = ₹{P:,}.", money)
def i5():
    P, r = C([400, 800, 1600, 2000, 4000, 8000]), C([10, 20]); ci = P*((1+F(r, 200))**2-1); assert ci.denominator == 1
    return mk(f"Find the compound interest on ₹{P:,} for 1 year at {r}% p.a. compounded half-yearly.", ci, wrong(ci), f"Half-yearly: rate = {r//2}%, periods = 2. A = {P}×(1+{r//2}/100)² ⇒ CI = ₹{int(ci):,}.", money)
def i6():
    P, r1, t1, r2, t2 = R(5, 40)*1000, R(4, 8), R(2, 4), R(9, 14), R(2, 5); si = P*(r1*t1+r2*t2)//100
    return mk(f"A sum earns {r1}% for {t1} years, then {r2}% for the next {t2} years (simple interest). Total interest is ₹{si:,}. Find the sum.", P, wrong(P), f"P(r₁t₁+r₂t₂)/100 = SI ⇒ P({r1*t1}+{r2*t2})/100 = {si} ⇒ P = ₹{P:,}.", money)
# ---------- Time, Speed & Distance
def s1():
    m = R(1, 12); v = 18*m; return mk(f"Convert {v} km/h to m/s.", F(5*m), wrong(5*m), f"km/h → m/s: ×5/18. {v}×5/18 = {5*m} m/s.", lambda x: f"{int(x)} m/s")
def s2():
    m = R(1, 12); v = 5*m; return mk(f"Convert {v} m/s to km/h.", F(18*m), wrong(18*m), f"m/s → km/h: ×18/5. {v}×18/5 = {18*m} km/h.", lambda x: f"{int(x)} km/h")
def s3():
    a, b = R(10, 60), R(10, 60); assert a != b; v = F(2*a*b, a+b); f = lambda x: num(x, "km/h")
    return mk(f"A person goes somewhere at {a} km/h and returns the same distance at {b} km/h. What is the average speed?", v, wrong(v), f"Equal distances: 2S₁S₂/(S₁+S₂) = (2×{a}×{b})/({a+b}) = {num(v)} km/h.", f)
def s4():
    m, t = R(1, 6), R(3, 20); v = 18*m; L = 5*m*t; return mk(f"A {L} m long train runs at {v} km/h. How long does it take to cross a pole?", F(t), wrong(t), f"Distance = length of train = {L} m. Speed = {v}×5/18 = {5*m} m/s. Time = {L}/{5*m} = {t} s.", lambda x: f"{int(x)} s")
def s5():
    m, t, u = R(2, 6), R(4, 15), R(2, 8); tot = 18*m; v = tot-u; assert v > 0; L = 5*m*t
    return mk(f"A {L} m train at {v} km/h passes a man running at {u} km/h in the opposite direction. How long does it take?", F(t), wrong(t), f"Opposite directions → add speeds: {v}+{u} = {tot} km/h = {5*m} m/s. Time = {L}/{5*m} = {t} s.", lambda x: f"{int(x)} s")
def s6():
    m, t, u = R(1, 6), R(5, 25), R(1, 8)*10; v = 18*m; L = 5*m*t-u; assert L > 0
    return mk(f"A {L} m train at {v} km/h crosses a {u} m platform. How many seconds does it take?", F(t), wrong(t), f"Distance = {L}+{u} = {L+u} m. Speed = {5*m} m/s. Time = {L+u}/{5*m} = {t} s.", lambda x: f"{int(x)} s")
def s7():
    m, t, g = R(1, 8), R(4, 20), R(2, 8); a = 18*m; b = a+18*g; D = 5*g*t
    return mk(f"A thief is {D} m ahead of a policeman. The thief runs at {a} km/h, the policeman at {b} km/h. In how many seconds is the thief caught?", F(t), wrong(t), f"Same direction → subtract: {b}−{a} = {18*g} km/h = {5*g} m/s. Time = {D}/{5*g} = {t} s.", lambda x: f"{int(x)} s")
def s8():
    p, s = R(3, 9), R(2, 10); u = s*(p+1)
    return mk(f"Walking at {p+1}/{p} of his usual speed, a student reaches {s} minutes early. What is his usual time?", F(u), wrong(u), f"Speed × {p+1}/{p} ⇒ time × {p}/{p+1}. Time saved = 1/{p+1} of usual = {s} min ⇒ usual = {u} min.", lambda x: f"{int(x)} min")
def s9():
    a, b, tm = R(20, 70), R(20, 70), R(1, 6)*2; assert a != b; d = (a+b)*tm
    return mk(f"Two cars start {d} km apart and drive towards each other at {a} km/h and {b} km/h. After how many hours do they meet?", F(tm), wrong(tm), f"Opposite directions → relative speed = {a}+{b} = {a+b} km/h. Time = {d}/{a+b} = {tm} h.", lambda x: f"{int(x)} h")
# ---------- Blood relations (hand-written patterns × 3 name sets)
POOL = ["Father","Uncle","Cousin","Brother","Son","Nephew","Grandfather","Maternal uncle","Maternal grandfather","Paternal grandfather","Brother-in-law","Father-in-law","Sister-in-law","Daughter-in-law","Mother","Aunt","Paternal grandmother","Maternal aunt"]
BR = [
 ("{A} is the father of {B}'s mother. How is {A} related to {B}?", "Maternal grandfather", "B's mother's father is B's maternal grandfather."),
 ("{A} is the mother of {B}'s father. How is {A} related to {B}?", "Paternal grandmother", "B's father's mother is B's paternal grandmother."),
 ("{A}'s sister is {B}'s mother. How is {A} related to {B}?", "Maternal aunt", "Mother's sister is the maternal aunt."),
 ("{A} is the brother of {B}'s father. How is {A} related to {B}?", "Uncle", "Father's brother is the (paternal) uncle."),
 ("{A} is the only son of {B}'s paternal grandfather. How is {A} related to {B}?", "Father", "B's father is the son of B's paternal grandfather; being the only son, {A} is B's father."),
 ("{A} and {B} are brothers. {C} is the son of {A}. How is {B} related to {C}?", "Uncle", "Father's brother is the uncle."),
 ("{A} is {B}'s brother. {C} is the daughter of {B}'s sister. How is {A} related to {C}?", "Maternal uncle", "Mother's brother is the maternal uncle."),
 ("{A} is the wife of {B}'s brother. How is {A} related to {B}?", "Sister-in-law", "Brother's wife is the sister-in-law."),
 ("{A} is the husband of {B}'s sister. How is {A} related to {B}?", "Brother-in-law", "Sister's husband is the brother-in-law."),
 ("{A} is {B}'s father's father's only son. How is {A} related to {B}?", "Father", "Father's father's only son is the father himself."),
 ("{A} is the son of {B}'s mother's brother. How is {A} related to {B}?", "Cousin", "Maternal uncle's son is a cousin."),
 ("{B} is the son of the brother of {A}'s father. How is {B} related to {A}?", "Cousin", "Father's brother's son is a cousin."),
 ("{A} is {B}'s mother's mother's husband. How is {A} related to {B}?", "Maternal grandfather", "Mother's mother's husband is the maternal grandfather."),
 ("{A} is the husband of {B}'s father's sister. How is {A} related to {B}?", "Uncle", "Father's sister's husband is an uncle."),
 ("{A} is the mother of {B}, and {B} is the sister of {C}. How is {A} related to {C}?", "Mother", "Siblings share the same mother."),
 ("{A}'s wife's father is {B}. How is {B} related to {A}?", "Father-in-law", "Wife's father is the father-in-law."),
 ("{A} is {B}'s son's wife. How is {A} related to {B}?", "Daughter-in-law", "Son's wife is the daughter-in-law."),
 ("Pointing to a man, {A} (a man) says, \"His father is my father's only son.\" How is the man related to {A}?", "Son", "My father's only son = {A} himself, so the man's father is {A}."),
 ("A woman says of {B}, \"His brother's father is the only son of my grandfather.\" How is she related to {B}?", "Sister", "His brother's father = {B}'s father = her father (only son of her grandfather). So she is {B}'s sister."),
 ("{A} is the brother of {B}, and {B} is the father of {C}. How is {A} related to {C}?", "Uncle", "Father's brother is the uncle."),
]
NAMES = [dict(A="Ravi", B="Meena", C="Arun"), dict(A="Kiran", B="Sita", C="Vijay"), dict(A="Anil", B="Priya", C="Rahul")]
def blood():
    out = []
    for ns in NAMES:
        for q, ans, e in BR:
            bad = rng.sample([p for p in POOL if p != ans], 3)
            out.append(mk(q.format(**ns), ans, bad, e.format(**ns)))
    rng.shuffle(out); return out[:50]
# ---------- Verbal
SV = [("A ship and a plane",1),("The teacher and the principal",1),("Rahul and his brothers",1),("The manager",0),("Each of the students",0),("Neither of the answers",0),("My friend and colleague (two people)",1),("The news",0),("The children",1),("Mathematics",0),("Tom and Jerry",1),("Every candidate",0),("The books on the shelf",1),("A pen and a notebook",1),("The committee (as one body)",0)]
OPP = [("partial","impartial"),("popular","unpopular"),("possible","impossible"),("patient","impatient"),("polite","impolite"),("mature","immature"),("legal","illegal"),("visible","invisible"),("responsible","irresponsible"),("perfect","imperfect"),("active","inactive"),("honest","dishonest"),("logical","illogical"),("regular","irregular"),("moral","immoral")]
TN = [("a shower","taking","took","taken"),("dinner","cooking","cooked","cooked"),("a book","reading","read","read"),("a nap","having","had","had"),("my homework","doing","did","done"),("the guitar","playing","played","played"),("a letter","writing","wrote","written"),("the car","washing","washed","washed"),("tea","making","made","made"),("the floor","cleaning","cleaned","cleaned"),("a movie","watching","watched","watched"),("lunch","eating","ate","eaten")]
def verbal():
    out = []
    for s, pl in SV:
        ans = "have" if pl else "has"
        out.append(mk(f"{s} ___ recently disappeared. Choose the correct verb.", ans, [("has" if pl else "have"), "having", "is" if not pl else "are"], f"{'Two subjects joined by “and” make a plural subject → have.' if pl else 'The subject is singular → has.'}"))
    for k in range(24):
        i = k % 15; j = (i+1+3*(k//15)) % 15; (a, b), (c, d) = OPP[i], OPP[j]
        others = [OPP[(j+x) % 15][1] for x in (2, 5, 8)]
        out.append(mk(f"{a} : {b} :: {c} : ?", d, others, f"“{b}” is the opposite of “{a}”, so the pair for “{c}” is “{d}”."))
    for k, (o, ing, past, pp) in enumerate(TN):
        w = C(["you called", "the bell rang", "she arrived"])
        out.append(mk(f"When {w}, I ___ {o}.", f"was {ing}", [past, f"have {pp}", f"am {ing}"], f"An action in progress when another interrupted it takes the past continuous: “was {ing}”."))
    assert len({d["q"] for d in out}) >= 50
    seen, res = set(), []
    for d in out:
        if d["q"] not in seen: seen.add(d["q"]); res.append(d)
    return res[:50]

TOPICS = [
 ("time-work","Time & Work",fill([tw1,tw2,tw3,tw4])),
 ("pipes","Pipes & Cisterns",fill([p1,p2,p3,p4])),
 ("ratio","Ratio & Proportion",fill([r1,r2,r3,r4,r5])),
 ("interest","Simple & Compound Interest",fill([i1,i2,i3,i4,i5,i6])),
 ("tsd","Time, Speed & Distance",fill([s1,s2,s3,s4,s5,s6,s7,s8,s9])),
 ("blood","Blood Relations",blood()),
 ("verbal","Verbal Ability",verbal()),
]
for t in TOPICS: assert len(t[2]) == 50, (t[0], len(t[2]))
with open("data/questions.js", "w", encoding="utf-8") as f:
    f.write("window.TOPICS=" + json.dumps([{"id": i, "name": n} for i, n, _ in TOPICS], ensure_ascii=False) + ";\n")
    f.write("window.QUESTIONS=" + json.dumps({i: q for i, _, q in TOPICS}, ensure_ascii=False) + ";\n")
print({i: len(q) for i, _, q in TOPICS})
