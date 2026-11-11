import Geolocation, { type GeolocationResponse } from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';

import type { GeoPoint } from '@/src/lib/geo';

type WatchOptions = NonNullable<Parameters<typeof Geolocation.watchPosition>[2]>;

export const TRACKING_OPTIONS: WatchOptions = {
  enableHighAccuracy: true,
  distanceFilter: 5,
  interval: 4000,
};

export interface LocationPermissionResult {
  foreground: boolean;
  /** False once the OS stops showing the prompt, so the UI must send the user to Settings. */
  canAskAgain: boolean;
}

export function toGeoPoint(position: GeolocationResponse): GeoPoint {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    elevation: position.coords.altitude ?? undefined,
    timestamp: position.timestamp,
  };
}

export async function requestLocationPermissions(): Promise<LocationPermissionResult> {
  if (Platform.OS === 'android') {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return {
      foreground: result === PermissionsAndroid.RESULTS.GRANTED,
      canAskAgain: result !== PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN,
    };
  }
  return new Promise((resolve) => {
    Geolocation.requestAuthorization(
      () => resolve({ foreground: true, canAskAgain: true }),
      (error) => resolve({ foreground: false, canAskAgain: error.code !== error.PERMISSION_DENIED }),
    );
  });
}

/**
 * Reads the permission without prompting. @react-native-community/geolocation has
 * no iOS status query, so iOS reports "not granted yet" until the first request.
 */
export async function getLocationPermissions(): Promise<LocationPermissionResult> {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return { foreground: granted, canAskAgain: true };
  }
  return { foreground: false, canAskAgain: true };
}

export function getLastKnownPosition(): Promise<GeolocationResponse | null> {
  return new Promise((resolve) => {
    Geolocation.getCurrentPosition(resolve, () => resolve(null), {
      enableHighAccuracy: false,
      maximumAge: Infinity,
      timeout: 10_000,
    });
  });
}
