"""
Investment calculator endpoints.
"""
from fastapi import APIRouter, HTTPException
from app.database.schemas.investment import InvestmentCalculationRequest, InvestmentCalculationResponse
from app.services.investment_service import investment_calculator
from app.services.ticker_service import search_tickers

router = APIRouter()


@router.post("/calculate", response_model=InvestmentCalculationResponse)
async def calculate_investment(
    request: InvestmentCalculationRequest
):
    """Calculate investment returns for given parameters."""
    try:
        result = investment_calculator.calculate_monthly_investments(
            ticker=request.ticker,
            initial_investment=request.initial_investment,
            monthly_investment=request.monthly_investment,
            investment_day=request.investment_day,
            start_date=request.start_date,
            end_date=request.end_date
        )
        print("result")
        print(result)
        return InvestmentCalculationResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Calculation error: {str(e)}")


@router.get("/validate-ticker/{ticker}")
async def validate_ticker(ticker: str):
    """Validate if a stock ticker exists and has data."""
    try:
        import yfinance as yf
        stock = yf.Ticker(ticker)
        info = stock.info

        if not info or 'regularMarketPrice' not in info:
            return {"valid": False, "message": "Ticker not found or no data available"}

        return {
            "valid": True,
            "name": info.get('longName', info.get('shortName', ticker)),
            "price": info.get('regularMarketPrice'),
            "currency": info.get('currency', 'USD')
        }
    except Exception as e:
        return {"valid": False, "message": f"Error validating ticker: {str(e)}"}


@router.get("/search-tickers")
async def search_ticker_symbols(query: str, limit: int = 8):
    """Search tickers by prefix for autocomplete suggestions."""
    results = search_tickers(query, limit)
    return {"results": results}
