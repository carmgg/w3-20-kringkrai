import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Square() {
    //พท.สิ่เหลี่ยม = กว้าง * ยาว
    //output = input * input
    //ได้ 50 = 5  *  10
    const [width, setWidth] = useState(0)
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)

    function calSquare() {
        let resulf = width * lenght
        setArea(resulf)
    }
    const router = useRouter()

    return (
        <View style={styles.contaniner}>
            <Text style={styles.mainTitle}>คํานวดพื้นที่สี่เหลี่ยม</Text>

             <Text>สร้าง {width} ชม.อาว {lenght} ชม.พื้นที่คือ {area} คร.ชม</Text>

            <TextInput style={styles.textInput} placeholder="กรอกความกว้าง"
                value={width.toString()} onChangeText={(w) => setWidth(Number(w))}

            />

            <TextInput style={styles.textInput} onChangeText={(l) => setLenght(Number(l))}  placeholder="กรอกความยาว" />

            <Button title="คํานวน" onPress={() => calSquare()} />
            <Button title="เส้นรูปขนมเปียกปูน" onPress={() => router.navigate("/square")  } />
            <Button title="ไปหน้า1" onPress={() => router.navigate("/")  } />
        </View>
    )
}

const styles = StyleSheet.create({
    contaniner: {
        flex: 1,
        backgroundColor: "lightsalmon",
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