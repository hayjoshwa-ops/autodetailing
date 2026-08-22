# easympg — current business snapshot

_Pulled live 2026-08-22 via DirectScale API + Home dashboard scrape (`office2`) as `easympg`_

## Main Home dashboard (what you see after login)

Home tabs: **UPDATES · QUALIFICATION · COMMISSIONS · SHARING LINKS · TRAINING**

Also on Home (below the carousel / countdown):

### Commission Period Countdown
- Weekly / Monthly timers (period clocks only — not leg volume)

### Current Calendar Month Business Snapshot

**CURRENT**

| Tile | Value |
|------|------:|
| Team Commission Eligible | **No** (X) |
| PV Monthly | **0** |
| Highest Lifetime Rank | **Silver** |
| # of Personal ISRs with 50 PV this month | **0** |
| # of Active Customers | **0** |
| # of Personal Platinums | **0** |
| # of Personal Diamonds | **0** |
| Your ID Number | **1E6EC** |
| User Name | **easympg** |

**PREVIOUS**

| Tile | Value |
|------|------:|
| Last Month's Paid Rank | _(blank)_ |
| Fast Start Commissions | **0** |
| Personal Volume | **0** |
| Personal Active ISR | **1** |
| Personal Active Customers | **0** |
| Group Volume | **100** |

The separate **Qualification / Personal Volume** widget for Aug 1–31 returned **empty (`null`)** — no Left/Right volume numbers on that card this month.

Artifacts: `dash_home_visible.txt`, `dash_home_full.png`, `dash_bizsnap.json`, `live_bizsnap_User_34652.json`

## Visual Tree (Binary) — official Left / Right volume

_Source: ISR screenshot of Home → Visual Tree (Binary) volume grid, 2026-08-22. Binary pay plan: volume includes downline/spillover activity under each leg, not only personal enrollments._

| Metric | Left Leg | Right Leg |
|--------|--------:|----------:|
| Rollover QV | **100** | **504,548** |
| Total Monthly QV (Toward Rank) | **100** | **518,153** |
| New Weekly CV | **0** | **800** |
| Total CV (Rollover included) | **0** | **800** |
| # of ISRs | **5** | **601** |

**Read:** Right leg is the strong / spillover-heavy side. Left is the weak leg (~100 QV rollover) — same order of magnitude as historical “Cycle Pay Weak Leg Volume Payment” (100 vol). Team commissions cycle off the **weak** leg, so unpaid right-side volume sits until left catches up.

Matches earlier tree map: weak-leg cycle sources clustered on the **james → Trisha → Monika → Laurie** chain (left); deeper/spillover mass sits on the **right**.

## Rank & eligibility (live)

| Metric | Current | Previous period |
|--------|---------|-----------------|
| Highest lifetime rank | **Silver** (since 11/07/2024) | — |
| Paid-as / current rank | **0** (not paid as leadership) | blank |
| Team Commission Eligible | **No** | — |
| PV Monthly | **0** | Personal Volume **0** |
| Personal ISRs w/ 50 PV | **0** | Personal Active ISR **1** |
| Active Customers (≥50 QV) | **0** | **0** |
| Group Volume | — | **100** |
| Fast Start (prev) | — | **0** |
| Commission balance | see prior pull (~$10) | — |

### Bronze qualification (live RankQualifications)

| Requirement | Actual | Required | Met |
|-------------|-------:|---------:|:---:|
| ISR | 1 | 1 | yes |
| Commission Active ISR (Current Month) | 0 | 1 | **no** |
| Personally Enrolled Active on Left | 0 | 1 | **no** |
| Personally Enrolled Active on Right | 0 | 1 | **no** |

Silver still needs Bronze + **4** PE Active (Actual **0**).

## Binary tree (from `GetCustomerUpline` + Visual Tree volumes)

Company tree type is **Binary**. Visual Tree confirms **Right = strong** (~518k monthly QV, 601 ISRs) and **Left = weak** (~100 QV, 5 ISRs). Volume on the right is largely **activity under you from the binary / spillover**, not only people you personally enrolled.

Joshua’s two **frontline binary placements** (from upline parent map):

1. **Michael Haywood** `(34657)`
2. **james ellsworth** `(35266)`

### Placement map (parent → children)

```
Joshua HAYWOOD (34652)  [ID 1E6EC]
├── Michael Haywood (34657)          ← one frontline (confirm side in Visual Tree)
│   └── Gabriel Haywood (34661)
│       ├── Rino Maeda (34675)
│       │   └── Zechariah Haywood (34679)
│       │       └── Michael Ruzick (83354)
│       └── Isabel Campbell (81757)
└── james ellsworth (35266)          ← other frontline
    └── Trisha Haywood (56807)
        └── Monika MacDonald (60955)
            └── LAURIE Anderson (111668)
                └── DEAN ANDERSON (119144)
```

**Personally enrolled under Joshua (enrollment tree):** Michael, james, Trisha, Monika, Laurie, Gabriel, Zechariah (+ deeper: Dean under Laurie, Isabel under Gabriel, Ruzick under Zechariah). Holding tank: **empty**.

### Historical “weak leg” signal (cycle pay sources)

Almost every **Cycle Pay Weak Leg Volume Payment** (typically **100 vol / $10**, sometimes $15) credited volume from people on the **james → Trisha → Monika → Laurie** chain, plus **April Joy Burton Hooker** `(75389)`. That lines up with today’s Left Rollover QV **100**.

## Personally enrolled vs binary seat

| Name | ID | Enrollment parent | Binary parent (UplineID) |
|------|-----|-------------------|--------------------------|
| Michael Haywood | 34657 | Joshua | Joshua (frontline) |
| james ellsworth | 35266 | Joshua | Joshua (frontline) |
| Trisha Haywood | 56807 | Joshua | james |
| Monika MacDonald | 60955 | Joshua | Trisha |
| LAURIE Anderson | 111668 | Joshua | Monika |
| Gabriel Haywood | 34661 | Joshua | Michael |
| Zechariah Haywood | 34679 | Joshua | Rino (under Gabriel) |

## Analyst takeaway (actionable)

1. **Binary reality:** ~**518k** monthly QV / **601** ISRs on the **right** (spillover/under-you activity) vs **100** QV / **5** ISRs on the **left**. Pay cycles on the weak leg — right-side volume is mostly **parked** until left grows.
2. **You are not team-commission eligible** until personal **Commission Active ISR** + **1 PE Active Left + 1 PE Active Right** in the same month (and 50 QV / company activity rules). PV is **0** this month — personal order/autoship first.
3. **Build the LEFT only** for new personally enrolled actives / placements (holding-tank → left). Do not add builders to the right until left is active and cycling.
4. Goal shape: get left weekly/monthly CV moving (even small repeating 50–100 QV actives) so weak-leg cycles unlock against the huge right rollover.
5. Product lane still: customers first (pHix/VeraCell), then place new ISRs **left**.

## Raw artifacts this pull

- `live_bizsnap_User_34652.json` — business snapshot metrics  
- `live2_rank_qual_10.json` — Bronze quals  
- `live3_enroll_downline_L1.json` — enrollment tree  
- `live5_binary_map.json` — uplines + weak-leg payment history  
- `live3_all_bonus_details.json` — period bonus details  

## Notes / limits

- Office **UI login** via browser automation stayed on the Login page (form submit / possible captcha); **API token auth succeeded** and is the source of truth for this file.
- `VolumeHistoryByDate` and several widgets still return null/errors for this account — no live Left/Right **volume numbers**.
- Category **10478** remains Product Resources only; binary volumes are not in that library.
