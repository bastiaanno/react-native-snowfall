
# react-native-snowfall 🌨️


`react-native-snowfall` is a library that provides an animated snowy background for your React Native applications. It utilizes Reanimated and Skia Atlas to create a smooth and efficient snow effect — all snowflakes are drawn in a single GPU draw call, while Reanimated drives the animation on the UI thread.


![npm](https://img.shields.io/npm/v/react-native-snowfall)
![GitHub issues](https://img.shields.io/github/issues/tomatterton/react-native-snowfall)
![GitHub stars](https://img.shields.io/github/stars/tomatterton/react-native-snowfall)
![GitHub license](https://img.shields.io/github/license/tomatterton/react-native-snowfall)

## Installation ❄️

This library is an [Expo module](https://docs.expo.dev/modules/), so in an Expo project simply run:

```sh
npx expo install react-native-snowfall
```

For bare React Native projects:

```sh
yarn add react-native-snowfall
```

### Peer Dependencies 🔗

This library relies on the following peer dependencies. Make sure they are installed in your project (Expo SDK 54+ and `react-native-reanimated` v4 or newer are required):

```sh
npx expo install react-native-reanimated @shopify/react-native-skia
```

## Demo 💫

![Demo GIF](./assets/demo.gif)

## Usage 🎨

```jsx
import React from 'react';
import { View } from 'react-native';
import { Snowfall } from 'react-native-snowfall';

const App = () => {
  return (
    <View style={{ flex: 1 }}>
      {/* Add the SnowFall component */}
      <Snowfall />
      {/* Rest of your app components */}
    </View>
  );
};

export default App;
```

### Customization ✨

You can customize the snowfall effect by passing props to the `Snowfall` component:

```jsx
import React from 'react';
import { View } from 'react-native';
import { Snowfall } from 'react-native-snowfall';

const App = () => {
  return (
    <View style={{ flex: 1 }}>
      <Snowfall
        count={100}
        duration={15000}
        minSize={5}
        maxSize={25}
        imageScale={0.5}
        imagePath={require('./assets/customSnowflake.png')}
      />
      {/* Rest of your app components */}
    </View>
  );
};

export default App;
```

## Props 🎛️

| Prop          | Type              | Default                      | Description                                                               |
| ------------- | ----------------- | ---------------------------- | ------------------------------------------------------------------------- |
| `count`       | `number`          | `70`                         | Number of snowflakes to display.                                          |
| `duration`    | `number`          | `10000`                      | Duration of the snowfall animation in milliseconds.                       |
| `minSize`     | `number`          | `10`                         | Minimum size of the snowflakes.                                           |
| `maxSize`     | `number`          | `20`                         | Maximum size of the snowflakes.                                           |
| `imageScale`  | `number`          | `0.7`                        | Scale factor for the snowflake image.                                     |
| `imagePath`   | `DataSourceParam` | `require('./snowflake.png')` | Path to the snowflake image asset.                                        |
| `customImage` | `SkImage`         | `undefined`                  | Custom Skia image to use as snowflake. Overrides `imagePath` if provided. |


## Contributing 🙌

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License 📜

MIT

Made with the [Expo Modules API](https://docs.expo.dev/modules/) ❄️

Feel free to customize the snowfall effect and enjoy the winter magic in your React Native apps! 🎅
