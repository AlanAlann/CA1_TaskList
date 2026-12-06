import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'tasklistdata';

const Add = ({ navigation, route }) => {
    const [task, setTask] = useState('');
    const [status, setStatus] = useState('Not Complete');

    const setData = async (value) => {
        await AsyncStorage.setItem(STORAGE_KEY, value);
        navigation.navigate('Home');
    };

    const handleSubmit = async () => {
        if (task.trim() === '') {
            Alert.alert('Missing task', 'Please enter a task description.');
            return;
        }
        const mydata = JSON.parse(route.params.datastring);
        mydata.push({ key: task.trim(), status: status });
        const stringdata = JSON.stringify(mydata);
        await setData(stringdata);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.screenTitle}>Add New Task</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Task:</Text>
                <TextInput
                    style={styles.input}
                    value={task}
                    onChangeText={(text) => setTask(text)}
                    placeholder="e.g. Buy Groceries"
                    placeholderTextColor="#64748b"
                />

                <Text style={styles.label}>Status:</Text>
                <View style={styles.pickerBox}>
                    <Picker
                        selectedValue={status}
                        onValueChange={(value) => setStatus(value)}
                        dropdownIconColor="#f8fafc"
                        style={styles.picker}
                    >
                        <Picker.Item label="Not Complete" value="Not Complete" />
                        <Picker.Item label="Completed" value="Completed" />
                    </Picker>
                </View>

                <View style={styles.submitWrapper}>
                    <Button
                        title="Submit"
                        color="#0099AA"
                        onPress={handleSubmit}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 45,
        paddingHorizontal: 16,
        backgroundColor: '#0f172a',
    },
    screenTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#f8fafc',
        marginBottom: 14,
    },
    card: {
        backgroundColor: '#1e293b',
        borderWidth: 1,
        borderColor: '#334155',
        borderRadius: 10,
        padding: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#e2e8f0',
        marginTop: 8,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#475569',
        borderRadius: 8,
        padding: 10,
        marginBottom: 12,
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        fontSize: 15,
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: '#475569',
        borderRadius: 8,
        backgroundColor: '#0f172a',
        marginBottom: 16,
    },
    picker: {
        color: '#f8fafc',
    },
    submitWrapper: {
        marginTop: 6,
    },
});

export default Add;