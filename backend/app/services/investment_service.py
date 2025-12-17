"""
Investment calculation service using yfinance.
"""
import yfinance as yf
import pandas as pd
from datetime import datetime, date
from typing import List, Dict, Any
import calendar
from dateutil.relativedelta import relativedelta

from app.config import settings


class InvestmentCalculator:
    """Calculator for investment returns using dollar-cost averaging."""

    def __init__(self):
        self.timeout = settings.yfinance_timeout

    def calculate_monthly_investments(
        self,
        ticker: str,
        initial_investment: float,
        monthly_investment: float,
        investment_day: int,
        start_date: date,
        end_date: date
    ) -> Dict[str, Any]:
        """
        Calculate investment returns using dollar-cost averaging strategy.

        Args:
            ticker: Stock ticker symbol
            initial_investment: Initial seed money
            monthly_investment: Monthly contribution amount
            investment_day: Day of month to invest (1-31)
            start_date: Investment start date
            end_date: Investment end date

        Returns:
            Dictionary containing calculation results
        """
        try:
            # Get historical stock data
            stock = yf.Ticker(ticker)
            hist = stock.history(
                start=start_date,
                end=end_date,
                timeout=self.timeout
            )

            if hist.empty:
                raise ValueError(f"No data available for ticker {ticker}")
            if isinstance(hist.index, pd.DatetimeIndex) and hist.index.tz is not None:
                hist.index = hist.index.tz_localize(None)

            # Initialize investment tracking
            total_invested = initial_investment
            shares_owned = 0.0
            monthly_data = []

            # Initial investment on start date or nearest available date
            start_datetime = datetime.combine(start_date, datetime.min.time())
            if start_datetime in hist.index:
                initial_price = hist.loc[start_datetime, 'Close']
            else:
                # Find the closest available date
                available_dates = hist.index[hist.index >= start_datetime]
                if len(available_dates) == 0:
                    raise ValueError(f"No trading data available from {start_date}")
                initial_price = hist.loc[available_dates[0], 'Close']

            shares_owned += initial_investment / initial_price

            monthly_data.append({
                'date': start_date.isoformat(),
                'investment_amount': initial_investment,
                'price': float(initial_price),
                'shares_bought': initial_investment / initial_price,
                'total_shares': shares_owned,
                'total_invested': total_invested
            })

            # Monthly investments
            current_date = start_date.replace(day=1) + relativedelta(months=1)
            current_date = current_date.replace(day=min(investment_day, calendar.monthrange(current_date.year, current_date.month)[1]))

            while current_date <= end_date:
                # Find the closest trading day
                investment_datetime = datetime.combine(current_date, datetime.min.time())
                available_dates = hist.index[
                    (hist.index >= investment_datetime - pd.Timedelta(days=3)) &
                    (hist.index <= investment_datetime + pd.Timedelta(days=3))
                ]

                if len(available_dates) > 0:
                    # Use the closest date
                    closest_date = min(available_dates, key=lambda x: abs(x - investment_datetime))
                    price = hist.loc[closest_date, 'Close']

                    shares_bought = monthly_investment / price
                    shares_owned += shares_bought
                    total_invested += monthly_investment

                    monthly_data.append({
                        'date': current_date.isoformat(),
                        'investment_amount': monthly_investment,
                        'price': float(price),
                        'shares_bought': float(shares_bought),
                        'total_shares': float(shares_owned),
                        'total_invested': total_invested
                    })

                # Move to next month
                current_date = current_date.replace(day=1) + relativedelta(months=1)
                current_date = current_date.replace(day=min(investment_day, calendar.monthrange(current_date.year, current_date.month)[1]))

            # Calculate final value
            if end_date > hist.index[-1].date():
                final_price = hist.iloc[-1]['Close']  # Use latest available price
            else:
                final_date = datetime.combine(end_date, datetime.min.time())
                if final_date in hist.index:
                    final_price = hist.loc[final_date, 'Close']
                else:
                    # Find closest date
                    available_dates = hist.index[hist.index <= final_date]
                    if len(available_dates) == 0:
                        final_price = hist.iloc[-1]['Close']
                    else:
                        final_price = hist.loc[available_dates[-1], 'Close']

            current_value = shares_owned * final_price
            total_return = current_value - total_invested
            total_return_percentage = (total_return / total_invested) * 100 if total_invested > 0 else 0

            return {
                'ticker': ticker,
                'total_invested': float(total_invested),
                'current_value': float(current_value),
                'total_return': float(total_return),
                'total_return_percentage': float(total_return_percentage),
                'monthly_data': monthly_data
            }

        except Exception as e:
            raise ValueError(f"Error calculating investment for {ticker}: {str(e)}")


# Global calculator instance
investment_calculator = InvestmentCalculator()
