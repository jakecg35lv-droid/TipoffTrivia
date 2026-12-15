import json, re, sys
exec(open('/home/claude/stats/base.py').read())
Q=15
fame=car.set_index('aid').cpts.to_dict()
_dr=pd.read_parquet('/home/claude/stats/draft_all.parquet')
for _a,_r,_p in zip(_dr.aid,_dr.draft_round,_dr.draft_selection):
    fame[_a]=fame.get(_a,0)+((1600+(31-min(_p,30))*50) if _r==1 else 700)
PNAME={'B1G':'Big Ten','ACC':'ACC','SEC':'SEC','B12':'Big 12','BE':'Big East','P12':'Pac-12 (or Pac-10)'}
PTAG={'B1G':'b1g','ACC':'acc','SEC':'sec','B12':'b12','BE':'be'}
def S(y): return f"{y-1}–{str(y)[2:]}"
norm=lambda s: re.sub(r'[^a-z0-9]','',re.sub(r'\b(jr|sr|ii|iii|iv)\b','',s.lower()))
OUT=[]
def add(id,c,conf,q,aids,diff=None):
    aids=list(dict.fromkeys(aids))
    names={}; 
    for a in sorted(aids,key=lambda a:-fame.get(a,0)):
        nm=car.loc[car.aid==a,'name'].iloc[0]; k=norm(nm)
        if k and k not in names: names[k]=(nm,a)
    L=list(names.values()); n=len(L)
    if n<25: print("SKIP",id,n); return
    hc_pool=[x for x in L if fame.get(x[1],0)>=100] or L
    hc=min(hc_pool,key=lambda x:fame.get(x[1],0)); rest=[x for x in L if x!=hc]
    a=max(2,round(n*.08)); b=a+max(3,round(n*.17)); c2=b+max(4,round(n*.25))
    tiers=[[x[0] for x in rest[:a]],[x[0] for x in rest[a:b]],[x[0] for x in rest[b:c2]],[x[0] for x in rest[c2:]],[hc[0]]]
    assert all(tiers), id
    d=diff or ('easy' if n>=120 else 'medium')
    OUT.append(dict(id=id,d=d,g=id,c=c,conf=conf,q=q,t=tiers)); print(f"{id:22} {d:6} {n:5}  layup: {', '.join(tiers[0][:3])} | HC: {hc[0]}")
def ids(m): return df[m].aid.unique().tolist()
P=['B1G','ACC','SEC','B12','BE','P12']
# 1 transfers
for c in P:
    for (y0,y1,tag) in [(2010,2020,'a'),(2021,2026,'b')]:
        add(f"xf{c.lower()}{tag}",'sit-transfer',[PTAG[c]] if c in PTAG else [],
            f"Name a {PNAME[c]} player from {S(y0)} to {S(y1)} who played for 2+ Division I schools in his career",
            ids((df.conf==c)&df.season.between(y0,y1)&(df.nschools>=2)))
# 2 cross-conference
for i,a in enumerate(P):
    for b in P[i+1:]:
        A=set(df[df.conf==a].aid); B=set(df[df.conf==b].aid)
        add(f"x{a.lower()}{b.lower()}",'sit-crossconf',[PTAG[x] for x in (a,b) if x in PTAG],
            f"Name a player who played for both a {PNAME[a]} team and a {PNAME[b]} team (since 2004–05)", list(A&B))
# 3-6 conference stat seasons since 2009-10
for c in P:
    tg=[PTAG[c]] if c in PTAG else []
    m=(df.conf==c)&(df.season>=2010)
    add(f"ppg15{c.lower()}",'sit-confscore',tg,f"Name a {PNAME[c]} player who averaged 15+ points in a season since {S(2010)} (min. 15 games)",ids(m&(df.ppg>=15)&(df.gp>=Q)))
    add(f"rpg8{c.lower()}",'sit-confreb',tg,f"Name a {PNAME[c]} player who averaged 8+ rebounds in a season since {S(2010)} (min. 15 games)",ids(m&(df.rpg>=8)&(df.gp>=Q)))
    add(f"apg5{c.lower()}",'sit-confast',tg,f"Name a {PNAME[c]} player who averaged 5+ assists in a season since {S(2010)} (min. 15 games)",ids(m&(df.apg>=5)&(df.gp>=Q)))
    add(f"tpm70{c.lower()}",'sit-conf3',tg,f"Name a {PNAME[c]} player who made 70+ threes in a season since {S(2010)}",ids(m&(df.tpm>=70)))
