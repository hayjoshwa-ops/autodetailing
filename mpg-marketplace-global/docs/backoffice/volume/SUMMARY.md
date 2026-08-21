# Current business volume — easympg (Joshua HAYWOOD)

Pulled: 2026-08-21T11:56:21.845539Z

## Profile

- Username / webalias: `easympg`
- Status: Active ISR
- Highest rank achieved: **Silver** (2024-11-07)
- Current rank field: `0` (not currently holding paid rank this period — confirm in back office)
- Enroller: Tina Shelley

## API snapshots

### personal_volume_widget

```json
{
  "Data": {
    "Description": "08/01&nbsp;&ndash;&nbsp;08/31",
    "Settings": [
      {}
    ],
    "Data": [
      null
    ],
    "ElementAccess": null
  },
  "Status": 0,
  "ErrorDescription": "",
  "Message": "Success",
  "ErrorTransactionId": null
}
```

### rank_widget

```json
{
  "Data": {
    "Description": null,
    "Settings": [
      {
        "DefaultRankDisplay": "RankId"
      }
    ],
    "Data": [
      [
        {
          "CustomerId": "34652",
          "HighestRankId": "20",
          "HighestRank": "Silver",
          "HighestRankAchivedDate": "11/07/2024 09:31:22",
          "BackRankId": "0",
          "RankId": "0",
          "Rank": "0",
          "Score": "0",
          "NextRankId": "4",
          "PRankId": "4",
          "LastRankId": "0",
          "LastRank": "0",
          "LastCommissionRunDate": "08/13/2026 01:57:29",
          "CurrentRank": "0"
        }
      ],
      [
        {
          "RankID": "4",
          "RankDescription": "Paid As Silver",
          "Score": "0"
        },
        {
          "RankID": "5",
          "RankDescription": "Paid As Gold",
          "Score": "0"
        },
        {
          "RankID": "10",
          "RankDescription": "Bronze",
          "Score": "25"
        },
        {
          "RankID": "20",
          "RankDescription": "Silver",
          "Score": "0"
        },
        {
          "RankID": "30",
          "RankDescription": "Gold",
          "Score": "0"
        },
       
...
```

### rank_qualifications_current

```json
{
  "Data": {
    "CustomerID": 34652,
    "RankID": 0,
    "RankDescription": null,
    "PayeeQualificationLegs": []
  },
  "Status": 0,
  "ErrorDescription": "",
  "Message": "Success",
  "ErrorTransactionId": null
}
```

### rank_qualifications_silver

```json
{
  "Data": {
    "CustomerID": 34652,
    "RankID": 20,
    "RankDescription": "Silver",
    "PayeeQualificationLegs": [
      [
        {
          "QualificationDescription": "Bronze",
          "Required": "1",
          "Actual": "0",
          "Qualifies": false,
          "Completed": 0.0,
          "Score": 0.0,
          "IsBool": true,
          "RankOptionID": "RankOption_20_1_1"
        },
        {
          "QualificationDescription": "Total PE Active",
          "Required": "4",
          "Actual": "0",
          "Qualifies": false,
          "Completed": 0.0,
          "Score": 0.0,
          "IsBool": false,
          "RankOptionID": "RankOption_20_1_2"
        }
      ]
    ]
  },
  "Status": 0,
  "ErrorDescription": "",
  "Message": "Success",
  "ErrorTransactionId": null
}
```

### my_commission

```json
{
  "error": "404",
  "body": ""
}
```

### volume_history

```json
{
  "error": "The read operation timed out",
  "body": "The read operation timed out"
}
```

### commission_balance

```json
{
  "error": "404",
  "body": ""
}
```

### get_current_rank

```json
{
  "error": "404",
  "body": ""
}
```
