import Cookie from 'js-cookie'
const TokenKey = "Admin-Oj-a-Token"

export const getToken = () => Cookie.get(TokenKey)

export const setToken = token => Cookie.set(TokenKey, token)

export const removeToken = () => Cookie.remove(TokenKey)