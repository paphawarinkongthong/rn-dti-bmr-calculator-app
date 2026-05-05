import React, { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View
} from "react-native";


export default function Bmr() {
  // สร้าง state ตัวแปรต่างๆ
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [bmrResult, setBmrResult] = useState<number | null>(null);

  const calculateBMR = () => {
  // Validate ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
  if (!weight || !height || !age || !gender) {
    Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วนและเลือกเพศด้วย");
    return;
  }

  // แปลงค่าจาก string เป็นตัวเลข
  const w = parseFloat(weight);
  const h = parseFloat(height);
  const a = parseInt(age);

  let bmr = 0;

  // แยกสูตรตามเพศ
  if (gender === 'male') {
    bmr = 66 + (13.7 * w) + (5 * h) - (6.8 * a);
  } else {
    bmr = 665 + (9.6 * w) + (1.8 * h) - (4.7 * a);
  }
  setBmrResult(bmr);
};
  return (
    <ScrollView>
      <View>
        <TouchableWithoutFeedback>
          <View style={styles.container}>
            <Text style={styles.titletext}>เพศ (gender)</Text>
            <View style={({ flexDirection: "row" })}>
            {/* ชายยยยยยยยยยยยยยยยย */}
            <Pressable onPress={() => setGender('male')} style={[
              styles.genderselect,
              gender === 'male' && styles.selectcolor
            ]}>
              <Image
                source={require("../assets/images/male.png")}
                style={{ width: 30, height: 30 }}
              />
              <Text style={{ marginTop: 5, fontFamily: "Kanit_400Regular" }}>ชาย</Text>
            </Pressable>
            {/* ----- */}
            {/* หญิงงงงงงงงงงงงงงงง */}
            <Pressable onPress={() => setGender('female')} style={[
              styles.genderselect,
              gender === 'female' && styles.selectcolor
            ]}>
              <Image
                source={require("../assets/images/female.png")}
                style={{ width: 30, height: 30 }}
              />
              <Text style={{ marginTop: 5, fontFamily: "Kanit_400Regular" }}>หญิง</Text>
            </Pressable>
            {/* ----- */}
            </View>
            {/* น้ำหนัก ส่วนสูงงงงงงงงงงงงง  */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
            <View style={{ flex: 1, marginRight: 10, marginLeft: 10 }}>
            <Text style={{ fontFamily: "Kanit_400Regular", marginBottom: 5 }}>น้ำหนัก (kg)</Text>
            <TextInput 
              placeholder="เช่น 60"
              keyboardType="numeric"
              style={(styles.InfoInput)}
              value={weight}
              onChangeText={setWeight}
            />
            </View>
            <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ fontFamily: "Kanit_400Regular", marginBottom: 5 }}>ส่วนสูง (cm)</Text>
            <TextInput 
              placeholder="เช่น 170"
              keyboardType="numeric"
              style={(styles.InfoInput)}
              value={height}
              onChangeText={setHeight}
            />
            </View>
            </View>
            {/* ---------- */}
            {/* อายุยยยยยยยยยยยยยยยยยยยยยยยยุ */}
            <View style={{ alignSelf: "flex-start", marginLeft: 10, marginTop: 10 }}>
              <Text style={{ fontFamily: "Kanit_400Regular", marginBottom: 10 }}>อายุ(ปี)</Text>
              <TextInput
                placeholder="เช่น 20"
                keyboardType="numeric"
                style={(styles.ageInput)}
                value={age}
                onChangeText={setAge}
              />
            </View>
            {/* ----------------------------- */}
            {/* ปุ่มคำนวณณณณณณณณณณณณณณณ */}
            <Pressable onPress={calculateBMR} style={[styles.bmrbuttom]}>
              <Text style={{ marginTop: 16, fontFamily: "Kanit_400Regular", color: 'white' }}>คํานวณหาค่า BMR</Text>
            </Pressable>
            {/* ------------------------------ */}
            {/* แสดงผลลลลลลลลลลลลลลลลลลลลลล */}
            
            <View style={[styles.brmResult]}>
              <Text style={{ fontFamily: "Kanit_700Bold", marginTop: 10, fontSize: 20}}>
                BMR ของคุณคือ
              </Text>
              <Text style={{ fontFamily: "Kanit_700Bold", color: "#f760d1", fontSize: 30}}>
                {bmrResult}
              </Text>
              <Text style={{ fontFamily: "Kanit_400Regular", marginTop: 10, opacity: 0.5}}>
                แคลอรี่/วัน
              </Text>
            </View>
            
            {/* ------------------------------ */}
          </View>
        </TouchableWithoutFeedback>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  brmResult:{
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '95%',
    height: 160,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    margin: 5,
  },
  bmrbuttom:{
    marginTop: 20,
    backgroundColor: '#6C63FF',
    height: 55,
    width: 330,
    borderRadius: 12,
    alignItems: 'center',
    margin: 10
  },
  ageInput: {
    backgroundColor: '#FFFFFF',
    height: 55,
    width: 330,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
    fontFamily: "Kanit_400Regular",
    opacity: 0.6
  },
  InfoInput: {
    backgroundColor: '#FFFFFF',
    height: 55,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
    fontFamily: "Kanit_400Regular",
    opacity: 0.6
  },
  genderselect:{
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45%',
    height: 100,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    margin: 5
  },
  selectcolor:{
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  titletext: {
    alignSelf: "flex-start",
    marginLeft: 10,
    marginTop: 10,
    marginBottom: 10,
    fontFamily: "Kanit_400Regular",
  },
  
  textButtom: {
    fontFamily: "Kanit_400Regular",
    fontSize: 20,
    color: "white",
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 10,
  },
});
