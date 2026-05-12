// src/hooks/useAuth.ts
import useAuthStore from '../store/authStore'
import api from '../api/axiosInstance'
import type { SignInCredentials, AuthResult, User, SignUpCredentials } from '../types/auth.types'

export const useAuth = () => {
  const { user, token, isAuthenticated, login, logout, updateUser } = useAuthStore()

  const signIn = async (credentials: SignInCredentials): Promise<AuthResult> => {
    try {
      const { data } = await api.post<{ user: User; token: string }>(
        '/auth/login',
        credentials
      )
      login(data.user, data.token)
      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message ?? 'Login failed',
      }
    }
  }

  const signUp = async (credentials: SignUpCredentials): Promise<AuthResult> => {
    try {
      const { data } = await api.post<{ user: User; token: string }>(
        '/auth/register',
        credentials
      )
      login(data.user, data.token)
      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message ?? 'Registration failed',
      }
    }
  }

  const signOut = (): void => {
    logout()
  }

  const refreshUser = async (): Promise<void> => {
    try {
      const { data } = await api.get<User>('/auth/me')
      updateUser(data)
    } catch {
      logout()
    }
  }

  const changePassword = async (
    currentPassword: string,
    newPassword: string
  ): Promise<AuthResult> => {
    try {
      await api.put('/auth/password', { currentPassword, newPassword })
      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message ?? 'Password change failed',
      }
    }
  }

  const updateProfile = async (updates: Partial<User>): Promise<AuthResult> => {
    try {
      const { data } = await api.put<User>('/auth/profile', updates)
      updateUser(data)
      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message ?? 'Profile update failed',
      }
    }
  }

  return {
    // State
    user,
    token,
    isAuthenticated,
    // (Removed photoUrl from here because we access it via user.photoUrl)

    // Actions
    signIn,
    signUp,
    signOut,
    refreshUser,
    changePassword,
    updateProfile,
    updateUser, // <-- Added this so SettingsPage can update the local user state!
  }
}