export const CODE_TEMPLATES = {
  wireframe: `
+------------------------------------------+
|  [ PREMIUM ]  AI LIFE MANAGER    [ ⚡85% ] |
+------------------------------------------+
|  Sunday, June 7, 2026                    |
|  "Your energy matches your goals today"  |
+------------------------------------------+
|  [ Current Mind State ]                  |
|  ( Low ) ---*--- ( Med ) ------ ( High )  |
|  [ Optimize 24h Bio-Rhythm Schedule ]     |
+------------------------------------------+
|  [ Timeline ]                            |
|  08:00 AM  [ Rest ] Wake up & check-in   |
|  10:00 AM  [ Intense ] Do deep research  |
|  12:00 PM  [ Medium ] Team Sync          |
|  02:00 PM  [ Light ] Settle billing       |
+------------------------------------------+
|  [ Speak or text your chaotic schedules... ]=
|  [ "Remind me to do gym every morning 8am" ]
+------------------------------------------+
|  [ 📅 Calendar ]  [ 🚀 Coach ]  [ 💎 Premium ]|
+------------------------------------------+
`,
  frontendShell: `// React Native / Expo - Task Timeline Shell
import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';

export default function TimelineMockup() {
  const [energy, setEnergy] = useState('Medium');
  
  return (
    <View style={styles.container}>
      <Text style={styles.header}>AI Bio-Schedule</Text>
      <View style={styles.energySelector}>
        {['Low', 'Medium', 'High'].map(level => (
          <TouchableOpacity 
            key={level} 
            onPress={() => setEnergy(level)}
            style={[styles.btn, energy === level && styles.activeBtn]}
          >
            <Text style={styles.btnText}>{level}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <ScrollView style={styles.timeline}>
        {/* Render hours dynamically */}
        <Text style={styles.slot}>10:00 AM - Focus Block ({energy})</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 20 },
  header: { fontSize: 24, color: '#f8fafc', fontWeight: 'bold', marginBottom: 15 },
  energySelector: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  btn: { padding: 10, borderRadius: 8, backgroundColor: '#1e293b' },
  activeBtn: { backgroundColor: '#8b5cf6' },
  btnText: { color: '#ffffff' },
  timeline: { marginTop: 15 },
  slot: { color: '#94a3b8', padding: 12, borderBottomWidth: 1, borderColor: '#334155' }
});`,
  aiBrainPrompt: `// System instructions for Gemini 3.5 Flash Model
const SYSTEM_INSTRUCTION = \`
You are the schedule-parsing engine of an AI Life Manager mobile app.
Your task is to take chaotic, unorganized human prompts and extract actionable task objects.

Follow these strict output rules:
1. Extract the primary title, estimated duration, time constraint, energy rank, and functional category.
2. Assume the current date reference is Sunday, June 7, 2026.
3. Map natural terms: "tomorrow" -> 2026-06-08, "this Friday" -> 2026-06-12.
4. Categorize task as precisely one of: 'Work', 'Study', 'Health', 'Life', or 'Finances'.
5. Estimate biological intensity: "High" (deep study/gym), "Medium" (calls/grocery), "Low" (bills/emails).
\`;

// Front-end API Hook calling Node server
async function sendToBrain(messySpeechText) {
  const response = await fetch("https://api.mylifemanager.com/parse-task", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: messySpeechText })
  });
  return await response.json();
}`,
  billingRevenueCat: `// RevenueCat SDK Checkout Flow
import Purchases from 'react-native-purchaser';

async function handleUpgrade() {
  try {
    const offerings = await Purchases.getOfferings();
    if (offerings.current !== null && offerings.current.monthly !== null) {
      // Prompt direct App Store / Google Play payment modal
      const { purchaserInfo } = await Purchases.purchasePackage(
        offerings.current.monthly
      );
      if (purchaserInfo.entitlements.active['PremiumAccess']) {
        console.log("Welcome to Premium AI scheduling!");
        // Update application state
      }
    }
  } catch (e) {
    if (!e.userCancelled) {
      alert("Billing error: " + e.message);
    }
  }
}`
};
