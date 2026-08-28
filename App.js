import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  SafeAreaView, 
  StatusBar, 
  TouchableOpacity,
  Linking,
  ScrollView
} from 'react-native';

export default function App() {
  const skills = ['IT Student', 'Hardworker', 'Working Student', 'Customer Service', 'Web & Mobile'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Top Profile Card Container */}
        <View style={styles.profileCard}>
          {/* Circular Image Container Fix */}
          <View style={styles.avatarContainer}>
            <Image
              source={require('./assets/me.png')}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.name}>Stephen Gabrielle Cabrido</Text>
          <Text style={styles.roleTag}>4th Year IT Student</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoText}>🎂 Aug 28, 2004</Text>
            <Text style={styles.infoText}>•</Text>
            <Text style={styles.infoText}>22 Years Old</Text>
          </View>
        </View>

        {/* About / Bio Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>ABOUT ME</Text>
          <Text style={styles.bioText}>
            Dedicated and hard-working IT student balancing academics with real-world experience. A resilient working student with 1 year of service experience at Jollibee, bringing strong discipline, operational focus, and team collaboration into full-stack and mobile technology development.
          </Text>
        </View>

        {/* Experience Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>WORK EXPERIENCE</Text>
          <View style={styles.expItem}>
            <Text style={styles.expTitle}>Jollibee Crew Member</Text>
            <Text style={styles.expSubtitle}>1 Year Experience • Service & Operations</Text>
            <Text style={styles.expDesc}>
              Developed strong time management, resilience, and high-pressure problem-solving skills while balancing full-time college coursework.
            </Text>
          </View>
        </View>

        {/* Skills Pills */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>SKILLS & HIGHLIGHTS</Text>
          <View style={styles.pillContainer}>
            {skills.map((skill, index) => (
              <View key={index} style={styles.pill}>
                <Text style={styles.pillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Full-Width Action Contact Bar */}
        <TouchableOpacity 
          style={styles.contactBar}
          onPress={() => Linking.openURL('mailto:stephentradd@gmail.com')}
          activeOpacity={0.8}
        >
          <Text style={styles.contactBarText}>✉️ Get In Touch: stephentradd@gmail.com</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  container: {
    padding: 20,
  },
  profileCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#F59E0B',
    marginBottom: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F172A',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  roleTag: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F59E0B',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  infoText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  sectionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '800',
    color: '#F59E0B',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  bioText: {
    fontSize: 13,
    color: '#CBD5E1',
    lineHeight: 20,
  },
  expItem: {
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
    paddingLeft: 12,
  },
  expTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F8FAFC',
  },
  expSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginVertical: 2,
  },
  expDesc: {
    fontSize: 12,
    color: '#CBD5E1',
    marginTop: 4,
    lineHeight: 18,
  },
  pillContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    backgroundColor: '#0F172A',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  pillText: {
    fontSize: 12,
    color: '#CBD5E1',
    fontWeight: '600',
  },
  contactBar: {
    backgroundColor: '#F59E0B',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  contactBarText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 13,
  },
});