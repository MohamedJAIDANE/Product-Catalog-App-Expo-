import { useState, useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { NetInfoState } from '@react-native-community/netinfo';

export const useNetwork = () => {
  const [isOffline, setIsOffline] = useState(false);
  const [networkState, setNetworkState] = useState<NetInfoState | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setNetworkState(state);
      setIsOffline(!state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  return {
    isOffline,
    isOnline: !isOffline,
    networkState,
  };
};