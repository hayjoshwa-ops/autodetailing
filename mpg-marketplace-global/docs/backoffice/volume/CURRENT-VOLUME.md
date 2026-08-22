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

## Binary tree (from `GetCustomerUpline`)

Company tree type is **Binary**. API does **not** label Left vs Right on this endpoint; it returns placement parent (`UplineID`). Joshua’s two **frontline binary placements**:

1. **Michael Haywood** `(34657)`
2. **james ellsworth** `(35266)`

### Placement map (parent → children)

```
Joshua HAYWOOD (34652)  [ID 1E6EC]
├── Michael Haywood (34657)          ← frontline A
│   └── Gabriel Haywood (34661)
│       ├── Rino Maeda (34675)
│       │   └── Zechariah Haywood (34679)
│       │       └── Michael Ruzick (83354)
│       └── Isabel Campbell (81757)
└── james ellsworth (35266)          ← frontline B
    └── Trisha Haywood (56807)
        └── Monika MacDonald (60955)
            └── LAURIE Anderson (111668)
                └── DEAN ANDERSON (119144)
```

**Personally enrolled under Joshua (enrollment tree):** Michael, james, Trisha, Monika, Laurie, Gabriel, Zechariah (+ deeper: Dean under Laurie, Isabel under Gabriel, Ruzick under Zechariah). Holding tank: **empty**.

> **Left/Right label gap:** Bronze tracks PE Active Left/Right separately, but the live APIs did not return numeric Left/Right **volume** or which frontline is Left vs Right. Confirm in Visual Tree / Team Dashboard which of Michael vs james sits **Right**.

### Historical “weak leg” signal (cycle pay sources)

Almost every **Cycle Pay Weak Leg Volume Payment** (typically **100 vol / $10**, sometimes $15) credited volume from people on the **james → Trisha → Monika → Laurie** chain, plus **April Joy Burton Hooker** `(75389)` (Preferred Customer; upline not returned by API).

| Implication | Detail |
|-------------|--------|
| Historical weak side | Volume that flushed for weak-leg pay clustered on the **james/Trisha** chain |
| If your “strong right” is Michael’s leg | Matches this pattern: build/reactivate the **james** side (weak) |
| If your strong right is james’s leg | Tell the Analyst — labels would be reversed |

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

1. **You are not team-commission eligible** until personal **Commission Active ISR** + **1 PE Active Left + 1 PE Active Right** in the same month (and 50 QV / company activity rules).
2. **PV is 0 this month** — personal order/autoship first so you count as active.
3. **Two frontline binary seats exist** (Michael + james). Structure is not empty; **activity** is.
4. **Priority placement for new active partners:** the historically weak **james/Trisha** chain (unless you confirm Right = that chain).
5. Reactivate/rebuild **one PE active per leg** before stacking more on the strong side.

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
