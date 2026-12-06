## Brief Description
[//]: # (A brief description of the mobile application and its purpose.)
Task List Manager is a React Native mobile application built with 
Expo that helps users organize daily tasks, update their completion status 
(Completed or Not Complete), view a progress summary, and keep tasks saved across app restarts using AsyncStorage.

## Features Highlights
- **View Task List:** Displays all tasks on the home screen with status icons and color-coded badges (`Completed` and `Not Complete`).
- **Add New Tasks:** Lets users enter a new task description and choose its initial status using a dropdown picker.
- **Edit & Delete Tasks:** Tapping any task opens the edit screen to update its name or status, or delete it with a confirmation prompt.
- **Overall Status Summary:** Shows a popup alert with the total completed tasks, incomplete tasks, and completion percentage.
- **Persistent Local Storage:** Uses `AsyncStorage` so all added, edited, and deleted tasks stay saved even after closing and restarting the app.

## Screenshots

### Home Screen
![Home Screen](Images/Home%20Screen.png)

### Add Task Screen
![Add Task](Images/Add%20Task.png)

### Edit Task Screen
![Edit Task](Images/Edit%20Task.png)

### Delete Task Confirmation
![Delete Task](Images/Delete%20Task.png)

### Overall Status Summary
![Overall Status](Images/Overall%20Status.png)