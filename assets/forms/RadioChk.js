// import React, { useState } from "react";
// import {  Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { Checkbox, RadioButton } from "react-native-paper";

// const RadioChk=()=>{
//     const[gender,setGender]=useState('Male')
//     const[married,setMarried]=useState(true)
//     const[muslim,setMuslim]=useState(true)


//     return (
//         <View>
//             <View style={style.headerStyle}>
//                 <Text style={style.textstyle} >Employee SignUp</Text>
//             </View>


//             <View style={{flexDirection:'row',alignItems:'center'}} >
                

//                 <RadioButton onPress={()=>setGender('Male')} status={gender=='Male'?'checked':'unchecked'}></RadioButton>
//                 <Text style={{fontSize:30}}>Male</Text>
//             </View>

//             <View style={{flexDirection:'row',alignItems:'center'}}> 
//                 <RadioButton onPress={()=>setGender('Female')} status={gender=='Female'?'checked':'unchecked'}></RadioButton>
//                 <Text style={{fontSize:30}}>Female</Text>

//             </View>

//             <TouchableOpacity onPress={()=>Alert.alert(gender)}
//                 style={{backgroundColor:'green',padding:10}}>
//                     <Text style={{fontSize:30,textAlign:'center',color:'white'}}>Show Gender</Text>

//             </TouchableOpacity>

//             <View style={style.checkBox}>
//                 <Checkbox onPress={()=>setMuslim(!muslim)}
//                     status={muslim ?'checked':'unchecked'}></Checkbox>

//                     <Text style={{fontSize:30}}> Muslim</Text> 

//             </View>
//             <View style={style.checkBox}>

//                 <Checkbox status={married ? 'checked':'unchecked'}
//                 onPress={()=>setMarried(!married)}>
                    
//                 </Checkbox>
//                 <Text style={{fontSize:30}}>Married</Text>

//             </View>


        
//         </View>
        


//     );
// }

// const style=StyleSheet.create({
//     headerStyle:{backgroundColor:'purple',marginTop:40},
//     textstyle:{fontSize:35,color:'white',padding:20,textAlign:'center'},
//     checkBox:{flexDirection:'row',alignItems:'center'}
// })

// export default RadioChk



import React, { useState } from "react";
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Checkbox, RadioButton } from "react-native-paper";


const RadioChk=()=>{

    const[gender,setGender]=useState('Male')
    const[married,setMarried]=useState(true)
    const[muslim,setMuslim]=useState(true)


    const[name,setName]=useState('')
    const[age,setAge]=useState('')
    const[cgpa,setCgpa]=useState('');
    const[employees,setEmployees]=useState([]);

    function addEmployees()
    {
        let emp={Name:name,Age:age,Cgpa:cgpa}
        employees.push(emp)
        console.log(employees)
      
    }
    

    const showEmployees=()=>{
        const data=employees.find(e=>e.name=name)
        if(data)
            Alert.alert(data.name)
        else
            Alert.alert('Not Found!!! ')
    }
   
    return(

        <View style={{flex:1}} >
            <View style={{backgroundColor:'green',marginTop:40,padding:10,margin:10}}>
                <Text style={{fontSize:30,color:'white',fontWeight:'bold',textAlign:'center'}}>Employee SignUp</Text>
            </View>
            <View style={{flexDirection:'row',alignItems:'center'}}>
                <RadioButton
                onPress={()=>setGender('Male')}
                status={gender=='Male'? 'checked':'unchecked'}>
                   
                </RadioButton>
                 <Text style={{fontSize:25,color:'green'}}>Male</Text>

            </View>

            <View style={{flexDirection:'row',alignItems:'center'}}>
                <RadioButton
                onPress={()=>setGender('Female')}
                status={gender=='Female'? 'checked':'unchecked'}
                >
                   

                </RadioButton>
                <Text style={{fontSize:25,color:'green'}}>Female</Text>

            </View>

            <TouchableOpacity style={{backgroundColor:'green',padding:10,marginTop:20,margin:25,borderRadius:20}}
            onPress={()=>Alert.alert(gender)}>
                <Text style={{color:'white',textAlign:'center',fontWeight:'bold',fontSize:20}}>Show Gender</Text>

            </TouchableOpacity>

            <View style={{flexDirection:'row',alignItems:'center'}}>

                <Checkbox
                onPress={()=>setMarried(!married)}
                status={married ? 'checked':'unchecked'}>

                </Checkbox>
                <Text style={{fontSize:25,color:'green'}}>Male</Text>

            </View>

            <View style={{flexDirection:'row',alignItems:'center'}}>
                <Checkbox 
                onPress={()=>setMuslim(!muslim)}
                status={muslim ? 'checked':'unchecked'}>

                </Checkbox>
                <Text style={{fontSize:25,color:'green'}}>Muslim</Text>
            </View>

            <View>
                <TextInput
                placeholder="Enter Name"
                onChangeText={setName}
                value={name}
                style={{fontSize:20,borderWidth:2,borderRadius:10,padding:20,margin:10,marginTop:20}}></TextInput>
            </View>

            <View>
                <TextInput
                placeholder="Enter Age"
                onChangeText={setAge}
                value={age}
                style={{fontSize:20,borderWidth:2,borderRadius:10,padding:20,margin:10,marginTop:20}}>

                </TextInput>

                <View>
                    <TextInput
                    placeholder="Enter Cgpa"
                    onChangeText={setCgpa}
                    value={cgpa}
                    style={{fontSize:20,borderWidth:2,borderRadius:10,padding:20,margin:10,marginTop:20}}></TextInput>

                </View>

                <TouchableOpacity 
                onPress={addEmployees}
                style={{backgroundColor:'green',padding:10,margin:20,borderRadius:20}}>
                    <Text style={{fontSize:20,color:'white',textAlign:'center',fontWeight:'bold'}}>Add Data</Text>
                </TouchableOpacity>
            </View>

            <View>
                <TouchableOpacity
                onPress={showEmployees}
                style={{backgroundColor:'green',padding:10,margin:20,borderRadius:20}}
                
                >
                    <Text style={{fontSize:20,fontWeight:'bold',textAlign:'center',color:'white'}}>Show Employees</Text>

                </TouchableOpacity>
            </View>

            <FlatList
            data={employees}
            renderItem={({item})=><Text style={{fontSize:25,borderWidth:2,margin:10}}>{item.name}||{item.age}||{item.cgpa}</Text>}>

            </FlatList>
     

        </View>
    );
}
export default RadioChk;