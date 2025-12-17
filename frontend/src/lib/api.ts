const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface User {
  id: number
  email: string
  name: string
  picture_url?: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
  user: User
}

export interface InvestmentCalculationRequest {
  ticker: string
  initial_investment: number
  monthly_investment: number
  investment_day: number
  start_date: string
  end_date: string
}

export interface InvestmentCalculationResponse {
  ticker: string
  total_invested: number
  current_value: number
  total_return: number
  total_return_percentage: number
  monthly_data: Array<{
    date: string
    investment_amount: number
    price: number
    shares_bought: number
    total_shares: number
    total_invested: number
  }>
}

export interface TickerValidationResponse {
  valid: boolean
  name?: string
  price?: number
  currency?: string
  message?: string
}

export interface TickerSuggestion {
  symbol: string
  name?: string
}

export interface TickerSearchResponse {
  results: TickerSuggestion[]
}

class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('access_token')
    }
  }

  private getHeaders(includeAuth = true): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    if (includeAuth && this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    return headers
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const contentType = response.headers.get('content-type') || ''
      let errorMessage = `HTTP ${response.status}`

      if (contentType.includes('application/json')) {
        const errorBody = await response.json().catch(() => null)
        if (errorBody) {
          if (typeof errorBody.detail === 'string') {
            errorMessage = errorBody.detail
          } else if (Array.isArray(errorBody.detail)) {
            errorMessage = errorBody.detail
              .map((item: { msg?: string; loc?: string[] }) => item.msg || JSON.stringify(item))
              .join(', ')
          } else if (typeof errorBody === 'string') {
            errorMessage = errorBody
          } else {
            errorMessage = JSON.stringify(errorBody)
          }
        }
      } else {
        const errorText = await response.text()
        if (errorText) {
          errorMessage = errorText
        }
      }

      throw new Error(errorMessage)
    }
    return response.json()
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('access_token', token)
      } else {
        localStorage.removeItem('access_token')
      }
    }
  }

  async googleLogin(token: string): Promise<LoginResponse> {
    const response = await fetch(`${this.baseUrl}/api/auth/google-login`, {
      method: 'POST',
      headers: this.getHeaders(false),
      body: JSON.stringify({ token }),
    })
    const data = await this.handleResponse<LoginResponse>(response)
    this.setToken(data.access_token)
    return data
  }

  async calculateInvestment(request: InvestmentCalculationRequest): Promise<InvestmentCalculationResponse> {
    const response = await fetch(`${this.baseUrl}/api/calculator/calculate`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(request),
    })
    return this.handleResponse<InvestmentCalculationResponse>(response)
  }

  async validateTicker(ticker: string): Promise<TickerValidationResponse> {
    const response = await fetch(`${this.baseUrl}/api/calculator/validate-ticker/${ticker}`, {
      method: 'GET',
      headers: this.getHeaders(),
    })
    return this.handleResponse<TickerValidationResponse>(response)
  }

  async searchTickers(query: string, limit = 8): Promise<TickerSearchResponse> {
    const params = new URLSearchParams({ query, limit: String(limit) })
    const response = await fetch(`${this.baseUrl}/api/calculator/search-tickers?${params.toString()}`, {
      method: 'GET',
      headers: this.getHeaders(),
    })
    return this.handleResponse<TickerSearchResponse>(response)
  }

  logout() {
    this.setToken(null)
  }

  get isAuthenticated(): boolean {
    return this.token !== null
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
