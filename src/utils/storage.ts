import type { User } from "../types/auth.types"

const ACCESS_TOKEN_KEY = 'access_token'
const REFRESH_TOKEN_KEY = 'refresh_token'
const USER_KEY = 'auth_user'
const REMEMBER_ME_KEY = 'remember_me'

export const saveAuthData = (accessToken: string, refreshToken: string, user: User, rememberMe: boolean) => {
  const storage = rememberMe ? localStorage : sessionStorage
  
  storage.setItem(ACCESS_TOKEN_KEY, accessToken)
  storage.setItem(REFRESH_TOKEN_KEY, refreshToken)
  storage.setItem(USER_KEY, JSON.stringify(user))
  storage.setItem(REMEMBER_ME_KEY, JSON.stringify(rememberMe))
}

export const getAccessToken = (): string | null => {
  let token = localStorage.getItem(ACCESS_TOKEN_KEY)
  
  if (!token) {
    token = sessionStorage.getItem(ACCESS_TOKEN_KEY)
  }
  
  return token
}

export const getRefreshToken = (): string | null => {
  let token = localStorage.getItem(REFRESH_TOKEN_KEY)
  
  if (!token) {
    token = sessionStorage.getItem(REFRESH_TOKEN_KEY)
  }
  
  return token
}

export const getRememberMe = (): boolean => {
  let rememberMe = localStorage.getItem(REMEMBER_ME_KEY)
  
  if (!rememberMe) {
    rememberMe = sessionStorage.getItem(REMEMBER_ME_KEY)
  }
  
  return rememberMe ? JSON.parse(rememberMe) : false
}

export const getAuthData = () => {
  const accessToken = getAccessToken()
  const refreshToken = getRefreshToken()
  let user = localStorage.getItem(USER_KEY)
  
  if (!user) {
    user = sessionStorage.getItem(USER_KEY)
  }
  
  return {
    accessToken,
    refreshToken,
    user: user ? JSON.parse(user) : null,
    rememberMe: getRememberMe()
  }
}

export const setTokens = (accessToken: string, refreshToken: string, rememberMe: boolean) => {
  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem(ACCESS_TOKEN_KEY, accessToken)
  storage.setItem(REFRESH_TOKEN_KEY, refreshToken)
  storage.setItem(REMEMBER_ME_KEY, JSON.stringify(rememberMe))
}

export const clearAuthData = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(REMEMBER_ME_KEY)
  sessionStorage.removeItem(ACCESS_TOKEN_KEY)
  sessionStorage.removeItem(REFRESH_TOKEN_KEY)
  sessionStorage.removeItem(USER_KEY)
  sessionStorage.removeItem(REMEMBER_ME_KEY)
}

export const isTokenExists = (): boolean => {
  return !!(getAccessToken())
}