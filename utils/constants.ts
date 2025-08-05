export const COLORS = {
  primary: '#1DB954', // Spotify green
  secondary: '#191414', // Spotify black
  background: '#000000',
  surface: '#121212',
  text: '#FFFFFF',
  textSecondary: '#B3B3B3',
  error: '#E22134',
  success: '#1DB954',
  warning: '#FFA726',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const API_ENDPOINTS = {
  base: 'https://api.spotify.com/v1',
  auth: 'https://accounts.spotify.com/api/token',
  search: '/search',
  tracks: '/tracks',
  playlists: '/playlists',
  user: '/me',
};

export const STORAGE_KEYS = {
  accessToken: 'spotify_access_token',
  refreshToken: 'spotify_refresh_token',
  userProfile: 'spotify_user_profile',
  recentlyPlayed: 'spotify_recently_played',
  likedSongs: 'spotify_liked_songs',
}; 