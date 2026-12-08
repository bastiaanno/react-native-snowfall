import { NativeModule, requireNativeModule } from 'expo';

declare class SnowfallModule extends NativeModule {}

export default requireNativeModule<SnowfallModule>('ReactNativeSnowfall');