# 7 mid-major conferences
MID={'West Coast Conference':('WCC','wcc'),'Atlantic 10 Conference':('Atlantic 10','a10'),'Mountain West Conference':('Mountain West','mwc'),
     'Missouri Valley Conference':('Missouri Valley','mvc'),'American Athletic Conference':('American Athletic (AAC)','aac'),'Conference USA':('Conference USA','cusa'),
     'Mid-American Conference':('MAC','mac'),'Sun Belt Conference':('Sun Belt','sbc'),'Horizon League':('Horizon League','hor'),'Ivy League':('Ivy League','ivy'),
     'Colonial Athletic Association':('CAA','caa'),'Southern Conference':('SoCon','socon'),'Big West Conference':('Big West','bw'),'Big Sky Conference':('Big Sky','bsky')}
for full,(nm,k) in MID.items():
    m=df.espn_conference.isin([full,'Coastal Athletic Association'] if k=='caa' else [full])
    add(f"ppg15{k}",'sit-midconf',['mid'],f"Name a {nm} player who averaged 15+ points in a season since {S(2010)} (min. 15 games)",ids(m&(df.season>=2010)&(df.ppg>=15)&(df.gp>=Q)))
# 8 national
G=df.gp>=Q; s10=df.season>=2010
add('dbldbl','sit-national',[],f"Name a player who averaged a double-double (10+ pts, 10+ reb) for a season since {S(2010)} (min. 15 games)",ids(s10&G&(df.ppg>=10)&(df.rpg>=10)))
add('tpm100','sit-national',[],f"Name a player who made 100+ threes in a single season since {S(2010)}",ids(s10&(df.tpm>=100)))
add('bpg25','sit-national',[],f"Name a player who averaged 2.5+ blocks in a season since {S(2010)} (min. 15 games)",ids(s10&G&(df.bpg>=2.5)))
add('apg6','sit-national',[],f"Name a player who averaged 6+ assists in a season since {S(2010)} (min. 15 games)",ids(s10&G&(df.apg>=6)))
add('pow20','sit-national',[],f"Name a power-conference player (ACC, Big East, Big Ten, Big 12, Pac-12, SEC) who averaged 20+ points in a season since {S(2010)} (min. 15 games)",ids(s10&G&df.power&(df.ppg>=20)))
add('mid20','sit-national',['mid'],f"Name a player outside the power conferences who averaged 20+ points in a season since {S(2016)} (min. 15 games)",ids((df.season>=2016)&G&~df.power&(df.ppg>=20)))
add('ppg25','sit-national',[],f"Name a Division I player who averaged 25+ points in a season since {S(2005)} (min. 15 games)",ids(G&(df.ppg>=25)),diff='medium')
first=df.groupby('aid').season.min(); cp=df.groupby('aid').pts.sum()
add('car2000','sit-national',[],"Name a player whose college career started in 2005–06 or later and who scored 2,000+ Division I points",[a for a in cp.index if cp[a]>=2000 and first[a]>=2006])
# 9 schools
sch=df[s10&G&(df.ppg>=10)].groupby(['school']).aid.nunique()
keep=[s for s in sch.index if sch[s]>=25 and (df[(df.school==s)&s10].power.mean()>0.5 or s in ('Gonzaga','Memphis','Dayton','VCU',"Saint Mary's",'San Diego State','Wichita State'))]
for s in sorted(keep, key=lambda s:-sch[s])[:48]:
    k=re.sub(r'[^a-z]','',s.lower())[:12]
    tg=sorted(set(PTAG.get(c) for c in df[(df.school==s)&(df.season==2026)].conf if PTAG.get(c)))
    add(f"sch10{k}",'sit-school',tg,f"Name a {s} player who averaged 10+ points in a season since {S(2010)} (min. 15 games)",ids((df.school==s)&s10&G&(df.ppg>=10)),diff='medium')
def js(p):
    tiers=",\n        ".join(json.dumps(t,ensure_ascii=False) for t in p['t'])
    conf=f' conf: {json.dumps(p["conf"])},' if p['conf'] else ''
    return (f'  {{ id: "{p["id"]}", added: "2026-12-14", d: "{p["d"]}", p: true, ok: true, g: "{p["g"]}", c: "{p["c"]}",{conf} q: {json.dumps(p["q"],ensure_ascii=False)},\n    t: [{tiers}] }},')
hdr=["/* Tipoff Trivia — situational STAT prompts (batch 10, Dec 13, 2026).",
     "   Built from ESPN season stats (sportsdataverse/hoopR-mbb-data) for every D-I player, 2004–05 through 2025–26.",
     "   Conference = the team's conference that season. Averages need 15+ games. Tiers ranked by fame = career D-I points + NBA draft bonus (most famous = Layup).",
     "   Regenerate each April with /Claude outputs/gen_stats.py. Loaded after data.js; appends to window.PROMPTS. */",
     "(window.PROMPTS = window.PROMPTS || []).push("]
body="\n".join(js(p) for p in OUT).rstrip(',')
open(sys.argv[1],'w').write("\n".join(hdr)+"\n"+body+"\n);\n")
print("prompts",len(OUT),"answers",sum(sum(len(t) for t in p['t']) for p in OUT))
