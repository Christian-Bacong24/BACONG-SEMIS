import { Text, View, StyleSheet, TouchableOpacity, ScrollView, StatusBar, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function HomeFeedScreen() {
  const navigation = useNavigation();
  
  const userName = "Alex";
  const appName = "ConnectBook";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F6F1" />

      <View style={styles.navBar}>
        <Text style={styles.logoText}>{appName}</Text>
        <View style={styles.navIcons}>
          <TouchableOpacity 
            style={styles.headerProfileCircle}
            onPress={() => navigation.navigate("Profile")}
          >
             <Text style={styles.miniProfileLetter}>{userName.charAt(0)}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>

        <View style={styles.composerCard}>
          <View style={styles.composerTop}>
            <View style={styles.composerAvatar} />
            <TouchableOpacity style={styles.fakeInput}>
              <Text style={styles.fakeInputText}>Share your thoughts, {userName}...</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <View style={styles.composerActions}>
            <TouchableOpacity style={styles.actionItem}><Text style={styles.actionText}>Photo</Text></TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}><Text style={styles.actionText}>Article</Text></TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}><Text style={styles.actionText}>Event</Text></TouchableOpacity>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
          <TouchableOpacity style={styles.addStoryCard}>
            <View style={styles.addIconCircle}><Text style={styles.plus}>+</Text></View>
            <Text style={styles.storyNameAdd}>Add Story</Text>
          </TouchableOpacity>
          
          {['Jordan', 'Taylor', 'Casey'].map((name, index) => (
            <View key={index} style={styles.storyCard}>
              <View style={styles.storyAvatarBorder} />
              <Text style={styles.storyName}>{name}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.feedContainer}>

          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={[styles.postAvatar, { backgroundColor: '#D67C56' }]} />
              <View>
                <Text style={styles.postAuthor}>Jordan Smith</Text>
                <Text style={styles.postTime}>45 minutes ago</Text>
              </View>
            </View>
            <Text style={styles.postContent}>
              Just finished reading the latest piece on architectural minimalism. The way space is utilized to create focus is truly inspiring.
            </Text>
            <View style={styles.divider} />
            <View style={styles.postActions}>
              <TouchableOpacity><Text style={styles.postActionText}>Like</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.postActionText}>Comment</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.postActionText}>Share</Text></TouchableOpacity>
            </View>
          </View>

          <View style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={[styles.postAvatar, { backgroundColor: '#3E2A20' }]} />
              <View>
                <Text style={styles.postAuthor}>Taylor Reed</Text>
                <Text style={styles.postTime}>3 hours ago</Text>
              </View>
            </View>
            <Text style={styles.postContent}>
              Exploring the coastal trails today. There's something about the ocean air that clears the mind like nothing else.
            </Text>
            <View style={styles.divider} />
            <View style={styles.postActions}>
              <TouchableOpacity><Text style={styles.postActionText}>Like</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.postActionText}>Comment</Text></TouchableOpacity>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEEBE3", 
  },
  navBar: {
    height: 60,
    backgroundColor: "#F9F6F1",
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#E0DCD1',
  },
  logoText: {
    fontSize: 22,
    color: "#3E2A20",
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  headerProfileCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#3E2A20',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0DCD1',
  },
  miniProfileLetter: {
    color: '#F9F6F1',
    fontSize: 16,
    fontWeight: '600',
  },
  composerCard: {
    backgroundColor: '#F9F6F1',
    padding: 16,
    marginBottom: 8,
  },
  composerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  composerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0DCD1',
    marginRight: 12,
  },
  fakeInput: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0DCD1',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  fakeInputText: {
    color: '#90887A',
    fontSize: 14,
  },
  composerActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  actionText: {
    color: '#72685D',
    fontWeight: '600',
    fontSize: 13,
  },
  storiesContainer: {
    backgroundColor: '#F9F6F1',
    paddingVertical: 14,
    paddingLeft: 16,
    marginBottom: 8,
  },
  addStoryCard: {
    width: 100,
    height: 160,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0DCD1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D67C56',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  plus: { color: '#FFF', fontSize: 20, fontWeight: '700' },
  storyNameAdd: { color: '#3E2A20', fontSize: 12, fontWeight: '600' },
  storyCard: {
    width: 100,
    height: 160,
    backgroundColor: '#3E2A20',
    borderRadius: 12,
    marginRight: 10,
    padding: 12,
    justifyContent: 'flex-end',
  },
  storyAvatarBorder: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#D67C56',
    position: 'absolute',
    top: 10,
    left: 10,
  },
  storyName: {
    color: '#F9F6F1',
    fontSize: 12,
    fontWeight: '600',
  },
  feedContainer: {
    gap: 8,
  },
  postCard: {
    backgroundColor: '#F9F6F1',
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postAuthor: {
    color: '#3E2A20',
    fontSize: 15,
    fontWeight: '700',
  },
  postTime: {
    color: '#90887A',
    fontSize: 12,
  },
  postContent: {
    color: '#3E2A20',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0EEE9',
    marginVertical: 8,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  postActionText: {
    color: '#72685D',
    fontWeight: '600',
    fontSize: 14,
  },
});