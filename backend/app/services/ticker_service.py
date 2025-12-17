"""
Ticker search service using a curated in-memory catalog.
"""
from typing import List, Dict

TICKER_CATALOG: List[Dict[str, str]] = [
    {"symbol": "AAPL", "name": "Apple Inc."},
    {"symbol": "ABNB", "name": "Airbnb, Inc."},
    {"symbol": "ADBE", "name": "Adobe Inc."},
    {"symbol": "AMZN", "name": "Amazon.com, Inc."},
    {"symbol": "AMD", "name": "Advanced Micro Devices, Inc."},
    {"symbol": "BA", "name": "The Boeing Company"},
    {"symbol": "BRK.B", "name": "Berkshire Hathaway Inc."},
    {"symbol": "COIN", "name": "Coinbase Global, Inc."},
    {"symbol": "CRM", "name": "Salesforce, Inc."},
    {"symbol": "DIS", "name": "The Walt Disney Company"},
    {"symbol": "GOOGL", "name": "Alphabet Inc."},
    {"symbol": "INTC", "name": "Intel Corporation"},
    {"symbol": "JPM", "name": "JPMorgan Chase & Co."},
    {"symbol": "LLY", "name": "Eli Lilly and Company"},
    {"symbol": "MA", "name": "Mastercard Incorporated"},
    {"symbol": "META", "name": "Meta Platforms, Inc."},
    {"symbol": "MSFT", "name": "Microsoft Corporation"},
    {"symbol": "NFLX", "name": "Netflix, Inc."},
    {"symbol": "NVDA", "name": "NVIDIA Corporation"},
    {"symbol": "ORCL", "name": "Oracle Corporation"},
    {"symbol": "PLTR", "name": "Palantir Technologies Inc."},
    {"symbol": "PYPL", "name": "PayPal Holdings, Inc."},
    {"symbol": "QCOM", "name": "QUALCOMM Incorporated"},
    {"symbol": "SHOP", "name": "Shopify Inc."},
    {"symbol": "SPOT", "name": "Spotify Technology S.A."},
    {"symbol": "SQ", "name": "Block, Inc."},
    {"symbol": "TSLA", "name": "Tesla, Inc."},
    {"symbol": "TSLL", "name": "Direxion Daily TSLA Bull 2X Shares"},
    {"symbol": "UBER", "name": "Uber Technologies, Inc."},
    {"symbol": "V", "name": "Visa Inc."},
    {"symbol": "VOO", "name": "Vanguard S&P 500 ETF"},
    {"symbol": "WMT", "name": "Walmart Inc."},
]


def search_tickers(query: str, limit: int = 8) -> List[Dict[str, str]]:
    """Return ticker suggestions that start with the query."""
    normalized = query.strip().upper()
    if not normalized:
        return []

    matches = [item for item in TICKER_CATALOG if item["symbol"].startswith(normalized)]
    matches.sort(key=lambda item: item["symbol"])
    return matches[:limit]
