"""visualize.py

Plotting helpers that import `load_data.fetch_prices_for_sectors`.
This file is a scaffold — start here to add detailed visualizations.
"""
from typing import Optional
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from load_data import fetch_prices_for_sectors


def plot_close_prices(prices: pd.DataFrame, tickers: Optional[list] = None, figsize=(12,6)):
    """Plot closing prices for selected tickers.
    - prices: DataFrame from load_data.fetch_prices_for_sectors
    - tickers: list of tickers to plot (default: all)
    """
    if tickers is None:
        tickers = list(prices.columns)

    plt.figure(figsize=figsize)
    for t in tickers:
        if t in prices.columns:
            plt.plot(prices.index, prices[t], label=t)
    plt.title('Close Prices')
    plt.xlabel('Date')
    plt.ylabel('Price')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.show()


def plot_returns(prices: pd.DataFrame, kind: str = 'log'):
    """Plot simple or log returns for all tickers.
    kind: 'simple' or 'log'
    """
    if kind == 'simple':
        returns = prices.pct_change() * 100
    else:
        returns = np.log(prices / prices.shift(1)) * 100

    returns = returns.dropna()

    plt.figure(figsize=(14,6))
    for t in returns.columns:
        plt.plot(returns.index, returns[t], label=t, linewidth=1)
    plt.title(f"{kind.capitalize()} Returns (%)")
    plt.xlabel('Date')
    plt.ylabel('Return (%)')
    plt.legend(ncol=2)
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.show()


if __name__ == '__main__':
    # Quick demo: fetch data and show return plots
    prices = fetch_prices_for_sectors(progress=True)
    plot_close_prices(prices)
    plot_returns(prices, kind='log')
