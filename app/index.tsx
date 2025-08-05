import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row items-center justify-between py-4">
          <Text className="text-white text-2xl font-bold">Good evening</Text>
          <TouchableOpacity className="w-8 h-8 bg-gray-800 rounded-full items-center justify-center">
            <Ionicons name="settings-outline" size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View className="flex-row flex-wrap gap-3 mb-6">
          {['Liked Songs', 'Your Episodes', 'Recently Played', 'Your Playlists'].map((item, index) => (
            <TouchableOpacity
              key={index}
              className="bg-gray-800 px-4 py-3 rounded-lg flex-1 min-w-[150px]"
            >
              <Text className="text-white font-semibold">{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Made For You Section */}
        <View className="mb-6">
          <Text className="text-white text-xl font-bold mb-4">Made For You</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
            {[
              { title: 'Daily Mix 1', artist: 'Spotify', color: '#FF6B6B' },
              { title: 'Discover Weekly', artist: 'Spotify', color: '#4ECDC4' },
              { title: 'Release Radar', artist: 'Spotify', color: '#45B7D1' },
              { title: 'Time Capsule', artist: 'Spotify', color: '#96CEB4' },
            ].map((playlist, index) => (
              <TouchableOpacity
                key={index}
                className="mr-4 w-40 h-40 rounded-lg justify-end p-3"
                style={{ backgroundColor: playlist.color }}
              >
                <Text className="text-white font-bold text-lg">{playlist.title}</Text>
                <Text className="text-white opacity-80">{playlist.artist}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recently Played */}
        <View className="mb-6">
          <Text className="text-white text-xl font-bold mb-4">Recently Played</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
            {[
              { title: 'Blinding Lights', artist: 'The Weeknd', color: '#FF6B6B' },
              { title: 'As It Was', artist: 'Harry Styles', color: '#4ECDC4' },
              { title: 'About Damn Time', artist: 'Lizzo', color: '#45B7D1' },
              { title: 'Late Night Talking', artist: 'Harry Styles', color: '#96CEB4' },
            ].map((song, index) => (
              <TouchableOpacity
                key={index}
                className="mr-4 w-32 h-32 rounded-lg justify-end p-3"
                style={{ backgroundColor: song.color }}
              >
                <Text className="text-white font-bold text-sm">{song.title}</Text>
                <Text className="text-white opacity-80 text-xs">{song.artist}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Bottom Navigation Placeholder */}
      <View className="bg-gray-900 py-2 px-4">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity className="items-center">
            <Ionicons name="home" size={24} color="#1DB954" />
            <Text className="text-green-500 text-xs mt-1">Home</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <Ionicons name="search" size={24} color="white" />
            <Text className="text-white text-xs mt-1">Search</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <Ionicons name="library" size={24} color="white" />
            <Text className="text-white text-xs mt-1">Your Library</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
} 