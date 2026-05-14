import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const URL_API = 'http://192.168.0.135/API/ruaj.php';

export default function App() {

  const [emri, setEmri] = useState('');
  const [nota, setNota] = useState('');

  const ruajNxenesin = async () => {
    
    if (emri === '' || nota === '') {
      alert('Ploteso te gjitha fushat!');
      return;
    }


    const pergjigje = await fetch(URL_API, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({emri:emri, nota:nota})
    });

    const rezultati = await pergjigje.json();


    alert(rezultati.mesazh);

    setEmri('');
    setNota('');
  };

  return (
    <View style={stilet.container}>

      <Text style={stilet.title}>Shto Student</Text>

      <Text style={stilet.etiketa}>Emri</Text>
      <TextInput
        style={stilet.fusha}
        placeholder="p.sh. Lis Krasniqi"
        value={emri}
        onChangeText={setEmri}
        keyboardType='numeric'
      />

      <Text style={stilet.etiketa}>Nota</Text>
      <TextInput
        style={stilet.fusha}
        placeholder="p.sh. 10"
        value={nota}
        onChangeText={setNota}
        keyboardType='numeric'
      />

      <TouchableOpacity style={stilet.butoni} onPress={ruajNxenesin}>
        <Text style={stilet.butonTekst}>Ruaj Studentin</Text>
      </TouchableOpacity>
    </View>
  );
}

const stilet = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    padding: 25,
    justifyContent: 'center',
  },

  // Titulli
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 35,
    letterSpacing: 1,
  },

  // Label
  etiketa: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
    marginTop: 12,
  },

  // Input fields
  fusha: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0f172a',

    borderWidth: 1,
    borderColor: '#dbeafe',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,

    elevation: 4,
  },

  // Button
  butoni: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 30,

    shadowColor: '#2563eb',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,

    elevation: 6,
  },

  // Button text
  butonTekst: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});