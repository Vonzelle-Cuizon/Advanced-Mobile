import React from 'react';
import { View, Text, Button, Image, ScrollView } from 'react-native';


export default function Profile({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
     
    <View style={{ width: 150, height: 150, marginBottom: 30, alignItems: 'center', justifyContent: 'center' }}>
        <Image
            source={require('./unnamed.webp')}
            style={{
            width: 350,
            height: 280,
            position: 'absolute',
            top: -130,
            borderWidth: 2,
            borderColor: '#aaa',
            borderRadius: 10,
            opacity: 0.7, 
            }}
        />

        <Image
            source={require('./gwapo.webp')}
            style={{
            width: 150,
            height: 150,
            borderWidth: 4,
            alignSelf: 'flex',
            borderColor: '#ffffffff',
            borderRadius: 75,
            position: 'relative',
            top: 30,
            }}
        />
        
    </View>

      <View
        style={{
          height: 1,
          backgroundColor: '#ccc',
          alignSelf: 'stretch',
          marginVertical: 10,
        }}
      />

     
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: 20 }}>
        <Text style={{ fontSize: 18 }}>Name:</Text>
        <Text style={{ fontSize: 18,fontWeight: 'bold' }}>Clarke Steven Cañal</Text>
        </View>

    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: 20 }}>
        <Text style={{ fontSize: 18 }}>Age:</Text>
        <Text style={{ fontSize: 18,fontWeight: 'bold' }}>Legal</Text>
        </View>
      
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: 20 }}>
        <Text style={{ fontSize: 18 }}>Occupation:</Text>
        <Text style={{ fontSize: 18,fontWeight: 'bold' }}>Student</Text>
        </View>

     <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: 20 }}>
        <Text style={{ fontSize: 18 }}>Empoyment:</Text>
        <Text style={{ fontSize: 18,fontWeight: 'bold' }}>Ojt</Text>
        </View>   


      <Button
        title="Go Back"
        onPress={() => navigation.goBack()}
      />

      <View style={{ height: 30 }} />
      
    </ScrollView>
  );
}