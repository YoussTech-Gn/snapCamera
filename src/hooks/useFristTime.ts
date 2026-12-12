import { useEffect, useState } from "react";

import async from "@react-native-async-storage/async-storage";

const useIsfristTime = () => {
  const [isFirstTime, setIsFirstTime] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async.getItem("permissionsDone")
      .then((value) => {
        if (active) setIsFirstTime(value === null);
      })
      .catch((error) => {
        console.log("got Error while checking isFristTime ", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);
  return { isFirstTime, loading };
};

export { useIsfristTime };
