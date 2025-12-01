"""load_data.py

Data-loading module: fetches and cleans price data for selected Indian stocks grouped by sector.
This file exposes `fetch_prices_for_sectors` which returns a cleaned DataFrame of Close prices
and saves a CSV to `data/prices.csv` by default.
"""
import os
from typing import Dict, List, Optional
import pandas as pd
import yfinance as yf

# Default sectors -> top 5 representative tickers (NSE tickers with .NS)
DEFAULT_SECTORS: Dict[str, List[str]] = {
    "Finance": ["HDFCBANK.NS", "ICICIBANK.NS", "KOTAKBANK.NS", "SBIN.NS", "AXISBANK.NS"],
    "IT": ["TCS.NS", "INFY.NS", "WIPRO.NS", "HCLTECH.NS", "LTIM.NS"],
    "Energy": ["RELIANCE.NS", "BPCL.NS", "ONGC.NS", "IOC.NS", "NTPC.NS"],
    "Consumer": ["HINDUNILVR.NS", "ITC.NS", "NESTLEIND.NS", "BRITANNIA.NS", "DABUR.NS"],
    "Construction": ["LTI.NS", "LT.NS", "DLF.NS", "GODREJPROP.NS", "CRE_A.NS"]
}

# NOTE: The tickers above are suggestions. You can edit DEFAULT_SECTORS to use specific tickers
# available in your account or data source. Some tickers may differ across data providers.


def fetch_prices_for_sectors(
    sectors: Optional[Dict[str, List[str]]] = None,
    start: str = "2022-12-01",
    end: str = "2025-12-01",
    interval: str = "1d",
    progress: bool = False,
    out_csv: Optional[str] = "data/prices.csv",
) -> pd.DataFrame:
    """Fetch Close prices for all tickers defined in `sectors`.

    - sectors: mapping sector_name -> list of ticker strings (yfinance format, e.g., 'RELIANCE.NS')
    - start/end: date strings understood by yfinance
    - interval: data frequency passed to yfinance (e.g., '1d', '1wk', '1mo')
    - progress: show download progress
    - out_csv: optional path to save cleaned prices CSV. If None, CSV won't be written.

    Returns:
      pd.DataFrame: indexed by date, columns are ticker symbols, containing Close prices (float)
    """
    if sectors is None:
        sectors = DEFAULT_SECTORS

    # Flatten tickers preserving order and uniqueness
    tickers = []
    for sec, lst in sectors.items():
        for t in lst:
            if t not in tickers:
                tickers.append(t)

    if len(tickers) == 0:
        raise ValueError("No tickers provided in sectors mapping")

    # Download data
    # yfinance returns a MultiIndex when multiple tickers are requested. We extract the 'Close' prices.
    data = yf.download(tickers, start=start, end=end, interval=interval, progress=progress)

    if isinstance(data.columns, pd.MultiIndex):
        if "Close" in data.columns.get_level_values(0):
            prices = data["Close"].copy()
        else:
            # If Close is not present, try to find a close-like column
            possible = [c for c in data.columns.get_level_values(0).unique()]
            raise KeyError(f"Expected 'Close' in downloaded data columns levels. Found: {possible}")
    else:
        # Single ticker case with simple columns
        if "Close" in data.columns:
            prices = data["Close"].to_frame()
        else:
            # If only one ticker and its series returned
            prices = data

    # Basic cleaning: sort index, forward-fill then back-fill for missing values, drop rows where all NaNs
    prices = prices.sort_index()
    prices = prices.ffill().bfill()
    prices = prices.dropna(how="all")

    # Ensure columns are strings (ticker names)
    prices.columns = [str(c) for c in prices.columns]

    # Save CSV if requested
    if out_csv:
        os.makedirs(os.path.dirname(out_csv), exist_ok=True)
        prices.to_csv(out_csv)

    return prices


if __name__ == "__main__":
    # Quick CLI run to fetch default sectors and save CSV
    print("Fetching prices for default sectors...")
    df = fetch_prices_for_sectors(progress=True)
    print(f"Fetched data shape: {df.shape}")
    if df is not None:
        print(f"Saved cleaned prices to data/prices.csv")