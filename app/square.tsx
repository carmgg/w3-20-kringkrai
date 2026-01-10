import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { router, useRouter } from "expo-router";

export default function Square() {
    //พท.สิ่เหลี่ยม = กว้าง * ยาว
    //output = input * input
    //ได้ 50 = 5  *  10
    const [diagonal, setdigonal] = useState(0)
    const [roundshape, setroundshape] = useState(0)


    function calSquare() {
        let resulf = 4 * roundshape
        setdigonal(resulf )
    }

    const router = useRouter()

    return (
        <View style={styles.contaniner}>
            <Text style={styles.mainTitle}>เส้นรูปขนมเปียกปูน</Text>

            <Text>สร้าง {diagonal} รอบรูป {roundshape} เส้นทแยง  </Text>

            
            <TextInput style={styles.textInput}  value={roundshape.toString()} onChangeText={(l) => setroundshape(Number(l))} placeholder="กรอกความยาว" />

            <Button title="คํานวณ" onPress={() => calSquare()} />
                <Button title="คํานวดพื้นที่สี่เหลี่ยม" onPress={() => router.navigate("/Perimeter_of_a_rhombus")  } />
            <Button title="ไปหน้า1" onPress={() => router.navigate("/")  } />
        </View>
    )
}

const styles = StyleSheet.create({
    contaniner: {
        flex: 1,
        backgroundColor: "lightblue",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    mainTitle: {
        fontSize: 20,
        fontWeight: "600"
    },
    textInput: {
        borderWidth: 1,
        width: "80%",
        borderColor: "green"
    }
})