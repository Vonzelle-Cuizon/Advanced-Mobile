import React from 'react';
import { View, Text, Button, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function Page2({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
     
      {/* <View style={{ height: 10 }} />
      <TouchableOpacity onPress={() => navigation.navigate('profile')}>
        <Image
          source={ require('./gwapo.webp') }
          style={{ width: 300, height: 300, marginBottom: 20 }}
        />
      </TouchableOpacity>
      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>Mr. Universe 2030</Text>
     */}
      
       <View style={{ height: 10 }} />
      
        <Image
          source={ require('./gwapo.webp') }
          style={{ width: 300, height: 300, marginBottom: 20 }}
        />


      <Button
              title="Mr. Universe 2030"
              onPress={() => navigation.navigate('profile')}
            />

      <View
        style={{
          height: 1,
          backgroundColor: '#ccc',
          alignSelf: 'stretch',
          marginVertical: 20,
        }}
      />
      
      <Image
        source={{ uri: 'https://i.kym-cdn.com/photos/images/original/002/693/300/817.jpg' }}
        style={{ width: 100, height: 100, marginBottom: 20 }}
      />
      <View style={{ height: 10 }} />
      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>Absolute Cenima</Text>
      <View
        style={{
          height: 1,
          backgroundColor: '#ccc',
          alignSelf: 'stretch',
          marginVertical: 20,
        }}
      />

      <Image
        source={{ uri: 'https://uploads.dailydot.com/2025/04/tung-tung-sahur-meme-2.png?q=65&auto=format&w=1200' }}
        style={{ width: 100, height: 100, marginBottom: 20 }}
      />
      <View style={{ height: 10 }} />
      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>Tung Tung Tung Sahur</Text>
      <View
        style={{
          height: 1,
          backgroundColor: '#ccc',
          alignSelf: 'stretch',
          marginVertical: 20,
        }}
      />

      <Image
        source={{ uri: 'https://tse2.mm.bing.net/th/id/OIP.tLZIdJgcCQZ-LVu6n0dfjAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' }}
        style={{ width: 100, height: 100, marginBottom: 20 }}
      />
      <View style={{ height: 10 }} />
      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>NiggaChad</Text>
      <View
        style={{
          height: 1,
          backgroundColor: '#ccc',
          alignSelf: 'stretch',
          marginVertical: 20,
        }}
      />



      <Button
        title="Go Back"
        marginBottom={20}
        onPress={() => navigation.goBack()}
      />
      
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}