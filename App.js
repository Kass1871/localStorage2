import AppNavigator from "./navigators/MainStackNavigator";
import {NavigationContainer} from "@react-navigation/native";
import {ApiProvider} from "./contexts/ApiContext";

export default function App() {
  return (
      <ApiProvider>
          <NavigationContainer>
              <AppNavigator />
          </NavigationContainer>
      </ApiProvider>
  );
}
