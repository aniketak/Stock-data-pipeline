# Stock Market Data Pipeline

This repository contains a small data pipeline and visualization scaffold for stock market analysis.

What we have implemented so far

- `load_data.py`
  - Refactored into a data-only module exposing `fetch_prices_for_sectors(...)`.
  - Downloads Close prices using `yfinance` for configurable sectors/tickers and date ranges.
  - Cleans data (sorts index, forward/back-fill missing values) and saves a CSV to `data/prices.csv` by default.
  - Default sectors include example Indian tickers (NSE `.NS` suffix); edit `DEFAULT_SECTORS` to change.

- `visualize.py`
  - Plotting scaffold with helper functions:
    - `plot_close_prices(prices, tickers=None)`
    - `plot_returns(prices, kind='log')`
  - Demo that fetches data and shows plots when run directly.

How to use

1. Install dependencies (recommended in a virtual environment):

```powershell
python -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Fetch data (this writes `data/prices.csv`):

```powershell
python -c "from load_data import fetch_prices_for_sectors; fetch_prices_for_sectors(progress=True)"
```

3. Run visualization demo (opens matplotlib windows):

```powershell
python visualize.py
```

Notes & next steps

- The default ticker lists are examples — please verify availability in yfinance and replace any incorrect tickers.
- I can help add a CLI, caching layer, automated tests, or CI/CD to automate fetching and pushing data.

If you'd like, provide a GitHub repository URL and how you'd like to authenticate (SSH or HTTPS + token), and I can push the current code there for you.
