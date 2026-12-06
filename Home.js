import React, { useState } from 'react';
import {View, Text, FlatList, TouchableOpacity, Button, Alert, StyleSheet, StatusBar} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { datasource } from './Data';

const STORAGE_KEY = 'tasklistdata';

const Home = ({ navigation }) => {
    const isFocused = useIsFocused();
    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        const datastr = await AsyncStorage.getItem(STORAGE_KEY);
        if (datastr != null) {
            const jsonData = JSON.parse(datastr);
            setMydata(jsonData);
        } else {
            setMydata(datasource);
        }
    };

    if (isFocused) {
        getData();
    }

    const renderItem = ({ item, index }) => {
        const isCompleted = item.status === 'Completed';

        return (
            <TouchableOpacity
                style={[
                    styles.itemContainer,
                    isCompleted ? styles.completedCard : styles.pendingCard,
                ]}
                onPress={() =>
                    navigation.navigate('Edit', {
                        index: index,
                        key: item.key,
                        status: item.status,
                        datastring: JSON.stringify(mydata),
                    })
                }
            >
                <View style={styles.itemRow}>
                    <FontAwesome6
                        name={isCompleted ? 'circle-check' : 'clock'}
                        size={18}
                        color={isCompleted ? '#34d399' : '#38bdf8'}
                    />
                    <Text style={[styles.itemText, isCompleted && styles.completedText]}>
                        {item.key}
                    </Text>
                </View>

                <Text
                    style={[
                        styles.statusBadge,
                        isCompleted ? styles.completedBadge : styles.pendingBadge,
                    ]}
                >
                    {item.status}
                </Text>
            </TouchableOpacity>
        );
    };

    const showOverallStatus = () => {
        const total = mydata.length;
        let completed = 0;
        for (let i = 0; i < total; i++) {
            if (mydata[i].status === 'Completed') {
                completed++;
            }
        }
        const incomplete = total - completed;
        const percent = total === 0 ? 0 : ((completed / total) * 100).toFixed(1);

        Alert.alert(
            'Overall Status',
            'Completed Tasks: ' +
            completed +
            '\nIncomplete Tasks: ' +
            incomplete +
            '\n' +
            percent +
            '% of tasks complete'
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

            <View style={styles.headerContainer}>
                <Text style={styles.headerTitle}>Task List Manager</Text>
                <Text style={styles.headerSubtitle}>Tap a task to edit or remove</Text>
            </View>

            <FlatList
                data={mydata}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.footerContainer}>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Add Task"
                        color="#0099AA"
                        onPress={() =>
                            navigation.navigate('Add', {
                                datastring: JSON.stringify(mydata),
                            })
                        }
                    />
                </View>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Overall Status"
                        color="#0284c7"
                        onPress={showOverallStatus}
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
    headerContainer: {
        marginBottom: 14,
        padding: 14,
        backgroundColor: '#1e293b',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#334155',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#f8fafc',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#94a3b8',
        marginTop: 4,
    },
    listContent: {
        paddingBottom: 12,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        borderWidth: 1,
        borderRadius: 10,
        paddingVertical: 14,
        paddingHorizontal: 14,
        marginBottom: 10,
    },
    completedCard: {
        borderColor: '#059669',
    },
    pendingCard: {
        borderColor: '#0284c7',
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    itemText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#f1f5f9',
        marginLeft: 10,
        flex: 1,
    },
    completedText: {
        color: '#cbd5e1',
    },
    statusBadge: {
        fontSize: 12,
        fontWeight: 'bold',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
    },
    completedBadge: {
        backgroundColor: '#064e3b',
        color: '#6ee7b7',
    },
    pendingBadge: {
        backgroundColor: '#0c4a6e',
        color: '#7dd3fc',
    },
    footerContainer: {
        paddingVertical: 12,
        borderTopWidth: 1,
        borderColor: '#1e293b',
    },
    buttonWrapper: {
        marginVertical: 5,
    },
});

export default Home;