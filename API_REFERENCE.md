# Consequence Simulator API Reference

## `POST /api/simulate`

The primary engine endpoint that generates the multiverse scenarios.

### Request Body (`SimulationRequest`)

| Field | Type | Description | Required |
| --- | --- | --- | --- |
| `decision` | `string` | The primary life choice being considered. | Yes |
| `context` | `string` | Optional background context to ground the AI. | No |
| `risk_tolerance` | `number` | A 1-10 scale indicating how adventurous the user is. | Yes |
| `timeframe` | `"1 year" \| "5 years" \| "10 years"` | The bounded timeframe for the simulation. | Yes |

### Response Body (`SimulationResponse`)

Returns a strictly structured JSON object containing an array of exactly 10 scenarios.

```json
{
  "scenarios": [
    {
      "category": "Best Case",
      "title": "Unprecedented Success",
      "description": "A detailed narrative of what happens.",
      "probability": 15,
      "impact_scores": {
        "emotional": 9,
        "financial": 8,
        "health": 7,
        "career": 10,
        "social": 8,
        "future_growth": 9
      },
      "timeline_events": [
        { "year": "Year 1", "description": "The initial breakthrough." },
        { "year": "Year 3", "description": "Scaling operations." },
        { "year": "Year 5", "description": "Market dominance." }
      ]
    }
  ]
}
```

### Error Handling

If the OpenAI API key is missing, rate-limited, or fails to parse valid JSON, the route will capture the error internally and return a `200 OK` response containing the offline fallback database located in `src/lib/mockData.ts`. This ensures the frontend UI component never crashes due to external AI dependency issues.
