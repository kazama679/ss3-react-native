// import { GlobalStyles } from '@/styles/GlobalStyles';
// import React from 'react';
// import { Dimensions, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

// interface User {
//     id: number;
//     name: string;
//     age: number;
//     email: string;
//     address?: string;
// }

// const { height, width } = Dimensions.get("window");

// // lay ra hieu dieu hanh
// const platfromName = Platform.OS;
// console.log(platfromName);

// export default function TrenLop() {
//     const userName: string = "Nguyễn Văn A";

//     const getName = (name: string) => {
//         return `Họ và tên: ${name}`;
//     }

//     const users: User[] = [
//         {
//             id: 1,
//             name: "NXQ",
//             age: 20,
//             email: "name@gmail.com"
//         },
//         {
//             id: 2,
//             name: "NXQ2",
//             age: 22,
//             email: "name2@gmail.com"
//         }
//     ]
//     return (
//         <>
//             <Text style={styles.textUsername}>{getName("hihi")}</Text>
//             <Text>{userName}</Text>
//             <View>
//                 <Text>Danh sách: </Text>
//                 {users.map((user) => (
//                     <View style={styles.userInfo} key={user.id}>
//                         <Text>Id: {user.id}</Text>
//                         <Text>name: {user.name}</Text>
//                         <Text>age: {user.age}</Text>
//                         <Text>email: {user.email}</Text>
//                     </View>
//                 ))}
//             </View>

//             <View>
//                 <Pressable style={[GlobalStyles.button, GlobalStyles.buttonPrimary, styles.buttoncheck]}>
//                     <Text style={GlobalStyles.buttonTextWhite}>Button</Text>
//                 </Pressable>
//             </View>

//             <Text style={styles.buttonWidth}>Width: {width}</Text>
//             <Text style={styles.buttonHeight}>Height: {height}</Text>

//             {/* <Pressable style={styles.buttoncheck}>test</Pressable> */}
//         </>
//     )
// }

// const styles = StyleSheet.create({
//     textUsername: {
//         color: "red",
//         fontWeight: 300,
//         fontSize: 30
//     },
//     userInfo: {
//         display: "flex",
//         flexDirection: "row",
//         gap: 4
//     },

//     buttonWidth: {
//         backgroundColor: height > 411 ? "red" : "white"
//     },
//     buttonHeight: {
//         backgroundColor: height > 936 ? "blue" : "white"
//     },

//     buttoncheck: {
//         borderRadius: platfromName === "ios" ? 55 : 4,
//     }
// })