import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";


const EmpForm=()=>{
      const[emp,setEmployees]=useState(['Ali','Haris','Babar Azam'])

      const[students,setStudents]=useState([{regNo:200,name:'Shawaiz Ali',cgpa:3.8},
        {regNo:201,name:'Zainab Abbas',cgpa:3.4},
        {regNo:202,name:'Malik Shahzaib',cgpa:3.1},
        {regNo:203,name:'Ali Sajid',cgpa:2.4},
        {regNo:204,name:'Kamran Haider',cgpa:2.7},
        {regNo:'23-Arid-0393',name:'Hamza Ali Raza',cgpa:3.3}
      ])

      const delStudents=(reg)=>{
        const newData=students.filter(s=>s.regNo!=reg)
        setStudents(newData)
      }

      const showStudents=({item})=>{
        return(
            <View style={{borderWidth:2,borderRadius:10,flexDirection:'row',flex:1}}>

                <View style={{flex:4,backgroundColor:'yellow'}}>
                    <Text style={{fontSize:25,fontWeight:'bold'}}>RegNo:{item.regNo}</Text>
                    <Text style={{fontSize:25,fontWeight:'bold'}}>Name:{item.name}</Text>
                    <Text style={{fontSize:25,fontWeight:'bold'}}>Cgpa:{item.cgpa}</Text>
                </View>

                <TouchableOpacity style={{flex:1,backgroundColor:'red',justifyContent:'center'}}
                onPress={()=>delStudents(item.regNo)}>
                    <View>
                        <Text style={{fontSize:20,color:'white',textAlign:'center',
                            fontWeight:'bold'}}>Delete</Text>
                    </View>

                </TouchableOpacity>
            </View>
        );
      }
      


      const showEmployees=({item})=>{
        return(

          
            <View >
              <Text style={{fontSize:20,textAlign:'center'}}>Name:{item}</Text>
            </View>

          
        );
      }


    return(

      <View style={{flex:1}}>

        <View style={{backgroundColor:'purple',padding:10,marginTop:40}}>
        <Text style={{fontSize:30,color:'white',textAlign:'center'}}>Students</Text>
        </View>

        <View>
            <FlatList
            data={students}
            renderItem={showStudents}>

            </FlatList>
        </View>

     
      </View>

    )
}
export default EmpForm;


