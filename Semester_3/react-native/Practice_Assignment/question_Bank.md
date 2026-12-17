# Sample Question Paper

## Section A – 3 Marks Questions

**Instructions:** Answer the following questions. Each question carries 3 marks.

**1.** What is the purpose of the `expo-network` package in React Native? Write any two methods provided by this package.

**2.** Differentiate between `ScrollView` and `FlatList` in React Native. Write at least two differences.

**3.** What is Expo? Write any three advantages of using Expo in React Native development.

**4.** Write the names of any three methods used in Expo Clipboard.

**5.** What is the difference between `View` and `SafeAreaView` in React Native? Write at least two differences.

**6.** What is the purpose of Permissions in Expo? Give two examples of features that require permissions.

**7.** Write the names of any three methods used to perform file operations in Expo File System.

**8.** What is the purpose of the `expo-location` package in React Native? Write any three commonly used methods.

**9.** What is the purpose of `watchPositionAsync()`? Explain its use with one real-life example.

**10.** Given the following array of fruits, write a React Native program using the `FlatList` component to display all the fruits on the screen.

**Requirements:**
- Use the given array of fruits.
- Use `FlatList` to render the data.
- Display each fruit name inside a `View` component.

```javascript
const fruits = [
  { id: "1", name: "Apple" },
  { id: "2", name: "Banana" },
  { id: "3", name: "Mango" },
  { id: "4", name: "Orange" },
  { id: "5", name: "Grapes" }
];
```

**11.** Write a React Native program using the `expo-network` package to display the device's current IP address and network connection status on the screen.

**Requirements:**
- Fetch the device's IP address using `getIpAddressAsync()`.
- Fetch network information using `getNetworkStateAsync()`.
- Display the IP address and connection status on the UI.

**12.** What is AsyncStorage in React Native? Write any two commonly used methods of AsyncStorage.

**13.** What is the difference between local notifications and push notifications?

**14.** What is Expo Router? Write any three advantages of using Expo Router.

**15.** Explain the purpose of the `getCurrentPositionAsync()` method in Expo Location.

**16.** What is biometric authentication? Name any two biometric authentication types supported by mobile devices.

**17.** Write any three commonly used methods of the Expo Camera package.

**18.** Differentiate between geocoding and reverse geocoding with one example of each.

**19.** What is the purpose of `getLastKnownPositionAsync()` in Expo Location?

**20.** What is the purpose of the `expo-clipboard` package in React Native?

**21.** Differentiate between synchronous and asynchronous operations in React Native with one example.

**22.** What is the purpose of the `Share` API in React Native?

**23.** Write any three commonly used methods of Expo File System.

---

## Section B – 6 Marks Questions

**Instructions:** Answer the following questions. Each question carries 6 marks.

**1.** Explain how to implement Contacts functionality in React Native using `expo-contacts`. Describe the process of requesting contact permissions and explain any four important contact properties.

**2.** Write a React Native program using the Share API to share a text message and a URL when the user clicks a button.

**Requirements:**
- Display a button labeled **Share**.
- When the button is pressed, open the native sharing interface.
- Share a suitable text message and URL.

**3.** Explain Local Authentication in React Native using Expo Local Authentication. Describe biometric authentication, its types, and the steps involved in implementing it.

**4.** Create a Camera Application using Expo Camera.

**Requirements:**
- Request camera permissions from the user.
- Display the camera preview using `CameraView`.
- Switch between Front Camera and Back Camera.
- Capture a picture using the camera.
- Display the captured picture below the camera preview.
- Use React Native State to manage camera properties and the captured image URI.

**5.** Explain navigation in React Native. Describe Stack Navigation, Tab Navigation, and Drawer Navigation with their differences.

**6.** Write a React Native program using `expo-notifications` to schedule a daily local notification at 8:00 AM. The notification should automatically appear every day at the scheduled time.

**Requirements:**
- Request notification permissions from the user.
- Schedule a daily notification at 8:00 AM.
- Display a suitable notification title and message.
- Use `useState` to manage the notification scheduling status.
- Display a success message when the notification is scheduled successfully.

**7.** Explain the Expo Location package in React Native. Describe its permission handling, commonly used methods, and the difference between geocoding and reverse geocoding with examples.

**8.** Explain how to implement Camera functionality in React Native using Expo Camera. Describe camera permissions and any four important camera properties.

**9.** Explain how to implement file handling in React Native using Expo File System. Describe the purpose of the document directory and cache directory, and explain any four commonly used file operations.

**10.** Write a React Native program using AsyncStorage to store a user's name and email address. Retrieve the saved information and display it on the screen.

**Requirements:**
- Provide TextInput fields for name and email.
- Store the entered information using AsyncStorage.
- Retrieve the stored information when the screen loads.
- Display the saved name and email on the screen.
- Use suitable AsyncStorage methods.

**11.** Explain how to implement push notifications in React Native using Expo Notifications. Describe the permission process, notification token, and the basic steps required to receive a push notification.

**12.** Write a React Native program that allows a user to select an image from the device gallery using Expo ImagePicker and display the selected image on the screen.

**Requirements:**
- Request media library permissions where required.
- Open the device gallery when the user presses a button.
- Allow the user to select an image.
- Store the selected image URI using `useState`.
- Display the selected image on the screen.

**13.** Explain how to implement device contacts in React Native using Expo Contacts. Describe how to fetch contacts, display them using `FlatList`, and handle the required permissions.

**14.** Write a React Native program using `expo-location` to fetch and display the device's current latitude and longitude.

**Requirements:**
- Request foreground location permissions.
- Fetch the current location using `getCurrentPositionAsync()`.
- Store latitude and longitude using `useState`.
- Display both coordinates on the screen.
- Display a suitable message if permission is denied.


