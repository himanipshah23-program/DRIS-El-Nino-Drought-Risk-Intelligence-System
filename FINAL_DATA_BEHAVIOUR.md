# DRIS final data behaviour and setup

## What this package changes

- Climate and drought endpoints now return the stored monthly rows from `data/processed/dashboard/dashboard_dataset.csv`. They no longer generate new synthetic daily values when a region is selected.
- Drought indicators are based on the stored `spi_3`, rainfall anomaly and drought-risk columns. The page labels them as historical project-dataset assessments and shows the record date.
- The forecast endpoint returns an empty list because this package does not contain a validated forward forecast service. The Forecast Analytics page defaults to the historical record and clearly labels the lack of a validated future forecast.
- The health/API metadata no longer claims that all weather data is live Open-Meteo data. NOAA ONI is still fetched separately when available.

## Run on Windows

Terminal 1 (backend):

```powershell
cd backend
python -m pip install -r requirements.txt
python app.py
```

Terminal 2 (frontend):

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in Terminal 2. Keep both terminals open.

## Important scientific limitation

This package improves data consistency and removes generated daily/future values from the API. It does not create a validated operational forecast model. Do not present the forecast page as a live forecast, the risk categories as official government drought declarations, or the water proxy as a crop-specific irrigation prescription. Verify the provenance and processing of the bundled historical dataset before making public scientific claims.
