import { v4 as uuidv4 } from 'uuid'

export function generateGuestId(): string {
  return `guest_${uuidv4()}`
}

export function getGuestId(): string {
  if (typeof window === 'undefined') return ''
  
  let guestId = localStorage.getItem('guestId')
  if (!guestId) {
    guestId = generateGuestId()
    localStorage.setItem('guestId', guestId)
  }
  return guestId
}

export function clearGuestId(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('guestId')
  }
}

export function isGuestUser(userId: string): boolean {
  return userId.startsWith('guest_')
}

export function isUserLoggedIn(): boolean {
  if (typeof window === 'undefined') return false
  
  const user = localStorage.getItem('user')
  if (!user) return false
  
  try {
    const userData = JSON.parse(user)
    return userData.isLoggedIn === true
  } catch {
    return false
  }
}

export function getCurrentUser(): any {
  if (typeof window === 'undefined') return null
  
  const user = localStorage.getItem('user')
  if (!user) return null
  
  try {
    return JSON.parse(user)
  } catch {
    return null
  }
}

export function logoutUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('user')
  }
}
