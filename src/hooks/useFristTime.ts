import { useEffect, useState } from "react";

import async from "@react-native-async-storage/async-storage";

const useIsfristTime = () => {
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [loading, setLoading] = useState(true);

  const check = async () => {
    try {
      const res = await async.getItem("permissionsDone");
      if (res === null) {
        setIsFirstTime(true);
      } else {
        setIsFirstTime(false);
      }
    } catch (error) {
      console.log("got Error while checking isFristTime ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    check();
  }, []);
  return { isFirstTime, loading };
};

export { useIsfristTime };
