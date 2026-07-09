curl -s -X POST "http://localhost:3000/api/simulate?location=ZURICH" \
  -H "Content-Type: application/json" \
  -d '{
    "battery": {
      "capacity_kwh": 100,
      "power_limit_kw": 25,
      "round_trip_efficiency": 0.9,
      "initial_soc": 0.5
    },
    "strategy": {
      "charge_below": 60,
      "discharge_above": 100
    }
  }' | json
