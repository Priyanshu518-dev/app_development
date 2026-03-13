import { Text, View ,StyleSheet} from "react-native";

export default function AboutScreen() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.text}>kya be kaliya.</Text>
    </View>
  );
}
const styles =StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:"#3c5b81"
  },
  text:{
    color:"white",
  }
})
